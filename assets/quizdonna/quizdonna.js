/* Che donna sei dopo i 35? — quiz e pagine profilo (JavaScript puro, come il Quiz del Coraggio).
 * Legge tutto da config.js (window.QUIZDONNA) e il calcolo da logica.js.
 * Tracciamento: stessi eventi del Quiz del Coraggio (quiz_start, quiz_progress, quiz_complete,
 * generate_lead, cta_click) con in piu' quiz='donna'. Mai dati personali negli eventi. */
(function () {
  'use strict';
  var C = window.QUIZDONNA, L = window.QuizDonnaLogica, T = window.CLTracking;
  if (!C || !L) return;

  var TOTALE = C.DOMANDE.length;
  var MID_STEP = Math.ceil(TOTALE / 2);
  var SVG_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true" class="qd-ico-play"><path d="M8 5v14l11-7z"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" class="qd-ico-pausa"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';

  function $(id) { return document.getElementById(id); }
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    for (var k in (attrs || {})) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else e.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function breve(letter) { return C.PROFILI[letter].slug.replace(/^la-/, '').replace(/-/g, '_'); }
  function pronto(url) { return typeof url === 'string' && /^(https?:\/\/|\/)/.test(url); }
  function motion() { return !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function track(name, params, meta) {
    var p = { quiz: C.QUIZ, quiz_name: C.QUIZ_NAME };
    for (var k in (params || {})) p[k] = params[k];
    if (T) return T.track(name, p, meta);
    return '';
  }
  function perMeta(extra) { var p = { quiz_name: C.QUIZ_NAME, quiz: C.QUIZ }; for (var k in extra) p[k] = extra[k]; return p; }

  /* ---------- blocchi del profilo (risultato e pagine profilo) ---------- */
  function paragrafi(P) {
    var ps = P.testo.map(function (t) { return h('p', { text: t }); });
    ps.push(h('p', { text: 'Il tuo audio si chiama «' + P.audio_titolo + '». ' + P.testo_audio }));
    return h('div', { 'class': 'qd-testo' }, ps);
  }

  function blocco_passo(P, letter) {
    var a = h('a', { 'class': 'qd-btn', href: P.passo.url, text: P.passo.pulsante });
    a.addEventListener('click', function () {
      track('cta_click', { destination: P.passo.destinazione, profile: breve(letter), transport_type: 'beacon' });
    });
    return h('section', { 'class': 'qd-passo', 'aria-labelledby': 'qd-passo-t' }, [
      h('h2', { id: 'qd-passo-t', text: 'Il passo successivo' }),
      h('p', { text: P.passo.testo.charAt(0).toUpperCase() + P.passo.testo.slice(1) }),
      a
    ]);
  }

  function fmt(s) {
    if (!isFinite(s)) return '--:--';
    s = Math.floor(s); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function lettore(P) {
    var box = h('section', { 'class': 'qd-audio', 'aria-labelledby': 'qd-audio-t' });
    box.appendChild(h('p', { 'class': 'qd-audio-eti', text: 'Audio guidato' }));
    box.appendChild(h('h2', { id: 'qd-audio-t', text: P.audio_titolo }));
    if (!pronto(P.audio_url)) {
      var off = h('button', { 'class': 'qd-play', type: 'button', disabled: 'disabled', 'aria-label': 'Audio non ancora disponibile', html: SVG_PLAY });
      box.appendChild(h('div', { 'class': 'qd-player' }, [off, h('p', { 'class': 'qd-audio-nota', text: 'Audio in arrivo.' })]));
      return box;
    }
    var audio = null;
    var play = h('button', { 'class': 'qd-play', type: 'button', 'data-stato': 'pausa', 'aria-label': 'Ascolta «' + P.audio_titolo + '»', html: SVG_PLAY });
    var seek = h('input', { 'class': 'qd-seek', type: 'range', min: '0', max: '100', value: '0', step: '0.1', 'aria-label': 'Posizione nell\'audio' });
    var cur = h('span', { text: '0:00' }), dur = h('span', { text: '--:--' });
    function ensure() {
      if (audio) return audio;
      audio = new Audio(P.audio_url); audio.preload = 'metadata';
      audio.addEventListener('loadedmetadata', function () { dur.textContent = fmt(audio.duration); });
      audio.addEventListener('timeupdate', function () {
        if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
        cur.textContent = fmt(audio.currentTime);
      });
      audio.addEventListener('ended', function () { play.setAttribute('data-stato', 'pausa'); play.setAttribute('aria-label', 'Ascolta «' + P.audio_titolo + '»'); seek.value = 0; cur.textContent = '0:00'; });
      return audio;
    }
    play.addEventListener('click', function () {
      var a = ensure();
      if (a.paused) { a.play(); play.setAttribute('data-stato', 'play'); play.setAttribute('aria-label', 'Pausa'); }
      else { a.pause(); play.setAttribute('data-stato', 'pausa'); play.setAttribute('aria-label', 'Ascolta «' + P.audio_titolo + '»'); }
    });
    seek.addEventListener('input', function () { var a = ensure(); if (a.duration) a.currentTime = (seek.value / 100) * a.duration; });
    box.appendChild(h('div', { 'class': 'qd-player' }, [play, h('div', { 'class': 'qd-player-corpo' }, [seek, h('div', { 'class': 'qd-tempi' }, [cur, dur])])]));
    return box;
  }

  // opts: titolo ('h1'|'h2'), kicker, secondo (lettera|null), audio (bool), messaggio (nodo|null)
  function renderProfilo(dest, letter, opts) {
    var P = C.PROFILI[letter]; opts = opts || {};
    dest.replaceChildren();
    dest.appendChild(h('p', { 'class': 'qd-profilo-kicker', text: opts.kicker || 'Il tuo profilo' }));
    var nome = h(opts.titolo || 'h2', { 'class': 'qd-profilo-nome', tabindex: '-1', text: P.nome });
    dest.appendChild(nome);
    dest.appendChild(h('p', { 'class': 'qd-profilo-frase', text: P.frase }));
    if (opts.secondo) dest.appendChild(h('p', { 'class': 'qd-secondo', text: 'Hai anche diversi tratti di ' + C.PROFILI[opts.secondo].nome }));
    dest.appendChild(paragrafi(P));
    if (opts.messaggio) dest.appendChild(opts.messaggio);
    if (opts.audio) dest.appendChild(lettore(P));
    dest.appendChild(h('p', { 'class': 'qd-sicurezza', text: C.RIGA_SICUREZZA }));
    dest.appendChild(blocco_passo(P, letter));
    return nome;
  }

  /* ---------- pagina profilo ---------- */
  function initProfilo(dest) {
    var m = location.pathname.match(/\/quizdonna\/profilo\/([^\/]+)\/?/), slug = m ? m[1] : '', letter = null;
    Object.keys(C.PROFILI).forEach(function (l) { if (C.PROFILI[l].slug === slug) letter = l; });
    if (!letter) {
      dest.replaceChildren(h('h1', { 'class': 'qd-profilo-nome', text: 'Profilo non trovato' }),
        h('p', {}, [h('a', { href: '/quizdonna/', text: 'Torna al quiz' })]));
      return;
    }
    document.title = C.PROFILI[letter].nome + ' | ' + C.TITOLO + ' | Cristian Lecca';
    renderProfilo(dest, letter, { titolo: 'h1', kicker: C.TITOLO, audio: true });
  }

  /* ---------- quiz ---------- */
  function initQuiz(app) {
    var intro = $('qd-intro-box'), quiz = $('qd-quiz'), form = $('qd-form-box'), ris = $('qd-risultato');
    var domEl = $('qd-dom'), listaEl = $('qd-risposte'), back = $('qd-indietro');
    var lab = $('qd-prog-label'), pct = $('qd-prog-pct'), fill = $('qd-fill'), track_ = $('qd-track');
    var risposte = new Array(TOTALE); // lettere
    var scelte = new Array(TOTALE);   // indice della risposta mostrata (per evidenziare)
    var corrente = 0, progressInviato = false, completoInviato = false, attesa = false, esito = null, payload = null, leadInviato = false;

    function aggiornaProgress(n) {
      var step = Math.min(n, TOTALE);
      lab.textContent = (n < TOTALE ? n + 1 : TOTALE) + '/' + TOTALE;
      var p = Math.round((n / TOTALE) * 100);
      fill.style.width = p + '%'; pct.textContent = p + '%';
      track_.setAttribute('aria-valuenow', String(step));
    }

    function mostra(i) {
      corrente = i;
      var d = C.DOMANDE[i];
      domEl.textContent = d.t;
      listaEl.replaceChildren();
      d.r.forEach(function (r, k) {
        var b = h('button', { type: 'button', 'class': 'qd-risposta', 'aria-pressed': scelte[i] === k ? 'true' : 'false', text: r.t });
        b.addEventListener('click', function () { scegli(i, k, b); });
        listaEl.appendChild(h('li', {}, [b]));
      });
      aggiornaProgress(i);
      back.hidden = i === 0;
      domEl.focus({ preventScroll: true });
      quiz.scrollIntoView({ behavior: motion() ? 'smooth' : 'auto', block: 'start' });
    }

    function scegli(i, k, btn) {
      if (attesa) return;
      attesa = true;
      risposte[i] = C.DOMANDE[i].r[k].p; scelte[i] = k;
      Array.prototype.forEach.call(listaEl.querySelectorAll('.qd-risposta'), function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      setTimeout(function () {
        attesa = false;
        if (i + 1 < TOTALE) {
          mostra(i + 1);
          if (!progressInviato && i + 2 === MID_STEP) { progressInviato = true; track('quiz_progress', { step: MID_STEP }); }
        } else finito();
      }, 260);
    }

    function finito() {
      esito = L.calcola(risposte, C);
      aggiornaProgress(TOTALE);
      if (!completoInviato) {
        completoInviato = true;
        track('quiz_complete', { profile: breve(esito.profilo) }, { custom: 'QuizComplete', params: perMeta({ profile: breve(esito.profilo) }) });
      }
      quiz.hidden = true; form.hidden = false;
      var t = $('qd-form-titolo'); t.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: motion() ? 'smooth' : 'auto' });
    }

    back.addEventListener('click', function () { if (corrente > 0 && !attesa) mostra(corrente - 1); });

    $('qd-inizia').addEventListener('click', function () {
      intro.hidden = true; quiz.hidden = false;
      try {
        if (!sessionStorage.getItem('cl_quizdonna_start')) { sessionStorage.setItem('cl_quizdonna_start', '1'); track('quiz_start'); }
      } catch (e) { track('quiz_start'); }
      mostra(0);
    });

    /* ----- modulo e invio al webhook n8n ----- */
    function leggiCookie(n) {
      try { var p = ('; ' + document.cookie).split('; ' + n + '='); return p.length === 2 ? p.pop().split(';').shift() : ''; } catch (e) { return ''; }
    }
    function nuovoId() {
      try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
      return 'ev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 12);
    }
    function errore(msg) { var e = $('qd-form-err'); e.textContent = msg; e.hidden = false; e.focus && e.setAttribute('tabindex', '-1'); }

    function invia(pl) {
      if (!pronto(C.N8N_WEBHOOK_URL)) return Promise.reject(new Error('webhook non configurato'));
      return fetch(C.N8N_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(pl) })
        .then(function (res) {
          if (!res.ok) throw new Error('http ' + res.status);
          return res.json().catch(function () { return {}; });
        })
        .then(function (data) { if (data && data.success === false) throw new Error('rifiutato'); });
    }

    function leadOk(pl) {
      if (leadInviato) return; leadInviato = true;
      if (T && T.ricordaUtenteMeta) T.ricordaUtenteMeta(pl.em_sha256);
      if (typeof fbq === 'function') {
        fbq('track', 'Lead', { content_name: C.TITOLO, content_category: pl.profilo_slug }, { eventID: pl.event_id });
      }
      track('generate_lead', { method: 'quiz', profile: breve(pl.profilo) });
    }

    function messaggioOk() { return h('p', { 'class': 'qd-email-ok', role: 'status', text: C.MESSAGGIO_EMAIL }); }
    function messaggioKo(pl) {
      var rip = h('button', { type: 'button', 'class': 'qd-link-btn', text: 'Riprova a inviare l\'email' });
      var box = h('div', { 'class': 'qd-email-ko', role: 'status' }, [
        h('p', { text: 'Non sono riuscito a mandarti l\'email in questo momento. Il tuo profilo è qui sotto: riprova tra poco.' }), rip]);
      rip.addEventListener('click', function () {
        rip.disabled = true; rip.textContent = 'Invio in corso…';
        invia(pl).then(function () { leadOk(pl); box.replaceWith(messaggioOk()); })
          .catch(function () { rip.disabled = false; rip.textContent = 'Riprova a inviare l\'email'; });
      });
      return box;
    }

    function mostraRisultato(msg) {
      form.hidden = true; ris.hidden = false;
      var nome = renderProfilo(ris, esito.profilo, { titolo: 'h2', secondo: esito.secondo, messaggio: msg });
      nome.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: motion() ? 'smooth' : 'auto' });
    }

    $('qd-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var errEl = $('qd-form-err'); errEl.hidden = true;
      var nome = $('qd-nome').value.trim(), email = $('qd-email').value.trim().toLowerCase();
      if (!nome) { errore('Scrivi il tuo nome.'); $('qd-nome').focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { errore('Controlla l\'email: sembra incompleta.'); $('qd-email').focus(); return; }
      if (!$('qd-privacy').checked) { errore('Per continuare serve spuntare la casella dell\'informativa privacy.'); $('qd-privacy').focus(); return; }

      var btn = $('qd-invia'); btn.disabled = true; btn.textContent = 'Invio in corso…';
      var q = new URLSearchParams(location.search), eventId = nuovoId();
      Promise.resolve(T && T.hashEmail ? T.hashEmail(email) : '').then(function (hash) {
        payload = {
          quiz: C.QUIZ, nome: nome, email: email,
          consent_privacy: true, consent_marketing: $('qd-marketing').checked,
          risposte: risposte.map(function (l, i) { return { domanda: i + 1, profilo: l }; }),
          punteggi: esito.punteggi, profilo: esito.profilo, profilo_slug: C.PROFILI[esito.profilo].slug,
          secondo_profilo: esito.secondo,
          utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '',
          utm_campaign: q.get('utm_campaign') || '', utm_content: q.get('utm_content') || '',
          pagina: location.pathname, data_ora: new Date().toISOString(),
          // Come nel Quiz del Coraggio: per la Conversions API (deduplica con il Pixel) e stato dei cookie.
          website: $('qd-sito').value,
          event_id: eventId, em_sha256: hash, external_id: hash,
          consent_statistics: !!(window.CLConsent && CLConsent.statistics()),
          consent_marketing_cookie: !!(window.CLConsent && CLConsent.marketing()),
          consent_timestamp: window.CLConsent ? CLConsent.timestamp() : null
        };
        if (window.CLConsent && CLConsent.marketing()) {
          payload.fbp = leggiCookie('_fbp'); payload.fbc = leggiCookie('_fbc');
          payload.client_user_agent = navigator.userAgent;
          payload.event_source_url = location.origin + location.pathname;
        }
        var pl = payload;
        return invia(pl).then(function () { leadOk(pl); mostraRisultato(messaggioOk()); },
          function () { mostraRisultato(messaggioKo(pl)); });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var q = $('qd-app'), p = $('qd-profilo');
    if (q) initQuiz(q);
    if (p) initProfilo(p);
  });
})();

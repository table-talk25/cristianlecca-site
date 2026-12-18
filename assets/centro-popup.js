/* Pop-up del mini-corso «Oltre la Legge dell'Attrazione»: compare dopo 2 secondi, una sola
   volta per sessione. Nessun form: il pulsante porta alla pagina del mini-corso su
   ipnosiapplicata.it. Incluso in home e /quiz/. (Prima qui c'era il pop-up «Torna al Centro»,
   che resta disponibile su /centro/.) */
(function () {
  var KEY = 'minicorso_popup_visto';
  var DELAY = 2000;
  var URL = 'https://ipnosiapplicata.it/oltre-la-legge-dellattrazione/';
  var CTA_LABEL = 'Scopri il mini-corso';

  function seen() {
    try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
  }
  // Stessa funzione comune di /assets/tracking.js quando la pagina la carica.
  function track(name, params) {
    if (window.CLTracking) return window.CLTracking.track(name, params);
    try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {}
  }

  var css = '' +
    '.cp-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,10,11,.72);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:0;transition:opacity .3s ease}' +
    '.cp-overlay.cp-open{opacity:1}' +
    '.cp-dialog{position:relative;width:100%;max-width:640px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow-y:auto;overscroll-behavior:contain;border-radius:24px;border:1px solid #3d4944;background:#101416;box-shadow:0 25px 60px -12px rgba(0,0,0,.6);transform:translateY(16px) scale(.98);transition:transform .3s ease;font-family:Inter,sans-serif;color:#F5F7FA}' +
    '.cp-open .cp-dialog{transform:none}.cp-dialog:focus{outline:none}' +
    '.cp-hero{padding:48px 32px 32px;text-align:center;background:radial-gradient(circle at 50% 20%,rgba(73,199,165,.08) 0%,rgba(16,20,22,1) 70%)}' +
    '.cp-badge{display:inline-block;padding:4px 12px;border-radius:9999px;border:1px solid rgba(73,199,165,.2);background:rgba(73,199,165,.1);color:#49C7A5;font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}' +
    '.cp-text{margin:16px auto 0;max-width:500px;font-size:17px;line-height:1.6;color:#bccac3}' +
    '.cp-meta{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;margin:16px 0 0;font-size:12px;font-weight:600;color:#bccac3}' +
    '.cp-dot{width:4px;height:4px;border-radius:50%;background:#3d4944}' +
    '.cp-close{position:absolute;top:12px;right:12px;z-index:1;display:flex;align-items:center;justify-content:center;width:40px;height:40px;border:0;border-radius:50%;background:rgba(245,247,250,.06);color:#bccac3;font-size:24px;line-height:1;cursor:pointer}' +
    '.cp-close:hover{background:rgba(245,247,250,.12);color:#F5F7FA}' +
    '.cp-title{margin:20px 0 0;font-family:Manrope,sans-serif;font-weight:800;font-size:38px;line-height:1.12;letter-spacing:-.02em;color:#F5F7FA}' +
    '.cp-title span{background:linear-gradient(135deg,#49C7A5,#3A63FF);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}' +
    '.cp-btn{display:inline-block;margin-top:28px;padding:16px 32px;border:0;border-radius:12px;background:#3A63FF;color:#fff;font-family:Inter,sans-serif;font-size:15px;font-weight:600;text-decoration:none;cursor:pointer;transition:filter .2s ease,transform .1s ease}' +
    '.cp-btn:hover{filter:brightness(1.1);color:#fff}.cp-btn:active{transform:scale(.97)}' +
    '.cp-list{margin:0;padding:28px 32px 32px;list-style:none;background:#191c1e;display:flex;flex-direction:column;gap:20px;text-align:left}' +
    '.cp-list li{display:flex;gap:14px;align-items:flex-start;font-size:15px;line-height:1.55;color:#bccac3}' +
    '.cp-list b{color:#F5F7FA;font-weight:600}' +
    '.cp-check{flex:0 0 auto;width:22px;height:22px;margin-top:1px;border-radius:50%;background:rgba(73,199,165,.15);color:#49C7A5;display:flex;align-items:center;justify-content:center}' +
    '.cp-check svg{width:13px;height:13px}' +
    '.cp-btn:focus-visible,.cp-close:focus-visible{outline:2px solid #49C7A5;outline-offset:3px}' +
    '@media (max-width:560px){.cp-list{padding:24px 20px 28px}.cp-hero{padding:44px 20px 28px}.cp-title{font-size:30px}.cp-text{font-size:15px}.cp-btn{display:block}}' +
    '@media (prefers-reduced-motion:reduce){.cp-overlay,.cp-dialog{transition:none}}';

  var CK = '<span class="cp-check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>';

  var html = '' +
    '<div class="cp-dialog" role="dialog" aria-modal="true" aria-labelledby="cp-title" tabindex="-1">' +
      '<button type="button" class="cp-close" aria-label="Chiudi">&times;</button>' +
      '<div class="cp-hero">' +
        '<span class="cp-badge">Mini-corso &middot; 5 lezioni</span>' +
        '<h2 class="cp-title" id="cp-title">Oltre la Legge <span>dell\'Attrazione</span></h2>' +
        '<p class="cp-text">Cosa succede davvero nella tua testa quando «manifesti», e come trasformarlo in azione.</p>' +
        '<a class="cp-btn cp-go" href="' + URL + '">' + CTA_LABEL + '</a>' +
      '</div>' +
      '<ul class="cp-list">' +
        '<li>' + CK + '<span><b>5 lezioni video con slide</b> (circa 54 minuti in totale), divise per argomento così puoi rivederle quando vuoi</span></li>' +
        '<li>' + CK + '<span><b>«Il Diario del Filtro»</b>, workbook di 17 pagine in PDF su fondo bianco pronto da stampare: schede pratiche, mini-quiz, diario serale e calendario dei 60 giorni</span></li>' +
        '<li>' + CK + '<span><b>Audio Ipnotico Serale (12 minuti)</b>, una traccia audio ipnotica da ascoltare la sera in cuffia: ti aiuta ad abbassare il rumore mentale di fine giornata e a fissare a livello profondo il nuovo filtro mentale, senza sforzo e senza lotta</span></li>' +
      '</ul>' +
    '</div>';

  function open() {
    if (seen() || document.querySelector('.cp-overlay')) return;
    markSeen();

    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var overlay = document.createElement('div');
    overlay.className = 'cp-overlay';
    overlay.innerHTML = html;
    document.body.appendChild(overlay);

    var dialog = overlay.querySelector('.cp-dialog');
    var lastFocus = document.activeElement;
    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function close() {
      document.removeEventListener('keydown', onKey);
      overlay.classList.remove('cp-open');
      document.body.style.overflow = prevOverflow;
      setTimeout(function () { overlay.remove(); }, 300);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key === 'Tab') {
        var f = dialog.querySelectorAll('a[href], button');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }

    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    overlay.querySelector('.cp-close').addEventListener('click', close);
    // Stesso evento dei pulsanti verso il mini-corso nelle pagine profilo del quiz.
    overlay.querySelector('.cp-go').addEventListener('click', function () {
      track('cta_click', { destination: 'mini_corso', source: 'popup', transport_type: 'beacon' });
    });

    document.addEventListener('keydown', onKey);
    requestAnimationFrame(function () { overlay.classList.add('cp-open'); });
    dialog.focus();
    track('minicorso_popup_view');
  }

  if (seen()) return;
  setTimeout(open, DELAY);
})();

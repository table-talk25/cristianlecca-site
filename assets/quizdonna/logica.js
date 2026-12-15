/* Che donna sei dopo i 35? — calcolo del profilo (nessun accesso al DOM, testabile con Node).
 *
 * calcola(risposte, cfg)
 *   risposte: array di 15 lettere (P/T/G/R), una per domanda, nell'ordine delle domande.
 *   Ritorna { punteggi, profilo, secondo } (secondo = lettera o null).
 *
 * Punteggio: 1 punto per risposta al suo profilo; vince chi ha piu' punti.
 * Pareggio: tra i profili pari vince quello scelto alla domanda 9; se la 9 indica un
 * altro profilo decide la 15, poi la 5; se ancora pari, il primo nell'ordine P, T, G, R.
 * Secondo profilo: il secondo per punteggio, solo se ha almeno SOGLIA_SECONDO_PROFILO punti
 * (stesso spareggio se piu' profili sono pari per il secondo posto).
 */
(function (root) {
  function scegli(candidati, risposte, cfg) {
    for (var i = 0; i < cfg.SPAREGGIO.length; i++) {
      var l = risposte[cfg.SPAREGGIO[i] - 1];
      if (candidati.indexOf(l) !== -1) return l;
    }
    for (var j = 0; j < cfg.ORDINE.length; j++) {
      if (candidati.indexOf(cfg.ORDINE[j]) !== -1) return cfg.ORDINE[j];
    }
    return candidati[0];
  }

  function calcola(risposte, cfg) {
    var punteggi = {};
    cfg.ORDINE.forEach(function (l) { punteggi[l] = 0; });
    risposte.forEach(function (l) { if (punteggi[l] !== undefined) punteggi[l]++; });

    function migliori(escluso) {
      var max = -1, pari = [];
      cfg.ORDINE.forEach(function (l) {
        if (l === escluso) return;
        if (punteggi[l] > max) { max = punteggi[l]; pari = [l]; }
        else if (punteggi[l] === max) pari.push(l);
      });
      return pari;
    }

    var profilo = scegli(migliori(null), risposte, cfg);
    var secondo = scegli(migliori(profilo), risposte, cfg);
    if (punteggi[secondo] < cfg.SOGLIA_SECONDO_PROFILO) secondo = null;
    return { punteggi: punteggi, profilo: profilo, secondo: secondo };
  }

  var api = { calcola: calcola };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QuizDonnaLogica = api;
})(typeof window !== 'undefined' ? window : this);

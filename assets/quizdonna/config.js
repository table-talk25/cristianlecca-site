/* Che donna sei dopo i 35? — CONFIGURAZIONE IN UN SOLO PUNTO.
 *
 * Tutto quello che puo' cambiare sta qui: nomi, frasi, testi dei profili, slug, URL degli
 * audio, pulsanti del passo successivo, domande e URL del webhook n8n. Le pagine
 * /quizdonna/ e /quizdonna/profilo/<slug>/ leggono solo questo file.
 *
 * DA_COMPILARE = valore ancora da inserire (gli audio li carica Ele).
 *  - N8N_WEBHOOK_URL: finche' e' DA_COMPILARE il quiz non invia nulla e mostra il profilo
 *    con il messaggio "riprova per l'email".
 *  - audio_url: finche' e' DA_COMPILARE il lettore sulla pagina profilo mostra "Audio in arrivo".
 *
 * Se cambi uno slug, rinomina anche la cartella quizdonna/profilo/<slug>/ (la pagina
 * riconosce il profilo dallo slug nell'URL) e aggiorna il <title> di quella pagina.
 * Le lettere P, T, G, R sono i profili e non compaiono mai sul sito.
 */
window.QUIZDONNA = {
  N8N_WEBHOOK_URL: 'DA_COMPILARE',
  QUIZ_NAME: 'quiz_donna',   // quiz_name negli eventi GA4/Meta (stesso schema del Quiz del Coraggio)
  QUIZ: 'donna',             // parametro quiz='donna' negli eventi e nel webhook
  TITOLO: 'Che donna sei dopo i 35?',
  ORDINE: ['P', 'T', 'G', 'R'],   // ordine di spareggio finale
  SPAREGGIO: [9, 15, 5],          // domande che decidono un pareggio, nell'ordine
  SOGLIA_SECONDO_PROFILO: 5,
  MESSAGGIO_EMAIL: "Ti ho mandato l'audio via email: controlla anche nello spam",
  RIGA_SICUREZZA: "Ascolta l'audio in un posto tranquillo, seduta o sdraiata, meglio con gli auricolari. Mai alla guida o mentre fai altro. Non sostituisce un percorso medico o psicologico.",

  PROFILI: {
    P: {
      slug: 'la-regista', nome: 'La Regista', frase: 'Quella che non è mai abbastanza',
      audio_titolo: 'Oltre la Perfezione', audio_url: 'DA_COMPILARE',
      testo: [
        'Sei una donna che fa le cose bene, spesso meglio di chi ti sta intorno. Gli standard alti ti hanno portata lontano. Il prezzo però lo conosci: una voce interna che trova sempre il dettaglio che manca, la fatica a delegare, la sensazione che fermarti sia tempo perso. Anche i traguardi durano poco: il tempo di spuntarli e c\'è già il prossimo.',
        'Quella voce non è tua nemica. Di solito è nata per proteggerti dal giudizio degli altri, criticandoti prima che lo facessero loro. Il lavoro non è zittirla, ma cambiarle mestiere: da giudice a consigliera.'
      ],
      testo_audio: 'Ti accompagna in un giardino dove quella voce può posare il suo libro di regole, e ti lascia un piccolo gesto da usare quando torna a farsi sentire.',
      passo: { testo: 'se vuoi capire da dove nasce il tuo schema, ne parliamo in una Sessione di Svolta. 45 minuti, online o nel mio studio a Moncalieri.', pulsante: 'Prenota la Sessione di Svolta', url: '/sessione-di-svolta/', destinazione: 'sessione_di_svolta' }
    },
    T: {
      slug: 'la-viaggiatrice', nome: 'La Viaggiatrice', frase: 'Quella che non si riconosce più',
      audio_titolo: 'La Bussola Interiore', audio_url: 'DA_COMPILARE',
      testo: [
        'Sei in un passaggio. Quello che fino a ieri ti definiva, il lavoro, i ruoli, le abitudini, non ti calza più come prima, e la forma nuova non si vede ancora. È una fase scomoda, perché la mente vorrebbe la mappa completa prima di muovere un passo. Da qui le domande che tornano: chi sono adesso, cosa voglio davvero.',
        'Non serve avere tutte le risposte. Serve ritrovare un criterio per scegliere il prossimo passo, uno alla volta, anche con un po\' di nebbia intorno.'
      ],
      testo_audio: 'Ti aiuta a lasciare sullo sfondo il rumore delle opinioni altrui e a riconoscere la direzione che senti tua. Alla fine ti lascia un gesto semplice, la mano sul cuore, per quando una scelta ti confonde.',
      passo: { testo: 'se vuoi mettere in fila le domande che ti stai facendo con qualcuno accanto, la Sessione di Svolta serve proprio a questo. 45 minuti, online o nel mio studio.', pulsante: 'Prenota la Sessione di Svolta', url: '/sessione-di-svolta/', destinazione: 'sessione_di_svolta' }
    },
    G: {
      slug: 'la-colonna', nome: 'La Colonna', frase: 'Quella stanca di essere forte',
      audio_titolo: 'Il Santuario della Guerriera Interiore', audio_url: 'DA_COMPILARE',
      testo: [
        'Hai retto molto, e a lungo. Lavoro, famiglia, imprevisti: sei quella che va avanti anche quando gli altri si fermano. Questa forza è vera. Ma adesso pesa: sei stanca in un modo che una notte di sonno non sistema, e a volte ti accorgi di essere diventata più dura di quanto vorresti.',
        'Quello che ti serve non è un\'altra strategia per resistere. È il permesso di fermarti senza sentirti in colpa, e di ricevere invece di dare sempre.'
      ],
      testo_audio: 'Non ti chiede di fare niente: ti accompagna a togliere, un pezzo alla volta, l\'armatura che porti tutto il giorno.',
      passo: { testo: 'se la stanchezza si fa sentire soprattutto la sera e la notte, il Reset Notturno è un percorso di 7 sere da fare prima di dormire.', pulsante: 'Scopri il Reset Notturno', url: '/reset-notturno/', destinazione: 'reset_notturno' }
    },
    R: {
      slug: 'la-giocoliera', nome: 'La Giocoliera', frase: 'Quella che tiene tutto in testa',
      audio_titolo: 'Il Centro del Ciclone', audio_url: 'DA_COMPILARE',
      testo: [
        'Da fuori tutto funziona: lavoro, casa, famiglia, impegni. Li tieni in aria tutti, e lo fai bene. Ma l\'equilibrio regge solo finché corri, e la persona che resta sempre in fondo alla lista sei tu. La mente non stacca mai: anche nei momenti liberi pensa a cosa c\'è da fare dopo.',
        'Il punto non è aggiungere un\'altra cosa da gestire, come «prendersi cura di sé» diventato un dovere. È ritrovare un punto fermo da cui scegliere a cosa dare energia, senza sentirti in colpa quando scegli te.'
      ],
      testo_audio: 'Ti porta dal rumore della giornata verso un punto di quiete che resta stabile anche quando intorno gira tutto. Alla fine ti lascia un gesto, la mano appena sotto lo sterno, per quando la giornata accelera.',
      // Pagina "Svuota la Mente, 21 serate" (la scheda dei Quaderni con il quaderno da 21 sere).
      passo: { testo: 'se vuoi un posto dove chiudere la giornata con la testa più leggera, il quaderno Svuota la Mente ti accompagna per 21 sere.', pulsante: 'Scopri Svuota la Mente', url: '/quaderni/svuota-la-mente-21-serate/', destinazione: 'quaderni' }
    }
  },

  // Le risposte sono nell'ordine in cui vanno mostrate. p = profilo a cui contano (mai mostrato).
  DOMANDE: [
    { t: 'Quale pensiero ti accompagna più spesso a fine giornata?', r: [
      { t: '«È davvero questa la vita che voglio?»', p: 'T' },
      { t: 'Il desiderio di un momento di silenzio solo per me.', p: 'R' },
      { t: 'La lista di quello che non ho finito o che potevo fare meglio.', p: 'P' },
      { t: 'Un senso di sfinimento, come se avessi lottato tutto il giorno.', p: 'G' } ] },
    { t: 'Se dovessi descrivere la tua energia di adesso con una parola?', r: [
      { t: 'Svuotata.', p: 'G' }, { t: 'Tesa.', p: 'P' }, { t: 'Dispersa.', p: 'R' }, { t: 'Incerta.', p: 'T' } ] },
    { t: 'Davanti a una nuova sfida di lavoro, la tua prima reazione è:', r: [
      { t: '«Come la incastro senza togliere tempo a tutto il resto?»', p: 'R' },
      { t: '«È davvero questa la direzione giusta per me adesso?»', p: 'T' },
      { t: '«Un\'altra montagna da scalare… spero di avere le forze.»', p: 'G' },
      { t: '«Devo dimostrare di essere la migliore, non posso sbagliare.»', p: 'P' } ] },
    { t: 'Cosa sacrifichi per primo quando hai troppi impegni?', r: [
      { t: 'Le pause: fermarmi mi sembra tempo perso.', p: 'P' },
      { t: 'Il sonno. Devo solo andare avanti.', p: 'G' },
      { t: 'Le mie passioni. Non so nemmeno più quali siano.', p: 'T' },
      { t: 'Il tempo per me: viene sempre dopo quello degli altri.', p: 'R' } ] },
    { t: 'Qual è la tua paura più grande in questo momento?', r: [
      { t: 'Scegliere la strada sbagliata e pentirmene.', p: 'T' },
      { t: 'Fallire, o non essere all\'altezza delle aspettative, mie e degli altri.', p: 'P' },
      { t: 'Perdermi nella frenesia di ogni giorno.', p: 'R' },
      { t: 'Non avere più l\'energia per affrontare le difficoltà.', p: 'G' } ] },
    { t: 'Quando pensi al tuo corpo, cosa provi?', r: [
      { t: 'Lo trascuro: arriva sempre dopo tutto il resto.', p: 'R' },
      { t: 'Stanchezza: lo sento appesantito da tutto quello che ha portato.', p: 'G' },
      { t: 'Critica: noto ogni difetto e vorrei che fosse diverso.', p: 'P' },
      { t: 'Estraneità: sta cambiando e non lo riconosco più.', p: 'T' } ] },
    { t: 'Come reagisci a una critica?', r: [
      { t: 'Mi indurisce: è un\'altra cicatrice sull\'armatura.', p: 'G' },
      { t: 'Mi fa dubitare ancora di più delle mie scelte.', p: 'T' },
      { t: 'Cerco di lasciarla scivolare, ma mi toglie l\'equilibrio.', p: 'R' },
      { t: 'La prendo sul personale e ci penso per giorni.', p: 'P' } ] },
    { t: 'Cosa cerchi in un percorso di crescita personale?', r: [
      { t: 'Strumenti per lavorare bene senza l\'ansia di sbagliare.', p: 'P' },
      { t: 'Un modo per far stare insieme lavoro, famiglia e me stessa.', p: 'R' },
      { t: 'Un modo per recuperare le forze, davvero e non per un giorno.', p: 'G' },
      { t: 'Chiarezza su chi sono e su cosa voglio fare.', p: 'T' } ] },
    { t: 'Quale frase senti più tua?', r: [
      { t: '«Ho bisogno di respirare.»', p: 'R' },
      { t: '«Fatto bene non è abbastanza.»', p: 'P' },
      { t: '«Chi sono diventata?»', p: 'T' },
      { t: '«Non ne posso più.»', p: 'G' } ] },
    { t: 'Se avessi una bacchetta magica, cosa chiederesti oggi?', r: [
      { t: 'Un anno di riposo per recuperare le energie.', p: 'G' },
      { t: 'Giornate in cui ci sia spazio anche per me.', p: 'R' },
      { t: 'Una mappa chiara della mia prossima tappa.', p: 'T' },
      { t: 'Fare tutto in modo impeccabile, senza stress.', p: 'P' } ] },
    { t: 'Come vanno le tue relazioni (partner, amici, famiglia)?', r: [
      { t: 'Stanno cambiando insieme a me, e a volte si crea distanza.', p: 'T' },
      { t: 'Spesso non ho l\'energia per coltivarle come vorrei.', p: 'G' },
      { t: 'Faccio fatica a delegare e a chiedere aiuto.', p: 'P' },
      { t: 'Ci sono per tutti, ma alla fine mi sento prosciugata.', p: 'R' } ] },
    { t: 'Quando guardi al tuo futuro, cosa vedi?', r: [
      { t: 'Obiettivi da raggiungere e standard da mantenere.', p: 'P' },
      { t: 'Nebbia, un punto interrogativo.', p: 'T' },
      { t: 'Una corsa continua: spero di trovare un ritmo che regga.', p: 'R' },
      { t: 'Una strada in salita che spero diventi più piana.', p: 'G' } ] },
    { t: 'La voce dentro la tua testa, il più delle volte, è…', r: [
      { t: 'Una lista di cose da fare che non finisce mai.', p: 'R' },
      { t: 'Un sospiro di stanchezza.', p: 'G' },
      { t: 'Un coro di voci confuse che si chiedono cosa fare.', p: 'T' },
      { t: 'Un giudice severo che elenca le mie mancanze.', p: 'P' } ] },
    { t: 'Cosa ti farebbe stare meglio adesso?', r: [
      { t: 'Dormire 12 ore di fila senza interruzioni.', p: 'G' },
      { t: 'Chiudere un progetto importante con un risultato eccellente.', p: 'P' },
      { t: 'Parlare con qualcuno che mi aiuti a fare chiarezza.', p: 'T' },
      { t: 'Un pomeriggio intero in cui nessuno ha bisogno di me.', p: 'R' } ] },
    { t: 'Oggi, per te, successo vuol dire soprattutto…', r: [
      { t: 'Capire e realizzare quello che voglio davvero.', p: 'T' },
      { t: 'Avere spazio per me senza sentirmi in colpa.', p: 'R' },
      { t: 'Sentirmi finalmente in pace, senza dover lottare.', p: 'G' },
      { t: 'Raggiungere l\'eccellenza in quello che faccio.', p: 'P' } ] }
  ]
};

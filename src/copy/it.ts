import type { Copy } from "./en";

export const it: Copy = {
  jobTitle: "Front-end engineer",
  headline: "Creo software pensando a chi lo usa.",
  role: "Front-end engineer in RD Station, dove rendo più semplice il lavoro quotidiano di altri sviluppatori. Prima ho lavorato alla piattaforma con cui i team di magazzino preparano e imballano gli ordini.",
  description:
    "Victor Moraes, front-end engineer, lavora con React, TypeScript e developer experience. Storie di progetti con mappe di dati aperti e software per le famiglie.",
  ui: {
    skip: "Vai al contenuto",
    mainMenu: "Principale",
    language: "Lingua",
    work: "Progetti",
    about: "Chi sono",
    contact: "Contatti",
    email: "Email",
    seeWork: "Guarda i miei progetti",
    otherProjects: "Altri progetti:",
    care: "A cosa tengo",
    readStory: "Leggi la storia",
    readStoryOf: "Leggi la storia di",
    career: "Dove ho lavorato",
    howIWork: "Come lavoro",
    facts: "Qualcosa in più su di me",
    breadcrumb: "Percorso",
    builtWith: "Realizzato con:",
    openSite: "Apri il sito",
    seeCode: "Guarda il codice",
    problem: "Il problema",
    decisions: "Cosa ho deciso, e perché",
    results: "Risultati",
    missing: "Cosa manca ancora",
    next: "Prossimo:",
    contactTitle: "Parliamone",
    contactText: "Hai in mente un progetto o una posizione? Scrivimi.",
    contactButton: "Mandami un'email",
    newTab: "si apre in una nuova scheda",
  },
  values: [
    { title: "Accessibilità", text: "Tastiera, contrasto e dimensione del testo fanno parte della prima versione." },
    { title: "Velocità", text: "Le pagine devono caricarsi bene sul telefono, quindi le misuro." },
    { title: "Developer experience", text: "Test, documentazione e strumenti che facilitano la modifica successiva." },
  ],
  about: {
    title: "Ciao, sono Victor.",
    description:
      "Victor Moraes è software engineer in RD Station. Dove ha lavorato, come lavora e cosa fa lontano dal computer.",
    intro: [
      "Sono un front-end engineer e vivo a San Paolo, in Brasile. Sono entrato nel mondo della tecnologia nel 2020, con un corso di programmazione, lavori da freelance e tante notti di studio.",
      "Da allora ho creato software per team legali, studenti, magazzini e, oggi, per altri sviluppatori. Quello che mi piace di più è sempre lo stesso: capire cosa complica la giornata di qualcuno e costruire qualcosa che aiuti.",
      "Prima della tecnologia ho giocato a calcio negli Stati Uniti, e gioco ancora oggi, come portiere. Suono anche il basso, disegno e pratico taekwondo e karate.",
    ],
    career: [
      {
        title: "Oggi: strumenti per sviluppatori",
        text: "In RD Station i miei utenti sono altri sviluppatori. Lavoro al portale interno, e a strumenti e documentazione che semplificano la loro giornata.",
      },
      {
        title: "Prima: software per magazzini",
        text: "In Daki ho lavorato poco più di due anni alla piattaforma per ricevere, preparare e imballare gli ordini. La provavo sul posto, nei centri di distribuzione e nei negozi.",
      },
      {
        title: "All'inizio: un po' di tutto",
        text: "Ho lavorato anche a software legale, piattaforme per l'istruzione e progetti per clienti, dal primo colloquio a front-end, back-end e messa online.",
      },
    ],
    howIWork: [
      { title: "Prima penso", text: "Analizzo il problema prima di iniziare a costruire." },
      { title: "Resto vicino a chi usa", text: "Cerco il modo più semplice perché una persona ottenga ciò che le serve." },
      { title: "Spiego con chiarezza", text: "Dico cosa non andava, cosa ho cambiato e perché." },
    ],
    facts: [
      { title: "Lingue", text: "Portoghese, italiano e inglese." },
      { title: "Formazione", text: "Corso post-laurea in Front End Engineering, FIAP." },
      { title: "All'estero", text: "Un anno di studi di ingegneria negli Stati Uniti e tre mesi vissuti in Italia." },
    ],
  },
  projects: {
    "waar-is-mijn-fiets": {
      name: "Waar Is Mijn Fiets?",
      summary: "Furti di biciclette e ciclomotori ad Amsterdam, quartiere per quartiere, dai dati aperti della polizia olandese.",
      imageAlt:
        "Mappa di Amsterdam con ogni quartiere colorato in base ai furti registrati, accanto a un campo di ricerca e al totale della città, 12.413.",
      siteNote: "",
      question: "Quante biciclette vengono rubate nel mio quartiere?",
      intro: "Una mappa dei furti di biciclette e ciclomotori registrati ad Amsterdam, in inglese e olandese.",
      problem: [
        "La polizia pubblica i dati sui furti di ogni quartiere, ma in una grande tabella con codici al posto dei nomi. Non risponde a una domanda semplice: e dove abito io?",
      ],
      decisions: [
        {
          title: "File statici, non un'API",
          text: "I dati cambiano una volta al mese, e il server gratuito una volta ha impiegato 13,5 s a svegliarsi.",
        },
        {
          title: "Nessun tasso per le aree molto piccole",
          text: "Sotto i 200 residenti, il tasso parla più dei visitatori che del rischio.",
        },
        {
          title: "Link al posto dei parcheggi sulla mappa",
          text: "I dati aperti sui parcheggi per biciclette non erano aggiornati. Un punto sbagliato potrebbe ingannare qualcuno.",
        },
      ],
      results: [
        { figure: "Da 70 a 88", text: "Punteggio di prestazioni Lighthouse della pagina della mappa, in un test locale da telefono." },
        { figure: "517", text: "quartieri, con dati mensili dal 2012." },
      ],
      limits: [
        "Contano solo i furti registrati, e la fonte unisce biciclette e ciclomotori.",
        "Non ho ancora provato il sito con un lettore di schermo né su un telefono fisico.",
      ],
    },
    "vehicle-theft-sao-paulo": {
      name: "Mappa dei furti di veicoli, San Paolo",
      summary: "Dove vengono denunciati furti e rapine di auto e moto, senza esporre nessun singolo caso.",
      imageAlt:
        "Mappa di San Paolo coperta da esagoni colorati in base al numero di denunce, accanto ai filtri per veicolo, tipo di reato e momento della giornata.",
      question: "Dove e quando vengono rubati i veicoli a San Paolo?",
      intro: "Una mappa delle denunce di furto e rapina di auto e moto in città, in portoghese.",
      siteNote:
        "Il server dei dati dorme quando nessuno visita il sito. Alla prima visita compare per circa un minuto una copia salvata della mappa.",
      problem: [
        "Amo le moto da quando ero bambino, ma la paura del furto mi ferma ogni volta che penso di comprarne una. Ho cercato i dati e ho creato la mappa che avrei voluto trovare.",
        "Lo Stato pubblica ogni denuncia in fogli di calcolo molto grandi. Lo stesso caso può comparire più di una volta, e i file contengono dettagli come targhe e numeri civici.",
      ],
      decisions: [
        {
          title: "Aree, non indirizzi",
          text: "Ogni denuncia cade in un esagono di circa 1 km. Esagoni più piccoli avrebbero nascosto il 32% delle denunce, contro l'1,8%.",
        },
        {
          title: "Mai meno di cinque",
          text: "Ogni numero sotto 5 appare come \"meno di 5\", così nessuno può riconoscere un singolo caso.",
        },
        {
          title: "Una tabella accanto alla mappa",
          text: "Tutto ciò che è sulla mappa è anche in una tabella, e la mappa funziona con la tastiera.",
        },
      ],
      results: [
        { figure: "100", text: "Punteggio di accessibilità Lighthouse su ogni pagina." },
        { figure: "837", text: "combinazioni di filtri calcolate in anticipo, così la mappa risponde in fretta." },
      ],
      limits: [
        "Molti furti non vengono mai denunciati, e i luoghi più frequentati hanno più denunce. Un numero alto non indica, da solo, un rischio maggiore.",
        "Per circa il 5% delle denunce lo Stato non rivela il luogo, quindi non possono comparire sulla mappa.",
      ],
    },
    seniorease: {
      name: "SeniorEase",
      summary: "La famiglia organizza le medicine di un parente anziano. Il telefono dell'anziano mostra solo cosa fare adesso.",
      imageAlt:
        "Due telefoni. Uno mostra a una persona anziana la medicina da prendere adesso, con un pulsante grande. L'altro mostra alla famiglia una dose che nessuno ha confermato.",
      question: "Ha preso la medicina oggi?",
      intro: "Un'app web che collega il telefono di una persona anziana alla famiglia che la aiuta, in portoghese brasiliano.",
      siteNote: "Usa un hosting gratuito, quindi la prima visita può richiedere circa un minuto.",
      problem: [
        "Le app di promemoria spesso si aspettano che sia l'anziano a creare un account e a configurare tutto. In molte famiglie qualcun altro organizza già le medicine, e non ha modo di sapere se una dose è stata presa.",
      ],
      decisions: [
        {
          title: "Configura la famiglia",
          text: "Un parente digita un codice monouso sul telefono dell'anziano. Per lui niente email, password o impostazioni.",
        },
        {
          title: "Una dose, un pulsante",
          text: "Ogni dose ha il suo pulsante con l'orario, così è difficile confermare quella sbagliata. Ogni conferma si può annullare.",
        },
        {
          title: "\"Non confermata\", mai \"non presa\"",
          text: "L'app non può sapere cosa succede lontano dallo schermo, quindi non finge di saperlo.",
        },
      ],
      results: [
        { figure: "100+", text: "test end-to-end con due telefoni simulati. Il sito si aggiorna solo quando passano." },
        { figure: "0", text: "account o password da ricordare per l'anziano." },
      ],
      limits: [
        "Non c'è ancora un allarme: la famiglia vede una dose saltata solo quando apre l'app.",
        "È nato come progetto del mio corso post-laurea e deve ancora essere provato con famiglie reali. Non è un dispositivo medico.",
      ],
    },
  },
};

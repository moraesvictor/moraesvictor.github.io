import type { Copy } from "./en";

export const nl: Copy = {
  jobTitle: "Front-end engineer",
  headline: "Ik bouw software voor de mensen die ermee werken.",
  role: "Front-end engineer bij RD Station, waar ik het dagelijks werk van andere ontwikkelaars eenvoudiger maak. Daarvoor werkte ik aan het platform waarmee magazijnteams bestellingen verzamelen en inpakken.",
  description:
    "Victor Moraes is front-end engineer en werkt met React, TypeScript en developer experience. Verhalen achter kaarten met open data en software voor families.",
  ui: {
    skip: "Naar de inhoud",
    mainMenu: "Hoofdmenu",
    language: "Taal",
    work: "Werk",
    about: "Over mij",
    contact: "Contact",
    email: "E-mail",
    seeWork: "Bekijk mijn werk",
    otherProjects: "Andere projecten:",
    care: "Wat ik belangrijk vind",
    readStory: "Lees het verhaal",
    readStoryOf: "Lees het verhaal van",
    career: "Waar ik heb gewerkt",
    howIWork: "Hoe ik werk",
    facts: "Nog iets meer over mij",
    breadcrumb: "Kruimelpad",
    builtWith: "Gemaakt met:",
    openSite: "Open de site",
    seeCode: "Bekijk de code",
    problem: "Het probleem",
    decisions: "Wat ik koos, en waarom",
    results: "Resultaten",
    missing: "Wat er nog ontbreekt",
    next: "Volgende:",
    contactTitle: "Neem contact op",
    contactText: "Heb je een project of een functie in gedachten? Schrijf me gerust, het liefst in het Engels.",
    contactButton: "Stuur me een e-mail",
    newTab: "opent in een nieuw tabblad",
  },
  values: [
    { title: "Toegankelijkheid", text: "Toetsenbord, contrast en tekstgrootte horen bij de eerste versie." },
    { title: "Snelheid", text: "Pagina's moeten goed laden op een telefoon, dus ik meet dat." },
    { title: "Developer experience", text: "Tests, documentatie en tools die de volgende wijziging makkelijker maken." },
  ],
  about: {
    title: "Hoi, ik ben Victor.",
    description:
      "Victor Moraes is software engineer bij RD Station. Waar hij heeft gewerkt, hoe hij werkt en wat hij doet als de computer uit is.",
    intro: [
      "Ik ben front-end engineer en woon in São Paulo, Brazilië. In 2020 begon ik in de techniek, met een programmeeropleiding, freelancewerk en heel wat avonden studeren.",
      "Sindsdien heb ik software gebouwd voor juridische teams, studenten, magazijnen en nu voor andere ontwikkelaars. Wat ik het leukst vind, is steeds hetzelfde: begrijpen wat iemands dag lastig maakt en iets bouwen dat helpt.",
      "Vóór de techniek voetbalde ik in de Verenigde Staten, en ik speel nog steeds, als keeper. Ook speel ik basgitaar, teken ik en doe ik aan taekwondo en karate.",
    ],
    career: [
      {
        title: "Nu: tools voor ontwikkelaars",
        text: "Bij RD Station zijn mijn gebruikers andere ontwikkelaars. Ik werk aan het interne portaal, en aan tools en documentatie die hun dag eenvoudiger maken.",
      },
      {
        title: "Daarvoor: software voor magazijnen",
        text: "Bij Daki werkte ik ruim twee jaar aan het platform om bestellingen te ontvangen, te verzamelen en in te pakken. Ik testte het ter plekke, in distributiecentra en winkels.",
      },
      {
        title: "Eerder: van alles wat",
        text: "Ik werkte ook aan juridische software, onderwijsplatforms en klantprojecten, van het eerste gesprek tot front-end, back-end en livegang.",
      },
    ],
    howIWork: [
      { title: "Eerst nadenken", text: "Ik analyseer het probleem voordat ik begin te bouwen." },
      { title: "Dicht bij de gebruiker", text: "Ik zoek de eenvoudigste manier waarop iemand krijgt wat nodig is." },
      { title: "Helder uitleggen", text: "Ik vertel wat er mis was, wat ik heb veranderd en waarom." },
    ],
    facts: [
      { title: "Talen", text: "Portugees, Italiaans en Engels." },
      { title: "Opleiding", text: "Vervolgopleiding Front End Engineering na de bachelor, FIAP." },
      { title: "In het buitenland", text: "Een jaar techniek gestudeerd in de Verenigde Staten en drie maanden in Italië gewoond." },
    ],
  },
  projects: {
    "waar-is-mijn-fiets": {
      name: "Waar Is Mijn Fiets?",
      summary: "Diefstal van fietsen en brommers in Amsterdam, buurt voor buurt, met open data van de politie.",
      imageAlt:
        "Kaart van Amsterdam waarop elke buurt is gekleurd naar het aantal geregistreerde diefstallen, naast een zoekveld en het totaal van de stad, 12.413.",
      siteNote: "",
      question: "Hoeveel fietsen worden er in mijn buurt gestolen?",
      intro: "Een kaart van geregistreerde diefstallen van fietsen en brommers in Amsterdam, in het Engels en Nederlands.",
      problem: [
        "De politie publiceert diefstalcijfers voor elke buurt, maar in een grote tabel met codes in plaats van namen. Die geeft geen antwoord op een eenvoudige vraag: hoe zit het waar ik woon?",
      ],
      decisions: [
        {
          title: "Statische bestanden, geen live API",
          text: "De gegevens veranderen één keer per maand, en de gratis server had ooit 13,5 s nodig om wakker te worden.",
        },
        {
          title: "Geen cijfer per inwoner voor heel kleine buurten",
          text: "Onder de 200 inwoners zegt dat cijfer meer over bezoekers dan over het risico.",
        },
        {
          title: "Links in plaats van fietsenstallingen op de kaart",
          text: "De open data over fietsenstallingen was verouderd. Een verkeerde plek op de kaart kan iemand misleiden.",
        },
      ],
      results: [
        { figure: "70 tot 88", text: "Prestatiescore van de kaartpagina in Lighthouse, in een lokale mobiele test." },
        { figure: "517", text: "buurten, met maandcijfers sinds 2012." },
      ],
      limits: [
        "Alleen geregistreerde diefstallen tellen mee, en de bron voegt fietsen en brommers samen.",
        "Ik heb de site nog niet getest met een schermlezer of op een echte telefoon.",
      ],
    },
    "vehicle-theft-sao-paulo": {
      name: "Kaart van voertuigdiefstal, São Paulo",
      summary: "Waar diefstal en beroving van auto's en motoren worden gemeld, zonder één zaak herkenbaar te maken.",
      imageAlt:
        "Kaart van São Paulo met zeshoeken, gekleurd naar het aantal meldingen, naast filters voor voertuig, soort misdrijf en dagdeel.",
      question: "Waar en wanneer worden voertuigen gestolen in São Paulo?",
      intro: "Een kaart van gemelde diefstallen en berovingen van auto's en motoren in de stad, in het Portugees.",
      siteNote:
        "De dataserver slaapt als niemand de site bezoekt. Bij het eerste bezoek zie je ongeveer een minuut lang een opgeslagen versie van de kaart.",
      problem: [
        "Ik ben al sinds mijn jeugd gek op motoren, maar de angst voor diefstal houdt me steeds tegen om er een te kopen. Ik zocht de cijfers op en maakte de kaart die ik zelf had willen vinden.",
        "De deelstaat publiceert elke melding in zeer grote spreadsheets. Dezelfde zaak kan er meerdere keren in staan, en de bestanden bevatten details zoals kentekens en huisnummers.",
      ],
      decisions: [
        {
          title: "Gebieden, geen adressen",
          text: "Elke melding valt in een zeshoek van ongeveer 1 km breed. Kleinere zeshoeken hadden 32% van de meldingen verborgen, tegen 1,8% nu.",
        },
        {
          title: "Nooit minder dan vijf",
          text: "Elk aantal onder de 5 staat er als \"minder dan 5\", zodat niemand één zaak kan herkennen.",
        },
        {
          title: "Een tabel naast de kaart",
          text: "Alles op de kaart staat ook in een tabel, en de kaart werkt met het toetsenbord.",
        },
      ],
      results: [
        { figure: "100", text: "Toegankelijkheidsscore in Lighthouse op elke pagina." },
        { figure: "837", text: "filtercombinaties vooraf berekend, zodat de kaart snel reageert." },
      ],
      limits: [
        "Veel diefstallen worden nooit gemeld, en drukke plekken hebben meer meldingen. Een hoog aantal betekent op zichzelf geen hoger risico.",
        "Bij ongeveer 5% van de meldingen geeft de deelstaat de locatie niet vrij. Die kunnen niet op de kaart.",
      ],
    },
    seniorease: {
      name: "SeniorEase",
      summary: "De familie regelt de medicijnen van een ouder familielid. De telefoon van de oudere toont alleen wat er nu moet gebeuren.",
      imageAlt:
        "Twee telefoons. De ene toont een oudere welk medicijn nu aan de beurt is, met één grote knop. De andere toont de familie een dosis die niemand heeft bevestigd.",
      question: "Heeft ze vandaag haar medicijn ingenomen?",
      intro: "Een webapp die de telefoon van een oudere verbindt met de familie die helpt, in Braziliaans Portugees.",
      siteNote: "De site draait op gratis hosting, dus het eerste bezoek kan ongeveer een minuut duren.",
      problem: [
        "Herinneringsapps verwachten vaak dat de oudere zelf een account aanmaakt en alles instelt. In veel families regelt iemand anders de medicijnen al, en die persoon kan niet zien of een dosis is ingenomen.",
      ],
      decisions: [
        {
          title: "De familie stelt alles in",
          text: "Een familielid typt een eenmalige code op de telefoon van de oudere. Die heeft geen e-mail, wachtwoord of instellingen nodig.",
        },
        {
          title: "Eén dosis, één knop",
          text: "Elke dosis heeft een eigen knop met de tijd, zodat je niet snel de verkeerde bevestigt. Elke bevestiging kan ongedaan worden gemaakt.",
        },
        {
          title: "\"Niet bevestigd\", nooit \"niet ingenomen\"",
          text: "De app kan niet weten wat er buiten het scherm gebeurt, en doet dus niet alsof.",
        },
      ],
      results: [
        { figure: "100+", text: "end-to-endtests met twee gesimuleerde telefoons. De site wordt alleen bijgewerkt als ze slagen." },
        { figure: "0", text: "accounts of wachtwoorden die de oudere moet onthouden." },
      ],
      limits: [
        "Er is nog geen alarm: de familie ziet een gemiste dosis pas als ze de app opent.",
        "Het begon als project voor mijn vervolgopleiding en moet nog met echte families worden getest. Het is geen medisch hulpmiddel.",
      ],
    },
  },
};

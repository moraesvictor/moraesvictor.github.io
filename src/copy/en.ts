export const en = {
  jobTitle: "Front end engineer",
  headline: "I build software around the people who use it.",
  role: "Front end engineer at RD Station, making everyday work simpler for other developers. Before that, I worked on the platform warehouse teams use to pick and pack orders.",
  description:
    "Victor Moraes, front end engineer working with React, TypeScript and developer experience. Case studies on open data maps and software for families.",
  ui: {
    skip: "Skip to content",
    mainMenu: "Main",
    language: "Language",
    work: "Work",
    about: "About",
    contact: "Contact",
    email: "Email",
    seeWork: "See my work",
    otherProjects: "Other projects:",
    care: "What I care about",
    readStory: "Read the story",
    readStoryOf: "Read the story of",
    career: "Where I have worked",
    howIWork: "How I work",
    facts: "A bit more about me",
    breadcrumb: "Breadcrumb",
    builtWith: "Built with:",
    openSite: "Open the site",
    seeCode: "See the code",
    problem: "The problem",
    decisions: "What I decided, and why",
    results: "Results",
    missing: "What is still missing",
    next: "Next:",
    contactTitle: "Let's talk",
    contactText: "Have a project or a role in mind? Write to me.",
    contactButton: "Send me an email",
    newTab: "opens in a new tab",
  },
  values: [
    { title: "Accessibility", text: "Keyboard, contrast and text size are part of the first version." },
    { title: "Speed", text: "Pages should load well on a phone, so I measure them." },
    { title: "Developer experience", text: "Tests, docs and tools that make the next change easier." },
  ],
  about: {
    title: "Hi, I'm Victor.",
    description:
      "Victor Moraes is a software engineer at RD Station. Where he has worked, how he works and what he does away from the computer.",
    intro: [
      "I'm a front end engineer based in São Paulo, Brazil. I got into tech in 2020, through a coding course, freelance work and many late nights of study.",
      "Since then I have built software for legal teams, students, warehouses and, today, other developers. What I like most is the same in all of them: understanding what makes someone's day harder and building something that helps.",
      "Before tech, I played football in the USA, and I still play today, as a goalkeeper. I also play bass, draw and practise taekwondo and karate.",
    ],
    career: [
      {
        title: "Now: tools for developers",
        text: "At RD Station, my users are other developers. I work on the internal developer portal, and on tools and documentation that make their day simpler.",
      },
      {
        title: "Before: software for warehouses",
        text: "At Daki, I spent just over two years on the platform used to receive, pick and pack orders. I tested it on site, in distribution centres and stores.",
      },
      {
        title: "Earlier: a bit of everything",
        text: "I also worked on legal software, education platforms and client projects, from the first conversation to front end, back end and deployment.",
      },
    ],
    howIWork: [
      { title: "Think first", text: "I analyse the problem before I start building." },
      { title: "Stay close to the user", text: "I look for the simplest way for someone to get what they need." },
      { title: "Explain it clearly", text: "I say what was wrong, what I changed and why." },
    ],
    facts: [
      { title: "Languages", text: "Portuguese, Italian and English." },
      { title: "Education", text: "Postgraduate degree in Front End Engineering, FIAP." },
      { title: "Time abroad", text: "One year studying engineering in the USA and three months living in Italy." },
    ],
  },
  projects: {
    "waar-is-mijn-fiets": {
      name: "Waar Is Mijn Fiets?",
      summary: "Bike and moped theft in Amsterdam, neighbourhood by neighbourhood, from Dutch police open data.",
      imageAlt:
        "Map of Amsterdam with each neighbourhood coloured by registered thefts, next to a search field and the city total of 12,413.",
      siteNote: "",
      question: "How many bikes are stolen in my neighbourhood?",
      intro: "A map of registered bike and moped thefts in Amsterdam, in English and Dutch.",
      problem: [
        "The police publish theft figures for every neighbourhood, but in a large table with codes instead of places. It does not answer a simple question: what about where I live?",
      ],
      decisions: [
        {
          title: "Static files, not a live API",
          text: "The data changes once a month, and the free server once took 13.5 s to wake up.",
        },
        {
          title: "No rate for tiny areas",
          text: "Under 200 residents, the rate says more about visitors than about risk.",
        },
        {
          title: "Links, not a parking layer",
          text: "The open data on bike parks was out of date. A wrong pin could mislead someone.",
        },
      ],
      results: [
        { figure: "70 to 88", text: "Lighthouse performance score of the map page, in a local mobile test." },
        { figure: "517", text: "neighbourhoods, with monthly figures since 2012." },
      ],
      limits: [
        "Only registered thefts are counted, and bikes and mopeds come together in the source.",
        "I have not tested the site with a screen reader or on a physical phone yet.",
      ],
    },
    "vehicle-theft-sao-paulo": {
      name: "Vehicle theft map, São Paulo",
      summary: "Where car and motorcycle robberies and thefts are reported, without exposing any single case.",
      imageAlt:
        "Map of São Paulo covered by hexagons shaded by the number of reported cases, next to filters for vehicle, type of crime and time of day.",
      question: "Where and when are vehicles stolen in São Paulo?",
      intro: "A map of reported car and motorcycle robberies and thefts in the city, in Portuguese.",
      siteNote: "The data server sleeps when nobody visits. The first visit shows a saved copy of the map for about a minute.",
      problem: [
        "I have loved motorcycles since I was a kid, and the fear of theft always stops me from buying one. I went looking for the numbers and made the map I wished I had found.",
        "The state publishes every reported case in very large spreadsheets. The same case can appear more than once, and the files carry details such as plates and street numbers.",
      ],
      decisions: [
        {
          title: "Areas, not addresses",
          text: "Each record falls into a hexagon about 1 km across. Smaller ones would have hidden 32% of the records, against 1.8%.",
        },
        {
          title: "Never fewer than five",
          text: "Any count under 5 is shown as \"fewer than 5\", so nobody can single out one case.",
        },
        {
          title: "A table next to the map",
          text: "Everything on the map is also in a table, and the map works with the keyboard.",
        },
      ],
      results: [
        { figure: "100", text: "Lighthouse accessibility score on every page." },
        { figure: "837", text: "filter combinations calculated in advance, so the map answers quickly." },
      ],
      limits: [
        "Many thefts are never reported, and busier places have more records. A high count is not, on its own, a higher risk.",
        "About 5% of the records have their location withheld by the state and cannot go on the map.",
      ],
    },
    "seniorease": {
      name: "SeniorEase",
      summary: "The family organises an older relative's medication. The older person's phone only shows what to do now.",
      imageAlt:
        "Two phones. One shows an older person the medication to take now, with one large button. The other shows the family a dose that nobody has confirmed.",
      question: "Did she take her medicine today?",
      intro: "A web app that connects an older person's phone to the family that supports them, in Brazilian Portuguese.",
      siteNote: "It runs on free hosting, so the first visit can take about a minute.",
      problem: [
        "Reminder apps often expect the older person to create an account and set everything up. In many families, somebody else already organises the medication, and that person has no way to know whether a dose was taken.",
      ],
      decisions: [
        {
          title: "The family sets it up",
          text: "A relative types a one-time code on the older person's phone. No email, password or setup for them.",
        },
        {
          title: "One dose, one button",
          text: "Each dose has its own button with the hour, so it is hard to confirm the wrong one. Every confirmation can be undone.",
        },
        {
          title: "\"Not confirmed\", never \"not taken\"",
          text: "The app cannot know what happened away from the screen, so it does not pretend to.",
        },
      ],
      results: [
        { figure: "100+", text: "end-to-end tests with two simulated phones. The site is only updated when they pass." },
        { figure: "0", text: "accounts or passwords for the older person to remember." },
      ],
      limits: [
        "There is no alarm yet: the family sees a missed dose only when they open the app.",
        "It started as my postgraduate project and still needs testing with real families. It is not a medical device.",
      ],
    },
  },
};

export type Copy = typeof en;

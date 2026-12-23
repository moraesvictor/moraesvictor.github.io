import type { ImageMetadata } from "astro";
import fiets from "../assets/waar-is-mijn-fiets.png";
import saoPaulo from "../assets/vehicle-theft-sao-paulo.png";
import seniorEase from "../assets/seniorease.png";

export interface Project {
  slug: string;
  name: string;
  summary: string;
  image: ImageMetadata;
  imageAlt: string;
  question: string;
  intro: string;
  site: string;
  siteNote?: string;
  code: string;
  builtWith: string;
  problem: string[];
  decisions: { title: string; text: string }[];
  results: { figure: string; text: string }[];
  limits: string[];
}

export const projects: Project[] = [
  {
    slug: "waar-is-mijn-fiets",
    name: "Waar Is Mijn Fiets?",
    summary: "Bike and moped theft in Amsterdam, neighbourhood by neighbourhood, from Dutch police open data.",
    image: fiets,
    imageAlt:
      "Map of Amsterdam with each neighbourhood coloured by registered thefts, next to a search field and the city total of 12,413.",
    question: "How many bikes are stolen in my neighbourhood?",
    intro: "A map of registered bike and moped thefts in Amsterdam, in English and Dutch.",
    site: "https://waar-is-mijn-fiets.moraesvictorgk.workers.dev",
    code: "https://github.com/moraesvictor/waar-is-mijn-fiets",
    builtWith: "React, TypeScript, Vite and MapLibre GL",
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
  {
    slug: "vehicle-theft-sao-paulo",
    name: "Vehicle theft map, São Paulo",
    summary: "Where car and motorcycle robberies and thefts are reported, without exposing any single case.",
    image: saoPaulo,
    imageAlt:
      "Map of São Paulo covered by hexagons shaded by the number of reported cases, next to filters for vehicle, type of crime and time of day.",
    question: "Where and when are vehicles stolen in São Paulo?",
    intro: "A map of reported car and motorcycle robberies and thefts in the city, in Portuguese.",
    site: "https://mapa-roubo-veiculos-sp.moraesvictorgk.workers.dev",
    siteNote: "The data server sleeps when nobody visits. The first visit shows a saved copy of the map for about a minute.",
    code: "https://github.com/moraesvictor/mapa-roubo-veiculos-sp",
    builtWith: "React, TypeScript, Vite, MapLibre GL and DuckDB",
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
  {
    slug: "seniorease",
    name: "SeniorEase",
    summary: "The family organises an older relative's medication. The older person's phone only shows what to do now.",
    image: seniorEase,
    imageAlt:
      "Two phones. One shows an older person the medication to take now, with one large button. The other shows the family a dose that nobody has confirmed.",
    question: "Did she take her medicine today?",
    intro: "A web app that connects an older person's phone to the family that supports them, in Brazilian Portuguese.",
    site: "https://seniorease-web.onrender.com",
    siteNote: "It runs on free hosting, so the first visit can take about a minute.",
    code: "https://github.com/moraesvictor/seniorease",
    builtWith: "Next.js, React Native, NestJS, TypeScript and PostgreSQL",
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
];

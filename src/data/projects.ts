import type { ImageMetadata } from "astro";
import fiets from "../assets/waar-is-mijn-fiets.png";
import saoPaulo from "../assets/vehicle-theft-sao-paulo.png";
import seniorEase from "../assets/seniorease.png";

interface Project {
  slug: "waar-is-mijn-fiets" | "vehicle-theft-sao-paulo" | "seniorease";
  image: ImageMetadata;
  site: string;
  code: string;
  builtWith: string[];
}

export const projects: Project[] = [
  {
    slug: "waar-is-mijn-fiets",
    image: fiets,
    site: "https://waar-is-mijn-fiets.moraesvictorgk.workers.dev",
    code: "https://github.com/moraesvictor/waar-is-mijn-fiets",
    builtWith: ["React", "TypeScript", "Vite", "MapLibre GL"],
  },
  {
    slug: "vehicle-theft-sao-paulo",
    image: saoPaulo,
    site: "https://mapa-roubo-veiculos-sp.moraesvictorgk.workers.dev",
    code: "https://github.com/moraesvictor/mapa-roubo-veiculos-sp",
    builtWith: ["React", "TypeScript", "Vite", "MapLibre GL", "DuckDB"],
  },
  {
    slug: "seniorease",
    image: seniorEase,
    site: "https://seniorease-web.onrender.com",
    code: "https://github.com/moraesvictor/seniorease",
    builtWith: ["Next.js", "React Native", "NestJS", "TypeScript", "PostgreSQL"],
  },
];

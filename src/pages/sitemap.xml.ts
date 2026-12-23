import type { APIRoute } from "astro";
import { languages } from "../copy";
import { projects } from "../data/projects";

export const GET: APIRoute = ({ site }) => {
  const pages = ["/", "/about/", ...projects.map(({ slug }) => `/work/${slug}/`)];
  const paths = languages.flatMap(({ prefix }) => pages.map((page) => `${prefix}${page}`));
  const urls = paths.map((path) => `<url><loc>${new URL(path, site)}</loc></url>`).join("");
  const body = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
};

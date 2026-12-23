import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://moraesvictor.github.io",
  build: { inlineStylesheets: "always" },
});

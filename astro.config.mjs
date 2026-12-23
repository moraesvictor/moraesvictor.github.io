import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.SITE_URL ?? "https://moraesvictor.moraesvictorgk.workers.dev",
  build: { inlineStylesheets: "always" },
});

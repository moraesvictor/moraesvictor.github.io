# Portfolio

The personal site of Victor Moraes: a home page, three case studies and an about page, in English.

## Technical decisions

- **Astro, with no client-side JavaScript.** Every page is plain HTML and CSS, so there is little to download and nothing to wait for.
- **Design tokens in one file.** Colours, type sizes, spacing and widths are in `src/styles/tokens.css`. Changing the look of the site starts there.
- **Text apart from layout.** The words are in `src/data/site.ts` and `src/data/projects.ts`, checked by TypeScript.
- **Accessibility checked on every page.** Playwright runs axe at desktop size and at 320 px, and also checks links, keyboard use and sideways scrolling. The site is only published if this passes.
- **Self-hosted font and strict headers.** Pages load nothing from other domains, and the Content Security Policy blocks scripts.

A local Lighthouse mobile test of the home page and one case study, in December 2026, scored 100 in performance, accessibility, best practices and SEO.

## Run it

You need pnpm 11. It downloads the right Node.js version for this project.

```bash
pnpm install
pnpm dev
```

```bash
pnpm typecheck
pnpm build
pnpm exec playwright install chromium
pnpm test
```

The tests use the built site, so run `pnpm build` first.

## Publish

GitHub Actions publishes `main` on Cloudflare Workers when the repository has the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The public address is set in `astro.config.mjs`.

## Licence

The code is under the [MIT](LICENSE) licence.

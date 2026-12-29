# Portfolio

**[moraesvictor.github.io](https://moraesvictor.github.io)**

The personal site of Victor Moraes: a home page, three case studies and an about page, in English, Portuguese, Italian and Dutch.

## Technical decisions

- **Astro, with no JavaScript needed to use the site.** Every page is plain HTML and CSS, so there is little to download and nothing to wait for. The only script is the visit counter.
- **Design tokens in one file.** Colours, type sizes, spacing and widths are in `src/styles/tokens.css`. Changing the look of the site starts there.
- **Four languages, one layout.** English is the default, with Brazilian Portuguese in `/pt/`, Italian in `/it/` and Dutch in `/nl/`. The language menu uses the HTML popover, so it needs no script. The words are in `src/copy`, and TypeScript fails the check if a translation is missing a text. The Dutch text has not been reviewed by a native speaker yet.
- **Accessibility checked on every page.** Playwright runs axe at desktop size and at 320 px, and also checks links, keyboard use and sideways scrolling. The site is only published if this passes.
- **Self-hosted font and a strict content policy.** The policy blocks every script except Cloudflare Web Analytics, which counts visits without cookies.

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

GitHub Actions publishes `main` on GitHub Pages after the tests pass. The public address is set in `astro.config.mjs`.

The site first lived on Cloudflare Workers. `redirect/` keeps that address working by sending visitors here.

## Licence

The code is under the [MIT](LICENSE) licence.

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const translated = [
  {
    prefix: "",
    tag: "en",
    headings: [
      "I build software around the people who use it.",
      "Hi, I'm Victor.",
      "How many bikes are stolen in my neighbourhood?",
      "Where and when are vehicles stolen in São Paulo?",
      "Did she take her medicine today?",
    ],
  },
  {
    prefix: "/pt",
    tag: "pt-BR",
    headings: [
      "Eu construo software pensando em quem vai usar.",
      "Oi, eu sou o Victor.",
      "Quantas bicicletas são furtadas no meu bairro?",
      "Onde e quando os veículos são levados em São Paulo?",
      "Ela tomou o remédio hoje?",
    ],
  },
  {
    prefix: "/it",
    tag: "it",
    headings: [
      "Creo software pensando a chi lo usa.",
      "Ciao, sono Victor.",
      "Quante biciclette vengono rubate nel mio quartiere?",
      "Dove e quando vengono rubati i veicoli a San Paolo?",
      "Ha preso la medicina oggi?",
    ],
  },
  {
    prefix: "/nl",
    tag: "nl",
    headings: [
      "Ik bouw software voor de mensen die ermee werken.",
      "Hoi, ik ben Victor.",
      "Hoeveel fietsen worden er in mijn buurt gestolen?",
      "Waar en wanneer worden voertuigen gestolen in São Paulo?",
      "Heeft ze vandaag haar medicijn ingenomen?",
    ],
  },
];
const addresses = ["/", "/about/", "/work/waar-is-mijn-fiets/", "/work/vehicle-theft-sao-paulo/", "/work/seniorease/"];
const pages = [
  ...translated.flatMap(({ prefix, tag, headings }) =>
    addresses.map((address, index) => ({ path: `${prefix}${address}`, tag, heading: headings[index] })),
  ),
  { path: "/404.html", tag: "en", heading: "This page does not exist." },
];

test.beforeEach(async ({ context }) => {
  await context.route(/cloudflareinsights\.com/, (route) => route.abort());
});

for (const { path, tag, heading } of pages) {
  test(`${path} is accessible and fits the screen`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.locator("html")).toHaveAttribute("lang", tag);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(violations).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("every internal link opens", async ({ page, request }) => {
  const visited = new Set<string>();
  for (const { path } of pages) {
    await page.goto(path);
    const links = await page.locator("a[href^='/']").evaluateAll((all) => all.map((link) => link.getAttribute("href")!));
    links.forEach((link) => visited.add(link.split("#")[0]));
  }
  for (const link of visited) {
    expect((await request.get(link)).status(), link).toBe(200);
  }
});

test("leads from the home page through every project", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Read the story of Waar Is Mijn Fiets?" }).click();
  await page.getByRole("link", { name: "Vehicle theft map, São Paulo" }).click();
  await page.getByRole("link", { name: "SeniorEase" }).click();
  await expect(page).toHaveURL("/work/seniorease/");
  await page.getByRole("link", { name: "Contact" }).click();
  await expect(page.getByRole("link", { name: "Send me an email" })).toBeInViewport();
  await expect(page.getByRole("link", { name: "Send me an email" })).toHaveAttribute("href", /^mailto:/);
  await expect(page.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com\/in\/moraesvictor/);
  await expect(page.getByRole("link", { name: "GitHub (opens in a new tab)" })).toHaveAttribute("href", "https://github.com/moraesvictor");
});

test("only links to other sites open in a new tab", async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    const links = await page.locator("a").evaluateAll((all) =>
      (all as HTMLAnchorElement[]).map((link) => ({
        href: link.href,
        leaves: link.protocol.startsWith("http") && link.origin !== location.origin,
        newTab: link.target === "_blank",
      })),
    );
    for (const { href, leaves, newTab } of links) expect(newTab, `${path} ${href}`).toBe(leaves);
  }
});

test("the keyboard can skip the menu", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("every language has its own sharing image", async ({ page, request }) => {
  const images = new Set<string>();
  for (const { prefix } of translated) {
    await page.goto(`${prefix}/`);
    const address = await page.locator("meta[property='og:image']").getAttribute("content");
    images.add(new URL(address!).pathname);
  }
  expect(images.size).toBe(translated.length);
  for (const image of images) expect((await request.get(image)).status(), image).toBe(200);
});

test("every project has its own sharing image", async ({ page, request }) => {
  const images = new Set<string>();
  for (const slug of ["waar-is-mijn-fiets", "vehicle-theft-sao-paulo", "seniorease"]) {
    await page.goto(`/work/${slug}/`);
    const address = await page.locator("meta[property='og:image']").getAttribute("content");
    images.add(new URL(address!).pathname);
  }
  expect(images.size).toBe(3);
  for (const image of images) expect((await request.get(image)).status(), image).toBe(200);
});

test("changing the language keeps the same page", async ({ page }) => {
  await page.goto("/work/seniorease/");
  await page.getByRole("button", { name: "Language: English" }).click();
  await page.getByRole("link", { name: "Português" }).click();
  await expect(page).toHaveURL("/pt/work/seniorease/");
  await page.getByRole("link", { name: "Sobre", exact: true }).click();
  await expect(page).toHaveURL("/pt/about/");
  await page.getByRole("button", { name: "Idioma: Português" }).click();
  await page.getByRole("link", { name: "Italiano" }).click();
  await expect(page).toHaveURL("/it/about/");
  await page.getByRole("button", { name: "Lingua: Italiano" }).click();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL("/about/");
});

test("the language menu is accessible, fits the screen and closes", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Language: English" });
  const menu = page.locator("#languages");
  await expect(menu).toBeHidden();
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toBeInViewport({ ratio: 1 });
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "English" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await expect(menu).toBeVisible();
  await page.mouse.click(4, 450);
  await expect(menu).toBeHidden();
});

test("search engines can find every page", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(robots).toContain("/sitemap.xml");
  for (const { path } of pages.filter(({ path }) => path !== "/404.html")) {
    expect(sitemap).toContain(`${path}</loc>`);
  }
});

test("every page counts the visit and the content policy allows it", async ({ page }) => {
  const beacon = "https://static.cloudflareinsights.com/beacon.min.js";
  await page.route(beacon, (route) =>
    route.fulfill({
      contentType: "text/javascript",
      headers: { "access-control-allow-origin": "*" },
      body: 'fetch("https://cloudflareinsights.com/cdn-cgi/rum", { method: "POST" }).catch(() => {});',
    }),
  );
  for (const { path } of pages) {
    const report = page.waitForRequest("https://cloudflareinsights.com/cdn-cgi/rum");
    await page.goto(path);
    await report;
    const settings = await page.locator(`script[src="${beacon}"]`).getAttribute("data-cf-beacon");
    expect(JSON.parse(settings!).token, path).toMatch(/^[0-9a-f]{32}$/);
  }
});

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: "I build software around the people who use it." },
  { path: "/about/", heading: "Hi, I'm Victor." },
  { path: "/work/waar-is-mijn-fiets/", heading: "How many bikes are stolen in my neighbourhood?" },
  { path: "/work/vehicle-theft-sao-paulo/", heading: "Where and when are vehicles stolen in São Paulo?" },
  { path: "/work/seniorease/", heading: "Did she take her medicine today?" },
  { path: "/404.html", heading: "This page does not exist." },
];

for (const { path, heading } of pages) {
  test(`${path} is accessible and fits the screen`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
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
});

test("the keyboard can skip the menu", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("the sharing image exists", async ({ page, request }) => {
  await page.goto("/");
  const address = await page.locator("meta[property='og:image']").getAttribute("content");
  expect((await request.get(new URL(address!).pathname)).status()).toBe(200);
});

test("search engines can find every page", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(robots).toContain("/sitemap.xml");
  for (const { path } of pages.filter(({ path }) => path !== "/404.html")) {
    expect(sitemap).toContain(`${path}</loc>`);
  }
});

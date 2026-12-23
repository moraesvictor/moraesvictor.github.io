import { defineConfig, devices } from "@playwright/test";

const port = 43210;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: `http://localhost:${port}` },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"], viewport: { width: 320, height: 720 } } },
  ],
  webServer: { command: `pnpm preview --port ${port} --ignore-lock`, url: `http://localhost:${port}` },
});

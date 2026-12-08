import { defineConfig } from "@playwright/test";

const local = "http://127.0.0.1:4173";
const baseURL = process.env.SMOKE_BASE_URL || local;

export default defineConfig({
  testDir: "./tests/browser",
  outputDir: "artifacts/playwright",
  use: {
    baseURL,
    channel: process.env.CHROME_CHANNEL || undefined,
    colorScheme: "light",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: baseURL === local ? {
    command: "npm start -- --hostname 127.0.0.1 --port 4173",
    url: local,
    reuseExistingServer: !process.env.CI,
  } : undefined,
});

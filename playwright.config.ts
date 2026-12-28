import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);
const baseURL = "http://127.0.0.1:4180";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  globalTimeout: 10 * 60 * 1000,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL, trace: "on-first-retry" },
  projects: [
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "iphone-safari", use: { ...devices["iPhone 15"] } },
  ],
  // Tests run against the finished build, so run `npm run build` first (`npm test` does both).
  webServer: {
    command: "npm run preview",
    url: baseURL,
    reuseExistingServer: !isCI,
  },
});

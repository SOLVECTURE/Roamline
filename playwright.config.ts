import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  timeout: 35000,
  workers: 2,
  webServer: {
    command: "npm run start -- -p 3187 -H 127.0.0.1",
    url: "http://127.0.0.1:3187",
    reuseExistingServer: true,
  },
  use: {
    baseURL: "http://127.0.0.1:3187",
    launchOptions: {
      channel: process.env.PW_CHANNEL || "chrome",
      args: ["--disable-gpu", "--in-process-gpu"],
    },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "phone",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});

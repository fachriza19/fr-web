import { defineConfig } from "@playwright/test";

export default defineConfig({
  use: { channel: process.env.CHROME_CHANNEL ?? "chrome" },
  webServer: process.env.TEST_URL ? undefined : {
    command: "npm run dev -- --port 3100",
    url: "http://localhost:3100",
    reuseExistingServer: true,
  },
});

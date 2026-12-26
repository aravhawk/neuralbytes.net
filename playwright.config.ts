import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3178";

export default defineConfig({
  testDir: "./tests",
  use: { baseURL },
  webServer: {
    command: "pnpm start --hostname 127.0.0.1 --port 3178",
    url: baseURL,
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
});

import { defineConfig } from "@playwright/test";

const baseURL = new URL(
  process.env.VITE_BASE_PATH || "/",
  "http://127.0.0.1:4173",
).href;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    channel: "chrome",
    locale: "en-US",
    contextOptions: { reducedMotion: "reduce" },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    url: baseURL,
  },
});

import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// On GitHub Pages the workflow sets VITE_BASE_PATH to /<repository-name>/.
// Locally it is undefined, so the site is served from '/'.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const base = env.VITE_BASE_PATH || "/";

  return {
    plugins: [react()],
    base: base.endsWith("/") ? base : `${base}/`,
  };
});

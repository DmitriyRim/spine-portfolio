import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Pages, the workflow sets VITE_BASE_PATH to /<repository-name>/.
// Locally (npm run dev) it remains '/' by default.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || '/spine-portfolio/',
})

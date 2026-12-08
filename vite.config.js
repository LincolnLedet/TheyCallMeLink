import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

export default defineConfig({
  build: {
    // Vercel sets VERCEL=1 and expects the build in ./dist; the self-hosted
    // server still builds straight into its web root.
    outDir: process.env.VERCEL ? resolve(__dirname, 'dist') : resolve('/var/www/LedetSite'),
    emptyOutDir: true,
  },
  plugins: [react()],
})

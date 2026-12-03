import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Static build for a college web server: relative asset paths so the site
// works from any folder (https://xxxx.kongu.edu/ or a sub-path).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { assetsInlineLimit: 0 },
})

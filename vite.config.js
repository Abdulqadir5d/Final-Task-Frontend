import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Relying on PostCSS for Tailwind v4 processing via @tailwindcss/postcss
  ],
})

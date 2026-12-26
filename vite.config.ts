import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/humble-portfolio/',
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      "exciting-kurt-flashers-keeping.trycloudflare.com",
      "heading-providing-capable-selected.trycloudflare.com"
    ]
  }
})

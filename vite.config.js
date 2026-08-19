import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages'da sayt `/Malina-Shirinliklar/` ostida turadi, shuning uchun
// build vaqtida VITE_BASE beriladi (.github/workflows/deploy.yml ga qarang).
// Mahalliy ishlashda va o'z domeningizda — oddiy "/".
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
  server: { port: 5173, open: true },
})

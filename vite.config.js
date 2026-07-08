import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,         // Exposes to external hosts (like Render)
    port: 5173,         // Local dev port
    strictPort: true,   // Fails if 5173 is unavailable
  },
  preview: {
    host: true,         // Required to expose in environments like Render
    port: 4173,         // Default Vite preview port (use this in Render env)
    allowedHosts: ['movemate1-lavw.onrender.com']
  },
})

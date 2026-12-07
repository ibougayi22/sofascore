import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
        "/api": {
            target: "http://localhost:3000", // 🔥 Change selon ton backend
            changeOrigin: true,
            secure: false
        }
    },
    port: 3100, // 📌 Port de développement de Vite
    open: true // 📌 Ouvre automatiquement le navigateur
}
})

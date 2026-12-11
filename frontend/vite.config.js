import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
  server: {
    proxy: {
      "/api" : {
        target: "http://localhost:3000",
        changeOrigin: true
      },
      // uploaded pictures are served by Express (Veno/uploads), not by Vite
      "/uploads" : {
        target: "http://localhost:3000",
        changeOrigin: true
      }
    }
  }
})

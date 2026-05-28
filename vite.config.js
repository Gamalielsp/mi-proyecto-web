import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path' // <-- Importamos esta herramienta nativa de Node

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  server: {
    port: 4200,
    strictPort: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // <-- Esto le dice a Vite que '@' es la carpeta 'src'
    },
  },
})
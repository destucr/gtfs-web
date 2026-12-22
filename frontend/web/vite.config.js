import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext'
  },
  server: {
    port: 3001,
    strictPort: true,
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
})

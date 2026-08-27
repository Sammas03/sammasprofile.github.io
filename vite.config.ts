import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/sammasprofile.github.io/',
  server: {
    port: 8000,
    host: true,
  },
})

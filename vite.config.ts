import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/coderedev.github.io/', // ✅ THIS LINE IS CRITICAL
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
})
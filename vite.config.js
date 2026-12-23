import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Two pages: / is the guide, /design is the studio.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: ['index.html', 'design.html'] } },
})

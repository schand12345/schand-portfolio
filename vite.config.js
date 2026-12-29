import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Must match the GitHub repository name.
  base: '/schand-portfolio/',
  plugins: [react(), tailwindcss()],
})

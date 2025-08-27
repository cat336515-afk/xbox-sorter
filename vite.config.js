import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace 'xbox-sorter' with your actual GitHub repo name
export default defineConfig({
  plugins: [react()],
  base: '/xbox-sorter/', 
})

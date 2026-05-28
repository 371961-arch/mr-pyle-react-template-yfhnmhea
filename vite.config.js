import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/your-repository-name/", // 👈 ADD THIS LINE EXACTLY (Replace with your actual GitHub repo name)
})

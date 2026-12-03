import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/HouseofHerbs/',
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
})

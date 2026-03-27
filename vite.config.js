import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // allows deployment to any subfolder e.g. engtx.co.uk/gtv
})

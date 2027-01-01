import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite configuration: plain Vue 3 single page app, published at the domain root.
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173
  }
})

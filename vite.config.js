
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

const { version } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf-8')
)

export default defineConfig({
  plugins: [vue(), tailwindcss()],

  define: {
    __APP_VERSION__: JSON.stringify(version),
  },

  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
})

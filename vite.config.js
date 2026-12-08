import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { env } from 'node:process'

const phpApiBasePath = env.PHP_API_BASE_PATH === undefined
  ? '/blinkitair-website'
  : env.PHP_API_BASE_PATH.replace(/\/+$/, '')

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: env.PHP_API_TARGET || 'http://localhost',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, `${phpApiBasePath}/api`),
      },
    },
  },
})

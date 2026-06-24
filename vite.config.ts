import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Day20-Lab-Track1-2A202600889-Tran-Duc-Dang-Khoi/',
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
  },
})

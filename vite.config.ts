import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      onwarn(warning, warn) {
        // Ignore le warning "Use of direct eval" venant de lottie-web
        if (warning.code === 'EVAL' && warning.message.includes('lottie')) return
        warn(warning)
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react'
            if (id.includes('motion')) return 'vendor-motion'
            if (id.includes('lottie-react')) return 'vendor-lottie'
            if (
              id.includes('@fontsource-variable/bricolage-grotesque') ||
              id.includes('@fontsource-variable/jetbrains-mono') ||
              id.includes('@fontsource/instrument-serif')
            ) return 'vendor-fonts'
            return 'vendor'
          }
        },
      },
    },
  },
})
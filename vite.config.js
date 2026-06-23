import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor':   ['react', 'react-dom'],
          'router':         ['react-router-dom'],
          'motion':         ['framer-motion'],
          'icons':          ['lucide-react'],
          'helmet':         ['react-helmet-async'],
        },
      },
    },
    // Inline small assets, keep chunks reasonable
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 600,
  },
})

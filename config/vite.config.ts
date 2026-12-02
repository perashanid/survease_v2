import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  root: path.resolve(__dirname, '../client'),
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '../client'),
    },
  },
  publicDir: path.resolve(__dirname, '../public'),
  base: '/',
  css: {
    postcss: path.resolve(__dirname, './postcss.config.js'),
  },
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/health': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: path.resolve(__dirname, '../dist/client'),
    emptyOutDir: true,
    sourcemap: false,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks: {
          // Keep React core together to avoid loading issues
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // Chart libraries
          'charts': ['chart.js', 'react-chartjs-2', 'recharts'],
          // Animations
          'animations': ['framer-motion'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  preview: {
    port: 4173,
    host: true,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom'],
  },
})
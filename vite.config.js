import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages base path:
//   - For a USER site (repo named "<username>.github.io"): base = "/"
//   - For a PROJECT site (any other repo name):           base = "/<repo-name>/"
// The deploy workflow sets VITE_BASE_PATH automatically. Locally it stays "/".
const base = process.env.VITE_BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    minify: 'esbuild',
    sourcemap: false,
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-gsap': ['gsap', 'gsap/ScrollTrigger', 'gsap/SplitText', '@gsap/react', 'lenis'],
          'vendor-icons': ['lucide-react']
        }
      }
    }
  }
})

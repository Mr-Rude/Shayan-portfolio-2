import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps asset paths relative, so the built site
// works from any folder or subpath (GitHub Pages, Netlify, etc.).
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    watch: {
      usePolling: true,
      interval: 300,
      ignored: /(^|[\\/])(node_modules|\.git)([\\/]|$)|\.(mp4|mov|webm)$/i,
    },
  },
});

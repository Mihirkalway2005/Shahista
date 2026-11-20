import { defineConfig } from 'vite';

export default defineConfig({
  // Serve project root paths (/public/images/* and /src/*) identically to static server
  publicDir: false,
  server: {
    host: '127.0.0.1',
    port: 3000,
    strictPort: false,
    open: false
  }
});

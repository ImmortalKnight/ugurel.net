import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Using relative base './' works seamlessly on both GitHub Pages subpaths
// (username.github.io/repo) and custom domains (e.g. ugurel.net).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});

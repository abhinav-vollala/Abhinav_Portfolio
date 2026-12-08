import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// relative base so the build works under /Abhinav_Portfolio/ on GitHub Pages
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] });

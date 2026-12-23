import { defineConfig } from 'vite';
export default defineConfig({ base: './', build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 }, server: { proxy: { '/ws': { target: 'ws://localhost:8787', ws: true } } } });

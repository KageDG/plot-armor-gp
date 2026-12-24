import { defineConfig } from 'vite';
// Vorschaubild für geteilte Links; beim eigenen Server setzt server/index.ts die Angaben selbst ein.
const site = process.env.SITE_URL?.toLowerCase();
const og = { name: 'og', transformIndexHtml: (h: string) => site ? h.replace('</head>', `<meta property="og:type" content="website"><meta property="og:title" content="Plot Armor GP"><meta property="og:description" content="A shonen parody fun racer: drift, level up, scream your attacks. Right in your browser."><meta property="og:url" content="${site}"><meta property="og:image" content="${site}vorschau.jpg"><meta name="twitter:card" content="summary_large_image"></head>`) : h };
export default defineConfig({ base: './', plugins: [og], build: { target: 'es2022', chunkSizeWarningLimit: 1500, assetsInlineLimit: 0 }, server: { proxy: { '/ws': { target: 'ws://localhost:8787', ws: true } } } });

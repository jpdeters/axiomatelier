// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  server: { allowedHosts: ['terminal.local'] },
  site: 'https://axiomatelier.com', // <-- Replace this with your actual website domain
  integrations: [sitemap({ filter: (page) => !['/collections-old1', '/hpmkt-old'].includes(new URL(page).pathname.replace(/\/+$/, '')) })]
});

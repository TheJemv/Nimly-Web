// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://nimly.app',
  integrations: [sitemap()],
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },
});

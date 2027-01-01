// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://app.nimly.cloud',
  integrations: [sitemap()],
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },
});

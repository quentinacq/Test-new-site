import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Remplacer par le domaine réel avant mise en ligne :
// il alimente les URLs canoniques, Open Graph et le sitemap.
export const SITE = 'https://studiobobine.fr';

export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});

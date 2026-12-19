import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import { site } from './src/site.config';

const multilingual = site.locales.length > 1;

// https://docs.astro.build/fr/reference/configuration-reference/
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    defaultLocale: site.defaultLocale,
    locales: [...site.locales],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      // Exclut les pages qui ne doivent pas être indexées.
      filter: (page) => !/\/(merci|thank-you|404)\/?$/.test(page),
      ...(multilingual
        ? { i18n: { defaultLocale: site.defaultLocale, locales: Object.fromEntries(site.locales.map((l) => [l, l === 'fr' ? 'fr-BJ' : 'en'])) } }
        : {}),
    }),
  ],
});

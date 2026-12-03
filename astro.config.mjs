import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Production build: a root domain, base `/`.
 * The real domain is not chosen. CNX_SITE overrides the stand-in origin
 * at launch. cnxweb.example is a reserved example name, not a domain we own,
 * and it is not written into page copy.
 *
 * Preview build: PUBLIC_PREVIEW=true
 * site https://lilygoose89.github.io and base /cnx-web
 * so the Pages URL is https://lilygoose89.github.io/cnx-web/
 */
const preview = process.env.PUBLIC_PREVIEW === 'true';
const site = preview ? 'https://lilygoose89.github.io' : process.env.CNX_SITE || 'https://cnxweb.example';
const base = preview ? '/cnx-web' : '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  redirects: {
    '/work/': '/portfolio/',
    '/work/cnxpole/': '/portfolio/cnxpole/',
    '/work/mango-door/': '/portfolio/mango-door/',
    '/work/jasmine-hour/': '/portfolio/jasmine-hour/',
    '/work/sunday-clay/': '/portfolio/sunday-clay/',
    '/work/alley-rooms/': '/portfolio/alley-rooms/',
    '/work/ladder-latch/': '/portfolio/ladder-latch/',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/build-tracker') && !page.includes('/og-card'),
    }),
  ],
  server: {
    host: true,
    port: 4477,
    allowedHosts: true,
  },
  vite: {
    server: { allowedHosts: true },
    preview: { allowedHosts: true },
  },
});

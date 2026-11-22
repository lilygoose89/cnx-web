import { defineConfig } from 'astro/config';

/** Static HTML for Cloudflare. No adapter, no server, no forms endpoint. */
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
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

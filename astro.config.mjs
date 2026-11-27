// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), markdoc(), keystatic()],
  // The Cloudflare adapter is needed because the Keystatic admin UI
  // (/keystatic) runs server-side. Blog pages stay fully static.
  adapter: cloudflare(),
});

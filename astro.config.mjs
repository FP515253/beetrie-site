import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// https://astro.build/config
export default defineConfig({
  site: 'https://beetrie.com',
  integrations: [
    tailwind({
      applyBaseStyles: true,
    }),
  ],
  redirects: {
    '/blog/26d-upgrade-readiness-part-1-redwood-scm': '/releases/26d-upgrade-part-1-redwood-picking',
  },
});

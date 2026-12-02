import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Static site on Vercel. Only /api/contact/ runs as a serverless function (prerender = false).
// Canonical host policy: https + www (apex → www redirect is configured in vercel.json).
export default defineConfig({
  site: 'https://www.upscaliq.com',
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: false } }),
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/404') && !page.includes('/api/'),
      serialize: (item) => {
        item.lastmod = new Date().toISOString();
        if (item.url === 'https://www.upscaliq.com/') { item.priority = 1.0; item.changefreq = 'weekly'; }
        else if (item.url.includes('/services/')) item.priority = 0.9;
        else if (item.url.includes('/insights/')) { item.priority = 0.7; item.changefreq = 'monthly'; }
        else item.priority = 0.8;
        return item;
      },
    }),
  ],
});

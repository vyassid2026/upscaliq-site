import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { readdirSync, readFileSync } from 'node:fs';

// Real last-modified dates for articles, from each file's frontmatter (`updated`, else `date`).
// Other pages get no <lastmod>: a build timestamp on every URL tells Google nothing and
// teaches it to ignore the field, so we only send dates that mean something.
const insightDates = Object.fromEntries(
  readdirSync('./src/content/insights')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(`./src/content/insights/${f}`, 'utf8').split('---')[1] ?? '';
      const pick = (k) => fm.match(new RegExp(`^${k}:\\s*['"]?([0-9-]+)`, 'm'))?.[1];
      return [`https://www.upscaliq.com/insights/${f.replace(/\.md$/, '')}/`, pick('updated') ?? pick('date')];
    })
    .filter(([, d]) => d),
);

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
        const real = insightDates[item.url];
        if (real) item.lastmod = new Date(real).toISOString();
        else delete item.lastmod;
        if (item.url === 'https://www.upscaliq.com/') { item.priority = 1.0; item.changefreq = 'weekly'; }
        else if (item.url.includes('/services/')) item.priority = 0.9;
        else if (item.url.includes('/insights/')) { item.priority = 0.7; item.changefreq = 'monthly'; }
        else item.priority = 0.8;
        return item;
      },
    }),
  ],
});

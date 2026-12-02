// Crawls dist/ and verifies every internal link and #anchor resolves. Also checks one <h1>,
// a <title>, meta description and canonical on every page. Exit code 1 on any problem.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
const dist = existsSync('.vercel/output/static') ? '.vercel/output/static' : existsSync('dist/client') ? 'dist/client' : 'dist';
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } })(dist);
const pages = new Map(files.map((f) => ['/' + relative(dist, f).replace(/index\.html$/, '').replace(/\\/g, '/'), readFileSync(f, 'utf8')]));
const problems = [];
const titles = new Map(), descs = new Map();
for (const [route, html] of pages) {
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) problems.push(`${route}: ${h1s} <h1> elements`);
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!t) problems.push(`${route}: missing <title>`);
  if (!d) problems.push(`${route}: missing meta description`);
  if (!html.includes('rel="canonical"')) problems.push(`${route}: missing canonical`);
  if (t) (titles.get(t) ?? titles.set(t, []).get(t)).push(route);
  if (d) (descs.get(d) ?? descs.set(d, []).get(d)).push(route);
  for (const [, href] of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(href)) continue;
    const [path, hash] = href.split('#');
    const target = path === '' ? route : path;
    const targetHtml = pages.get(target);
    if (!targetHtml && !existsSync(join(dist, target))) { problems.push(`${route}: broken link ${href}`); continue; }
    if (hash && targetHtml && !new RegExp(`id="${hash}"`).test(targetHtml)) problems.push(`${route}: missing anchor ${href}`);
    if (path && !path.endsWith('/') && !path.includes('.')) problems.push(`${route}: link without trailing slash ${href}`);
  }
}
for (const [t, r] of titles) if (r.length > 1) problems.push(`duplicate title "${t}" on ${r.join(', ')}`);
for (const [d, r] of descs) if (r.length > 1) problems.push(`duplicate description on ${r.join(', ')}`);
console.log(`${pages.size} pages checked`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); } else console.log('No broken links, anchors, or metadata problems.');

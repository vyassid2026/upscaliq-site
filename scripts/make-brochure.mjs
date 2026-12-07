// Generates public/upscaliq-capability-brochure.pdf from scripts/brand/brochure.html.
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chrome } from './brand/chrome.mjs';
const out = fileURLToPath(new URL('../public/upscaliq-capability-brochure.pdf', import.meta.url));
chrome('--no-pdf-header-footer', `--print-to-pdf=${out}`, new URL('./brand/brochure.html', import.meta.url).href);
console.log(`Brochure written: ${Math.round(statSync(out).size / 1024)} KB (keep sizeLabel in src/config/site.ts in step)`);

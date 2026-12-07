// Generates public/og-image.png (1200×630) from scripts/brand/og.html.
import { fileURLToPath } from 'node:url';
import { chrome } from './brand/chrome.mjs';
const out = fileURLToPath(new URL('../public/og-image.png', import.meta.url));
chrome('--window-size=1200,630', `--screenshot=${out}`, new URL('./brand/og.html', import.meta.url).href);
console.log('og-image.png written');

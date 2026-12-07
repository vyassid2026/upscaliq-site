import type { ImageMetadata } from 'astro';
/** Founder portrait. Save it as src/assets/founder.jpg (or .jpeg/.png/.webp) and it appears on the
 *  homepage and About page. While there is no file, nothing is shown. */
const found = import.meta.glob<{ default: ImageMetadata }>('../assets/founder.{jpg,jpeg,png,webp}', { eager: true });
export const founderPhoto: ImageMetadata | undefined = Object.values(found)[0]?.default;

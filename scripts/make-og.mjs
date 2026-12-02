// Generates public/og-image.png (1200×630) from the brand palette and logo.
import sharp from 'sharp';
const W = 1200, H = 630;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g" cx="80%" cy="10%" r="90%"><stop offset="0" stop-color="#6B1A2A"/><stop offset=".55" stop-color="#2a0f15"/><stop offset="1" stop-color="#0C0A0B"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <text x="80" y="205" font-family="Georgia, serif" font-size="30" fill="#D4AF75" letter-spacing="6">UPSCALIQ</text>
  <text x="80" y="300" font-family="Georgia, serif" font-size="64" font-weight="600" fill="#FAF6EE">Your Business Growth &amp;</text>
  <text x="80" y="378" font-family="Georgia, serif" font-size="64" font-weight="600" fill="#FAF6EE">Technology Partner</text>
  <text x="80" y="462" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#D9CFC0">Think Growth. Build Smarter. Scale Better.</text>
  <rect x="80" y="520" width="120" height="4" fill="#D4AF75"/>
</svg>`;
const logo = await sharp('src/assets/logo.jpg').resize(150, 150).composite([{ input: Buffer.from('<svg><rect width="150" height="150" rx="32" ry="32"/></svg>'), blend: 'dest-in' }]).png().toBuffer();
await sharp(Buffer.from(svg)).composite([{ input: logo, left: W - 230, top: 80 }]).png().toFile('public/og-image.png');
console.log('og-image.png written');

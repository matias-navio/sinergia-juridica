// Generates public/og.png (1200x630) from an inline SVG. Run: npm run og
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4a5d7c"/>
      <stop offset="1" stop-color="#324158"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#324158"/>
  <path d="M700 0h500v630H460z" fill="url(#a)"/>
  <path d="M1010 0h16L760 630h-16z" fill="#fff" fill-opacity="0.08"/>
  <g transform="translate(80 80) scale(1.6)" fill="#fff">
    <path d="M3 27 13 3h6L9 27z"/>
    <path d="M12 27 22 3h6L18 27z" opacity=".45"/>
  </g>
  <text x="80" y="360" font-family="Segoe UI, Arial, sans-serif" font-size="84" font-weight="300" letter-spacing="-1" fill="#fff">Sinergia Jurídica</text>
  <text x="80" y="440" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="300" fill="#c3cad6">Abogados · Mendoza</text>
  <rect x="80" y="500" width="96" height="2" fill="#fff"/>
  <text x="80" y="560" font-family="Segoe UI, Arial, sans-serif" font-size="28" font-weight="300" fill="#e2e8f0">Abogacía centrada en el cliente</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('OG image written to', out);

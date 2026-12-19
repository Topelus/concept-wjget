// Génère public/og-default.png (1200 × 630) : l'image de partage du concept WJGET,
// dans le style « Le module » (cellules séparées par un interstice, relevés, une cellule lime).
// Usage : node scripts/og-image.mjs
import sharp from 'sharp';

const noir = '#0F110D', panneau = '#1B1E18', craie = '#E9ECE2', lichen = '#A3A99A', lime = '#CDF24A';
const font = "'Segoe UI', Arial, sans-serif";
const g = 8;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="${noir}"/>
  <rect x="${g * 5}" y="${g * 5}" width="740" height="550" rx="6" fill="${panneau}"/>
  <rect x="${40 + 740 + g}" y="40" width="372" height="271" rx="6" fill="${panneau}"/>
  <rect x="${40 + 740 + g}" y="${40 + 271 + g}" width="372" height="271" rx="6" fill="${lime}"/>
  <rect x="80" y="80" width="12" height="12" rx="1" fill="${lime}"/>
  <text x="104" y="92" font-family="${font}" font-size="20" fill="${lichen}">WJGET · Bénin</text>
  <text x="76" y="330" font-family="${font}" font-size="82" font-weight="300" letter-spacing="-3" fill="${craie}">Le solaire jusqu’au</text>
  <text x="76" y="420" font-family="${font}" font-size="82" font-weight="300" letter-spacing="-3" fill="${craie}">dernier kilomètre</text>
  <text x="80" y="520" font-family="${font}" font-size="24" fill="${lichen}">Mini-réseaux · eau et irrigation · froid solaire · installatrices</text>
  <text x="824" y="190" font-family="${font}" font-size="88" font-weight="300" letter-spacing="-3" fill="${craie}">3 000</text>
  <text x="826" y="236" font-family="${font}" font-size="22" fill="${lichen}">pico-centrales en projet</text>
  <text x="824" y="${40 + 271 + g + 150}" font-family="${font}" font-size="88" font-weight="300" letter-spacing="-3" fill="${noir}">30<tspan font-size="40" dx="10">/ 1 500</tspan></text>
  <text x="826" y="${40 + 271 + g + 196}" font-family="${font}" font-size="22" fill="${noir}">installatrices formées</text>
  <rect x="826" y="${40 + 271 + g + 226}" width="300" height="4" fill="${noir}" fill-opacity="0.2"/>
  <rect x="826" y="${40 + 271 + g + 226}" width="8" height="4" fill="${noir}"/>
</svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile('public/og-default.png');
console.log('✓ public/og-default.png');

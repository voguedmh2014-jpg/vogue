// One-time image conversion: PNG/JPG -> AVIF, same pixel dimensions and names.
// Run with: node scripts/convert-images.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();

// 4:4:4 for alpha / sharp edges / text / textures; 4:2:0 for ordinary photos.
const images = [
  { file: 'public/assets/about-portrait.png', quality: 60, chromaSubsampling: '4:2:0' },
  { file: 'public/assets/footer-ribbon.png', quality: 70, chromaSubsampling: '4:4:4' },
  { file: 'public/assets/gallery-hair-colour.png', quality: 60, chromaSubsampling: '4:2:0' },
  { file: 'public/assets/gallery-haircut.png', quality: 60, chromaSubsampling: '4:2:0' },
  { file: 'public/assets/gallery-mens-styling.png', quality: 60, chromaSubsampling: '4:2:0' },
  { file: 'public/assets/gallery-nail-extensions.png', quality: 60, chromaSubsampling: '4:2:0' },
  { file: 'public/assets/hair-texture.png', quality: 70, chromaSubsampling: '4:4:4' },
  { file: 'public/assets/hero-portrait.png', quality: 70, chromaSubsampling: '4:4:4' },
  { file: 'public/assets/hero-ribbon.png', quality: 70, chromaSubsampling: '4:4:4' },
  { file: 'public/assets/services-interior.png', quality: 60, chromaSubsampling: '4:2:0' },
  { file: 'public/assets/vogue-black-logo.png', quality: 70, chromaSubsampling: '4:4:4' },
  { file: 'public/img/model-mobile.png', quality: 70, chromaSubsampling: '4:4:4' },
  { file: 'public/img/ribbon-mobile.png', quality: 70, chromaSubsampling: '4:4:4' },
];

const rows = [];

for (const { file, quality, chromaSubsampling } of images) {
  const input = path.join(root, file);
  const output = input.replace(/\.(png|jpe?g)$/i, '.avif');
  const originalSize = (await fs.stat(input)).size;

  await sharp(input)
    .avif({ quality, effort: 6, chromaSubsampling })
    .toFile(output);

  const avifSize = (await fs.stat(output)).size;
  rows.push({
    file: file.replace(/^public\//, ''),
    original: originalSize,
    avif: avifSize,
    saved: (1 - avifSize / originalSize) * 100,
  });
}

// Smaller hero model for narrow screens (same aspect ratio, width ~1200px).
const heroInput = path.join(root, 'public/assets/hero-portrait.png');
const heroSmall = path.join(root, 'public/assets/hero-portrait-1200.avif');
await sharp(heroInput)
  .resize({ width: 1200 })
  .avif({ quality: 70, effort: 6, chromaSubsampling: '4:4:4' })
  .toFile(heroSmall);

const fmt = (n) => `${(n / 1024).toFixed(1)} KiB`;
console.table(
  rows.map((r) => ({
    file: r.file,
    original: fmt(r.original),
    avif: fmt(r.avif),
    saved: `${r.saved.toFixed(1)}%`,
  })),
);
console.log(`hero-portrait-1200.avif: ${fmt((await fs.stat(heroSmall)).size)}`);

/**
 * Converte as fotos originais (PNG de ~2,4 MB) nos arquivos que a página
 * serve: AVIF e WebP em três larguras, mais um JPEG de reserva.
 *
 *   npm run images -- "/caminho/da/pasta/Ebook Jantar a Dois"
 *
 * Os originais ficam fora do repositório; o que é versionado é `public/img/`.
 */
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const source =
  process.argv[2] ?? '/mnt/c/Users/joaom/OneDrive/Imagens/Ebook Jantar a Dois';
const out = path.resolve('public/img');

const DISH_WIDTHS = [640, 960, 1536];
const COVER_WIDTHS = [400, 700, 1024];

async function variants(file, slug, widths) {
  const input = path.join(source, file);
  for (const width of widths) {
    const base = sharp(input).resize({ width, withoutEnlargement: true });
    await base
      .clone()
      .avif({ quality: 50 })
      .toFile(path.join(out, `${slug}-${width}.avif`));
    await base
      .clone()
      .webp({ quality: 72 })
      .toFile(path.join(out, `${slug}-${width}.webp`));
  }
  const fallback = widths[1];
  await sharp(input)
    .resize({ width: fallback })
    .jpeg({ quality: 74, mozjpeg: true })
    .toFile(path.join(out, `${slug}-${fallback}.jpg`));
}

await mkdir(out, { recursive: true });

const files = await readdir(source);
const dishes = files.filter((f) => /^(0[1-9]|1[0-2])-.*\.png$/.test(f)).sort();
if (dishes.length !== 12 || !files.includes('00-capa.png')) {
  throw new Error(`Esperava a capa e 12 fotos em ${source}`);
}

await variants('00-capa.png', 'capa', COVER_WIDTHS);
for (const file of dishes) {
  await variants(file, file.replace('.png', ''), DISH_WIDTHS);
}

// Imagens de compartilhamento (Open Graph), uma por idioma.
await sharp(path.join(source, 'Capa Ebook.png'))
  .resize({ width: 1200, height: 630, fit: 'cover' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(out, 'og-pt.jpg'));

// A capa pronta só existe em português; a imagem em inglês é a foto da mesa,
// sem texto, cortada na faixa das taças e da vela.
await sharp(path.join(source, '00-capa.png'))
  .resize({ width: 1200 })
  .extract({ left: 0, top: 160, width: 1200, height: 630 })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(out, 'og-en.jpg'));

console.log(`Imagens gravadas em ${out}`);

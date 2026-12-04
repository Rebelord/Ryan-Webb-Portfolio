import { mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { imageVariantPath, smallerWidths } from '../app/image-variants.mjs';

const publicDirectory = fileURLToPath(new URL('../public/', import.meta.url));
const projectsDirectory = join(publicDirectory, 'projects');
const projectFiles = await readdir(projectsDirectory, { recursive: true });
const socialCards = [
  ['applykit', 'applykit/product-overview.webp', '#0b1934'],
  ['the-chosen-quest', 'the-chosen-quest/title-screen.webp', '#17110d'],
  ['josh-riessen', 'josh-riessen/launched-homepage.jpg', '#121211'],
];

for (const file of projectFiles.filter((path) => /\.(webp|jpe?g)$/i.test(path))) {
  const original = sharp(join(projectsDirectory, file));
  const { width } = await original.metadata();
  for (const size of smallerWidths(width)) {
    const destination = join(publicDirectory, imageVariantPath(`/projects/${file}`, size));
    await mkdir(dirname(destination), { recursive: true });
    await original.clone().resize({ width: size }).webp({ quality: 77 }).toFile(destination);
  }
}

const socialDirectory = join(publicDirectory, 'generated', 'social');
await mkdir(socialDirectory, { recursive: true });

for (const [slug, source, background] of socialCards) {
  await sharp(join(projectsDirectory, source))
    .resize(1200, 630, { fit: 'contain', background })
    .flatten({ background })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(join(socialDirectory, `${slug}.jpg`));
}

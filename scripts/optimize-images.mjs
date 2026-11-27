// Runs after `next build` (npm runs "postbuild" automatically). For every photo the build copied
// into out/_next/static/media, it writes a WebP copy at each width the site can ask for, so the
// static site serves small, sharp images to phones and large ones to desktops, with no server.
import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';

import sharp from 'sharp';

const MEDIA = path.join('out', '_next', 'static', 'media');
// Must match images.deviceSizes and images.imageSizes in next.config.mjs.
const WIDTHS = [96, 256, 384, 640, 828, 1080, 1440, 1920];

const files = (await readdir(MEDIA)).filter((name) => /\.(jpe?g|png)$/i.test(name));
let written = 0;
let bytes = 0;

await Promise.all(
  files.map(async (name) => {
    const source = path.join(MEDIA, name);
    const { width: original = 0 } = await sharp(source).metadata();
    for (const width of WIDTHS) {
      const target = `${source}.${width}.webp`;
      // Never upscale: a request wider than the photo gets the photo at its own size.
      await sharp(source)
        .resize({ width: Math.min(width, original), withoutEnlargement: true })
        .webp({ quality: 72, effort: 4 })
        .toFile(target);
      const { size } = await stat(target);
      written += 1;
      bytes += size;
    }
  }),
);

process.stdout.write(
  `optimize-images: ${files.length} photos → ${written} WebP files (${(bytes / 1024 / 1024).toFixed(1)} MB)\n`,
);

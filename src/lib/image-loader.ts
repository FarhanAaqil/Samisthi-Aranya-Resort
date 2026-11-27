/**
 * Image loader for the static export. At build time scripts/optimize-images.mjs writes a WebP
 * copy of every photo at each configured width, next to the original, named
 * `<original>.<width>.webp`. This loader simply points to the right one.
 *
 * In development those copies don't exist yet, so the original file is used instead.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  if (process.env.NODE_ENV === 'development' || !src.startsWith('/_next/static/media/')) {
    return src;
  }
  return `${src}.${width}.webp`;
}

/**
 * The site is exported as plain static files (the `out` folder), so it can be hosted free on
 * Firebase Hosting with no server. Photos are resized into WebP at build time by
 * scripts/optimize-images.mjs, and the custom loader points each <Image> at those files.
 * Security headers live in firebase.json, because a static export has no server to send them.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    // Keep the list short: every width here becomes one generated file per photo.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 256, 384],
  },
};

export default nextConfig;

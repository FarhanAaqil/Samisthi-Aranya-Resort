import type { MetadataRoute } from 'next';

import { RESORT } from '@/data/resort';

// Generated once at build time for the static export.
export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: RESORT.name,
    short_name: 'Samisthi Aranya',
    description: `${RESORT.tagline} A nature retreat near Mannanur on the Srisailam highway.`,
    start_url: '/',
    display: 'browser',
    background_color: '#4a4a22',
    theme_color: '#4a4a22',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}

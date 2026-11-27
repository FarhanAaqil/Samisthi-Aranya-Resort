import type { MetadataRoute } from 'next';

import { getSiteUrl, isIndexable } from '@/lib/site';

// Generated once at build time for the static export.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  return {
    rules: isIndexable() ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
    ...(siteUrl && isIndexable() ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}

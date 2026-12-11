import type { MetadataRoute } from 'next';
import { absoluteUrl, site } from '@/content/site';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      ...(site.indexable ? { allow: '/', disallow: ['/privacy/', '/terms/'] } : { disallow: '/' }),
    },
    sitemap: site.origin ? `${absoluteUrl('/')}sitemap.xml` : undefined,
  };
}

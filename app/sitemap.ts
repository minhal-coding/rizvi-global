import type { MetadataRoute } from 'next';
import { pages } from '@/content/pages';
import { absoluteUrl, site } from '@/content/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.origin) return [];
  return [
    '/',
    ...Object.keys(pages)
      .filter((x) => !['privacy', 'terms'].includes(x))
      .map((x) => `/${x}`),
    '/contact',
    '/request-quote',
  ].map((path) => ({ url: absoluteUrl(path)! }));
}

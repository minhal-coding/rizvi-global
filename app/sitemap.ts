import type { MetadataRoute } from 'next';
import { pages, contactRoutes } from '@/content/pages';
import { absoluteUrl, site } from '@/content/site';
import { teamMembers, profileHref } from '@/content/leadership';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.origin) return [];
  return [
    '/',
    ...Object.keys(pages)
      .filter((x) => !['privacy', 'terms'].includes(x))
      .map((x) => `/${x}`),
    ...contactRoutes.map((path) => `/${path}`),
    ...(site.isParent ? teamMembers.map(profileHref) : []),
  ].map((path) => ({ url: absoluteUrl(path)! }));
}

// Public content only. Private planning documents and approval notes belong outside Git.
export const approvals = {
  publicBrand: true,
  legalName: false,
  serviceLaunch: false,
  healthcareLaunch: false,
  legalNotices: false,
  operationalReadiness: false,
  projectMetric: false,
  photos: true,
  sampleDeliverables: true,
} as const;

const edition = process.env.NEXT_PUBLIC_SITE_EDITION || 'parent';
if (!['parent', 'construction', 'technology', 'healthcare'].includes(edition))
  throw new Error('Unknown website edition.');

export const site = {
  name: 'Rizvi Global Consulting',
  edition,
  isParent: edition === 'parent',
  groupBasePath: process.env.NEXT_PUBLIC_GROUP_BASE_PATH || '',
  parentHref: process.env.NEXT_PUBLIC_PARENT_URL || '/',
  legalName: null as string | null,
  tagline: 'Global expertise. Integrated solutions.',
  email: null as string | null,
  phone: null as string | null,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  origin: process.env.NEXT_PUBLIC_SITE_URL || '',
  inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || '',
  indexable:
    process.env.NEXT_PUBLIC_SITE_LIVE === 'true' &&
    approvals.publicBrand &&
    approvals.serviceLaunch &&
    approvals.legalNotices &&
    approvals.operationalReadiness,
};

export const nav = site.isParent
  ? [
      { label: 'About', href: '/about' },
      { label: 'Our divisions', href: '/divisions' },
      { label: 'Purpose & goals', href: '/purpose' },
      { label: 'Our team', href: '/leadership' },
      { label: 'Contact', href: '/contact' },
    ]
  : [
      { label: 'Home', href: '/' },
      { label: site.edition === 'healthcare' ? 'Planned services' : 'Services', href: '/services' },
      ...(site.edition === 'healthcare'
        ? [{ label: 'Practice packages', href: '/services#practice-packages' }]
        : []),
      {
        label: site.edition === 'healthcare' ? 'Development roadmap' : 'Our approach',
        href: '/approach',
      },
      ...(site.edition === 'construction'
        ? [{ label: 'Request an estimate', href: '/request-quote' }]
        : []),
      { label: 'Contact', href: '/contact' },
    ];
export function asset(path: string): string {
  return `${site.basePath}${path}`;
}
export const shareImages = site.origin
  ? [
      {
        url: `${new URL(site.origin).origin}${asset('/images/share.webp')}`,
        width: 1200,
        height: 630,
        alt: 'Conceptual architecture — Rizvi Global Consulting',
      },
    ]
  : [];
export function absoluteUrl(path: string): string | undefined {
  if (!site.origin) return undefined;
  const url = new URL(site.origin);
  if (url.protocol !== 'https:' && url.hostname !== 'localhost')
    throw new Error('Site URL must use HTTPS.');
  return `${url.origin}${site.basePath}${path === '/' ? '/' : `${path.replace(/\/$/, '')}/`}`;
}

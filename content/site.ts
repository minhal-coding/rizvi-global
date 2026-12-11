// Public content only. Private planning documents and approval notes belong outside Git.
export const approvals = {
  publicBrand: false,
  legalName: false,
  serviceLaunch: false,
  healthcareLaunch: false,
  legalNotices: false,
  operationalReadiness: false,
  projectMetric: false,
  photos: false,
  sampleDeliverables: true,
} as const;

export const site = {
  name: 'Rizvi Global',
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

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Our approach', href: '/approach' },
  { label: 'Leadership', href: '/leadership' },
  { label: 'Insights', href: '/insights' },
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
        alt: 'Conceptual architecture — Rizvi Global',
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

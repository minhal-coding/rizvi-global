// Owner-supplied division artwork. The parent company retains its selected emblem.
export const divisionBranding = {
  construction: {
    logo: '/images/brand/rgc-construction-logo.webp',
    width: 890,
    height: 680,
    mark: '/images/brand/rgc-construction-mark.webp',
    iconPrefix: '/images/brand/rgc-construction',
  },
  technology: {
    logo: '/images/brand/rgc-technology-logo.webp',
    width: 1000,
    height: 680,
    mark: '/images/brand/rgc-technology-mark.webp',
    iconPrefix: '/images/brand/rgc-technology',
  },
  healthcare: {
    logo: '/images/brand/rgc-healthcare-logo.webp',
    width: 1112,
    height: 445,
    mark: '/images/brand/rgc-healthcare-mark.webp',
    iconPrefix: '/images/brand/rgc-healthcare',
  },
} as const;

export function getDivisionBranding(
  edition: string,
): (typeof divisionBranding)[keyof typeof divisionBranding] | undefined {
  return divisionBranding[edition as keyof typeof divisionBranding];
}

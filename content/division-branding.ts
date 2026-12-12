// Owner-supplied division artwork. The parent company retains its selected emblem.
export const divisionBranding = {
  construction: {
    logo: '/images/brand/rgc-construction-logo.png',
    logoOnDark: '/images/brand/rgc-construction-logo-on-dark.png',
    width: 890,
    height: 680,
    mark: '/images/brand/rgc-construction-mark.png',
    markOnDark: '/images/brand/rgc-construction-mark-on-dark.png',
    iconPrefix: '/images/brand/rgc-construction',
  },
  technology: {
    logo: '/images/brand/rgc-technology-logo.png',
    logoOnDark: '/images/brand/rgc-technology-logo-on-dark.png',
    width: 1000,
    height: 680,
    mark: '/images/brand/rgc-technology-mark.png',
    markOnDark: '/images/brand/rgc-technology-mark-on-dark.png',
    iconPrefix: '/images/brand/rgc-technology',
  },
  healthcare: {
    logo: '/images/brand/rgc-healthcare-logo.png',
    logoOnDark: '/images/brand/rgc-healthcare-logo-on-dark.png',
    width: 1120,
    height: 455,
    mark: '/images/brand/rgc-healthcare-mark.png',
    markOnDark: '/images/brand/rgc-healthcare-mark-on-dark.png',
    iconPrefix: '/images/brand/rgc-healthcare',
  },
} as const;

export function getDivisionBranding(
  edition: string,
): (typeof divisionBranding)[keyof typeof divisionBranding] | undefined {
  return divisionBranding[edition as keyof typeof divisionBranding];
}

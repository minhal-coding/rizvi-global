// Public brand assets. Construction trades as YAM Estimation; the other identities stay distinct.
export const divisionBranding = {
  construction: {
    logo: '/images/brand/yam-estimation-logo.png',
    logoOnDark: '/images/brand/yam-estimation-logo-on-dark.png',
    width: 1125,
    height: 675,
    mark: '/images/brand/yam-estimation-mark.png',
    markOnDark: '/images/brand/yam-estimation-mark-on-dark.png',
    iconPrefix: '/images/brand/yam-estimation',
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

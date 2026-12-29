// Public business figures supplied and approved by YAM's owner.
// Client revenue belongs to clients; it is not YAM revenue or attributed to YAM's services.
export const yamTrackRecord = {
  projects: {
    amount: 35000,
    value: '35,000+',
    label: 'Projects completed across the United States',
  },
  markets: ['United States', 'United Kingdom', 'Australia', 'Canada'],
  clientRevenue: {
    amount: 25,
    value: 'US$25M+',
    year: 2026,
    label: 'Combined client revenue',
  },
  sourceNote:
    'Company-reported figures. Revenue reflects the combined 2026 revenue of the clients we work with.',
} as const;

// Public contact and responder configuration. No Google account credentials or response-sheet IDs.
export const yamContact = {
  email: 'info@yamestimation.com',
  phone: null as string | null,
  googleForm: {
    viewUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSfmrXOmhTXCxnd1X_IrmsfGLAMMm1W0wZfUwwRGHjc70I0fOg/viewform',
    action:
      'https://docs.google.com/forms/d/e/1FAIpQLSfmrXOmhTXCxnd1X_IrmsfGLAMMm1W0wZfUwwRGHjc70I0fOg/formResponse',
    fields: {
      name: 'entry.976017966',
      email: 'entry.701460935',
      organization: 'entry.1694944522',
      phone: 'entry.1766095177',
      kind: 'entry.69504053',
      services: 'entry.444539500',
      project: 'entry.1821467783',
      message: 'entry.1888184470',
      consent: 'entry.360992155',
    },
    consentValue: 'I agree to be contacted about this inquiry.',
  },
} as const;

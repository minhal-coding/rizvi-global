import { countries } from './leadership.ts';

const professionalBases = new Intl.ListFormat('en', {
  style: 'long',
  type: 'conjunction',
}).format(countries.map((country) => (country === 'United States' ? `the ${country}` : country)));

export const teamEditorial = {
  heading: 'Global expertise. One consulting team.',
  description:
    'Meet Rizvi Global Consulting’s international team: professional experience, specialist expertise and intended contributions to one coordinated consulting firm.',
  introduction: `Rizvi Global Consulting brings together a multidisciplinary network of professionals across ${professionalBases}. Our team combines regional perspectives and specialist expertise in healthcare management, construction, technology, business strategy, finance and project delivery. Our operating model is designed to coordinate these capabilities across borders, matching the right specialists to each engagement under a unified approach to client service and quality.`,
  networkIntroduction:
    'Our international professional network combines regional perspectives and specialist expertise within one consulting firm. The operating model is designed to coordinate these capabilities across borders, matching specialists to eligible engagements.',
  locationNote:
    'Locations represent individual team members’ professional bases, not necessarily registered offices or physical branches. Proposed appointments remain subject to confirmation.',
  assignmentScope:
    'Specialists may contribute to eligible assignments beyond their professional base, subject to project requirements and applicable permissions. Scope and service availability are confirmed for each engagement.',
  healthcareScope:
    'Healthcare contributions cover nonclinical consulting, research, management and operational support. Work involving sensitive information requires appropriate safeguards, permissions and contracts.',
} as const;

import { site } from './site';
import { divisionNames } from './division-names';
import { healthcarePositioning } from './healthcare';

export const divisions = [
  {
    id: 'construction',
    title: divisionNames.construction,
    image: 'architecture.webp',
    alt: 'Conceptual white architectural facade',
    body: 'Estimating, quantity takeoffs and construction consulting.',
    headline: 'Clarity before construction begins.',
    introduction:
      'YAM Estimation provides detailed quantity takeoffs, cost estimates and bid support for contractors, builders and specialty trades.',
  },
  {
    id: 'technology',
    title: divisionNames.technology,
    image: 'technology.webp',
    alt: 'Conceptual engineered metal fins and glass in cool blue light',
    body: 'Software, digital growth, data and IT services.',
    headline: 'Build what moves your business forward.',
    introduction:
      'Connect software, digital growth, data and IT around the way your organization works.',
  },
  {
    id: 'healthcare',
    title: divisionNames.healthcare,
    image: 'healthcare.webp',
    alt: 'Conceptual healthcare facility interior with no patients or records',
    body: 'Credentialing-first physician practice management and healthcare technology · In development.',
    headline: healthcarePositioning.title,
    introduction: healthcarePositioning.summary,
    development: true,
  },
] as const;

export type DivisionId = (typeof divisions)[number]['id'];
const destinations = {
  construction: process.env.NEXT_PUBLIC_CONSTRUCTION_URL,
  technology: process.env.NEXT_PUBLIC_TECHNOLOGY_URL,
  healthcare: process.env.NEXT_PUBLIC_HEALTHCARE_URL,
};

export function divisionHref(id: DivisionId): string {
  return destinations[id] || `${site.groupBasePath}/${id}/`;
}

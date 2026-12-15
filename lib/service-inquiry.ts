import { constructionServices, constructionPricing, tradeCoverage } from '../content/services';
import { healthcareCategories, healthcarePackages } from '../content/healthcare';
import { technologySections } from '../content/technology';

export type ServiceDivision = 'construction' | 'healthcare' | 'technology';

export function serviceInquiryHref(division: ServiceDivision, title: string): string {
  const query = new URLSearchParams({ interest: division, service: title });
  return `${division === 'construction' ? '/request-quote' : '/contact'}/?${query}`;
}

const publicServices = new Set(
  [
    ...constructionServices,
    ...constructionPricing,
    ...tradeCoverage,
    ...healthcareCategories,
    ...healthcareCategories.flatMap((category) => category.services.map((title) => ({ title }))),
    ...healthcarePackages,
    ...technologySections.flatMap((section) => section.items || []),
  ].map((service) => service.title),
);

export function serviceInquiryMessage(title: string | null): string | undefined {
  return title && publicServices.has(title) ? `I would like to discuss ${title}.` : undefined;
}

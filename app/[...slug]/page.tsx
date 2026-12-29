import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pages, contactRoutes } from '@/content/pages';
import { absoluteUrl, shareImages, site } from '@/content/site';
import { ContactPage } from '@/components/ContactPage';
import { EditorialPage } from '@/components/EditorialPage';
import { teamMembers } from '@/content/leadership';
import { TeamProfile } from '@/components/TeamProfile';
import { YamPortfolioPage } from '@/components/YamPortfolioPage';

export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...Object.keys(pages),
    ...contactRoutes,
    ...(site.isParent ? teamMembers.map((person) => `leadership/${person.slug}`) : []),
  ].map((path) => ({
    slug: path.split('/'),
  }));
}
type Props = { params: Promise<{ slug: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).slug.join('/');
  const page = pages[key];
  const person = site.isParent
    ? teamMembers.find((member) => key === `leadership/${member.slug}`)
    : undefined;
  const title =
    key === 'contact'
      ? 'Contact'
      : key === 'request-quote'
        ? 'Request a Construction Estimate'
        : page?.kind === 'construction'
          ? 'Construction Consulting & Estimating'
          : page?.kind === 'healthcare'
            ? 'Healthcare Management · Planned Services'
            : person
              ? `${person.name} · ${person.role}`
              : page?.title;
  const description =
    key === 'contact'
      ? `Start a business conversation with ${site.name}. Share your project priorities and specialist consulting needs.`
      : key === 'request-quote'
        ? 'Request a customized quotation for construction takeoffs, estimating and bid support.'
        : person
          ? `${person.name} · ${person.role}${person.status ? ' (proposed role)' : ''}, Rizvi Global Consulting. Professional experience, expertise and contribution to one international consulting team.`
          : page?.description;
  const indexable = site.indexable && page?.kind !== 'legal';
  return {
    title,
    description,
    robots: { index: indexable, follow: indexable },
    alternates: { canonical: indexable ? absoluteUrl(`/${key}`) : undefined },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: absoluteUrl(`/${key}`),
      images: shareImages,
    },
  };
}
export default async function Page({ params }: Props) {
  const key = (await params).slug.join('/');
  if (contactRoutes.includes(key)) return <ContactPage quote={key === 'request-quote'} />;
  if (site.edition === 'construction' && key === 'portfolio') return <YamPortfolioPage />;
  const person = site.isParent
    ? teamMembers.find((member) => key === `leadership/${member.slug}`)
    : undefined;
  if (person) return <TeamProfile person={person} />;
  const page = pages[key];
  if (!page) notFound();
  return <EditorialPage page={page} />;
}

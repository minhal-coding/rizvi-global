import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { pages, contactRoutes } from '@/content/pages';
import { absoluteUrl, shareImages, site } from '@/content/site';
import { ContactPage } from '@/components/ContactPage';
import { EditorialPage } from '@/components/EditorialPage';

export const dynamicParams = false;
export function generateStaticParams() {
  return [...Object.keys(pages), ...contactRoutes].map((path) => ({
    slug: path.split('/'),
  }));
}
type Props = { params: Promise<{ slug: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const key = (await params).slug.join('/');
  const page = pages[key];
  const title =
    key === 'contact'
      ? 'Contact'
      : key === 'request-quote'
        ? 'Request a Construction Estimate'
        : page?.kind === 'construction'
          ? 'Construction Consulting & Estimating'
          : page?.kind === 'healthcare'
            ? 'Healthcare Management · Planned Services'
            : page?.title;
  const description =
    key === 'contact'
      ? 'Start a business conversation with Rizvi Global Consulting. Share your project priorities and specialist consulting needs.'
      : key === 'request-quote'
        ? 'Request a customized quotation for construction takeoffs, estimating and bid support.'
        : page?.description;
  const indexable = site.indexable && page?.kind !== 'legal';
  return {
    title,
    description,
    robots: { index: indexable, follow: indexable },
    alternates: { canonical: indexable ? absoluteUrl(`/${key}`) : undefined },
    openGraph: {
      title: `${title} | Rizvi Global Consulting`,
      description,
      url: absoluteUrl(`/${key}`),
      images: shareImages,
    },
  };
}
export default async function Page({ params }: Props) {
  const key = (await params).slug.join('/');
  if (contactRoutes.includes(key)) return <ContactPage quote={key === 'request-quote'} />;
  const page = pages[key];
  if (!page) notFound();
  return <EditorialPage page={page} />;
}

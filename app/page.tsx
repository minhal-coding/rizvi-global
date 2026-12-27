import type { Metadata } from 'next';
import { HomePage } from '@/components/HomePage';
import { DivisionHome } from '@/components/DivisionHome';
import { YamHome } from '@/components/YamHome';
import { absoluteUrl, shareImages, site } from '@/content/site';
import { divisions } from '@/content/divisions';

const division = divisions.find((item) => item.id === site.edition);
const title = division
  ? site.edition === 'construction'
    ? `${division.title} | Construction Estimating & Takeoffs`
    : `${division.title} | ${site.name}`
  : `${site.name} | Three disciplines. One shared vision.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description:
    division?.introduction ||
    'One international consulting firm connecting construction, technology and healthcare management. Meet our team, purpose and specialist divisions.',
  alternates: { canonical: site.indexable ? absoluteUrl('/') : undefined },
  openGraph: {
    title,
    description: division?.introduction || 'Three disciplines. One shared vision.',
    url: absoluteUrl('/'),
    images: shareImages,
  },
};
export default function Home() {
  return site.isParent ? (
    <HomePage />
  ) : site.edition === 'construction' ? (
    <YamHome />
  ) : (
    <DivisionHome />
  );
}

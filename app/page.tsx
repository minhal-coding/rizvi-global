import type { Metadata } from 'next';
import { HomePage } from '@/components/HomePage';
import { absoluteUrl, shareImages, site } from '@/content/site';

export const metadata: Metadata = {
  title: { absolute: 'Rizvi Global | Specialized Consulting & Technology' },
  alternates: { canonical: site.indexable ? absoluteUrl('/') : undefined },
  openGraph: {
    title: 'Specialized consulting. Connected by technology.',
    description: 'Construction expertise, healthcare strategy and technology-enabled workflows.',
    url: absoluteUrl('/'),
    images: shareImages,
  },
};
export default function Home() {
  return <HomePage />;
}

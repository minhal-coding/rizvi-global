import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { asset, shareImages, site } from '@/content/site';
import { divisions } from '@/content/divisions';
import { getDivisionBranding } from '@/content/division-branding';
import './globals.css';
import './enterprise.css';
import './service-cards.css';
import './leadership.css';
import './brand.css';
import './mobile.css';
import './group.css';
import './team-network.css';
import './division-brand.css';
import './healthcare.css';
import './yam.css';
import './yam-portfolio.css';

const iconPrefix = getDivisionBranding(site.edition)?.iconPrefix || '/images/brand/rgc';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: site.edition === 'construction' ? '#151713' : '#0d1723',
};

export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s | ${site.name}${site.isParent || site.edition === 'construction' ? '' : ` · ${divisions.find((division) => division.id === site.edition)?.title}`}`,
  },
  description:
    site.edition === 'construction'
      ? 'YAM Estimation provides construction estimating, quantity takeoffs, material costing and bid support for contractors and builders.'
      : 'Rizvi Global Consulting connects construction consulting, technology and IT, and healthcare management under one shared vision.',
  robots: { index: site.indexable, follow: site.indexable },
  icons: {
    icon: [
      { url: asset(`${iconPrefix}-icon-32.png`), sizes: '32x32', type: 'image/png' },
      { url: asset(`${iconPrefix}-icon-192.png`), sizes: '192x192', type: 'image/png' },
    ],
    apple: { url: asset(`${iconPrefix}-apple-icon.png`), sizes: '180x180', type: 'image/png' },
  },
  openGraph: {
    type: 'website',
    siteName: divisions.find((division) => division.id === site.edition)?.title || site.name,
    images: shareImages,
  },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body data-site-edition={site.edition}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

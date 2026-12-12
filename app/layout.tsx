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

const iconPrefix = getDivisionBranding(site.edition)?.iconPrefix || '/images/brand/rgc';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0d1723',
};

export const metadata: Metadata = {
  title: {
    default: 'Rizvi Global Consulting',
    template: `%s | ${site.name}${site.isParent ? '' : ` · ${divisions.find((division) => division.id === site.edition)?.title}`}`,
  },
  description:
    'Rizvi Global Consulting connects construction consulting, technology and IT, and healthcare management under one shared vision.',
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
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        {!site.isParent && (
          <div className="division-identity">
            <div className="container">
              <span>{divisions.find((division) => division.id === site.edition)?.title}</span>
              <a href={site.parentHref}>
                Parent company <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

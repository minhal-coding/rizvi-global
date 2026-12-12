import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { asset, shareImages, site } from '@/content/site';
import './globals.css';
import './enterprise.css';
import './service-cards.css';
import './leadership.css';
import './brand.css';
import './mobile.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0d1723',
};

export const metadata: Metadata = {
  title: {
    default: 'Construction Consulting & Estimating | Rizvi Global',
    template: '%s | Rizvi Global',
  },
  description:
    'Construction consulting, a developing healthcare division and technology-enabled project delivery. Explore Rizvi Global.',
  robots: { index: site.indexable, follow: site.indexable },
  icons: {
    icon: [
      { url: asset('/images/brand/rgc-icon-32.png'), sizes: '32x32', type: 'image/png' },
      { url: asset('/images/brand/rgc-icon-192.png'), sizes: '192x192', type: 'image/png' },
    ],
    apple: { url: asset('/images/brand/rgc-apple-icon.png'), sizes: '180x180', type: 'image/png' },
  },
  openGraph: { type: 'website', siteName: site.name, images: shareImages },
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
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

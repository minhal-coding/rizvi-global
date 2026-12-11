import Link from 'next/link';
import { nav, site } from '@/content/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div>
          <Link href="/" className="wordmark">
            {site.name}
          </Link>
          <p>{site.tagline}</p>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
        </div>
        <div className="footer-links">
          <nav aria-label="Footer navigation">
            {nav.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
          <nav aria-label="Consulting divisions">
            <Link href="/services/construction">Construction consulting</Link>
            <Link href="/services/healthcare">Healthcare consulting</Link>
            <Link href="/services/technology">Technology & AI</Link>
            <Link href="/request-quote">Request an estimate</Link>
          </nav>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getUTCFullYear()} {site.name}
        </span>
        <span>Development preview · Public launch pending</span>
      </div>
    </footer>
  );
}

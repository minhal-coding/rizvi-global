import { SiteLink as Link } from './SiteLink';
import { nav, site } from '@/content/site';
import { divisions, divisionHref } from '@/content/divisions';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const standalone = site.edition === 'construction';
  return (
    <footer className="site-footer enterprise-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link
            href="/"
            className="brand-home"
            aria-label={
              divisions.find((division) => division.id === site.edition)?.title || site.name
            }
          >
            <BrandLogo footer />
          </Link>
          <p>{site.tagline}</p>
          {!site.isParent && !standalone && <a href={site.parentHref}>Visit our parent company</a>}
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
        </div>
        {!standalone && (
          <nav aria-label="Divisions footer navigation">
            <h2>Our divisions</h2>
            {divisions.map((division) => (
              <a key={division.id} href={divisionHref(division.id)}>
                {division.title}
              </a>
            ))}
          </nav>
        )}
        <nav aria-label="Website footer navigation">
          <h2>{standalone ? 'Explore' : site.isParent ? 'Company' : 'This division'}</h2>
          {nav
            .filter((item) => item.href !== '/contact')
            .map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
        </nav>
        <nav aria-label="Contact and notices footer navigation">
          <h2>Get in touch</h2>
          <Link href="/contact">Contact</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getUTCFullYear()} {site.name}. All rights reserved.
        </span>
        <span>
          {site.edition === 'construction'
            ? 'Construction estimating & takeoffs'
            : 'Development preview · Public launch pending'}
        </span>
      </div>
    </footer>
  );
}

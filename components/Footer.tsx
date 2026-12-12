import { SiteLink as Link } from './SiteLink';
import { site } from '@/content/site';
import { BrandLogo } from './BrandLogo';
const columns = [
  {
    title: 'Expertise',
    links: [
      ['Construction consulting', '/services/construction'],
      ['Healthcare consulting', '/services/healthcare'],
      ['Technology & IT', '/services/technology'],
      ['Industries', '/industries'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '/about'],
      ['Leadership', '/leadership'],
      ['Our approach', '/approach'],
      ['Insights', '/insights'],
    ],
  },
  {
    title: 'Get in touch',
    links: [
      ['Contact', '/contact'],
      ['Request an estimate', '/request-quote'],
      ['Privacy', '/privacy'],
      ['Terms', '/terms'],
    ],
  },
];
export function Footer() {
  return (
    <footer className="site-footer enterprise-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand-home" aria-label="Rizvi Global">
            <BrandLogo footer />
          </Link>
          <p>{site.tagline}</p>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
          {site.phone && <a href={`tel:${site.phone}`}>{site.phone}</a>}
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={`${column.title} footer navigation`}>
            <h2>{column.title}</h2>
            {column.links.map(([label, href]) => (
              <Link href={href} key={href}>
                {label}
              </Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getUTCFullYear()} {site.name}. All rights reserved.
        </span>
        <span>Development preview · Public launch pending</span>
      </div>
    </footer>
  );
}

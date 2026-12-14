import Image from 'next/image';
import { SiteLink as Link } from './SiteLink';
import { asset } from '@/content/site';
import { CTA, SectionHeading, Team, TextLink } from './Sections';
import { DivisionCards } from './DivisionCards';
import { GlobalNetwork } from './GlobalNetwork';
import { InternationalCollaboration } from './InternationalCollaboration';

export function HomePage() {
  return (
    <>
      <section className="enterprise-hero">
        <div className="hero-image enterprise-hero-media">
          <Image
            src={asset('/images/enterprise-hero.webp')}
            alt="Conceptual waterfront business district at blue hour"
            width={1920}
            height={824}
            preload
            sizes="100vw"
          />
        </div>
        <div className="container enterprise-hero-copy">
          <h1>
            Three disciplines.
            <br />
            One shared vision.
          </h1>
          <p>
            Rizvi Global Consulting brings construction, technology and healthcare management
            together within one international consulting firm.
          </p>
          <div className="button-row">
            <Link href="/divisions" className="button shiny-link">
              Explore our divisions
            </Link>
            <TextLink href="/about">Meet the company</TextLink>
          </div>
        </div>
      </section>
      <section className="section container expertise-section">
        <SectionHeading label="Our divisions" title="Specialist focus. Shared ambition." />
        <DivisionCards />
      </section>
      <section className="section why-section">
        <div className="container">
          <SectionHeading label="Our purpose" title="Build expertise. Create lasting value." />
          <div className="principles parent-principles">
            {[
              ['Clear direction', 'A shared vision for our people and divisions.'],
              ['Trusted relationships', 'Integrity and accountability at the center.'],
              ['Sustainable growth', 'Specialist capabilities with an international outlook.'],
            ].map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <TextLink href="/purpose">Our purpose &amp; goals</TextLink>
        </div>
      </section>
      <section className="section container leadership-section">
        <SectionHeading label="Our team" title="Different disciplines. Shared direction." />
        <Team />
        <TextLink href="/leadership">Meet the team</TextLink>
      </section>
      <GlobalNetwork />
      <InternationalCollaboration />
      <CTA />
    </>
  );
}

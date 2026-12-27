import { SiteLink as Link } from './SiteLink';
import Image from 'next/image';
import type { PageContent } from '@/content/pages';
import {
  approvedSamples,
  constructionFAQs,
  constructionServices,
  constructionPricing,
  tradeCoverage,
} from '@/content/services';
import { approvals, asset } from '@/content/site';
import { Arrow } from './Arrow';
import { CTA, Process, SectionHeading, TextLink } from './Sections';
import { TeamDirectory } from './TeamDirectory';
import { GlobalNetwork } from './GlobalNetwork';
import { InternationalCollaboration } from './InternationalCollaboration';
import { TeamDelivery } from './TeamDelivery';
import { ServiceCards } from './ServiceCards';
import { DivisionCards } from './DivisionCards';
import { teamEditorial } from '@/content/team-editorial';
import { HealthcarePortfolio } from './HealthcarePortfolio';

export function EditorialPage({ page }: { page: PageContent }) {
  const legal = page.kind === 'legal';
  const cardDivision = page.kind === 'healthcare' || page.kind === 'technology' ? page.kind : null;
  const firstCardSection = page.sections.find((section) => section.items?.length);
  return (
    <>
      <div
        className={`page-intro container ${cardDivision || page.kind === 'construction' ? 'service-catalog-intro' : ''}`}
      >
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Arrow />
          <span>{page.label}</span>
        </nav>
        <p className="eyebrow">{page.label}</p>
        <h1>{page.title}</h1>
        <p className="intro-text">{page.intro}</p>
        {page.kind === 'leadership' && <p>{teamEditorial.locationNote}</p>}
        {page.kind === 'construction' && (
          <div className="button-row">
            <Link href="/request-quote" className="button">
              Request an estimate
            </Link>
            <Link href="/approach" className="button button-outline">
              Our engagement approach
            </Link>
          </div>
        )}
      </div>
      <div className={`container ${legal ? 'legal-content' : ''}`}>
        {page.kind === 'healthcare' && <HealthcarePortfolio />}
        {page.kind === 'about' && (
          <figure className="brand-artwork">
            <Image
              src={asset('/images/brand/rgc-consulting-emblem.png')}
              alt="Rizvi Global Consulting emblem with construction, healthcare and business operations symbols."
              width={1200}
              height={800}
              sizes="(max-width: 760px) 100vw, 960px"
            />
          </figure>
        )}
        {page.kind === 'services' && (
          <div className="service-overview">
            <DivisionCards />
          </div>
        )}
        {page.kind === 'construction' && (
          <>
            <section className="detail-service-list">
              <SectionHeading
                label="Core services"
                title="From plans to organized project information."
              />
              <ServiceCards items={constructionServices} division="construction" featured />
              <p className="note-band">
                Estimates are decision support based on supplied information and stated assumptions.
                They do not guarantee actual costs or constitute certified engineering deliverables.
              </p>
            </section>
            <section className="editorial-section catalog-section">
              <SectionHeading label="Trade expertise" title="The detail behind the scope." />
              <ServiceCards items={tradeCoverage} division="construction" />
            </section>
            <section className="construction-pricing section">
              <SectionHeading
                label="Pricing guidance"
                title="A starting point for your estimate."
              />
              <ServiceCards items={constructionPricing} division="construction" pricing />
              <p className="note-band">
                Starting prices are in USD and are minimums, not fixed project fees. Final pricing
                depends on the drawings, trade coverage, complexity and deadline. Typical turnaround
                is 24–48 hours for suitable projects after receipt of the required information.
                Fees, deliverables and timing are confirmed in your quotation.
              </p>
            </section>
          </>
        )}
        {page.kind === 'approach' && <Process detailed />}
        {page.kind === 'leadership' && <TeamDirectory />}
        {page.sections.map((section) =>
          cardDivision && section.items ? (
            <section className="editorial-section catalog-section" key={section.title}>
              <SectionHeading label={section.label} title={section.title} />
              {section.body && <p className="catalog-description">{section.body}</p>}
              <ServiceCards
                items={section.items}
                division={cardDivision}
                featured={section === firstCardSection}
              />
              {section.link && (
                <TextLink href={section.link.href} global={section.link.global}>
                  {section.link.label}
                </TextLink>
              )}
            </section>
          ) : (
            <section className="editorial-section" key={section.title}>
              <div>
                {section.label && <p className="eyebrow">{section.label}</p>}
                <h2>{section.title}</h2>
              </div>
              <div className="editorial-content">
                {section.body && <p>{section.body}</p>}
                {section.items && (
                  <ul className="content-list">
                    {section.items.map((item) => (
                      <li key={item.title}>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {section.link && (
                  <TextLink href={section.link.href} global={section.link.global}>
                    {section.link.label}
                  </TextLink>
                )}
              </div>
            </section>
          ),
        )}
        {page.kind === 'construction' && (
          <>
            <section className="section">
              <SectionHeading
                label="The engagement"
                title="Define the scope. Coordinate the work."
              />
              <Process detailed />
            </section>
            {approvals.sampleDeliverables && approvedSamples.length > 0 && (
              <section className="section sample-section" id="sample-work">
                <SectionHeading
                  label="From our estimating work"
                  title="See how the detail comes together."
                />
                <div className="sample-grid">
                  {approvedSamples.map((sample) => (
                    <article key={sample.href}>
                      <a
                        href={asset(sample.href)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${sample.title.toLowerCase()} (opens image in a new tab)`}
                      >
                        <Image
                          src={asset(sample.href)}
                          alt={sample.title}
                          width={1080}
                          height={1080}
                          loading="lazy"
                          sizes="(max-width: 760px) 100vw, 33vw"
                        />
                      </a>
                      <h3>{sample.title}</h3>
                      <a
                        className="text-link"
                        href={asset(sample.href)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>
                          View sample
                          <span className="sr-only">
                            : {sample.title} (opens image in a new tab)
                          </span>
                        </span>
                        <Arrow />
                      </a>
                    </article>
                  ))}
                </div>
              </section>
            )}
            <section className="faq-section">
              <SectionHeading label="Questions, answered" title="What to know before you begin." />
              <div className="faq-list">
                {constructionFAQs.map((item) => (
                  <details key={item.question}>
                    <summary>
                      {item.question}
                      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
      {page.kind === 'leadership' && (
        <>
          <TeamDelivery />
          <GlobalNetwork />
          <InternationalCollaboration />
        </>
      )}
      {!legal && <CTA />}
    </>
  );
}

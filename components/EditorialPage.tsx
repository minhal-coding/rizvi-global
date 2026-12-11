import Link from 'next/link';
import Image from 'next/image';
import type { PageContent } from '@/content/pages';
import {
  approvedHealthcareServices,
  approvedSamples,
  constructionFAQs,
  constructionServices,
  constructionPricing,
  tradeCoverage,
} from '@/content/services';
import { approvals, asset } from '@/content/site';
import { Arrow } from './Arrow';
import { CTA, Expertise, Process, SectionHeading, Team, TextLink } from './Sections';

export function EditorialPage({ page }: { page: PageContent }) {
  const legal = page.kind === 'legal';
  return (
    <>
      <div className="page-intro container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Arrow />
          <span>{page.label}</span>
        </nav>
        <p className="eyebrow">{page.label}</p>
        <h1>{page.title}</h1>
        <p className="intro-text">{page.intro}</p>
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
        {page.kind === 'services' && (
          <div className="service-overview">
            <Expertise />
            <div className="technology-summary">
              <h2>Technology as an enabling layer.</h2>
              <div>
                <p>
                  Software, automation and AI-assisted workflows support coordination and review
                  across the consulting model. Capabilities and safeguards are scoped to the
                  project.
                </p>
                <TextLink href="/services/technology">Explore technology &amp; AI</TextLink>
              </div>
            </div>
          </div>
        )}
        {page.kind === 'construction' && (
          <>
            <section className="detail-service-list">
              <SectionHeading
                label="Core services"
                title="From plans to organized project information."
              />
              <ol className="service-rows">
                {constructionServices.map((service, i) => (
                  <li key={service.title}>
                    <span className="index">0{i + 1}</span>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                  </li>
                ))}
              </ol>
              <p className="note-band">
                Estimates are decision support based on supplied information and stated assumptions.
                They do not guarantee actual costs or constitute certified engineering deliverables.
              </p>
            </section>
            <section className="editorial-section">
              <div>
                <p className="eyebrow">Trade expertise</p>
                <h2>The detail behind the scope.</h2>
              </div>
              <ul className="content-list">
                {tradeCoverage.map((trade) => (
                  <li key={trade.title}>
                    <h3>{trade.title}</h3>
                    <p>{trade.body}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="construction-pricing section">
              <SectionHeading
                label="Pricing guidance"
                title="A starting point for your estimate."
              />
              <div className="pricing-rows">
                {constructionPricing.map((tier) => (
                  <article key={tier.title}>
                    <div>
                      <h3>{tier.title}</h3>
                      <p className="price">{tier.price}</p>
                    </div>
                    <p>{tier.body}</p>
                    <TextLink href="/request-quote">Request a quote</TextLink>
                  </article>
                ))}
              </div>
              <p className="note-band">
                Pricing is in USD and depends on the agreed scope. Typical turnaround is 24–48 hours
                for suitable projects after receipt of the required information. Fees, deliverables
                and timing are confirmed in your quotation.
              </p>
            </section>
          </>
        )}
        {page.kind === 'approach' && <Process detailed />}
        {page.kind === 'leadership' && <Team detailed />}
        {page.kind === 'insights' && (
          <section className="empty-state">
            <h2>Our resource library is taking shape.</h2>
            <div>
              <p>
                No resources have been published yet. In the meantime, explore our construction
                services and the way we approach project delivery.
              </p>
              <TextLink href="/services/construction">Explore construction consulting</TextLink>
              <br />
              <br />
              <TextLink href="/approach">Our engagement approach</TextLink>
            </div>
          </section>
        )}
        {page.sections.map((section) => (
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
              {section.link && <TextLink href={section.link.href}>{section.link.label}</TextLink>}
            </div>
          </section>
        ))}
        {page.kind === 'healthcare' &&
          approvals.healthcareLaunch &&
          approvedHealthcareServices.length > 0 && (
            <section className="editorial-section">
              <h2>Approved healthcare services</h2>
              <ul className="content-list">
                {approvedHealthcareServices.map((service) => (
                  <li key={service.title}>
                    <h3>{service.title}</h3>
                    <p>{service.body}</p>
                  </li>
                ))}
              </ul>
            </section>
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
              <section className="section sample-section">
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
      {!legal && <CTA />}
    </>
  );
}

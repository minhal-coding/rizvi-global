import Image from 'next/image';
import { divisions } from '@/content/divisions';
import { asset, site } from '@/content/site';
import { constructionServices } from '@/content/services';
import { healthcareHighlights, healthcarePositioning } from '@/content/healthcare';
import { technologySections } from '@/content/technology';
import { leadership } from '@/content/leadership';
import { SiteLink as Link } from './SiteLink';
import { CTA, SectionHeading, TextLink } from './Sections';
import { ServiceCards } from './ServiceCards';
import { AmbientHills } from './motion/AmbientHills';
import { TextScramble } from './motion/TextScramble';

export function DivisionHome() {
  const division = divisions.find((item) => item.id === site.edition)!;
  const healthcare = division.id === 'healthcare';
  const technology = division.id === 'technology';
  const highlights =
    division.id === 'construction'
      ? constructionServices.slice(0, 3)
      : healthcare
        ? healthcareHighlights
        : technologySections.flatMap((section) => (section.items || []).slice(0, 1));
  const lead = leadership.find((person) => person.name === 'Dr. Mahin Tahir')!;
  return (
    <>
      <section className={`enterprise-hero division-hero division-hero--${division.id}`}>
        <div className="hero-image enterprise-hero-media">
          <Image
            src={asset(`/images/${division.image}`)}
            alt={division.alt}
            width={960}
            height={720}
            preload
            sizes="100vw"
          />
        </div>
        <div className="container enterprise-hero-copy">
          <h1>{division.headline}</h1>
          <p>{division.introduction}</p>
          <div className="button-row">
            <Link href="/services" className="button shiny-link">
              {healthcare ? 'Explore planned services' : 'Explore services'}
            </Link>
            <TextLink
              href={
                division.id === 'construction'
                  ? '/request-quote'
                  : healthcare
                    ? '/contact?interest=healthcare'
                    : '/contact?interest=technology'
              }
            >
              {division.id === 'construction'
                ? 'Request an estimate'
                : healthcare
                  ? 'Discuss your practice'
                  : 'Discuss your project'}
            </TextLink>
          </div>
        </div>
      </section>
      <section className="section container">
        {healthcare && (
          <>
            <p className="division-status">In development · Business planning inquiries only</p>
            <p className="catalog-description">{healthcarePositioning.audience}</p>
          </>
        )}
        <SectionHeading
          title={
            healthcare
              ? 'One practice lifecycle. Six connected capabilities.'
              : technology
                ? 'The right capability for your next step.'
                : 'The detail behind better project decisions.'
          }
        />
        <ServiceCards items={highlights} division={division.id} featured />
        <div className="division-section-link">
          <TextLink href="/services">
            {healthcare ? 'View all planned services' : 'View all services'}
          </TextLink>
        </div>
      </section>
      {technology ? (
        <section className="technology-band">
          <AmbientHills />
          <div className="container technology-content">
            <p className="eyebrow">
              <TextScramble text={division.title} />
            </p>
            <h2>
              Intelligence in the workflow.
              <br />
              People at the center.
            </h2>
            <p className="technology-description">
              From the first brief to launch and support, connect technical choices with your
              business priorities.
            </p>
            <TextLink href="/approach">Our approach</TextLink>
          </div>
        </section>
      ) : healthcare ? (
        <section className="division-lead section why-section">
          <div className="container division-lead-grid">
            <Image
              src={asset(lead.photo)}
              alt={lead.name}
              width={720}
              height={892}
              sizes="(max-width: 680px) 70vw, 280px"
            />
            <div>
              <SectionHeading title="Led by healthcare insight." />
              <h3>{lead.name}</h3>
              <p className="team-role">{lead.role}</p>
              <p>{lead.bio}</p>
              <p className="division-care-note">
                This website introduces planned practice operations support. It does not provide
                medical advice, treatment or appointment booking. Please share business information
                only.
              </p>
              <TextLink href="/approach">Our development roadmap</TextLink>
            </div>
          </div>
        </section>
      ) : (
        <section className="section why-section">
          <div className="container">
            <SectionHeading title="From plans to an agreed deliverable." />
            <div className="audience-rows">
              {[
                [
                  'Contractors & builders',
                  'Quantities and estimates aligned to the project scope.',
                ],
                ['Specialty trades', 'Trade-specific takeoffs with stated assumptions.'],
                ['Developers', 'Organized cost information for planning decisions.'],
              ].map(([title, body]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
            <TextLink href="/services#sample-work">Explore estimating samples</TextLink>
          </div>
        </section>
      )}
      <CTA />
    </>
  );
}

import {
  healthcareAudiences,
  healthcareAvailability,
  healthcareCategories,
  healthcareLifecycle,
  healthcarePackages,
} from '@/content/healthcare';
import { divisionHref } from '@/content/divisions';
import { asset } from '@/content/site';
import { serviceInquiryHref } from '@/lib/service-inquiry';
import { SectionHeading, TextLink } from './Sections';
import { ServiceCards } from './ServiceCards';
import { Arrow } from './Arrow';
import { Reveal } from './motion/Reveal';

export function HealthcarePortfolio() {
  return (
    <>
      <p className="note-band healthcare-availability">{healthcareAvailability}</p>
      <section className="healthcare-lifecycle" aria-labelledby="practice-lifecycle-title">
        <SectionHeading
          label="The physician practice lifecycle"
          title="Connected from launch onward."
        />
        <h2 className="sr-only" id="practice-lifecycle-title">
          Physician practice lifecycle
        </h2>
        <ol>
          {healthcareLifecycle.map((step, index) => (
            <li key={step}>
              <a href={`#${healthcareCategories[index].id}`}>
                <span className="healthcare-step" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{step}</span>
                {index < healthcareLifecycle.length - 1 && <Arrow />}
              </a>
            </li>
          ))}
        </ol>
        <TextLink href="#practice-packages">Explore practice packages</TextLink>
      </section>
      {healthcareCategories.map((category, index) => (
        <section
          className={`healthcare-category ${index === 0 ? 'healthcare-category-first' : ''}`}
          id={category.id}
          key={category.id}
          aria-labelledby={`${category.id}-title`}
        >
          <Reveal>
            <p className="eyebrow">{String(index + 1).padStart(2, '0')} · Planned service area</p>
            <h2 id={`${category.id}-title`}>{category.title}</h2>
            <p className="catalog-description">{category.body}</p>
            <ul className="healthcare-service-list">
              {category.services.map((service) => (
                <li key={service}>
                  <a
                    href={asset(serviceInquiryHref('healthcare', service))}
                    aria-label={`Discuss this service: ${service}`}
                  >
                    <span>{service}</span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
            <p className="healthcare-scope-note">{category.note}</p>
            <TextLink href={serviceInquiryHref('healthcare', category.title)}>
              Discuss Your Practice
            </TextLink>
            {category.id === 'healthcare-technology' && (
              <div className="division-section-link">
                <TextLink href={divisionHref('technology')} global>
                  Explore RGC Tech and AI
                </TextLink>
              </div>
            )}
          </Reveal>
        </section>
      ))}
      <section className="catalog-section section" id="practice-packages">
        <SectionHeading
          label="Planned engagement packages"
          title="Start with your practice’s priorities."
        />
        <p className="catalog-description">
          Discuss a proposed scope for launch, revenue operations or an integrated partnership.
          Packages remain in development; availability and terms require an agreed proposal and
          launch readiness.
        </p>
        <ServiceCards
          items={healthcarePackages}
          division="healthcare"
          inquiryLabel="Request a Proposal"
        />
      </section>
      <section className="healthcare-audiences section">
        <SectionHeading
          label="Intended practices & specialties"
          title="Built around independent physician practices."
        />
        <p>Our initial focus is independent U.S. practices with one to five providers.</p>
        <ul>
          {healthcareAudiences.map((audience) => (
            <li key={audience}>{audience}</li>
          ))}
        </ul>
        <p className="healthcare-scope-note">
          Dental practices are a later expansion opportunity. Large hospitals and healthcare systems
          are future expansion opportunities, rather than the initial target market.
        </p>
      </section>
    </>
  );
}

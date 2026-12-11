import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/content/site';
import { CTA, Expertise, Process, SectionHeading, Team, TextLink } from './Sections';

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>
            Specialized consulting.
            <br />
            Connected by technology.
          </h1>
          <p>
            Construction expertise, healthcare strategy and technology-enabled workflows. Built
            around clarity, accountability and your next project.
          </p>
          <div className="button-row">
            <Link href="/contact" className="button">
              Discuss your project
            </Link>
            <Link href="/services" className="button button-outline">
              Explore our expertise
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src={asset('/images/architecture.webp')}
            alt="Conceptual white architectural facade curving toward a clear blue sky"
            width={1200}
            height={1500}
            preload
            sizes="(max-width: 700px) 100vw, 46vw"
          />
        </div>
      </section>
      <section className="section expertise-section container">
        <SectionHeading
          label="Our expertise"
          title="Specialist knowledge. A connected perspective."
        />
        <Expertise />
      </section>
      <section className="technology-band">
        <div className="container technology-grid">
          <SectionHeading
            label="Technology as an enabler"
            title="Better connected. Thoughtfully delivered."
          />
          <div>
            <p>
              Practical software, automation and AI-assisted workflows help specialists coordinate
              work and review deliverables. Human judgment stays at the center.
            </p>
            <TextLink href="/services/technology">Explore technology &amp; AI</TextLink>
          </div>
        </div>
        <svg className="architecture-lines" viewBox="0 0 1000 260" fill="none" aria-hidden="true">
          <path
            d="m0 259 1000-180M340 260V180L800 20l200 65M490 260V170l210-35 300 110M700 135v125M800 20v240M835 33v227M520 165v95"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </section>
      <section className="section container">
        <SectionHeading label="Who we serve" title="Built around the work you do." />
        <div className="audience-rows">
          {[
            ['General contractors', 'Scope clarity before the bid.'],
            ['Builders & developers', 'Structured information for project decisions.'],
            ['Specialty contractors', 'Quantities and estimates aligned to your scope.'],
            ['Healthcare organizations', 'Exploring operations and technology needs.'],
          ].map(([title, body]) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <TextLink href="/industries">Explore industries</TextLink>
      </section>
      <section className="section why-section">
        <div className="container">
          <SectionHeading
            label="Why Rizvi Global"
            title="A clear point of contact. A considered way forward."
          />
          <div className="principles">
            {[
              [
                'Specialist perspective',
                'Construction, estimation and delivery insight in one place.',
              ],
              ['Structured delivery', 'A clear, methodical process from scope to handoff.'],
              [
                'Accountable coordination',
                'Aligned communication and follow-through across the work.',
              ],
              ['Flexible engagement', 'Support that fits your priorities, timeline and team.'],
            ].map(([title, body], i) => (
              <article key={title}>
                <span className="index">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section container approach-section">
        <SectionHeading
          label="Our approach"
          title="From first conversation to a clear deliverable."
        />
        <Process />
        <TextLink href="/approach">Our engagement approach</TextLink>
      </section>
      <section className="section container leadership-section">
        <SectionHeading label="Our leadership" title="Different disciplines. Shared direction." />
        <Team />
        <TextLink href="/leadership">Meet the founding team</TextLink>
      </section>
      <CTA />
    </>
  );
}

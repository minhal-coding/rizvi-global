import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/content/site';
import { CTA, Process, SectionHeading, Team, TextLink } from './Sections';
import { GlowFrame } from './motion/GlowFrame';
import { AmbientHills } from './motion/AmbientHills';
import { TextScramble } from './motion/TextScramble';

const expertise = [
  {
    title: 'Construction consulting',
    image: 'architecture.webp',
    alt: 'Conceptual white architectural facade',
    body: 'Quantity takeoffs, cost estimation and bid support for contractors and builders.',
    href: '/services/construction',
  },
  {
    title: 'Healthcare consulting',
    image: 'healthcare.webp',
    alt: 'Conceptual healthcare facility interior with no patients or records',
    body: 'Bringing clinical insight, operational thinking and technology strategy together.',
    href: '/services/healthcare',
    development: true,
  },
  {
    title: 'Technology & AI',
    image: 'technology.webp',
    alt: 'Conceptual engineered metal fins and glass in cool blue light',
    body: 'Practical software and AI-assisted workflows that connect people, processes and information.',
    href: '/services/technology',
  },
];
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
            Specialized consulting.
            <br />
            Connected by technology.
          </h1>
          <p>
            Construction expertise, healthcare insight and practical technology. Bringing clarity to
            complex work.
          </p>
          <div className="button-row">
            <Link href="/contact" className="button shiny-link">
              Discuss your project
            </Link>
            <TextLink href="/services">Explore our expertise</TextLink>
          </div>
        </div>
      </section>
      <section className="section container expertise-section">
        <SectionHeading label="Our expertise" title="The right expertise. A shared direction." />
        <div className="expertise-editorial">
          {expertise.map((item) => (
            <article key={item.href}>
              <GlowFrame className="expertise-photo">
                <Link href={item.href} aria-label={`Explore ${item.title.toLowerCase()}`}>
                  <Image
                    src={asset(`/images/${item.image}`)}
                    alt={item.alt}
                    width={960}
                    height={720}
                    loading="lazy"
                    sizes="(max-width: 680px) 100vw, 33vw"
                  />
                </Link>
              </GlowFrame>
              <h3>{item.title}</h3>
              {item.development && <span className="development-label">In development</span>}
              <p>{item.body}</p>
              <TextLink
                href={item.href}
              >{`Explore ${item.title === 'Technology & AI' ? 'technology & AI' : item.title.startsWith('Construction') ? 'construction' : 'healthcare'}`}</TextLink>
            </article>
          ))}
        </div>
      </section>
      <section className="technology-band">
        <AmbientHills />
        <div className="container technology-content">
          <p className="eyebrow">
            <TextScramble text="Technology & AI" />
          </p>
          <h2>
            Intelligence in the workflow.
            <br />
            People at the center.
          </h2>
          <p className="technology-description">
            Software, automation and AI-assisted processes support coordination, review and
            practical decision-making.
          </p>
          <TextLink href="/services/technology">Explore technology &amp; AI</TextLink>
          <div className="capability-rail">
            {[
              [
                'Define the requirements',
                'Turn project and operational needs into clear, actionable requirements.',
              ],
              [
                'Connect the workflow',
                'Bring people, information and processes together for consistent execution.',
              ],
              [
                'Review with judgment',
                'Use human oversight and specialist knowledge to validate the work.',
              ],
            ].map(([title, body]) => (
              <GlowFrame className="capability" key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </GlowFrame>
            ))}
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionHeading label="Who we serve" title="Built around the work you do." />
        <div className="audience-rows">
          {[
            ['General contractors', 'Scope clarity before the bid.'],
            ['Builders & developers', 'Structured project information.'],
            ['Specialty contractors', 'Quantities aligned to your trade.'],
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
            title="Clear accountability. From scope to handoff."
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
            ].map(([title, body]) => (
              <article key={title}>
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

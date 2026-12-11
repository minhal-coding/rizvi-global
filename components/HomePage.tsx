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
    linkLabel: 'Explore construction',
  },
  {
    title: 'Healthcare consulting',
    image: 'healthcare.webp',
    alt: 'Conceptual healthcare facility interior with no patients or records',
    body: 'Clinic management, virtual support and coordinated practice operations, led by Dr. Mahin Tahir.',
    href: '/services/healthcare',
    linkLabel: 'Explore healthcare',
    development: true,
  },
  {
    title: 'Technology & IT',
    image: 'technology.webp',
    alt: 'Conceptual engineered metal fins and glass in cool blue light',
    body: 'Software, digital marketing, e-commerce, data and managed IT services under one coordinated delivery model.',
    href: '/services/technology',
    linkLabel: 'Explore technology & IT',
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
              <TextLink href={item.href}>{item.linkLabel}</TextLink>
            </article>
          ))}
        </div>
      </section>
      <section className="technology-band">
        <AmbientHills />
        <div className="container technology-content">
          <p className="eyebrow">
            <TextScramble text="Technology & IT" />
          </p>
          <h2>
            Intelligence in the workflow.
            <br />
            People at the center.
          </h2>
          <p className="technology-description">
            Software, digital growth, data and IT services connect the systems you build with the
            way your business runs.
          </p>
          <TextLink href="/services/technology">Explore technology &amp; IT</TextLink>
          <div className="capability-rail">
            {[
              [
                'Build & connect',
                'Websites, applications and commerce platforms built around your requirements.',
              ],
              [
                'Reach & measure',
                'SEO, campaigns and analytics that connect visibility with informed decisions.',
              ],
              [
                'Operate & support',
                'Cloud, workplace platforms and managed IT with clear support responsibilities.',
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
            ['Digital & enterprise teams', 'Software, growth, data and IT operations.'],
            ['Healthcare organizations', 'Clinic management and care operations in development.'],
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

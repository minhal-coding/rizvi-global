import { SiteLink as Link } from './SiteLink';
import Image from 'next/image';
import { approvals, asset } from '@/content/site';
import { Arrow } from './Arrow';
import { leadership } from '@/content/leadership';
import { processSteps } from '@/content/services';
import { Reveal } from './motion/Reveal';

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link className="text-link" href={href}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
export function SectionHeading({ label, title }: { label?: string; title: string }) {
  return (
    <Reveal className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2>{title}</h2>
    </Reveal>
  );
}
export function Process({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={detailed ? 'process-detailed' : 'process-rail'}>
      {processSteps.map((step, i) => (
        <li key={step.title}>
          <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{step.title}</h3>
            {detailed && <p>{step.body}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
export function Team({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className={detailed ? 'team-detailed' : 'team-grid'}>
      {leadership.map((person) => (
        <article key={person.name}>
          {approvals.photos ? (
            <div className="team-portrait">
              <Image
                src={asset(person.photo)}
                alt={person.name}
                width={720}
                height={892}
                loading="lazy"
                sizes={
                  detailed ? '(max-width: 680px) 90vw, 280px' : '(max-width: 800px) 110px, 33vw'
                }
              />
            </div>
          ) : (
            <span className="initials" aria-hidden="true">
              {person.initials}
            </span>
          )}
          <div>
            <h3>{person.name}</h3>
            <p className="team-role">{person.role}</p>
            {detailed && (
              <>
                <p>{person.bio}</p>
                <p className="focus-line">{person.focus}</p>
                {person.profile && (
                  <a
                    className="text-link profile-link"
                    href={person.profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {person.profile.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                    <Arrow />
                  </a>
                )}
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
export function CTA() {
  return (
    <section className="cta-band">
      <div className="container">
        <h2>Bring your next project into focus.</h2>
        <p>Let’s talk about your scope, priorities and next steps.</p>
        <div className="button-row">
          <Link className="button shiny-link" href="/contact">
            Discuss your project
          </Link>
          <Link className="button button-outline light" href="/request-quote">
            Request an estimate
          </Link>
        </div>
      </div>
    </section>
  );
}

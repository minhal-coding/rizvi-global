import { SiteLink as Link } from './SiteLink';
import { site } from '@/content/site';
import { Arrow } from './Arrow';
import { leadership } from '@/content/leadership';
import { TeamCard } from './TeamCard';
import { processSteps } from '@/content/services';
import { Reveal } from './motion/Reveal';
import { YamCTA } from './YamCTA';

export function TextLink({
  href,
  children,
  global = false,
}: {
  href: string;
  children: React.ReactNode;
  global?: boolean;
}) {
  return (
    <Link className="text-link" href={href} global={global}>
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
export function Team() {
  return (
    <div className="team-directory-grid">
      {leadership.map((person) => (
        <TeamCard key={person.id} person={person} />
      ))}
    </div>
  );
}
export function CTA() {
  if (site.edition === 'construction') return <YamCTA />;
  return (
    <section className="cta-band">
      <div className="container">
        <h2>
          {site.isParent
            ? 'Let’s move forward, together.'
            : site.edition === 'healthcare'
              ? 'Plan the next chapter of your practice.'
              : 'Bring your next project into focus.'}
        </h2>
        <p>
          {site.isParent
            ? 'Connect with Rizvi Global Consulting.'
            : site.edition === 'healthcare'
              ? 'Start a business planning conversation with our developing healthcare division.'
              : 'Let’s talk about your scope, priorities and next steps.'}
        </p>
        <div className="button-row">
          <Link className="button shiny-link" href="/contact">
            {site.isParent
              ? 'Contact our team'
              : site.edition === 'healthcare'
                ? 'Discuss your practice'
                : 'Discuss your project'}
          </Link>
          {site.edition === 'construction' && (
            <Link className="button button-outline light" href="/request-quote">
              Request an estimate
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

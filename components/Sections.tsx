import { SiteLink as Link } from './SiteLink';
import Image from 'next/image';
import { approvals, asset } from '@/content/site';
import { Arrow } from './Arrow';
import { consultingTeam, leadership, type TeamMember } from '@/content/leadership';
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
function TeamPerson({
  person,
  detailed,
  associate = false,
}: {
  person: TeamMember;
  detailed: boolean;
  associate?: boolean;
}) {
  const Name = associate && !detailed ? 'h4' : 'h3';
  return (
    <article className={associate && !detailed ? 'team-consulting-card' : undefined}>
      {approvals.photos ? (
        <div className="team-portrait">
          <Image
            src={asset(person.photo)}
            alt={person.name}
            width={720}
            height={892}
            loading="lazy"
            sizes={
              detailed
                ? '(max-width: 680px) 90vw, 280px'
                : associate
                  ? '110px'
                  : '(max-width: 800px) 110px, (max-width: 1100px) 50vw, 25vw'
            }
          />
        </div>
      ) : (
        <span className="initials" aria-hidden="true">
          {person.initials}
        </span>
      )}
      <div className="leader-details">
        <Name className="leader-name">{person.name}</Name>
        <p className="team-role">{person.role}</p>
        {person.status && <span className="leader-status">{person.status}</span>}
        {person.location && <p className="leader-location">{person.location}</p>}
        {detailed && (
          <>
            <p>{person.bio}</p>
            <p className="focus-line">{person.focus}</p>
            {person.expertise && (
              <section
                className="leader-profile-section"
                aria-label={`${person.name} areas of expertise`}
              >
                <h4>Areas of expertise</h4>
                <ul className="leader-expertise">
                  {person.expertise.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </section>
            )}
            {person.responsibilities && (
              <section
                className="leader-profile-section"
                aria-label={`${person.name} proposed responsibilities`}
              >
                <h4>Proposed responsibilities at RGC</h4>
                <ul className="leader-responsibilities">
                  {person.responsibilities.map((responsibility) => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>
              </section>
            )}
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
  );
}

export function Team({ detailed = false }: { detailed?: boolean }) {
  const GroupHeading = detailed ? 'h2' : 'h3';
  return (
    <>
      <div className={detailed ? 'team-detailed' : 'team-grid'}>
        {leadership.map((person) => (
          <TeamPerson key={person.name} person={person} detailed={detailed} />
        ))}
      </div>
      <section
        className={`consulting-team ${detailed ? 'consulting-team-detailed' : 'consulting-team-compact'}`}
      >
        <GroupHeading className="consulting-team-heading">Our consulting team</GroupHeading>
        <div className={detailed ? 'team-detailed' : 'consulting-team-cards'}>
          {consultingTeam.map((person) => (
            <TeamPerson key={person.name} person={person} detailed={detailed} associate />
          ))}
        </div>
      </section>
    </>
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

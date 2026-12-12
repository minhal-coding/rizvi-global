import Image from 'next/image';
import { memberLocation, profileHref, teamMembers, type TeamMember } from '@/content/leadership';
import { asset } from '@/content/site';
import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';

function ProfileList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    items.length > 0 && (
      <section>
        <h2>{title}</h2>
        <ul className="profile-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    )
  );
}
export function TeamProfile({ person }: { person: TeamMember }) {
  const index = teamMembers.findIndex((member) => member.id === person.id);
  const previous = teamMembers[index - 1],
    next = teamMembers[index + 1];
  return (
    <article className="container professional-profile">
      <nav className="profile-back" aria-label="Team navigation">
        <Link href="/leadership/">Back to Our Team</Link>
      </nav>
      <header className="profile-header">
        <div className="profile-portrait">
          <Image
            src={asset(person.photo)}
            alt={`Corporate portrait of ${person.name}`}
            width={720}
            height={892}
            preload
            sizes="(max-width: 760px) 90vw, 340px"
          />
        </div>
        <div className="profile-identity">
          <h1>{person.name}</h1>
          <p className="profile-designation">{person.role}</p>
          {person.status && <span className="team-proposed">{person.status}</span>}
          <dl>
            <div>
              <dt>Department</dt>
              <dd>{person.department}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{memberLocation(person)}</dd>
            </div>
          </dl>
          <section className="profile-overview">
            <h2>Professional Overview</h2>
            <p>{person.bio}</p>
          </section>
          <Link className="button" href="/contact/">
            Contact Our Team <Arrow />
          </Link>
        </div>
      </header>
      <div className="profile-details">
        <section>
          <h2>Areas of Expertise</h2>
          <ul className="expertise-tags">
            {person.expertise.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>
        <ProfileList
          title={person.status ? 'Proposed Responsibilities' : 'Roles & Responsibilities'}
          items={person.responsibilities}
        />
        {person.experience.length > 0 && (
          <section className="profile-experience">
            <h2>Professional Experience & Projects</h2>
            {person.experience.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
            {person.profile && (
              <a
                className="profile-portfolio"
                href={person.profile.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {person.profile.label}
                <span className="sr-only"> (opens in a new tab)</span> <Arrow />
              </a>
            )}
          </section>
        )}
        <ProfileList title="Qualifications & Affiliations" items={person.qualifications} />
        {person.software && (
          <section>
            <h2>Technical Software</h2>
            <ul className="expertise-tags">
              {person.software.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <nav className="profile-pagination" aria-label="Adjacent team profiles">
        {previous ? (
          <Link href={profileHref(previous)}>
            <span>Previous Profile</span>
            {previous.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={profileHref(next)}>
            <span>Next Profile</span>
            {next.name}
            <Arrow />
          </Link>
        )}
      </nav>
    </article>
  );
}

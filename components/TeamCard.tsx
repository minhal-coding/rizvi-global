import Image from 'next/image';
import { asset } from '@/content/site';
import { memberLocation, profileHref, type TeamMember } from '@/content/leadership';
import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';

export function TeamCard({
  person,
  headingAs: Heading = 'h3',
}: {
  person: TeamMember;
  headingAs?: 'h3' | 'h4';
}) {
  return (
    <Link
      href={profileHref(person)}
      className="team-card"
      aria-label={`View profile: ${person.name}, ${person.role}`}
    >
      <div className="team-card-portrait team-portrait">
        <Image
          src={asset(person.photo)}
          alt={`Corporate portrait of ${person.name}`}
          width={720}
          height={892}
          loading="lazy"
          sizes="(max-width: 539px) 90vw, (max-width: 999px) 45vw, (max-width: 1399px) 30vw, 23vw"
        />
      </div>
      <div className="team-card-copy">
        <Heading className="team-card-name">{person.name}</Heading>
        <p className="team-card-role">{person.role}</p>
        <p className="team-card-location">{memberLocation(person)}</p>
        {person.status && <span className="team-proposed">{person.status}</span>}
        <span className="team-card-action">
          View Profile <Arrow />
        </span>
      </div>
    </Link>
  );
}

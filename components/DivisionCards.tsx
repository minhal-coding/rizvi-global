import Image from 'next/image';
import Link from 'next/link';
import { asset } from '@/content/site';
import { Arrow } from './Arrow';
import { GlowFrame } from './motion/GlowFrame';
import { Reveal } from './motion/Reveal';

const divisions = [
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

export function DivisionCards() {
  return (
    <div className="expertise-editorial division-card-grid">
      {divisions.map((item, index) => (
        <Reveal key={item.href} delay={index * 60}>
          <GlowFrame className="division-card">
            <article>
              <Link
                className="expertise-photo"
                href={item.href}
                aria-label={`Explore ${item.title.toLowerCase()}`}
              >
                <Image
                  src={asset(`/images/${item.image}`)}
                  alt={item.alt}
                  width={960}
                  height={720}
                  loading="lazy"
                  sizes="(max-width: 680px) 100vw, 33vw"
                />
              </Link>
              <div className="division-card-body">
                <h3>{item.title}</h3>
                {item.development && <span className="development-label">In development</span>}
                <p>{item.body}</p>
                <Link className="text-link" href={item.href}>
                  <span>{item.linkLabel}</span>
                  <Arrow />
                </Link>
              </div>
            </article>
          </GlowFrame>
        </Reveal>
      ))}
    </div>
  );
}

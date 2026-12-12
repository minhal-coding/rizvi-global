import Image from 'next/image';
import { asset } from '@/content/site';
import { divisions, divisionHref } from '@/content/divisions';
import { Arrow } from './Arrow';
import { GlowFrame } from './motion/GlowFrame';
import { Reveal } from './motion/Reveal';
import { divisionBranding } from '@/content/division-branding';

export function DivisionCards() {
  return (
    <div className="expertise-editorial division-card-grid">
      {divisions.map((item, index) => (
        <Reveal key={item.id} delay={index * 60}>
          <GlowFrame className="division-card">
            <article>
              <a
                className="expertise-photo"
                href={divisionHref(item.id)}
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
              </a>
              <div className="division-card-body">
                <div className="division-card-brand">
                  <Image
                    src={asset(divisionBranding[item.id].mark)}
                    alt=""
                    aria-hidden="true"
                    width={240}
                    height={240}
                    loading="lazy"
                    sizes="56px"
                  />
                  <h3>{item.title}</h3>
                </div>
                {'development' in item && <span className="development-label">In development</span>}
                <p>{item.body}</p>
                <a className="text-link" href={divisionHref(item.id)}>
                  <span>
                    Visit division<span className="sr-only">: {item.title}</span>
                  </span>
                  <Arrow />
                </a>
              </div>
            </article>
          </GlowFrame>
        </Reveal>
      ))}
    </div>
  );
}

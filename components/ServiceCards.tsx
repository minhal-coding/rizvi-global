import { asset } from '@/content/site';
import { serviceInquiryHref, type ServiceDivision } from '@/lib/service-inquiry';
import { Arrow } from './Arrow';
import { ServiceIcon } from './ServiceIcon';
import { GlowFrame } from './motion/GlowFrame';
import { Reveal } from './motion/Reveal';

type ServiceItem = { title: string; body: string; price?: string };

export function ServiceCards({
  items,
  division,
  featured = false,
  pricing = false,
  inquiryLabel,
}: {
  items: readonly ServiceItem[];
  division: ServiceDivision;
  featured?: boolean;
  pricing?: boolean;
  inquiryLabel?: string;
}) {
  return (
    <ul className={`service-card-grid ${pricing ? 'pricing-cards' : ''}`} data-count={items.length}>
      {items.map((item, index) => (
        <li key={item.title}>
          <Reveal className="service-card-reveal" delay={Math.min(index, 5) * 45}>
            <GlowFrame
              className={`service-card ${featured && index === 0 ? 'service-card-dark' : ''}`}
            >
              <article>
                <div className="service-card-head">
                  <ServiceIcon title={item.title} />
                  {!pricing && (
                    <span className="service-card-index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  )}
                </div>
                <h3>{item.title}</h3>
                {item.price && <p className="service-card-price">{item.price}</p>}
                <p className="service-card-description">{item.body}</p>
                <a
                  href={asset(serviceInquiryHref(division, item.title))}
                  className={pricing ? 'button shiny-link' : 'text-link service-card-link'}
                  aria-label={`${inquiryLabel || (pricing ? 'Request a quote for' : 'Discuss this service:')} ${item.title}`}
                >
                  <span>
                    {inquiryLabel || (pricing ? 'Request a quote' : 'Discuss this service')}
                  </span>
                  <Arrow />
                </a>
              </article>
            </GlowFrame>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

import Image from 'next/image';
import { asset } from '@/content/site';
import {
  approvedTrades,
  approvedSamples,
  constructionPricing,
  processSteps,
} from '@/content/services';
import { serviceInquiryHref } from '@/lib/service-inquiry';
import { yamTrackRecord } from '@/content/yam';
import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';
import { Reveal } from './motion/Reveal';
import { CountUp } from './motion/CountUp';
import { GlowFrame } from './motion/GlowFrame';
import { YamHeroArt } from './YamHeroArt';
import { YamCTA } from './YamCTA';

const services = [
  {
    title: 'Quantity takeoffs',
    inquiry: 'Quantity takeoffs',
    description: 'Measurements and itemized quantities from your drawings.',
  },
  {
    title: 'Cost estimation',
    inquiry: 'Construction cost estimation',
    description: 'Material and labor costs, with the pricing basis made clear.',
  },
  {
    title: 'Bid preparation support',
    inquiry: 'Bid preparation support',
    description: 'Scope review and documentation for your next bid.',
  },
] as const;

export function YamHome() {
  return (
    <div className="yam-home">
      <section className="yam-hero">
        <div className="container yam-hero-grid">
          <div className="yam-hero-copy">
            <h1 aria-label="Every detail. A better bid.">
              <span>Every detail.</span>
              <span>A better bid.</span>
            </h1>
            <p>
              Construction takeoffs, cost estimates and bid support for contractors, builders and
              specialty trades.
            </p>
            <div className="button-row">
              <Link className="button" href="/request-quote">
                Request an estimate <Arrow />
              </Link>
              <Link className="button button-outline" href="/services">
                Explore services
              </Link>
            </div>
          </div>
          <YamHeroArt />
        </div>
        <ul className="yam-trade-rail container" aria-label="Construction trades">
          {approvedTrades.map((trade) => (
            <li key={trade}>{trade.replace(' / multiple trades', '')}</li>
          ))}
        </ul>
      </section>

      <section className="yam-track-record" aria-labelledby="yam-track-record-heading">
        <div className="container">
          <h2 id="yam-track-record-heading">Experience across borders.</h2>
          <div className="yam-proof-grid">
            <Reveal className="yam-proof-item">
              <p className="yam-proof-value">
                <CountUp
                  amount={yamTrackRecord.projects.amount}
                  label={yamTrackRecord.projects.value}
                />
              </p>
              <h3>{yamTrackRecord.projects.label}</h3>
            </Reveal>
            <Reveal className="yam-proof-item" delay={80}>
              <p className="yam-proof-value">{yamTrackRecord.markets.length} markets</p>
              <h3>Serving clients internationally</h3>
              <p className="yam-proof-detail">{yamTrackRecord.markets.join(' · ')}</p>
            </Reveal>
            <Reveal className="yam-proof-item" delay={160}>
              <p className="yam-proof-value">
                <CountUp
                  amount={yamTrackRecord.clientRevenue.amount}
                  label={yamTrackRecord.clientRevenue.value}
                  prefix="US$"
                  suffix="M+"
                  decimals={1}
                />
              </p>
              <h3>{yamTrackRecord.clientRevenue.label}</h3>
              <p className="yam-proof-detail">{yamTrackRecord.clientRevenue.year}</p>
            </Reveal>
          </div>
          <p className="yam-proof-source">{yamTrackRecord.sourceNote}</p>
        </div>
      </section>

      <section className="yam-capabilities section" aria-labelledby="yam-services-heading">
        <div className="container yam-capabilities-grid">
          <Reveal className="yam-section-lead">
            <h2 id="yam-services-heading">
              Measured.
              <br />
              Checked.
              <br />
              Bid-ready.
            </h2>
            <p>Start with the detail your project needs.</p>
            <Link className="text-link" href="/services">
              View all services <Arrow />
            </Link>
          </Reveal>
          <div className="yam-service-rows">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 80}>
                <GlowFrame className="yam-service-frame">
                  <Link
                    className="yam-service-row"
                    href={serviceInquiryHref('construction', service.inquiry)}
                    aria-label={`Discuss this service: ${service.inquiry}`}
                  >
                    <span className="yam-row-number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div className="yam-row-copy">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <Arrow />
                  </Link>
                </GlowFrame>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="yam-work section" aria-labelledby="yam-work-heading">
        <div className="container">
          <Reveal className="yam-work-heading">
            <h2 id="yam-work-heading">
              The detail is
              <br />
              the difference.
            </h2>
            <p>Explore examples of our takeoff documentation.</p>
          </Reveal>
          <div className="yam-work-grid">
            {[approvedSamples[0], approvedSamples[2]].map((sample, index) => (
              <Reveal key={sample.href} delay={index * 100}>
                <a
                  className="yam-work-link"
                  href={asset(sample.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${sample.title.toLowerCase()} (opens image in a new tab)`}
                >
                  <div className="yam-work-image">
                    <Image
                      src={asset(sample.href)}
                      alt={sample.title}
                      width={1080}
                      height={1080}
                      loading="lazy"
                      sizes="(max-width: 760px) 90vw, 45vw"
                    />
                  </div>
                  <span className="yam-work-caption">
                    <span>{sample.title}</span>
                    <Arrow />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <div className="yam-work-more">
            <Link className="text-link" href="/services#sample-work">
              Explore estimating samples <Arrow />
            </Link>
          </div>
          <div className="yam-process">
            <Reveal>
              <h2>From drawing to decision.</h2>
            </Reveal>
            <ol>
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={index * 65}>
                    <span className="yam-step-number">{String(index + 1).padStart(2, '0')}</span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="yam-prices section" aria-labelledby="yam-price-heading">
        <div className="container">
          <Reveal>
            <h2 id="yam-price-heading">
              A clear start.
              <br />A scope that fits.
            </h2>
          </Reveal>
          <div className="yam-price-grid">
            {constructionPricing.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="yam-price-column">
                <h3>{item.title}</h3>
                <p className="yam-price">{item.price}</p>
                <p>{item.body}</p>
                <Link
                  className="text-link"
                  href={serviceInquiryHref('construction', item.title)}
                  aria-label={`Request a quote for ${item.title}`}
                >
                  Request a quote <Arrow />
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="yam-pricing-note">
            Starting prices are minimums. Final fees depend on scope, complexity and deadline.
          </p>
        </div>
      </section>
      <YamCTA />
    </div>
  );
}

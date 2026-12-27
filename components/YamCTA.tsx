import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';

export function YamCTA() {
  return (
    <section className="yam-cta cta-band">
      <div className="container yam-cta-inner">
        <div>
          <h2>Let’s build your next bid.</h2>
          <p>Tell us about the scope. We’ll agree the detail.</p>
        </div>
        <Link className="button yam-button-dark" href="/request-quote">
          Request an estimate <Arrow />
        </Link>
      </div>
    </section>
  );
}

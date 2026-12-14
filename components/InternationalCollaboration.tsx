import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';
import { teamEditorial } from '@/content/team-editorial';

export function InternationalCollaboration() {
  return (
    <>
      <section className="container international-collaboration section">
        <h2>Different Perspectives. Shared Excellence.</h2>
        <div>
          <p>
            Rizvi Global Consulting brings together multidisciplinary talent across international
            markets, combining diverse perspectives, technical capabilities, and industry knowledge
            within a unified consulting framework.
          </p>
          <p>
            Our operating model is designed to combine cross-cultural understanding, specialist
            expertise and coordinated project delivery. {teamEditorial.assignmentScope}
          </p>
        </div>
      </section>
      <section className="network-careers">
        <div className="container">
          <div>
            <h2>Build the Future With Us.</h2>
            <p>
              We are expanding our international network of consultants, technical specialists, and
              multidisciplinary professionals. We welcome individuals who bring specialized
              capabilities, collaborative thinking, and a commitment to professional excellence.
            </p>
          </div>
          <Link href="/contact/" className="button">
            Join Our Global Network <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}

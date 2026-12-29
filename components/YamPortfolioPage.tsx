import { SiteLink as Link } from './SiteLink';
import { Arrow } from './Arrow';
import { YamProjectGallery } from './YamProjectGallery';
import { YamCTA } from './YamCTA';

export function YamPortfolioPage() {
  return (
    <>
      <div className="page-intro container yam-portfolio-intro">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <Arrow />
          <span>Portfolio</span>
        </nav>
        <p className="eyebrow">Our portfolio</p>
        <h1>
          From plans.
          <br />
          To proof.
        </h1>
        <p className="intro-text">
          Explore YAM Estimation’s published takeoff drawings across residential, commercial,
          hospitality, multi-family, industrial and retail projects.
        </p>
      </div>
      <section className="container yam-portfolio-section" aria-label="Project portfolio">
        <YamProjectGallery />
        <p className="yam-portfolio-note">
          Each gallery preserves the original drawings from our existing portfolio. Select a project
          to explore its full set.
        </p>
      </section>
      <YamCTA />
    </>
  );
}

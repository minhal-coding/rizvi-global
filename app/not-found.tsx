import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container not-found">
      <p className="eyebrow">Page not found</p>
      <h1>Let’s get you back on track.</h1>
      <p>
        This page may have moved, or the address may be incomplete. Explore our expertise or return
        to the homepage.
      </p>
      <div className="button-row">
        <Link className="button" href="/">
          Return home
        </Link>
        <Link className="button button-outline" href="/services">
          Explore our expertise
        </Link>
      </div>
    </div>
  );
}

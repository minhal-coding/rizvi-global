'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/content/site';
import { yamClientBrands } from '@/content/yam-portfolio';

export function YamBrandStrip() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const update = () => {
      setReduced(preference.matches);
      setActive(inView && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    if (root.current) observer.observe(root.current);
    preference.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    update();
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return (
    <section ref={root} className="yam-brands" aria-labelledby="yam-brands-heading">
      <div className="container yam-brands-header">
        <div>
          <p className="eyebrow">Selected brand experience</p>
          <h2 id="yam-brands-heading">Recognizable names. Detailed work.</h2>
          <p>Brands represented in YAM Estimation’s project experience.</p>
        </div>
      </div>
      <div
        className="yam-brand-viewport"
        data-paused={reduced}
        tabIndex={0}
        role="region"
        aria-label="Brand logos; focus to pause, or scroll horizontally with reduced motion"
      >
        <div className="yam-brand-track" data-running={active && !reduced}>
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              className={`yam-brand-group${duplicate ? ' yam-brand-duplicate' : ''}`}
              aria-hidden={duplicate || undefined}
            >
              {yamClientBrands.map((brand) => (
                <li key={brand.name}>
                  <Image
                    src={asset(brand.image)}
                    alt={duplicate ? '' : brand.name}
                    width={brand.width}
                    height={brand.height}
                    loading="lazy"
                    sizes="200px"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

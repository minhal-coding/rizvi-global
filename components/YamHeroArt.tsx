'use client';

import Image from 'next/image';
import { useEffect, useRef, type PointerEvent } from 'react';
import { asset } from '@/content/site';

export function YamHeroArt() {
  const drawing = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function play() {
    const target = drawing.current;
    if (!target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const path of target.querySelectorAll<SVGPathElement>('.yam-measure-path')) {
      path.getAnimations().forEach((animation) => animation.cancel());
      path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 1900,
        delay: 320,
        easing: 'cubic-bezier(.22,1,.36,1)',
        fill: 'backwards',
      });
    }
    const scan = target.querySelector('.yam-scan');
    scan?.getAnimations().forEach((animation) => animation.cancel());
    scan?.animate(
      [
        { transform: 'translateY(-10%)', opacity: 0 },
        { opacity: 0.8, offset: 0.15 },
        { transform: 'translateY(950%)', opacity: 0 },
      ],
      { duration: 2600, easing: 'ease-in-out' },
    );
  }

  useEffect(() => {
    play();
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const target = drawing.current;
    const stop = () => {
      if (preference.matches)
        target?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    };
    preference.addEventListener('change', stop);
    return () => {
      cancelAnimationFrame(frame.current);
      target?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      preference.removeEventListener('change', stop);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      drawing.current?.style.setProperty('--drawing-x', `${-y * 5}deg`);
      drawing.current?.style.setProperty('--drawing-y', `${x * 7}deg`);
    });
  }

  function reset() {
    cancelAnimationFrame(frame.current);
    drawing.current?.style.setProperty('--drawing-x', '0deg');
    drawing.current?.style.setProperty('--drawing-y', '0deg');
  }

  return (
    <figure className="yam-hero-art" onPointerMove={move} onPointerLeave={reset}>
      <div ref={drawing} className="yam-drawing-sheet">
        <div className="hero-image yam-plan-image">
          <Image
            src={asset('/images/samples/project-3.webp')}
            alt="Interior scope takeoff sample from YAM Estimation’s existing estimating work"
            width={1080}
            height={1080}
            preload
            sizes="(max-width: 760px) 90vw, 48vw"
          />
        </div>
        <div className="yam-scan" aria-hidden="true" />
        <svg
          className="yam-measure-overlay"
          viewBox="0 0 600 560"
          aria-hidden="true"
          focusable="false"
        >
          <path
            className="yam-measure-path"
            pathLength="1"
            d="M52 66H546M52 54V78M546 54V78M480 110V464H330"
          />
          <path
            className="yam-measure-path yam-measure-dashed"
            pathLength="1"
            d="M74 384H272V482"
          />
          <rect x="264" y="376" width="16" height="16" />
        </svg>
      </div>
      <figcaption>
        <span>
          <strong>Quantity takeoff</strong>
          <span>Scope, quantities, clarity.</span>
        </span>
        <button
          type="button"
          className="yam-replay"
          onClick={play}
          aria-label="Replay drawing animation"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 10a8 8 0 1 1 1 7M4 4v6h6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          <span>Replay</span>
        </button>
      </figcaption>
    </figure>
  );
}

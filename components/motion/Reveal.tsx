'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = element.current;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (
      !target ||
      preference.matches ||
      typeof target.animate !== 'function' ||
      target.getBoundingClientRect().top < document.documentElement.clientHeight
    )
      return;
    let animation: Animation | undefined;
    const touch = window.matchMedia('(pointer: coarse)').matches;
    const stop = () => {
      if (preference.matches) animation?.cancel();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          if (preference.matches) return;
          // Content stays visible if observation or animation is unavailable.
          // Transform and opacity animate without changing the card's layout.
          animation = target.animate(
            [
              { opacity: 0, transform: `translate3d(0, ${touch ? 10 : 16}px, 0)` },
              { opacity: 1, transform: 'none' },
            ],
            {
              duration: touch ? 420 : 560,
              delay: Math.min(Math.max(delay, 0), touch ? 90 : 225),
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'backwards',
            },
          );
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(target);
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', stop);
      animation?.cancel();
    };
  }, [delay]);
  return (
    <div ref={element} className={`motion-reveal ${className}`}>
      {children}
    </div>
  );
}

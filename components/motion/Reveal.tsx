'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = element.current;
    if (
      !target ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      target.getBoundingClientRect().top < window.innerHeight
    )
      return;
    target.dataset.reveal = 'ready';
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          target.dataset.reveal = 'visible';
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={element} className={`motion-reveal ${className}`}>
      {children}
    </div>
  );
}

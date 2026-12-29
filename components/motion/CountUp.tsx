'use client';

import { useEffect, useRef } from 'react';

type CountUpProps = {
  amount: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
};

export function CountUp({ amount, label, prefix = '', suffix = '+', decimals = 0 }: CountUpProps) {
  const element = useRef<HTMLSpanElement>(null);
  const display = useRef<HTMLSpanElement>(null);
  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const reserved = `${prefix}${formatter.format(amount)}${suffix}`;

  useEffect(() => {
    const target = element.current;
    const number = display.current;
    if (!target || !number) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let started = false;
    const format = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

    function finish() {
      started = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      number!.textContent = label;
      target!.dataset.countState = 'complete';
    }

    function respectPreference() {
      if (preference.matches) finish();
    }

    const observer =
      preference.matches || typeof IntersectionObserver === 'undefined'
        ? undefined
        : new IntersectionObserver(
            (entries) => {
              if (started || !entries.some((entry) => entry.isIntersecting)) return;
              started = true;
              observer?.disconnect();
              if (preference.matches) {
                finish();
                return;
              }

              target.dataset.countState = 'running';
              const start = performance.now();
              const duration = 1800;
              const tick = (now: number) => {
                const progress = Math.min(Math.max((now - start) / duration, 0), 1);
                if (progress === 1) {
                  finish();
                  return;
                }
                const eased = 1 - (1 - progress) ** 3;
                const text = `${prefix}${format.format(amount * eased)}${suffix}`;
                if (number.textContent !== text) number.textContent = text;
                frame = requestAnimationFrame(tick);
              };
              frame = requestAnimationFrame(tick);
            },
            { threshold: 0.35, rootMargin: '0px 0px -24px 0px' },
          );
    if (!observer) {
      finish();
      return;
    }
    number.textContent = `${prefix}${format.format(0)}${suffix}`;
    target.dataset.countState = 'waiting';
    observer.observe(target);
    preference.addEventListener('change', respectPreference);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      preference.removeEventListener('change', respectPreference);
    };
  }, [amount, label, prefix, suffix, decimals]);

  return (
    <span ref={element} className="count-up" data-count-state="static">
      <span className="count-up-sizer" aria-hidden="true">
        {reserved}
      </span>
      <span ref={display} className="count-up-number" aria-hidden="true">
        {label}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

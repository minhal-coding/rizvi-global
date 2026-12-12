'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';

// A short, opt-in version of the supplied scramble. Accessible text stays stable.
export function TextScramble({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );
  function animate(event: PointerEvent<HTMLSpanElement>) {
    if (
      event.pointerType !== 'mouse' ||
      timer.current ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const start = performance.now();
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    timer.current = setInterval(() => {
      const progress = Math.min((performance.now() - start) / 350, 1);
      setDisplay(
        [...text]
          .map((letter, i) =>
            letter === ' ' || i < progress * text.length
              ? letter
              : characters[(i * 7 + Math.floor(progress * 40)) % characters.length],
          )
          .join(''),
      );
      if (progress === 1) {
        clearInterval(timer.current!);
        timer.current = null;
        setDisplay(text);
      }
    }, 35);
  }
  return (
    <span className="scramble-text" onPointerEnter={animate}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

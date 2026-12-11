'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react';

// Adapted from the supplied spotlight border. Pointer work is local and frame-batched.
export function GlowFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const pending = useRef(0);
  useEffect(() => () => cancelAnimationFrame(pending.current), []);
  function move(event: PointerEvent<HTMLDivElement>) {
    if (
      event.pointerType !== 'mouse' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    cancelAnimationFrame(pending.current);
    pending.current = requestAnimationFrame(() => {
      frame.current?.style.setProperty('--pointer-x', `${x}px`);
      frame.current?.style.setProperty('--pointer-y', `${y}px`);
    });
  }
  return (
    <div
      ref={frame}
      className={`glow-frame ${className}`}
      onPointerMove={move}
      onPointerLeave={() => cancelAnimationFrame(pending.current)}
      style={{ '--pointer-x': '50%', '--pointer-y': '50%' } as CSSProperties}
    >
      {children}
    </div>
  );
}

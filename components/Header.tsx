'use client';

import { SiteLink as Link } from './SiteLink';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { nav } from '@/content/site';
import { Arrow } from './Arrow';
import { BrandLogo } from './BrandLogo';

const panels = {
  expertise: {
    title: 'Specialist expertise. Connected delivery.',
    body: 'Explore the expertise, industries and practical technology behind your next project.',
    links: [
      {
        label: 'Construction consulting',
        href: '/services/construction',
        detail: 'Takeoffs, cost estimation and bid support',
      },
      {
        label: 'Healthcare consulting',
        href: '/services/healthcare',
        detail: 'Clinic management · In development',
      },
      {
        label: 'Technology & IT',
        href: '/services/technology',
        detail: 'Software, digital growth, data and managed IT',
      },
      {
        label: 'Industries',
        href: '/industries',
        detail: 'Support shaped around your organization',
      },
    ],
    overview: '/services',
    overviewLabel: 'Explore all services',
  },
  company: {
    title: 'Different disciplines. Shared direction.',
    body: 'Get to know our vision, leadership and approach to accountable specialist consulting.',
    links: [
      { label: 'About Rizvi Global', href: '/about', detail: 'Our purpose and operating model' },
      { label: 'Leadership', href: '/leadership', detail: 'The team behind the vision' },
      { label: 'Our approach', href: '/approach', detail: 'From scope to a clear deliverable' },
    ],
    overview: '/about',
    overviewLabel: 'Discover Rizvi Global',
  },
};
type Panel = keyof typeof panels;
function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<Panel | null>(null);
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const releaseScroll = useRef<(() => void) | null>(null);
  const triggers = useRef<Partial<Record<Panel, HTMLButtonElement | null>>>({});
  function highlight(target: HTMLElement | null) {
    if (!indicator.current) return;
    if (!target) {
      indicator.current.style.opacity = '0';
      return;
    }
    indicator.current.style.transform = `translateX(${target.offsetLeft}px)`;
    indicator.current.style.width = `${target.offsetWidth}px`;
    indicator.current.style.opacity = '1';
  }
  function resetHighlight() {
    highlight(
      open
        ? triggers.current[open] || null
        : header.current?.querySelector<HTMLElement>('.desktop-nav [aria-current="page"]') || null,
    );
  }
  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(null);
        triggers.current[open!]?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  useEffect(() => () => releaseScroll.current?.(), []);
  function restoreScroll() {
    releaseScroll.current?.();
    releaseScroll.current = null;
  }
  function openMobileMenu() {
    if (!dialog.current || dialog.current.open) return;
    setOpen(null);
    const position = window.scrollY;
    const body = document.body;
    const previous = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      overflow: body.style.overflow,
    };
    Object.assign(body.style, {
      position: 'fixed',
      top: `-${position}px`,
      left: '0',
      right: '0',
      overflow: 'hidden',
    });
    releaseScroll.current = () => {
      Object.assign(body.style, previous);
      window.scrollTo({ top: position, behavior: 'instant' });
    };
    dialog.current.showModal();
  }
  function close() {
    setOpen(null);
    dialog.current?.close();
    restoreScroll();
  }
  return (
    <header
      ref={header}
      className="site-header enterprise-header"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(null);
      }}
    >
      <div className="header-inner">
        <Link className="brand-home" href="/" aria-label="Rizvi Global home" onClick={close}>
          <BrandLogo />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation" onPointerLeave={resetHighlight}>
          {(['expertise', 'company'] as const).map((key) => (
            <button
              key={key}
              ref={(element) => {
                triggers.current[key] = element;
              }}
              type="button"
              className="nav-trigger"
              aria-expanded={open === key}
              aria-controls={`nav-${key}`}
              onPointerEnter={(event) => highlight(event.currentTarget)}
              onFocus={(event) => highlight(event.currentTarget)}
              onClick={(event) => {
                setOpen((value) => (value === key ? null : key));
                highlight(event.currentTarget);
              }}
            >
              {key === 'expertise' ? 'What we do' : 'Who we are'}
              <Chevron />
            </button>
          ))}
          {[
            { label: 'Our approach', href: '/approach' },
            { label: 'Insights', href: '/insights' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={close}
              aria-current={pathname === item.href ? 'page' : undefined}
              onPointerEnter={(event) => highlight(event.currentTarget)}
              onFocus={(event) => highlight(event.currentTarget)}
            >
              {item.label}
            </Link>
          ))}
          <span ref={indicator} className="nav-limelight" aria-hidden="true" />
        </nav>
        <Link className="header-contact" href="/contact" onClick={close}>
          Contact us
        </Link>
        <Link className="button header-cta shiny-link" href="/contact" onClick={close}>
          Discuss your project
        </Link>
        <button
          className="menu-toggle"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          onClick={openMobileMenu}
        >
          <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Menu</span>
        </button>
      </div>
      {(['expertise', 'company'] as const).map((key) => (
        <div id={`nav-${key}`} className="mega-panel" key={key} hidden={open !== key}>
          <div className="container mega-inner">
            <div className="mega-intro">
              <h2>{panels[key].title}</h2>
              <p>{panels[key].body}</p>
              <Link className="text-link" href={panels[key].overview} onClick={close}>
                <span>{panels[key].overviewLabel}</span>
                <Arrow />
              </Link>
            </div>
            <nav
              aria-label={key === 'expertise' ? 'Expertise navigation' : 'Company navigation'}
              className="mega-links"
            >
              {panels[key].links.map((item) => (
                <Link href={item.href} key={item.href} onClick={close}>
                  <div>
                    <span>{item.label}</span>
                    <small>{item.detail}</small>
                  </div>
                  <Arrow />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ))}
      <dialog
        ref={dialog}
        className="mobile-dialog"
        aria-label="Navigation menu"
        onClose={restoreScroll}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="mobile-dialog-inner">
          <div className="mobile-menu-head">
            <BrandLogo />
            <button className="icon-button" aria-label="Close navigation menu" onClick={close}>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {nav.map((item) => (
              <Link
                href={item.href}
                key={item.href}
                onClick={close}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
            <div className="mobile-service-links">
              <Link href="/services/construction" onClick={close}>
                Construction consulting
              </Link>
              <Link href="/services/healthcare" onClick={close}>
                Healthcare · In development
              </Link>
              <Link href="/services/technology" onClick={close}>
                Technology & IT
              </Link>
            </div>
          </nav>
          <Link className="button shiny-link" href="/contact" onClick={close}>
            Discuss your project
          </Link>
        </div>
      </dialog>
    </header>
  );
}

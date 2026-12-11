'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { nav, site } from '@/content/site';

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const services = useRef<HTMLDetailsElement>(null);
  const close = () => dialog.current?.close();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/" aria-label="Rizvi Global home">
          {site.name}
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) =>
            item.label === 'Services' ? (
              <details
                ref={services}
                className="nav-services"
                key={item.href}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.currentTarget.open = false;
                    e.currentTarget.querySelector('summary')?.focus();
                  }
                }}
              >
                <summary className={pathname.startsWith('/services') ? 'active' : ''}>
                  Services{' '}
                  <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </summary>
                <div className="service-menu">
                  {[
                    ['All services', '/services'],
                    ['Construction consulting', '/services/construction'],
                    ['Healthcare · In development', '/services/healthcare'],
                    ['Technology & AI', '/services/technology'],
                  ].map(([label, href]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => {
                        if (services.current) services.current.open = false;
                      }}
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              </details>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <Link className="button header-cta" href="/contact">
          Discuss your project
        </Link>
        <button
          className="menu-toggle"
          aria-label="Open navigation menu"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Menu</span>
        </button>
      </div>
      <dialog
        ref={dialog}
        className="mobile-dialog"
        aria-label="Navigation menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="mobile-dialog-inner">
          <div className="mobile-menu-head">
            <span className="wordmark">{site.name}</span>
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
                Technology & AI
              </Link>
            </div>
          </nav>
          <Link className="button" href="/contact" onClick={close}>
            Discuss your project
          </Link>
        </div>
      </dialog>
    </header>
  );
}

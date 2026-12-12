import NextLink from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { asset } from '@/content/site';

// Inquiry routes require a fresh static document so query-prefilled forms are
// reliable across repeated navigations on the exported GitHub Pages site.
export function SiteLink({
  href,
  global = false,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; global?: boolean }) {
  if (global || /^https?:\/\//.test(href)) return <a href={href} {...props} />;
  if (/^\/(?:contact|request-quote)\/?(?:[?#]|$)/.test(href)) {
    const url = new URL(href, 'https://local.invalid');
    const path = `${url.pathname.replace(/\/$/, '')}/${url.search}${url.hash}`;
    return <a href={asset(path)} {...props} />;
  }
  return <NextLink href={href} {...props} />;
}

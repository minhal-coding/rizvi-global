import NextLink from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { asset } from '@/content/site';

// A fresh static document keeps inquiries and repeated team/profile navigations
// reliable on exported hosts, including GitHub Pages.
export function SiteLink({
  href,
  global = false,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; global?: boolean }) {
  if (global || /^https?:\/\//.test(href)) return <a href={href} {...props} />;
  if (/^\/(?:contact|request-quote|leadership(?:\/[a-z0-9-]+)?)\/?(?:[?#]|$)/.test(href)) {
    const url = new URL(href, 'https://local.invalid');
    const path = `${url.pathname.replace(/\/$/, '')}/${url.search}${url.hash}`;
    return <a href={asset(path)} {...props} />;
  }
  return <NextLink href={href} {...props} />;
}

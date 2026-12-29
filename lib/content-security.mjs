import { createHash } from 'node:crypto';

// Hash the trusted framework bootstrap scripts in each static export. This is
// build tooling, not a sanitizer for user-supplied HTML.
export function contentSecurityPolicy(html, { googleForms = false } = {}) {
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/(?:^|\s)src\s*=/i.test(attributes)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  }
  return [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(' ')}`.trim(),
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    googleForms ? "form-action 'self' https://docs.google.com" : "form-action 'self'",
    "frame-src 'none'",
  ].join('; ');
}

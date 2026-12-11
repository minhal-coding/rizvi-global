import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';

const root = resolve('out');
const { basePath } = JSON.parse(readFileSync(join(root, 'build-config.json'), 'utf8'));
const routes = [
  '',
  'about',
  'services',
  'services/construction',
  'services/healthcare',
  'services/technology',
  'industries',
  'approach',
  'leadership',
  'insights',
  'contact',
  'request-quote',
  'privacy',
  'terms',
];
const titles = new Set();
let links = 0;
for (const route of routes) {
  const path = join(root, route, 'index.html');
  assert.ok(existsSync(path), `Missing route: /${route}`);
  const html = readFileSync(path, 'utf8');
  assert.ok(
    html.indexOf('<meta charset="utf-8">') < 1024 && html.includes('<meta charset="utf-8">'),
    `Early encoding declaration: ${route}`,
  );
  assert.ok(
    html.indexOf('http-equiv="Content-Security-Policy"') < html.indexOf('<script'),
    `CSP must precede scripts: ${route}`,
  );
  const policy = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/i)?.[1];
  assert.ok(policy, `Missing content security policy: ${route}`);
  const scripts = policy.split(';').find((part) => part.trim().startsWith('script-src '));
  assert.ok(scripts && !scripts.includes('unsafe-inline') && !scripts.includes('unsafe-eval'));
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/(?:^|\s)src\s*=/i.test(attributes)) continue;
    assert.ok(
      scripts.includes(`'sha256-${createHash('sha256').update(body).digest('base64')}'`),
      `Missing script hash: ${route}`,
    );
  }
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title, `Missing title: ${route}`);
  assert.ok(!titles.has(title), `Duplicate title: ${title}`);
  titles.add(title);
  assert.ok(html.includes('name="description"'), `Missing description: ${route}`);
  assert.ok(html.includes('noindex'), `Preview should be noindexed: ${route}`);
  for (const match of html.matchAll(
    /<(?:a|link|script|img)\b[^>]*?(?:href|src)="([^"#]+)"[^>]*>/g,
  )) {
    if (match[0].includes('rel="preconnect"')) continue;
    const raw = match[1].replaceAll('&amp;', '&').split(/[?#]/)[0];
    if (!raw.startsWith('/') || raw.startsWith('//')) continue;
    assert.ok(
      !basePath || raw === basePath || raw.startsWith(basePath + '/'),
      `Base path missing on ${raw} in ${route}`,
    );
    const local = raw.slice(basePath.length).replace(/^\//, '');
    assert.ok(
      existsSync(join(root, local)) || existsSync(join(root, local, 'index.html')),
      `Broken local reference: ${raw} in ${route}`,
    );
    links++;
  }
}
assert.ok(existsSync(join(root, '404.html')));
assert.ok(existsSync(join(root, '.nojekyll')));
assert.ok(readFileSync(join(root, 'robots.txt'), 'utf8').includes('Disallow: /'));
const files = readdirSync(root, { recursive: true }).map(String);
assert.ok(
  !files.some((file) => /\.(pdf|docx|env)$/i.test(file)),
  'Private source documents must not enter the export.',
);
console.log(
  `Verified ${routes.length} routes, unique metadata, noindex, 404 and ${links} base-aware local references at ${basePath || '/'}.`,
);

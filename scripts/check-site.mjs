import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { teamMembers } from '../content/leadership.ts';
import { healthcareCategories, healthcarePackages } from '../content/healthcare.ts';

const root = resolve('out');
const { basePath, routes, sites } = JSON.parse(
  readFileSync(join(root, 'build-config.json'), 'utf8'),
);
const titles = new Set();
if (sites?.length === 4) {
  assert.deepEqual(
    sites.map((site) => site.edition),
    ['parent', 'construction', 'technology', 'healthcare'],
  );
  const required = [
    '',
    'about',
    'divisions',
    'purpose',
    'leadership',
    ...teamMembers.map((person) => `leadership/${person.slug}`),
    'contact',
    'privacy',
    'terms',
    ...['construction', 'technology', 'healthcare'].flatMap((edition) => [
      edition,
      ...['services', 'approach', 'contact', 'privacy', 'terms'].map(
        (route) => `${edition}/${route}`,
      ),
    ]),
    'construction/request-quote',
    'construction/portfolio',
  ];
  assert.deepEqual(
    [...routes].sort(),
    required.sort(),
    'All required parent and division routes are present',
  );
}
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
  const construction = sites?.some(
    (website) =>
      website.edition === 'construction' &&
      (!website.prefix || route === website.prefix || route.startsWith(`${website.prefix}/`)),
  );
  if (construction) {
    assert.ok(
      policy.includes("form-action 'self' https://docs.google.com"),
      `Google Forms allowed: ${route}`,
    );
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/i)?.[0] || '';
    assert.ok(
      !/parent company|RGC Tech|RGC Healthcare|Rizvi Global Consulting/.test(footer),
      `Standalone YAM footer: ${route}`,
    );
    assert.ok(title.includes('YAM Estimation'), `YAM page title: ${route}`);
    assert.ok(!html.includes('RGC Construction'), `Retired construction brand: ${route}`);
    if (route === 'services' || route === 'construction/services') {
      assert.ok(html.includes('Starting at $50'), 'Basic takeoff starting price');
      assert.ok(html.includes('Starting at $120'), 'Standard takeoff starting price');
      assert.ok(html.includes('not fixed project fees'), 'Starting prices are qualified');
    }
  } else
    assert.ok(!policy.includes('https://docs.google.com'), `Google Forms is YAM-only: ${route}`);
  assert.ok(html.includes('name="description"'), `Missing description: ${route}`);
  if (
    route === 'healthcare/services' ||
    (sites?.[0]?.edition === 'healthcare' && route === 'services')
  ) {
    const escape = (text) => text.replaceAll('&', '&amp;').replaceAll("'", '&#x27;');
    for (const category of healthcareCategories) {
      assert.ok(html.includes(`id="${category.id}"`), `Healthcare category anchor: ${category.id}`);
      assert.ok(html.includes(escape(category.title)), `Healthcare category: ${category.title}`);
      for (const service of category.services) {
        const query = new URLSearchParams({ interest: 'healthcare', service });
        assert.ok(
          html.includes(escape(query.toString())),
          `Healthcare service inquiry: ${service}`,
        );
      }
    }
    for (const item of healthcarePackages)
      assert.ok(html.includes(item.title), `Healthcare package: ${item.title}`);
    assert.ok(html.includes('practice-packages'));
    const publicCopy = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, '');
    assert.ok(!/\$\s*\d|\d+(?:[–-]\d+)?%/.test(publicCopy), 'Healthcare pricing requires approval');
  }
  assert.ok(html.includes('noindex'), `Preview should be noindexed: ${route}`);
  assert.ok(
    !/href="https?:\/\/(?:www\.)?(?:yamestimation|yammtech)\.com/i.test(html),
    `Reference company must not be a visitor destination: ${route}`,
  );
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
for (const site of sites || []) {
  const html = readFileSync(join(root, site.prefix, 'index.html'), 'utf8');
  assert.ok(
    html.includes(site.edition === 'construction' ? 'YAM Estimation' : 'Rizvi Global Consulting'),
    `Website brand: ${site.edition}`,
  );
  assert.ok(!html.includes('Rizvi Global Consulting Consulting'));
  if (site.edition === 'parent' && sites.length === 4) {
    assert.ok(!html.includes('Discover, scope, execute'));
    assert.ok(!html.includes('construction-pricing'));
    for (const division of ['construction', 'technology', 'healthcare'])
      assert.ok(
        html.includes(`href="${basePath}/${division}/"`),
        `Own division destination: ${division}`,
      );
  }
  if (site.edition === 'healthcare') assert.ok(html.includes('In development'));
}
const files = readdirSync(root, { recursive: true }).map(String);
assert.ok(
  !files.some((file) => /\.(pdf|docx|env)$/i.test(file)),
  'Private source documents must not enter the export.',
);
console.log(
  `Verified ${routes.length} routes, unique metadata, noindex, 404 and ${links} base-aware local references at ${basePath || '/'}.`,
);

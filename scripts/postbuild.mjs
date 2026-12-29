import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { contentSecurityPolicy } from '../lib/content-security.mjs';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
writeFileSync('out/.nojekyll', '');
writeFileSync(
  'out/build-config.json',
  JSON.stringify({
    basePath,
    edition: process.env.NEXT_PUBLIC_SITE_EDITION || 'parent',
    inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || '',
    routes: [
      '',
      ...readdirSync('out', { recursive: true })
        .map(String)
        .filter((name) => /[/\\]index\.html$/.test(name) && !/^(?:_not-found|404)[/\\]/.test(name))
        .map((name) => name.replace(/[/\\]index\.html$/, '').replaceAll('\\', '/')),
    ],
  }),
);
// Make the GitHub Pages root-level 404 understand a repository-prefixed URL.
const html = readFileSync('out/404.html', 'utf8');
if (basePath && !html.includes(`${basePath}/_next/`))
  throw new Error('The 404 assets are missing the repository base path.');
let secured = 0;
for (const name of readdirSync('out', { recursive: true }).map(String)) {
  if (!name.endsWith('.html')) continue;
  const path = join('out', name);
  const source = readFileSync(path, 'utf8')
    .replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*"\s*\/?\s*>/gi, '')
    .replace(/<meta\s+charset=["']utf-8["']\s*\/?\s*>/gi, '');
  const policy = contentSecurityPolicy(source, {
    googleForms: process.env.NEXT_PUBLIC_SITE_EDITION === 'construction',
  });
  writeFileSync(
    path,
    source.replace(
      '<head>',
      `<head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${policy}">`,
    ),
  );
  secured++;
}
console.log(`Applied script hashes and content security policy to ${secured} exported pages.`);
console.log(
  `Static output ready: ${basePath || '/'} (no secrets or runtime environment exported).`,
);

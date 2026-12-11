import { writeFileSync, readFileSync } from 'node:fs';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
writeFileSync('out/.nojekyll', '');
writeFileSync(
  'out/build-config.json',
  JSON.stringify({ basePath, inquiryEndpoint: process.env.NEXT_PUBLIC_INQUIRY_ENDPOINT || '' }),
);
// Make the GitHub Pages root-level 404 understand a repository-prefixed URL.
const html = readFileSync('out/404.html', 'utf8');
if (basePath && !html.includes(`${basePath}/_next/`))
  throw new Error('The 404 assets are missing the repository base path.');
console.log(
  `Static output ready: ${basePath || '/'} (no secrets or runtime environment exported).`,
);

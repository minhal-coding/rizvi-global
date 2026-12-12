import { spawnSync } from 'node:child_process';
import nextEnv from '@next/env';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { resolve, join, sep } from 'node:path';

nextEnv.loadEnvConfig(process.cwd());

const pages = process.argv.includes('--pages');
const single = process.argv.includes('--single');
const editions = single
  ? [process.env.NEXT_PUBLIC_SITE_EDITION || 'parent']
  : ['parent', 'construction', 'technology', 'healthcare'];
if (
  editions.some(
    (edition) => !['parent', 'construction', 'technology', 'healthcare'].includes(edition),
  )
)
  throw new Error('Unknown website edition.');
const groupBase = pages ? '/rizvi-global' : process.env.NEXT_PUBLIC_BASE_PATH || '';
const stage = resolve('.site-build');
const output = resolve('out');
// Only build artifacts at these fixed workspace paths may be replaced.
for (const path of [stage, output]) {
  if (
    !path.startsWith(process.cwd() + sep) ||
    !['.site-build', 'out'].includes(path.slice(process.cwd().length + 1))
  )
    throw new Error('Invalid build output path.');
}
if (existsSync(stage)) rmSync(stage, { recursive: true, force: true });
mkdirSync(stage);
const sites = [];
try {
  for (const edition of editions) {
    const basePath = single || edition === 'parent' ? groupBase : `${groupBase}/${edition}`;
    const env = {
      ...process.env,
      NEXT_PUBLIC_SITE_EDITION: edition,
      NEXT_PUBLIC_BASE_PATH: basePath,
      NEXT_PUBLIC_GROUP_BASE_PATH: single
        ? process.env.NEXT_PUBLIC_GROUP_BASE_PATH || ''
        : groupBase,
      NEXT_PUBLIC_PARENT_URL: single ? process.env.NEXT_PUBLIC_PARENT_URL || '/' : `${groupBase}/`,
      ...(!single
        ? {
            NEXT_PUBLIC_CONSTRUCTION_URL: `${groupBase}/construction/`,
            NEXT_PUBLIC_TECHNOLOGY_URL: `${groupBase}/technology/`,
            NEXT_PUBLIC_HEALTHCARE_URL: `${groupBase}/healthcare/`,
          }
        : {}),
      ...(pages
        ? {
            NEXT_PUBLIC_SITE_URL: 'https://minhal-coding.github.io',
            NEXT_PUBLIC_SITE_LIVE: 'false',
            NEXT_PUBLIC_INQUIRY_ENDPOINT: '',
            NEXT_PUBLIC_CONSTRUCTION_URL: `${groupBase}/construction/`,
            NEXT_PUBLIC_TECHNOLOGY_URL: `${groupBase}/technology/`,
            NEXT_PUBLIC_HEALTHCARE_URL: `${groupBase}/healthcare/`,
          }
        : {}),
    };
    for (const args of [['node_modules/next/dist/bin/next', 'build'], ['scripts/postbuild.mjs']]) {
      const result = spawnSync(process.execPath, args, { env, stdio: 'inherit' });
      if (result.status !== 0) throw new Error(`Build failed: ${edition}`);
    }
    const config = JSON.parse(readFileSync(join(output, 'build-config.json'), 'utf8'));
    sites.push({
      edition,
      basePath,
      prefix: single || edition === 'parent' ? '' : edition,
      routes: config.routes,
    });
    renameSync(output, join(stage, edition));
  }
  cpSync(join(stage, editions[0]), output, { recursive: true });
  for (const edition of editions.slice(1))
    cpSync(join(stage, edition), join(output, edition), { recursive: true });
  const config = JSON.parse(readFileSync(join(output, 'build-config.json'), 'utf8'));
  config.sites = sites;
  config.routes = sites.flatMap((site) =>
    site.routes.map((route) => [site.prefix, route].filter(Boolean).join('/')),
  );
  writeFileSync(join(output, 'build-config.json'), JSON.stringify(config));
  console.log(
    `Built ${sites.length} own websites with ${config.routes.length} routes at ${groupBase || '/'}.`,
  );
} finally {
  rmSync(stage, { recursive: true, force: true });
}

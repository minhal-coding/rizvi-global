import { spawnSync } from 'node:child_process';

const env = {
  ...process.env,
  NEXT_PUBLIC_BASE_PATH: '/rizvi-global',
  NEXT_PUBLIC_SITE_URL: 'https://minhal-coding.github.io',
  NEXT_PUBLIC_SITE_LIVE: 'false',
  NEXT_PUBLIC_INQUIRY_ENDPOINT: '',
};
const result = spawnSync(process.execPath, ['scripts/build-sites.mjs', '--pages'], {
  env,
  stdio: 'inherit',
});
if (result.status !== 0) process.exit(result.status || 1);
process.exit(0);

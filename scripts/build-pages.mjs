import { spawnSync } from 'node:child_process';

const env = {
  ...process.env,
  NEXT_PUBLIC_BASE_PATH: '/rizvi-global',
  NEXT_PUBLIC_SITE_URL: 'https://minhal-coding.github.io',
  NEXT_PUBLIC_SITE_LIVE: 'false',
  NEXT_PUBLIC_INQUIRY_ENDPOINT: '',
};
const result = spawnSync(process.execPath, ['node_modules/next/dist/bin/next', 'build'], {
  env,
  stdio: 'inherit',
});
if (result.status !== 0) process.exit(result.status || 1);
const postbuild = spawnSync(process.execPath, ['scripts/postbuild.mjs'], { env, stdio: 'inherit' });
process.exit(postbuild.status || 0);

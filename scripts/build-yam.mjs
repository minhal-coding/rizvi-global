import { spawnSync } from 'node:child_process';

// One-command, domain-root export for the YAM developer handoff.
const result = spawnSync(process.execPath, ['scripts/build-sites.mjs', '--single'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_PUBLIC_SITE_EDITION: 'construction',
    NEXT_PUBLIC_BASE_PATH: '',
    NEXT_PUBLIC_GROUP_BASE_PATH: '',
    NEXT_PUBLIC_PARENT_URL: '',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://yamestimation.com',
    NEXT_PUBLIC_SITE_LIVE: process.env.NEXT_PUBLIC_SITE_LIVE || 'false',
    NEXT_PUBLIC_INQUIRY_ENDPOINT: '',
  },
});
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);

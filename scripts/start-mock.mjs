import { spawn } from 'node:child_process';

const port = process.env.PORT || '3000';
console.log(
  'LOCAL TEST MODE: no messages will be emailed. Build with NEXT_PUBLIC_INQUIRY_ENDPOINT=/api/inquiry first.',
);
const child = spawn(process.execPath, ['server/index.ts'], {
  stdio: 'inherit',
  env: {
    ...process.env,
    NODE_ENV: 'development',
    INQUIRY_ADAPTER: 'mock',
    RATE_LIMIT_MODE: 'memory',
    ALLOWED_ORIGINS: `http://localhost:${port},http://127.0.0.1:${port}`,
  },
});
child.on('exit', (code) => process.exit(code || 0));

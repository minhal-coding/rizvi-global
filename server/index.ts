import { createServer } from 'node:http';
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, sep, extname } from 'node:path';
import { Readable } from 'node:stream';
import { handleInquiry } from './inquiry.ts';

const runtimeEnv: NodeJS.ProcessEnv = {
  ...process.env,
  NODE_ENV: process.env.NODE_ENV || 'production',
};
const root = resolve('out');
if (!existsSync(resolve(root, 'index.html')))
  throw new Error('Run npm run build before starting the server.');
const build = JSON.parse(readFileSync(resolve(root, 'build-config.json'), 'utf8')) as {
  basePath: string;
};
const base = build.basePath;
const port = Number(process.env.PORT || 3000);
const mime: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};
const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'",
  );
  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(req.url || '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (pathname === `${base}/api/inquiry`) {
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers))
      if (value) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
    const ip =
      process.env.TRUST_PROXY === 'true'
        ? headers.get('x-forwarded-for')?.split(',')[0].trim() ||
          req.socket.remoteAddress ||
          'unknown'
        : req.socket.remoteAddress || 'unknown';
    try {
      const init: RequestInit & { duplex?: 'half' } = { method: req.method, headers };
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        init.body = Readable.toWeb(req) as ReadableStream<Uint8Array>;
        init.duplex = 'half';
      }
      const response = await handleInquiry(
        new Request(`http://localhost:${port}${pathname}`, init),
        ip,
        { env: runtimeEnv },
      );
      res.writeHead(response.status, Object.fromEntries(response.headers.entries()));
      res.end(await response.text());
    } catch {
      res.writeHead(500, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      res.end(JSON.stringify({ message: 'Inquiry delivery is temporarily unavailable.' }));
    }
    return;
  }
  if (!['GET', 'HEAD'].includes(req.method || '')) {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end();
    return;
  }
  const path = base
    ? pathname === base
      ? '/'
      : pathname.startsWith(`${base}/`)
        ? pathname.slice(base.length)
        : null
    : pathname;
  let file = path === null ? '' : resolve(root, `.${path}`);
  let status = 200;
  if (
    !file ||
    !(file === root || file.startsWith(root + sep)) ||
    path?.split('/').some((piece) => piece.startsWith('.') || piece.includes('\\'))
  ) {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, 'index.html');
  if (!existsSync(file) || !statSync(file).isFile()) {
    file = resolve(root, '404.html');
    status = 404;
  }
  res.setHeader('Content-Type', mime[extname(file)] || 'application/octet-stream');
  if (extname(file) === '.html') {
    const policy = readFileSync(file, 'utf8').match(
      /<meta http-equiv="Content-Security-Policy" content="([^"]*)"/i,
    )?.[1];
    if (policy) res.setHeader('Content-Security-Policy', `${policy}; frame-ancestors 'none'`);
  }
  res.setHeader(
    'Cache-Control',
    file.includes(`${sep}_next${sep}static${sep}`)
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
  );
  res.writeHead(status);
  if (req.method === 'HEAD') res.end();
  else createReadStream(file).pipe(res);
});
server.requestTimeout = 20000;
server.headersTimeout = 15000;
server.listen(port, runtimeEnv.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1', () =>
  console.log(
    `Rizvi Global Consulting: http://localhost:${port}${base}/ (${process.env.INQUIRY_ADAPTER || 'disabled'} inquiry adapter)`,
  ),
);

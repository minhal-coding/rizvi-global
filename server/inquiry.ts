import { randomUUID } from 'node:crypto';
import { EMAIL, validateInquiry } from '../lib/validation.ts';
import { divisionNames } from '../content/division-names.ts';
import { allowRequest, limiterConfigured } from './rate-limit.ts';

type Dependencies = {
  env?: NodeJS.ProcessEnv;
  fetcher?: typeof fetch;
  allow?: (ip: string) => Promise<boolean>;
};
const MAX_BYTES = 16384;
function json(status: number, message: string, extra: Record<string, unknown> = {}): Response {
  return Response.json(
    { message, ...extra },
    {
      status,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        ...(status === 429 ? { 'Retry-After': '600' } : {}),
      },
    },
  );
}
export async function handleInquiry(
  request: Request,
  ip: string,
  deps: Dependencies = {},
): Promise<Response> {
  const env = deps.env || process.env;
  const fetcher = deps.fetcher || fetch;
  if (request.method !== 'POST')
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  const origins = (
    env.ALLOWED_ORIGINS ||
    (env.NODE_ENV !== 'production' ? 'http://localhost:3000,http://127.0.0.1:3000' : '')
  )
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
  if (!origins.includes(request.headers.get('origin') || ''))
    return json(403, 'This inquiry could not be accepted from this site.');
  if (
    request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json'
  )
    return json(415, 'Please submit the inquiry as JSON.');
  if (Number(request.headers.get('content-length')) > MAX_BYTES)
    return json(413, 'Your inquiry is too long. Please shorten it.');
  if (!limiterConfigured(env))
    return json(503, 'Inquiry delivery is not available yet. Please check back soon.');
  try {
    const allowed = await (deps.allow ? deps.allow(ip) : allowRequest(ip, env, fetcher));
    if (!allowed) return json(429, 'Too many attempts. Please wait ten minutes and try again.');
  } catch {
    return json(503, 'Inquiry delivery is temporarily unavailable. Please try again later.');
  }
  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json(400, 'Please provide an inquiry.');
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return json(413, 'Your inquiry is too long. Please shorten it.');
      }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return json(400, 'Please provide a valid inquiry.');
  }
  const result = validateInquiry(input);
  if (!result.success)
    return json(422, 'Please review the highlighted fields.', { errors: result.errors });
  const data = result.data;
  if (data.website) return json(422, 'This inquiry could not be accepted.');
  if (env.INQUIRY_ADAPTER === 'mock' && env.NODE_ENV !== 'production')
    return json(200, 'Test inquiry validated. This is a local demo; no email was sent.', {
      mode: 'mock',
    });
  if (
    env.INQUIRY_ADAPTER !== 'resend' ||
    !env.RESEND_API_KEY ||
    !EMAIL.test(env.INQUIRY_FROM || '') ||
    !EMAIL.test(env.INQUIRY_TO || '')
  )
    return json(503, 'Inquiry delivery is not available yet. Please check back soon.');
  const details = Object.entries(data)
    .filter(
      ([key, value]) =>
        !['website', 'consent'].includes(key) &&
        value !== '' &&
        (!Array.isArray(value) || value.length),
    )
    .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
    .join('\n');
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': randomUUID(),
      },
      body: JSON.stringify({
        from: env.INQUIRY_FROM,
        to: [env.INQUIRY_TO],
        reply_to: data.email,
        subject: `${data.kind === 'quote' || data.interest === divisionNames.construction ? divisionNames.construction : 'Rizvi Global Consulting'} — ${data.kind === 'quote' ? 'construction estimate' : 'business'} inquiry`,
        text: details,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok)
      return json(502, 'Your inquiry could not be delivered. Please try again later.');
    const receipt = (await response.json()) as { id?: string };
    if (!receipt.id) return json(502, 'Delivery could not be confirmed. Please try again later.');
    return json(
      200,
      'Thank you. Your inquiry has been sent. We will contact you about the next steps.',
    );
  } catch {
    return json(502, 'Delivery could not be confirmed. Please try again later.');
  }
}

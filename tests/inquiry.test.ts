import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleInquiry } from '../server/inquiry.ts';
import { MemoryLimiter, allowRequest, limiterConfigured } from '../server/rate-limit.ts';
import { divisionNames } from '../content/division-names.ts';

const general = {
  kind: 'general',
  name: 'Example Contact',
  email: 'contact@example.com',
  organization: 'Example Company',
  interest: divisionNames.construction,
  message: 'Please discuss a construction estimating scope.',
  consent: true,
};
const env: NodeJS.ProcessEnv = {
  NODE_ENV: 'development',
  ALLOWED_ORIGINS: 'https://example.com',
  INQUIRY_ADAPTER: 'mock',
};
const allow = async () => true;
function request(body: unknown = general, options: RequestInit = {}) {
  return new Request('https://example.com/api/inquiry', {
    method: 'POST',
    headers: { origin: 'https://example.com', 'content-type': 'application/json' },
    body: JSON.stringify(body),
    ...options,
  });
}
test('local mock validates without emailing and clearly labels the result', async () => {
  const response = await handleInquiry(request(), 'test', { env, allow });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).mode, 'mock');
});
test('unconfigured delivery returns 503 rather than a false success', async () => {
  assert.equal(
    (
      await handleInquiry(request(), 'test', {
        env: { ...env, INQUIRY_ADAPTER: 'disabled' },
        allow,
      })
    ).status,
    503,
  );
});
test('production cannot use the local mock adapter', async () => {
  const production: NodeJS.ProcessEnv = {
    ...env,
    NODE_ENV: 'production',
    RATE_LIMIT_MODE: 'memory',
    RATE_LIMIT_SALT: 'a'.repeat(32),
  };
  assert.equal((await handleInquiry(request(), 'test', { env: production, allow })).status, 503);
});
test('origin, method and content type are enforced', async () => {
  assert.equal(
    (await handleInquiry(new Request('https://example.com/api/inquiry'), 'test', { env, allow }))
      .status,
    405,
  );
  assert.equal(
    (
      await handleInquiry(
        request(general, {
          headers: { origin: 'https://evil.example', 'content-type': 'application/json' },
        }),
        'test',
        { env, allow },
      )
    ).status,
    403,
  );
  assert.equal(
    (
      await handleInquiry(
        request(general, {
          headers: { origin: 'https://example.com', 'content-type': 'text/plain' },
        }),
        'test',
        { env, allow },
      )
    ).status,
    415,
  );
});
test('body limit, malformed JSON, validation and honeypot failures are handled', async () => {
  assert.equal(
    (
      await handleInquiry(request({ ...general, message: 'x'.repeat(17000) }), 'test', {
        env,
        allow,
      })
    ).status,
    413,
  );
  assert.equal(
    (await handleInquiry(request(general, { body: '{' }), 'test', { env, allow })).status,
    400,
  );
  assert.equal(
    (await handleInquiry(request({ ...general, email: 'invalid' }), 'test', { env, allow })).status,
    422,
  );
  assert.equal(
    (await handleInquiry(request({ ...general, website: 'spam.example' }), 'test', { env, allow }))
      .status,
    422,
  );
});
test('rate limits return retry instructions and limiter failures fail closed', async () => {
  const response = await handleInquiry(request(), 'test', { env, allow: async () => false });
  assert.equal(response.status, 429);
  assert.equal(response.headers.get('retry-after'), '600');
  assert.equal(
    (
      await handleInquiry(request(), 'test', {
        env,
        allow: async () => {
          throw new Error('offline');
        },
      })
    ).status,
    503,
  );
});
test('provider success uses fixed subject, validated reply-to, text body and a receipt', async () => {
  let sent: Record<string, unknown> = {};
  const fetcher: typeof fetch = async (_url, init) => {
    sent = JSON.parse(String(init?.body));
    return Response.json({ id: 'test-receipt' });
  };
  const response = await handleInquiry(request(), 'test', {
    env: {
      ...env,
      INQUIRY_ADAPTER: 'resend',
      RESEND_API_KEY: 'test-only',
      INQUIRY_FROM: 'website@example.com',
      INQUIRY_TO: 'inquiries@example.com',
    },
    allow,
    fetcher,
  });
  assert.equal(response.status, 200);
  assert.equal(sent.reply_to, general.email);
  assert.equal(sent.subject, 'YAM Estimation — business inquiry');
  assert.ok(typeof sent.text === 'string');
  assert.equal('html' in sent, false);
});
test('provider failures, timeouts and missing receipts cannot report success', async () => {
  const configured = {
    ...env,
    INQUIRY_ADAPTER: 'resend',
    RESEND_API_KEY: 'test-only',
    INQUIRY_FROM: 'website@example.com',
    INQUIRY_TO: 'inquiries@example.com',
  };
  for (const fetcher of [
    async () => new Response('', { status: 500 }),
    async () => {
      throw new Error('timeout');
    },
    async () => Response.json({}),
  ])
    assert.equal(
      (await handleInquiry(request(), 'test', { env: configured, allow, fetcher })).status,
      502,
    );
});
test('single-instance limiter expires keys and enforces five attempts per window', async () => {
  const limiter = new MemoryLimiter();
  for (let i = 0; i < 5; i++) assert.equal(await limiter.allow('one', 0), true);
  assert.equal(await limiter.allow('one', 0), false);
  assert.equal(await limiter.allow('two', 0), true);
  assert.equal(await limiter.allow('one', 600001), true);
});
test('production limiter configuration requires salt and shared state for serverless', () => {
  assert.equal(limiterConfigured({ NODE_ENV: 'production' }), false);
  assert.equal(
    limiterConfigured({
      NODE_ENV: 'production',
      RATE_LIMIT_MODE: 'memory',
      RATE_LIMIT_SALT: 'a'.repeat(32),
    }),
    true,
  );
  assert.equal(
    limiterConfigured({
      NODE_ENV: 'production',
      VERCEL: '1',
      RATE_LIMIT_MODE: 'memory',
      RATE_LIMIT_SALT: 'a'.repeat(32),
    }),
    false,
  );
  assert.equal(
    limiterConfigured({
      NODE_ENV: 'production',
      VERCEL: '1',
      RATE_LIMIT_MODE: 'memory',
      RATE_LIMIT_SALT: 'a'.repeat(32),
      RATE_LIMIT_REST_URL: 'https://redis.example.com',
      RATE_LIMIT_REST_TOKEN: 'test-only',
    }),
    false,
  );
});
test('shared limiter sends an atomic increment with expiry and rejects exhaustion', async () => {
  const production: NodeJS.ProcessEnv = {
    NODE_ENV: 'production',
    RATE_LIMIT_REST_URL: 'https://redis.example.com',
    RATE_LIMIT_REST_TOKEN: 'test-only',
    RATE_LIMIT_SALT: 'a'.repeat(32),
  };
  let command: string[] = [];
  const fetcher: typeof fetch = async (_url, init) => {
    command = JSON.parse(String(init?.body));
    return Response.json({ result: 6 });
  };
  assert.equal(await allowRequest('test-ip', production, fetcher), false);
  assert.equal(command[0], 'EVAL');
  assert.equal(command[3].includes('test-ip'), false);
});

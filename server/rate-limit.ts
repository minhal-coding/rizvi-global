import { createHmac } from 'node:crypto';

type Entry = { count: number; expires: number };
export class MemoryLimiter {
  private entries = new Map<string, Entry>();
  async allow(key: string, now = Date.now()): Promise<boolean> {
    for (const [id, item] of this.entries) if (item.expires <= now) this.entries.delete(id);
    let entry = this.entries.get(key);
    if (!entry) {
      if (this.entries.size >= 10000) return false;
      entry = { count: 0, expires: now + 600000 };
      this.entries.set(key, entry);
    }
    entry.count++;
    return entry.count <= 5;
  }
}
const memory = new MemoryLimiter();
export function limiterConfigured(env: NodeJS.ProcessEnv): boolean {
  if (env.NODE_ENV !== 'production') return true;
  if ((env.RATE_LIMIT_SALT || '').length < 32) return false;
  if (env.RATE_LIMIT_MODE === 'memory') return !env.VERCEL;
  return !!(env.RATE_LIMIT_REST_URL?.startsWith('https://') && env.RATE_LIMIT_REST_TOKEN);
}
export async function allowRequest(
  ip: string,
  env: NodeJS.ProcessEnv,
  fetcher: typeof fetch = fetch,
): Promise<boolean> {
  const key =
    'inquiry:' +
    createHmac('sha256', env.RATE_LIMIT_SALT || 'local-development-only')
      .update(ip)
      .digest('hex');
  if (env.RATE_LIMIT_MODE === 'memory' || env.NODE_ENV !== 'production') return memory.allow(key);
  const response = await fetcher(env.RATE_LIMIT_REST_URL!, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RATE_LIMIT_REST_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      'EVAL',
      "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n",
      '1',
      key,
      '600',
    ]),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error('Limiter unavailable');
  const payload = (await response.json()) as { result?: number; error?: string };
  if (payload.error || typeof payload.result !== 'number') throw new Error('Limiter unavailable');
  return payload.result <= 5;
}

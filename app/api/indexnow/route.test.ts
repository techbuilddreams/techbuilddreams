import { describe, it, expect, vi, afterEach } from 'vitest';
import { GET } from './route';

const req = (auth?: string) =>
  new Request('https://techbuilddreams.com/api/indexnow', {
    headers: auth ? { authorization: auth } : {},
  });

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('/api/indexnow', () => {
  it('fails closed when CRON_SECRET is unset (no "Bearer undefined" bypass)', async () => {
    vi.stubEnv('CRON_SECRET', undefined as unknown as string);
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    expect((await GET(req('Bearer undefined'))).status).toBe(401);
    expect((await GET(req('Bearer '))).status).toBe(401);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('logs one structured line per run so the daily cron is provable from logs', async () => {
    vi.stubEnv('CRON_SECRET', 's3cret');
    vi.stubGlobal(
      'fetch',
      vi.fn()
        .mockResolvedValueOnce(new Response('<loc>https://techbuilddreams.com/</loc><loc>https://techbuilddreams.com/es</loc>'))
        .mockResolvedValueOnce(new Response(null, { status: 202 })),
    );
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const res = await GET(req('Bearer s3cret'));
    expect(res.status).toBe(200);
    const line = JSON.parse(String(log.mock.calls.at(-1)?.[0]));
    expect(line).toMatchObject({ event: 'indexnow', submitted: 2, indexNowStatus: 202, ok: true });
  });
});

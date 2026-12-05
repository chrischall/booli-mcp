import { describe, it, expect, vi } from 'vitest';
import { EdgeBlockedError } from '@chrischall/mcp-utils';
import {
  FetchproxyBridgeDownError,
  FetchproxySessionNotReadyError,
} from '@chrischall/mcp-utils/fetchproxy';
import { fakeBridgeHealth } from './helpers.js';
import { BridgeHttpStatusError } from '../src/transport-fetchproxy.js';
import { CloudflareChallengeError } from '../src/transport-direct.js';
import {
  BooliFetchproxyTransport,
  type BooliBridge,
} from '../src/transport-fetchproxy.js';

/** A controllable fake of the minimal bridge surface the transport uses. */
function fakeBridge(overrides: Partial<BooliBridge> = {}): BooliBridge {
  return {
    start: vi.fn(async () => {}),
    fetch: vi.fn(async () => ({
      status: 200,
      body: JSON.stringify({ data: { ok: true } }),
      url: 'https://www.booli.se/graphql',
    })),
    status: vi.fn(() => fakeBridgeHealth()),
    runProbe: vi.fn(),
    ...overrides,
  };
}

describe('BooliFetchproxyTransport', () => {
  it('POSTs the operation to /graphql through the bridge and returns the envelope', async () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    const res = await t.graphql('query X { x }', { a: 1 });
    expect(res).toEqual({ data: { ok: true } });
    const init = vi.mocked(bridge.fetch).mock.calls[0]![0];
    expect(init.method).toBe('POST');
    expect(init.path).toBe('/graphql');
    expect(JSON.parse(init.body!)).toEqual({ query: 'query X { x }', variables: { a: 1 } });
  });

  it('opts read-only GraphQL queries into retryOnTimeout (fetchproxy 3.2 no longer retries POST by default)', async () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    await t.graphql('query SearchForSale($input: SearchRequest) { x }', {});
    await t.graphql('  query AreaSuggestions { x }', {});
    await t.graphql('{ x }', {}); // anonymous shorthand is a query too
    for (const [init] of vi.mocked(bridge.fetch).mock.calls) {
      expect(init.retryOnTimeout).toBe(true);
    }
  });

  it('keeps the retry for a query that merely mentions "mutation" (fleet-audit#988)', async () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    // The old `/\bmutation\b/` refused all three.
    await t.graphql('query X { mutation { id } }', {});
    await t.graphql('# no mutation here\nquery Y { y }', {});
    await t.graphql('query Z { search(q: "mutation") { id } }', {});
    for (const [init] of vi.mocked(bridge.fetch).mock.calls) {
      expect(init.retryOnTimeout).toBe(true);
    }
  });

  it('never marks a mutation after a fragment, or an unparseable document, retry-safe', async () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    await t.graphql('fragment F on T { a }\nmutation M { m { ...F } }', {});
    await t.graphql('query { a(s: "unterminated) }', {});
    for (const [init] of vi.mocked(bridge.fetch).mock.calls) {
      expect(init.retryOnTimeout).not.toBe(true);
    }
  });

  it('never marks a GraphQL mutation retry-safe', async () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    await t.graphql('mutation SaveSearch($x: ID!) { save(id: $x) }', {});
    await t.graphql('\n  # comment\n  mutation Y { y }', {});
    for (const [init] of vi.mocked(bridge.fetch).mock.calls) {
      expect(init.retryOnTimeout).not.toBe(true);
    }
  });

  it('starts the bridge only once across calls', async () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    await t.graphql('q', {});
    await t.graphql('q', {});
    expect(bridge.start).toHaveBeenCalledOnce();
  });

  it('concurrent first calls share one in-flight start', async () => {
    let release!: () => void;
    const start = vi.fn(
      () => new Promise<void>((resolve) => { release = resolve; }),
    );
    const bridge = fakeBridge({ start });
    const t = new BooliFetchproxyTransport({ bridge });
    const both = Promise.all([t.graphql('q', {}), t.graphql('q', {})]);
    await Promise.resolve();
    release();
    await expect(both).resolves.toHaveLength(2);
    expect(start).toHaveBeenCalledOnce();
  });

  it('retries start after a failure (single-flight clears on reject)', async () => {
    const start = vi
      .fn()
      .mockRejectedValueOnce(new Error('extension down'))
      .mockResolvedValue(undefined);
    const bridge = fakeBridge({ start });
    const t = new BooliFetchproxyTransport({ bridge });
    await expect(t.graphql('q', {})).rejects.toThrow(/Booli bridge/);
    await expect(t.graphql('q', {})).resolves.toEqual({ data: { ok: true } });
    expect(start).toHaveBeenCalledTimes(2);
  });

  it('appends the remediation hint from a typed bridge error', async () => {
    const bridge = fakeBridge({
      start: vi.fn(async () => { throw new FetchproxyBridgeDownError({ originalError: 'extension offline' }); }),
    });
    const t = new BooliFetchproxyTransport({ bridge });
    // bridgeErrorInfo() attaches an actionable hint for the typed error.
    await expect(t.graphql('q', {})).rejects.toThrow(/Booli bridge:.+\S/);
  });

  it('keeps the typed bridge error as the cause of the wrapper', async () => {
    const inner = new FetchproxySessionNotReadyError({ mcpId: 'booli-mcp', pairCode: 'AB12' });
    const bridge = fakeBridge({ fetch: vi.fn(async () => { throw inner; }) });
    const t = new BooliFetchproxyTransport({ bridge });
    const err = await t.graphql('q', {}).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(Error);
    expect((err as Error).message).toMatch(/^Booli bridge:/);
    expect((err as Error).cause).toBe(inner);
  });

  it('throws on a non-2xx bridge response', async () => {
    const bridge = fakeBridge({
      fetch: vi.fn(async () => ({ status: 403, body: 'nope' })),
    });
    const t = new BooliFetchproxyTransport({ bridge });
    await expect(t.graphql('q', {})).rejects.toThrow(/HTTP 403 via browser bridge/);
  });

  it('throws a helpful error on a non-JSON 2xx (challenge page)', async () => {
    const bridge = fakeBridge({
      fetch: vi.fn(async () => ({ status: 200, body: '<html>Just a moment' })),
    });
    const t = new BooliFetchproxyTransport({ bridge });
    const err = await t.graphql('q', {}).catch((e: unknown) => e);
    expect((err as Error).message).toMatch(/non-JSON.*Cloudflare/s);
    // Typed for the healthcheck's classifier.
    expect((err as Error).cause).toBeInstanceOf(CloudflareChallengeError);
  });

  it('constructs a real bridge by default (no injected bridge)', () => {
    expect(new BooliFetchproxyTransport()).toBeInstanceOf(BooliFetchproxyTransport);
  });

  it('forwards the createServer test seam', () => {
    const createServer = vi.fn();
    expect(
      new BooliFetchproxyTransport({ createServer: createServer as never }),
    ).toBeInstanceOf(BooliFetchproxyTransport);
  });

  describe('port', () => {
    const portSeen = (env: string | undefined, port?: number) => {
      const saved = process.env.BOOLI_WS_PORT;
      if (env === undefined) delete process.env.BOOLI_WS_PORT;
      else process.env.BOOLI_WS_PORT = env;
      try {
        const createServer = vi.fn();
        new BooliFetchproxyTransport({ createServer: createServer as never, ...(port !== undefined ? { port } : {}) });
        return createServer.mock.calls[0]![0] as { port?: number };
      } finally {
        if (saved === undefined) delete process.env.BOOLI_WS_PORT;
        else process.env.BOOLI_WS_PORT = saved;
      }
    };

    it('passes no port when BOOLI_WS_PORT is unset, so the bridge honours FETCHPROXY_WS_PORT', () => {
      expect(portSeen(undefined)).not.toHaveProperty('port');
    });

    it('passes BOOLI_WS_PORT when set', () => {
      expect(portSeen('37150').port).toBe(37_150);
    });

    it('an explicit port option wins over the env', () => {
      expect(portSeen('37150', 37_151).port).toBe(37_151);
    });
  });
});

describe('BooliFetchproxyTransport status', () => {
  it('reports the fetchproxy leg without touching the bridge', () => {
    const bridge = fakeBridge();
    const t = new BooliFetchproxyTransport({ bridge });
    expect(t.status()).toEqual({ transport: 'fetchproxy', mode: 'fetchproxy' });
    expect(bridge.status).not.toHaveBeenCalled();
  });

  it('exposes the underlying bridge so the shared healthcheck projects its state', () => {
    const bridge = fakeBridge({
      status: vi.fn(() => fakeBridgeHealth({ role: 'peer', port: 37_150 })),
    });
    const t = new BooliFetchproxyTransport({ bridge });
    expect(t.bridgeTransport()).toBe(bridge);
    expect(t.bridgeTransport().status()).toMatchObject({ role: 'peer', port: 37_150 });
  });
});

describe('BooliFetchproxyTransport — typed HTTP cause', () => {
  it('attaches the status as a BridgeHttpStatusError cause on a non-2xx', async () => {
    const bridge = fakeBridge({
      fetch: vi.fn(async () => ({ status: 500, body: 'upstream broke' })),
    });
    const err = await new BooliFetchproxyTransport({ bridge })
      .graphql('q', {})
      .then(
        () => { throw new Error('expected a rejection'); },
        (e: unknown) => e as Error,
      );
    expect(err.message).toContain('HTTP 500 via browser bridge');
    // Typed for the healthcheck's classifier: the status rides as `cause`.
    expect(err.cause).toBeInstanceOf(BridgeHttpStatusError);
    expect((err.cause as BridgeHttpStatusError).status).toBe(500);
  });
});

describe('BooliFetchproxyTransport — CDN/WAF refusal page (mcp-host#1015)', () => {
  const CLOUDFRONT_403 =
    '<HTML><HEAD><TITLE>ERROR: The request could not be satisfied</TITLE></HEAD><BODY>' +
    '<H1>403 ERROR</H1>Request blocked.<PRE>Generated by cloudfront (CloudFront)</PRE></BODY></HTML>';

  it('types a relayed refusal page as an EdgeBlockedError cause, naming the CDN', async () => {
    const bridge = fakeBridge({ fetch: vi.fn(async () => ({ status: 403, body: CLOUDFRONT_403 })) });
    const err = await new BooliFetchproxyTransport({ bridge })
      .graphql('q', {})
      .then(
        () => { throw new Error('expected a rejection'); },
        (e: unknown) => e as Error,
      );
    expect(err.cause).toBeInstanceOf(EdgeBlockedError);
    expect((err.cause as EdgeBlockedError).vendor).toBe('CloudFront');
    expect((err.cause as EdgeBlockedError).status).toBe(403);
    expect(err.message).toMatch(/CDN\/WAF \(CloudFront\)/);
  });

  it('keeps a genuine 403 from Booli as a BridgeHttpStatusError cause', async () => {
    const bridge = fakeBridge({ fetch: vi.fn(async () => ({ status: 403, body: '{"errors":[]}' })) });
    const err = await new BooliFetchproxyTransport({ bridge })
      .graphql('q', {})
      .then(
        () => { throw new Error('expected a rejection'); },
        (e: unknown) => e as Error,
      );
    expect(err.cause).toBeInstanceOf(BridgeHttpStatusError);
  });
});

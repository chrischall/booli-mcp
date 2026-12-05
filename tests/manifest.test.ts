import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  checkManifestRoster,
  checkPackaging,
  checkReleaseFiles,
  listRegisteredTools,
} from '@chrischall/mcp-utils/test';
import { routedClient } from './helpers.js';
import { registerBooliTools } from '../src/tools/index.js';

const root = join(import.meta.dirname, '..');
const readJson = (f: string) => JSON.parse(readFileSync(join(root, f), 'utf8'));

/**
 * The env keys the server honours. `BOOLI_TRANSPORT` and `BOOLI_WS_PORT` are
 * this server's own (README); `FETCHPROXY_WS_PORT`, `FETCHPROXY_WS_HOST` and
 * `FETCHPROXY_IDENTITY_DIR` are read by the bundled `@fetchproxy/server`
 * because this server never passes `host` / `identityDir`, and passes `port`
 * only when `BOOLI_WS_PORT` is set.
 */
const ENV = ['BOOLI_TRANSPORT', 'BOOLI_WS_PORT', 'FETCHPROXY_IDENTITY_DIR', 'FETCHPROXY_WS_HOST', 'FETCHPROXY_WS_PORT'];

describe('install surfaces match the server', () => {
  it('manifest.json tools[] (and the README) name exactly the served tools', async () => {
    const registered = await listRegisteredTools((s) => registerBooliTools(s, routedClient({})));
    expect(checkManifestRoster({ root, registered, readme: true, prefix: 'booli' })).toEqual([]);
  });

  it('meets the publish-time packaging invariants (package.json, plugin, .mcp.json, server.json, manifest schema)', () => {
    expect(checkPackaging({ root })).toEqual([]);
  });

  it('registers every version-bearing file with release-please, all on package.json#version', () => {
    expect(checkReleaseFiles({ root, versionFiles: ['src/version.ts'] })).toEqual([]);
  });

  it('manifest.json passes every honoured env key, each from an optional user_config entry', () => {
    const m = readJson('manifest.json');
    const env = m.server.mcp_config.env as Record<string, string>;
    expect(Object.keys(env).sort()).toEqual(ENV);
    for (const [key, value] of Object.entries(env)) {
      const ref = /^\$\{user_config\.([^}]+)\}$/.exec(value)?.[1];
      expect(ref, key).toBeDefined();
      expect(m.user_config[ref!]?.required, key).toBe(false);
    }
  });

  it('server.json declares every honoured env key as optional', () => {
    const vars = readJson('server.json').packages[0].environmentVariables as { name: string; isRequired: boolean }[];
    expect(vars.map((v) => v.name).sort()).toEqual(ENV);
    expect(vars.every((v) => v.isRequired === false)).toBe(true);
  });
});

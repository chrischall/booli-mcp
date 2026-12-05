import { describe, it, expect } from 'vitest';
import { expectMintHintContract, listRegisteredTools, mintHintReport } from '@chrischall/mcp-utils/test';
import { routedClient } from './helpers.js';
import { registerBooliTools } from '../src/tools/index.js';

/**
 * The `_meta.mint` context-group hints (the mcp-host contract), read off the
 * SERVED tool list so a new tool cannot slip past them. The kit checks the
 * rules; the intent table below is this server's decision.
 *
 * Booli answers no what's-new / what's-due / what's-on question on its own:
 * it has no account, so there is nothing of the person's to list at start
 * (no saved homes, no watched areas), and every read needs a place first.
 * So it ships lookup hints only — no canonical read, no subject.
 */
const served = () => listRegisteredTools((s) => registerBooliTools(s, routedClient({})));

const EXPECTED_BY_INTENT = {
  lookup: [
    'booli_get_listing',
    'booli_market_stats',
    'booli_search_areas',
    'booli_search_listings',
    'booli_search_sold',
  ],
};

describe('_meta.mint hints', () => {
  it('meets the host contract: home domain, valid aliases, a hint on every tool but the healthcheck', async () => {
    expectMintHintContract(await served(), { prefix: 'booli', domain: 'home' });
  });

  it('marks every read a lookup, with nothing canonical and no subject', async () => {
    const tools = await served();
    const report = mintHintReport(tools, { prefix: 'booli', domain: 'home' });
    const byIntent = Object.fromEntries(
      Object.entries(report.byIntent).map(([k, v]) => [k, [...v].sort()]),
    );
    expect(byIntent).toEqual(EXPECTED_BY_INTENT);
    expect(report.canonical).toEqual([]);
    for (const t of tools) {
      const mint = (t._meta as { mint?: { subject?: string } } | undefined)?.mint;
      expect(mint?.subject, t.name).toBeUndefined();
    }
  });
});

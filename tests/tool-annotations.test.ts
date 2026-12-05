import { describe, it, expect } from 'vitest';
import { annotationProblems, listRegisteredTools } from '@chrischall/mcp-utils/test';
import { routedClient } from './helpers.js';
import { registerBooliTools } from '../src/tools/index.js';

/**
 * The fleet annotation rules (`annotationProblems` from the mcp-utils test
 * kit), read off the SERVED `tools/list` rather than a hand-kept list, so a
 * new tool cannot slip past them. Booli is read-only today; this pins that
 * the day a write arrives it declares itself, and that no read claims
 * otherwise.
 */
const served = () => listRegisteredTools((s) => registerBooliTools(s, routedClient({})));

describe('every tool declares what it does', () => {
  it('covers the full served surface (guards against a registrar being dropped)', async () => {
    expect(await served()).toHaveLength(6);
  });

  it('meets every fleet annotation rule', async () => {
    expect(annotationProblems(await served())).toEqual([]);
  });
});

import { join } from 'node:path';
import { defineServerBootSuite } from '@chrischall/mcp-utils/test';

// End-to-end boot guard: the npm bin (dist/index.js) boots with
// node_modules, and the .mcpb bundle (dist/bundle.js) boots WITHOUT them,
// both answering tools/list — exactly what an MCP host does at install time.
// No bridge/tab is needed: the browser bridge is only built lazily on the
// first walled request.
defineServerBootSuite({
  root: join(import.meta.dirname, '..'),
  minTools: 5, // a floor, never the exact count
  mustInclude: [
    'booli_search_listings',
    'booli_search_sold',
    'booli_search_areas',
    'booli_get_listing',
    'booli_market_stats',
    'booli_healthcheck',
  ],
  env: { BOOLI_TRANSPORT: 'auto' },
});

# Changelog

## [2.2.3](https://github.com/chrischall/booli-mcp/compare/v2.2.2...v2.2.3) (2026-12-31)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils to 3.17.2 and fetchproxy to 3.10.1 ([#172](https://github.com/chrischall/booli-mcp/issues/172)) ([5f9ddcf](https://github.com/chrischall/booli-mcp/commit/5f9ddcf649ab45e9c60ba0e0fa96fab4db86ab9b))
* **deps:** bump the production-dependencies group with 2 updates ([#170](https://github.com/chrischall/booli-mcp/issues/170)) ([74b069c](https://github.com/chrischall/booli-mcp/commit/74b069cdd91ebd544ff4ccd4c84bdec0abb7bfb2))

## [2.2.2](https://github.com/chrischall/booli-mcp/compare/v2.2.1...v2.2.2) (2026-12-23)


### Bug Fixes

* **deps:** bump @chrischall/mcp-utils to 3.17.1 ([#168](https://github.com/chrischall/booli-mcp/issues/168)) ([a87e6bd](https://github.com/chrischall/booli-mcp/commit/a87e6bd3750c37de40b09f898a844cff245455f9))

## [2.2.1](https://github.com/chrischall/booli-mcp/compare/v2.2.0...v2.2.1) (2026-12-21)


### Bug Fixes

* adopt mcp-utils 3.13 shared kit (brief view, mint hints, bridge port) ([#159](https://github.com/chrischall/booli-mcp/issues/159)) ([ab201e2](https://github.com/chrischall/booli-mcp/commit/ab201e2688a48390b7f014e9a55310daa8c3b223))
* **deps:** bump @chrischall/mcp-utils ([#151](https://github.com/chrischall/booli-mcp/issues/151)) ([b265a57](https://github.com/chrischall/booli-mcp/commit/b265a579e6d2b2b46588b60075ed45d63dfd55b2))
* **deps:** bump cross-spawn ([#158](https://github.com/chrischall/booli-mcp/issues/158)) ([383291b](https://github.com/chrischall/booli-mcp/commit/383291b79ae9dd353f79b21eccb240d0de5cb2bb))
* **deps:** bump mcp-utils to 3.13.1 and address 3.13 kit review follow-ups ([#161](https://github.com/chrischall/booli-mcp/issues/161)) ([41f10a2](https://github.com/chrischall/booli-mcp/commit/41f10a2c7ad296b7d23dfd5c8d3ea8b9c9130f3f))
* **deps:** bump mcp-utils to 3.13.2 and regenerate skill sections ([#162](https://github.com/chrischall/booli-mcp/issues/162)) ([e14710d](https://github.com/chrischall/booli-mcp/commit/e14710d3b74363d4cc5bf46de650bbc203aa713b))
* **deps:** bump the production-dependencies group across 1 directory with 2 updates ([#164](https://github.com/chrischall/booli-mcp/issues/164)) ([a79b2ee](https://github.com/chrischall/booli-mcp/commit/a79b2ee41c238d980ee0a27ec24bc12453826ba2))
* **deps:** bump the production-dependencies group with 2 updates ([#153](https://github.com/chrischall/booli-mcp/issues/153)) ([15e7d6d](https://github.com/chrischall/booli-mcp/commit/15e7d6d63339b885d9d89b02c12039f6a56986ae))
* **deps:** bump the production-dependencies group with 2 updates ([#166](https://github.com/chrischall/booli-mcp/issues/166)) ([3c6c220](https://github.com/chrischall/booli-mcp/commit/3c6c220c7e117ece130d2dee9f16d8ca401c9fa7))

## [2.2.0](https://github.com/chrischall/booli-mcp/compare/v2.1.11...v2.2.0) (2026-11-04)


### Features

* context-group hints ([#149](https://github.com/chrischall/booli-mcp/issues/149)) ([24f6cc3](https://github.com/chrischall/booli-mcp/commit/24f6cc3a4c0c8048e11644fbba5b27593c8044d4))


### Bug Fixes

* **deps:** bump the production-dependencies group with 2 updates ([#145](https://github.com/chrischall/booli-mcp/issues/145)) ([10c154b](https://github.com/chrischall/booli-mcp/commit/10c154b92e911bae77dd1548d6e8838ddc1069f4))
* **deps:** bump the production-dependencies group with 2 updates ([#148](https://github.com/chrischall/booli-mcp/issues/148)) ([1beb566](https://github.com/chrischall/booli-mcp/commit/1beb566d57307496b6f22118507626c683f430a4))

## [2.1.11](https://github.com/chrischall/booli-mcp/compare/v2.1.10...v2.1.11) (2026-10-20)


### Bug Fixes

* **deps:** bump the production-dependencies group with 2 updates ([#140](https://github.com/chrischall/booli-mcp/issues/140)) ([c027bac](https://github.com/chrischall/booli-mcp/commit/c027bacf31366f8a4b3daa53517f4520f6f8fb2f))


### Refactor

* **fetchproxy:** start the bridge through mcp-utils createLazyTransport ([#144](https://github.com/chrischall/booli-mcp/issues/144)) ([a68f7f8](https://github.com/chrischall/booli-mcp/commit/a68f7f825ec4181aebe14592323e87bb0770ef68))


### Documentation

* **mint:** add sample prompts for the public catalog ([#142](https://github.com/chrischall/booli-mcp/issues/142)) ([91b8f4a](https://github.com/chrischall/booli-mcp/commit/91b8f4a3ba99a36ba685d8e867a55e0785d544f2))
* **mint:** fit the catalog summary within 200 characters ([#143](https://github.com/chrischall/booli-mcp/issues/143)) ([91dbac7](https://github.com/chrischall/booli-mcp/commit/91dbac7f427c901bbc5ae6a664fb53a23109c92f))

## [2.1.10](https://github.com/chrischall/booli-mcp/compare/v2.1.9...v2.1.10) (2026-10-17)


### Refactor

* **transport:** build the direct GraphQL transport on mcp-utils createGraphqlClient ([#136](https://github.com/chrischall/booli-mcp/issues/136)) ([d2b0d27](https://github.com/chrischall/booli-mcp/commit/d2b0d27010d4cc9a05081f386cc9d7bbbf1d95a7))

## [2.1.9](https://github.com/chrischall/booli-mcp/compare/v2.1.8...v2.1.9) (2026-10-13)


### Bug Fixes

* **deps:** bump the production-dependencies group with 4 updates ([#131](https://github.com/chrischall/booli-mcp/issues/131)) ([3697570](https://github.com/chrischall/booli-mcp/commit/3697570b57c099b4e68368b1f2c3384edbd7b35b))

## [2.1.8](https://github.com/chrischall/booli-mcp/compare/v2.1.7...v2.1.8) (2026-10-09)


### Bug Fixes

* annotate tools truthfully and sync manifests with the served tools ([#127](https://github.com/chrischall/booli-mcp/issues/127)) ([9d5276b](https://github.com/chrischall/booli-mcp/commit/9d5276b6c4ae9a465db771d83bff3cc7eac76c13))
* declare the plugin MCP config under the mcpServers key Claude Code reads ([#129](https://github.com/chrischall/booli-mcp/issues/129)) ([1b01255](https://github.com/chrischall/booli-mcp/commit/1b0125577bb50c2d822ca9291b05431d0e0c44dd))
* **deps:** update @chrischall/mcp-utils to 3.0.0 ([#126](https://github.com/chrischall/booli-mcp/issues/126)) ([8ba02c0](https://github.com/chrischall/booli-mcp/commit/8ba02c09acc6ea6ed700518495cd5d1670c4fe61))
* drop the esbuild defines that only silenced a lint false positive ([#128](https://github.com/chrischall/booli-mcp/issues/128)) ([1ba6b75](https://github.com/chrischall/booli-mcp/commit/1ba6b7598a745bf28578ce62457624eef4ee4ff9))
* resolve low-severity audit findings ([#124](https://github.com/chrischall/booli-mcp/issues/124)) ([9e05abc](https://github.com/chrischall/booli-mcp/commit/9e05abc42f1adbf8c19754697fb583ac03ab6f0c))

## [2.1.7](https://github.com/chrischall/booli-mcp/compare/v2.1.6...v2.1.7) (2026-10-07)


### Bug Fixes

* **deps:** add MCP_CONFIRM_ELICITATION=off and harden fetchproxy room frames ([#122](https://github.com/chrischall/booli-mcp/issues/122)) ([61e9b4a](https://github.com/chrischall/booli-mcp/commit/61e9b4a03756f35c7ede9828e47ffcbab5fe8f96))
* **deps:** bump @fetchproxy/server ([#120](https://github.com/chrischall/booli-mcp/issues/120)) ([9f226a0](https://github.com/chrischall/booli-mcp/commit/9f226a04d50d5faed5700eb123234011769b3f92))
* **deps:** bump source-map-js ([#123](https://github.com/chrischall/booli-mcp/issues/123)) ([fbc2350](https://github.com/chrischall/booli-mcp/commit/fbc235042a0e1b780a6b1a4daf9aae9658aa00cb))

## [2.1.6](https://github.com/chrischall/booli-mcp/compare/v2.1.5...v2.1.6) (2026-10-05)


### Bug Fixes

* **deps:** require @chrischall/mcp-utils 2.14.0 and MCP SDK 2.3.0 ([#116](https://github.com/chrischall/booli-mcp/issues/116)) ([a88911c](https://github.com/chrischall/booli-mcp/commit/a88911cd6a03114dc26a8659d9e9cc25a04993fb))

## [2.1.5](https://github.com/chrischall/booli-mcp/compare/v2.1.4...v2.1.5) (2026-10-03)


### Bug Fixes

* **deps:** adopt @chrischall/mcp-utils 2.12.0 direct-first transport, edge-block detection and graphql lexer ([#112](https://github.com/chrischall/booli-mcp/issues/112)) ([1f09ddc](https://github.com/chrischall/booli-mcp/commit/1f09ddc2ab708bfb35325725a529e7463e5680e5))
* **deps:** bump @chrischall/mcp-utils to 2.13.0 and realty-core to 0.6.0 ([#115](https://github.com/chrischall/booli-mcp/issues/115)) ([ccd36e7](https://github.com/chrischall/booli-mcp/commit/ccd36e71edf4e6a170fe379dacfae21fdb08b99c))
* **healthcheck:** report a CDN/WAF block on the browser-bridge leg as edge_blocked ([#113](https://github.com/chrischall/booli-mcp/issues/113)) ([fa2fabd](https://github.com/chrischall/booli-mcp/commit/fa2fabd6ddd011b3191d25b25c721814df82a244))
* keep credentials and report edge_blocked on CDN/WAF blocks (mcp-utils 2.10.0) ([#111](https://github.com/chrischall/booli-mcp/issues/111)) ([da506d8](https://github.com/chrischall/booli-mcp/commit/da506d8d119c319af1b1831e5c09426dd76cd4f2))
* report CDN/WAF blocks as edge_blocked, not a rejected credential (mcp-utils 2.9.0) ([#109](https://github.com/chrischall/booli-mcp/issues/109)) ([e8850a7](https://github.com/chrischall/booli-mcp/commit/e8850a74493bcf4baa055245dababecbc6ba2882))


### Documentation

* replace restated merge policy with the fleet-policy pointer ([#114](https://github.com/chrischall/booli-mcp/issues/114)) ([ba3aae4](https://github.com/chrischall/booli-mcp/commit/ba3aae49c549b78630a65e6cf42207b36d2dad1e))

## [2.1.4](https://github.com/chrischall/booli-mcp/compare/v2.1.3...v2.1.4) (2026-09-28)


### Bug Fixes

* **deps:** move to [@fetchproxy](https://github.com/fetchproxy) 3.4 for ContextMint Bridge errors, capability subsets and managed pins ([#102](https://github.com/chrischall/booli-mcp/issues/102)) ([61811a9](https://github.com/chrischall/booli-mcp/commit/61811a916a9cc01c2374f5e37352a5cdf101272c))
* **deps:** move to @chrischall/mcp-utils 2.8 and [@fetchproxy](https://github.com/fetchproxy) 3.4.1 for clearer browser-bridge errors ([#106](https://github.com/chrischall/booli-mcp/issues/106)) ([f1ca04a](https://github.com/chrischall/booli-mcp/commit/f1ca04afad2b85424406d216d3839c99ca67d3b1))


### Documentation

* **claude-md:** list capability_unavailable and http healthcheck error kinds ([#105](https://github.com/chrischall/booli-mcp/issues/105)) ([a7bf124](https://github.com/chrischall/booli-mcp/commit/a7bf124f62606cb6d15c52000e2f889297e449e0))

## [2.1.3](https://github.com/chrischall/booli-mcp/compare/v2.1.2...v2.1.3) (2026-09-23)


### Bug Fixes

* sold searches sort by soldDate, and direct transport detects Cloudflare challenges on 429/503/200 HTML ([#98](https://github.com/chrischall/booli-mcp/issues/98)) ([6e673c7](https://github.com/chrischall/booli-mcp/commit/6e673c735cc7bb29fabaeb8109d27fe9e0edb936))

## [2.1.2](https://github.com/chrischall/booli-mcp/compare/v2.1.1...v2.1.2) (2026-09-23)


### Bug Fixes

* **deps:** require zod ^4.6.5 to match @chrischall/mcp-utils 2.4.0 ([#97](https://github.com/chrischall/booli-mcp/issues/97)) ([3098719](https://github.com/chrischall/booli-mcp/commit/3098719d9a6c1d1bba0b6c965885f8bbc6e45bc5))
* **deps:** upgrade @chrischall/mcp-utils to 2.4.0 and @fetchproxy/* to 3.2.0 ([#95](https://github.com/chrischall/booli-mcp/issues/95)) ([b4a932d](https://github.com/chrischall/booli-mcp/commit/b4a932d79fc4da57ba321504ba6af50b21632b1b))

## [2.1.1](https://github.com/chrischall/booli-mcp/compare/v2.1.0...v2.1.1) (2026-09-21)


### Bug Fixes

* **deps:** bump zod in the production-dependencies group ([#93](https://github.com/chrischall/booli-mcp/issues/93)) ([a66a2b2](https://github.com/chrischall/booli-mcp/commit/a66a2b2dcba3985c6979489849a0f9ceb3fee462))

## [2.1.0](https://github.com/chrischall/booli-mcp/compare/v2.0.0...v2.1.0) (2026-09-19)


### Features

* **deps:** take mcp-utils 1.0.0, so server/discover works again ([#89](https://github.com/chrischall/booli-mcp/issues/89)) ([cf488ca](https://github.com/chrischall/booli-mcp/commit/cf488ca7d449bccafb5700c13607f50c386b875a))

## [2.0.0](https://github.com/chrischall/booli-mcp/compare/v1.3.3...v2.0.0) (2026-09-17)


### ⚠ BREAKING CHANGES

* **mcp:** migrate server to SDK v2 ([#86](https://github.com/chrischall/booli-mcp/issues/86))

### Features

* **mcp:** migrate server to SDK v2 ([#86](https://github.com/chrischall/booli-mcp/issues/86)) ([4fa52a6](https://github.com/chrischall/booli-mcp/commit/4fa52a67902f0498f62de93cd30e9f58ab0dd04a))


### Bug Fixes

* **build:** preserve Zod initialization in standalone bundle ([#88](https://github.com/chrischall/booli-mcp/issues/88)) ([04fc3e3](https://github.com/chrischall/booli-mcp/commit/04fc3e3a3ed49d6ddc5abd995c746098af9b6dd4))

## [1.3.3](https://github.com/chrischall/booli-mcp/compare/v1.3.2...v1.3.3) (2026-09-15)


### Bug Fixes

* **deps:** @fetchproxy/server 3.0.1 — capped peer frames, logged load drops, atomic identity writes ([#83](https://github.com/chrischall/booli-mcp/issues/83)) ([6905203](https://github.com/chrischall/booli-mcp/commit/6905203186ac21b0d9130441277a27afa78c7e4b))

## [1.3.2](https://github.com/chrischall/booli-mcp/compare/v1.3.1...v1.3.2) (2026-09-14)


### Bug Fixes

* **deps:** @fetchproxy/server 2.11.3, so the hosted extension pin persists ([#78](https://github.com/chrischall/booli-mcp/issues/78)) ([91e00ee](https://github.com/chrischall/booli-mcp/commit/91e00ee908badaeca976ca0bf01f7e9f62802c34))
* **deps:** @fetchproxy/server 3.0.0 — protocol v4 (forward secrecy, AAD over the frame) ([#82](https://github.com/chrischall/booli-mcp/issues/82)) ([8a0b05e](https://github.com/chrischall/booli-mcp/commit/8a0b05e567a1a0dc0007defe730bb597e25e6342))
* **deps:** bump the production-dependencies group with 2 updates ([#81](https://github.com/chrischall/booli-mcp/issues/81)) ([52f748e](https://github.com/chrischall/booli-mcp/commit/52f748ebf4d2bed5ea0c9ad930771ee01e8eff57))

## [1.3.1](https://github.com/chrischall/booli-mcp/compare/v1.3.0...v1.3.1) (2026-09-10)


### Bug Fixes

* **deps:** @fetchproxy/server 2.10.0 and @chrischall/mcp-utils 0.26.1 ([#76](https://github.com/chrischall/booli-mcp/issues/76)) ([ee54297](https://github.com/chrischall/booli-mcp/commit/ee5429773f96f547ac2f74abfe211bc4bf6dd7a5))
* **deps:** bump hono from 4.13.0 to 4.13.7 ([#74](https://github.com/chrischall/booli-mcp/issues/74)) ([9b1d50e](https://github.com/chrischall/booli-mcp/commit/9b1d50e88cce1fe957d4413b36f37c2a5307d373))

## [1.3.0](https://github.com/chrischall/booli-mcp/compare/v1.2.1...v1.3.0) (2026-09-04)


### Features

* **tools:** adopt the fleet `view` vocabulary, and fix the one opt-in tool ([#61](https://github.com/chrischall/booli-mcp/issues/61)) ([5fd9737](https://github.com/chrischall/booli-mcp/commit/5fd97375b638c4366ec53a3e3a6fae026aef0901))


### Bug Fixes

* **build:** restore the literal em dash in the package description ([#64](https://github.com/chrischall/booli-mcp/issues/64)) ([994b568](https://github.com/chrischall/booli-mcp/commit/994b568838fd717178aec1da65f4be06609d2adf))


### Refactor

* **imports:** drop the src/mcp.ts re-export seam ([#65](https://github.com/chrischall/booli-mcp/issues/65)) ([52e4f1e](https://github.com/chrischall/booli-mcp/commit/52e4f1e57df13c1feaa8bab932a5c87f77ff5c6a))

## [1.2.1](https://github.com/chrischall/booli-mcp/compare/v1.2.0...v1.2.1) (2026-09-02)


### Bug Fixes

* **healthcheck:** type the bridge leg's HTTP failure instead of matching its message ([#59](https://github.com/chrischall/booli-mcp/issues/59)) ([b29049a](https://github.com/chrischall/booli-mcp/commit/b29049af18faa28086c70b2d75689feec84fdb4a))

## [1.2.0](https://github.com/chrischall/booli-mcp/compare/v1.1.0...v1.2.0) (2026-09-02)


### Features

* **healthcheck:** adopt the shared bridge healthcheck and report the extension link state ([#52](https://github.com/chrischall/booli-mcp/issues/52)) ([e2c53cf](https://github.com/chrischall/booli-mcp/commit/e2c53cfea5d9029151876b125cd194e0c1ce1cab))


### Bug Fixes

* **healthcheck:** classify the bridge leg's challenge page and HTTP failures, and fail a zero-hit probe ([#55](https://github.com/chrischall/booli-mcp/issues/55)) ([e6c12fc](https://github.com/chrischall/booli-mcp/commit/e6c12fc10bcb91dba178712ab4b999d05ec9b710))

## [1.1.0](https://github.com/chrischall/booli-mcp/compare/v1.0.5...v1.1.0) (2026-08-29)


### Features

* **deps:** take @fetchproxy/server 2.2.0 so the concentrator can bind its sandbox address ([#40](https://github.com/chrischall/booli-mcp/issues/40)) ([fa74c82](https://github.com/chrischall/booli-mcp/commit/fa74c82ac75be610bd97be954ac17a7c6963a980))

## [1.0.5](https://github.com/chrischall/booli-mcp/compare/v1.0.4...v1.0.5) (2026-08-28)


### Bug Fixes

* **egress:** declare only the hosts the server process dials in mint.yaml ([#38](https://github.com/chrischall/booli-mcp/issues/38)) ([b4236c0](https://github.com/chrischall/booli-mcp/commit/b4236c002fc128560aac64e659ca3c7c9dcd5df3))

## [1.0.4](https://github.com/chrischall/booli-mcp/compare/v1.0.3...v1.0.4) (2026-08-28)


### Bug Fixes

* publish under the [@chrischall](https://github.com/chrischall) scope so npm accepts the package ([#36](https://github.com/chrischall/booli-mcp/issues/36)) ([5a3a149](https://github.com/chrischall/booli-mcp/commit/5a3a1497250cf42f3c54bb4b26e8de543d3fbac9))

## [1.0.3](https://github.com/chrischall/booli-mcp/compare/v1.0.2...v1.0.3) (2026-08-06)


### Bug Fixes

* **deps:** move to @fetchproxy/server 2.0.0 for the v3 handshake ([#22](https://github.com/chrischall/booli-mcp/issues/22)) ([d539fd1](https://github.com/chrischall/booli-mcp/commit/d539fd126699cfca1e27684a57b472d4e8588982))

## [1.0.2](https://github.com/chrischall/booli-mcp/compare/v1.0.1...v1.0.2) (2026-07-30)


### Bug Fixes

* **deps:** bump @fetchproxy/* to 1.7.0 and @chrischall/mcp-utils to 0.14.0 ([#13](https://github.com/chrischall/booli-mcp/issues/13)) ([753e442](https://github.com/chrischall/booli-mcp/commit/753e442b3a09fa24445a5922f00a9e757ad3e8d3))

## [1.0.1](https://github.com/chrischall/booli-mcp/compare/v1.0.0...v1.0.1) (2026-07-25)


### Bug Fixes

* **deps:** bump fast-uri out of the host-confusion advisories ([#7](https://github.com/chrischall/booli-mcp/issues/7)) ([b0212d8](https://github.com/chrischall/booli-mcp/commit/b0212d8f68d501ac1397467f32ef1fe58916ddbb))

## 1.0.0 (2026-07-13)


### Features

* add booli-fpx skill — query Booli via fpx CLI without the MCP ([#5](https://github.com/chrischall/booli-mcp/issues/5)) ([2a34f84](https://github.com/chrischall/booli-mcp/commit/2a34f84b71d1a703f21305dd174bb8446fd299ad))
* booli-mcp — Booli.se real estate MCP server ([8fddb3c](https://github.com/chrischall/booli-mcp/commit/8fddb3c1424d811379350744f571302fb657fcdd))
* read Booli via consumer GraphQL through the fetchproxy bridge ([#1](https://github.com/chrischall/booli-mcp/issues/1)) ([ef03d82](https://github.com/chrischall/booli-mcp/commit/ef03d821d8ee924478b4a5811a608026b3dc8586))


### Documentation

* drop the broken placeholder fetchproxy link in the README ([#4](https://github.com/chrischall/booli-mcp/issues/4)) ([f6b1cf6](https://github.com/chrischall/booli-mcp/commit/f6b1cf65d8e000f6899c2aeb60365a0e5c4ab610)), closes [#2](https://github.com/chrischall/booli-mcp/issues/2)

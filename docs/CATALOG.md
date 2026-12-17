# Massive tool & source catalogue (v6)

Nexus separates three things:

1. **Connected data connectors** — public feeds fetched live in the browser when keyless/CORS-friendly, or guide-only when a key/server is required.
2. **Tool catalogue** — GitHub projects, APIs, verification tools and research models with domain, live/guide mode, licence and risk. Search it in the app or via MCP `list_tool_catalog`.
3. **Original MIT implementation** — Nexus does not copy AGPL dashboards. World Monitor, Crucix and Shadowbroker are studied as patterns only; copying their code into this MIT repo would create copyleft obligations.

## Domains covered
World monitors, OSINT directories, transport, traffic, weather, space, satellite imagery, earth/hazards/disasters, aggregated public health, air/water, energy, cyber, conflict, humanitarian, companies/sanctions, knowledge graphs, web archives, macro, markets, crypto, news, governments, science, culture, sport, internet/status, media transcription, lip reading, media verification and media processing. Catalogue: **133 entries**; connectors after the v6 audit: **100 = 49 browser-live + 51 guide**, including **4 server-guide**.

## Licence rules
- Code licence ≠ data licence ≠ model-weight licence. Every catalogue entry shows all three risks when relevant.
- OpenSky is research/non-commercial and operational live product use needs written licence; Nexus keeps it guide-only.
- Stooq is personal-use/redistribution-restricted; guide only.
- CoinGecko free/demo has attribution and commercial limits.
- AISStream has no clear redistribution licence and announced shutdown; do not depend on it.
- People-search, private-person tracking, CCTV surveillance and recon against systems you do not own are excluded.

## How to add a source safely
Check official docs, licence, quota, latency, attribution, CORS, personal-data risk and whether redistribution is allowed. Prefer primary public sources, cache respectfully, label estimates, and keep a guide link when live embedding is not clearly allowed.

## Connector cards
Every connector appears in both the connector catalogue and the searchable tool catalogue with mode, key, CORS, latency, limit, licence, official docs and setup. Use MCP `list_connectors` to filter by query/category/mode and `connector_guide` for free-key/server instructions. A guide entry is not a failure: it is the honest route when browser CORS, identification, delay, non-commercial terms or key secrecy make direct public HTML embedding wrong.

## V6 access labels

Browser-live means the public page may fetch the endpoint and runtime status verifies each attempt. Server-guide means the local MCP/server can fetch it with caching, but the public browser page must not claim it (no CORS or long-cache rule). Guide means a free key, server/proxy, identification, delay or licence restriction applies.

![World Signal Nexus](assets/hero.svg)

# World Signal Nexus

**Problem.** World information is scattered: quakes, weather, news, filings, macro data, crypto and code — each with different formats, delays and licences.

**Result.** One free dashboard that connects public sources, normalizes every signal, scores freshness/confidence/severity, deduplicates, maps entities and assets in a graph, briefs analyst agents, and shows **investment information only — Nexus places no order and executes nothing automatically**.

**Try it.** Open `index.html`, or activate GitHub Pages (`Settings → Pages → main / root`). Press **Fetch live public sources**. The page starts empty: no simulated signal is shown as news. A separate, clearly labelled fake demo is available only for offline interface testing.

## What it does

- Connector catalogue (100 = 49 browser-live + 51 guide/free-key/server, including 4 server-guide) + massive tool catalogue (133): transport/traffic, weather, space, earth, aggregated public health, energy, cyber, markets, news, governments, science, culture, sport, air/water and disasters, plus planes/ships/satellites/fires/volcanoes/humanitarian/macro/filings/crypto/code.
- Live browser fetch for keyless/CORS-friendly sources; guide-only entries where a key, User-Agent, or server-side proxy is required.
- Event normalization, scoring, deduplication, alerts, world map, entity/asset graph.
- **Satellite imagery search (v3):** place/date/cloud/type search across Copernicus Sentinel, NASA Earthdata CMR, USGS Landsat STAC and OpenAerialMap, with official preview/download links, licence notes, two-date comparison, local new-image watch, and consent-based geolocation. Search is free; some downloads need a free account. See [docs/SATELLITES.md](docs/SATELLITES.md).
- **Connect Claude/AI hosts (v3):** local zero-dependency MCP server (`node mcp/server.js`) with `list_connectors`, `search_events`, `search_satellite`, `list_tool_catalog`, `media_lipreading_guide`, `connector_guide`, `investment_information` for Claude Desktop/Code, Cursor, VS Code/Copilot and other MCP hosts; skill adapter for ChatGPT/Gemini/Muse. Read-only + information only. See [docs/CONNECT_AI.md](docs/CONNECT_AI.md).
- Sixteen analyst agents/skills: Macro, Market, News Verifier, Earth/Weather, Risk Officer, Graph Mapper, Aviation/Maritime, Space, Cyber, Energy, Satellite Imagery, Media Consent Verifier, Transport & Traffic, Health & Disaster, Science & Culture, Government & Internet.
- **Massive catalogue + consented media (v4):** searchable GitHub/API/verification/lip-reading catalogue with live/guide mode, licence and risk; local consented video mouth-frame strip, subtitle/transcript alignment, mouth-movement uncertainty, optional browser speech, human validation before graph entry. No identification/biometrics/surveillance. See [docs/CATALOG.md](docs/CATALOG.md) and [docs/MEDIA_LIPREADING.md](docs/MEDIA_LIPREADING.md).
- **Connected to more things (v5):** honest count fix from 40 actual connectors (17 live + 23 guide; the old array had a hole) to **100 connectors** (v5 reached 53 claimed live + 47 guide; v6 audit corrected this to **49 browser-live + 51 guide**) and catalogue **73 → 133**. New live in v5: transport.rest/TfL/CityBikes/Autobahn, Bright Sky/RainViewer/Open-Meteo air-marine-flood, EA flood/PEGELONLINE/NASA EONET/USGS Water, disease.sh aggregate, RTE éCO2mix/UK generation, FIRST EPSS/HIBP latest breach, Frankfurter FX, Hacker News, data.gouv.fr/Federal Register/GOV.UK/Paris Open Data, OpenAlex/Crossref/GBIF, Art Institute/Met/Open Library/Internet Archive/Wikipedia, OpenF1 historical, GitHub Status, Nominatim, RIPEstat. New guides include free-key/server routes for CoinPaprika, REST Countries, Energy-Charts, WHO DON, Sensor.Community, MET Norway, Digitraffic, 511, OSRM, France GTFS, Cloudflare Radar, NewsAPI/GNews restrictions, football/SportsDB/Jolpica/MLB, NASA NeoWs/APOD, GDACS/EMSC, NOAA tides, Hub’Eau and Europeana. SWPC and NASA CMR now have real parsers; app and MCP share one `parseConnector` registry.
- Optional free AI interpretation through your own OpenAI-compatible endpoint (Ollama local, OpenRouter free models, or a local FreeLLMAPI router). Key stays in memory only. Never an obligation.
- Timeline, event→sector/asset correlation and investment information with reasons/sources/freshness/confidence/risk. Nexus never executes automatically; a separate collapsed manual simulation is non-default and disconnected from investment information. JSON/CSV export contains real events only.
- Isolated fake demo burst (10,000 signals) to test local processing speed; excluded from real signals, agents and investment information.

## Honest latency truth

Free public feeds are **not** professional millisecond market data. GDELT batches about every 15 minutes, macro data follows release schedules, free stock APIs are delayed and quota-limited, and browser fetch adds network/CORS limits. Binance public crypto data can be fast, but terms, geography and weight limits apply. Anyone promising free “milliseconds ahead of the market” is selling a fantasy or breaking rules.

## Safety rules built in

Educational information only. Nexus places no order and executes nothing automatically, including paper trades. Any investment decision and execution is manual and external. No personalized investment advice. No insider or non-public data. No protected scraping. No paid API required. Verify primary sources; markets can lose money.

## Docs

- [Start here](START_HERE.md)
- [Connect every source step by step](docs/SOURCES.md)
- [Agents and skills](docs/AGENTS.md)
- [Risk and finance limits](docs/RISK.md)
- [Satellite imagery search](docs/SATELLITES.md)
- [Connect Claude and other AIs via MCP](docs/CONNECT_AI.md)
- [Massive catalogue](docs/CATALOG.md)
- [Consented media & lip-reading aid](docs/MEDIA_LIPREADING.md)
- [Research notes](docs/RESEARCH.md)

MIT licensed. Free forever.

## V6 — real-connection audit

V6 audited every connector previously claimed as browser-live. The dashboard now starts empty, fetches real public sources only on request, and labels every connector **live OK**, **live empty**, **blocked** with the exact classified reason (HTTP, CORS/network, rate limit/quota, timeout, non-JSON, parser mismatch), **not tested**, or **guide/server/key required**. Cards show fetched-at time, latency, parsed event count and newest-data age.

Corrections from the audit: adsb.lol, AviationWeather, CelesTrak and CISA KEV moved to server-guide (no browser CORS and/or long-cache rules; local MCP can fetch them with caching); the dead Deutsche Bahn wrapper was replaced by Berlin BVG transport.rest; NWS uses a valid area route and can honestly return live-empty; GDELT/OpenAlex rate-limit/quota blocks are shown instead of substituted. Static asset prices were removed: BTC/ETH/EURUSD appear only after a real fetched quote, and SPX/GOLD/OIL state that no free live quote is connected.

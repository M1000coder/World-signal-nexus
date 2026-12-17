# Start here — 3 clicks

1. Open `index.html` (or the GitHub Pages link).
2. Press **Fetch live public sources**. Some sources may be blocked by CORS, geography or rate limits — the app tells you which.
3. Read **Top signals**, check the **map** and **graph**, then read the **analyst agents**.

## Practice safely

- The fake demo buttons are isolated and labelled **DEMO ONLY**. They never enter real signals, agents or investment information.
- Investment information is display-only. Nexus places no order and executes nothing automatically. If you want to invest, decide yourself and act manually outside Nexus. A separate collapsed manual simulation exists for learning and needs a real fetched price.
- Export JSON/CSV for your own analysis.

## Optional free AI

Local agents work offline. If you want AI interpretation, run Ollama locally or use your own free OpenRouter key / local FreeLLMAPI router, paste endpoint + model, and press the AI button. The prompt forces sourced, educational, uncertain interpretation — no trade instruction.


## V2 quick start
1. Fetch live public sources (planes/satellites/launches/KEV/alerts when CORS/quotas allow).
2. If a feed is blocked, read its exact blocked reason. Nexus does not replace it with simulation.
3. Show investment information from real signals. There is no direct/automatic mode.
4. Read reasons/sources/risk before believing any correlation.

## V3 — satellites + Claude/AI
1. In **Satellite imagery search**, enter lat/lon or consent to geolocation, pick dates/clouds/type, press search. Compare two scenes; save a watch to check new images later.
2. To connect Claude/Cursor/Copilot, run the local MCP server (`node mcp/server.js`) using the config examples in `mcp/` and the guide `docs/CONNECT_AI.md`.
3. Satellite scenes are archive/catalogue images with revisit/cloud/resolution limits — not live cameras.


## V4 catalogue and media
Search the massive catalogue by domain/mode/licence. For media, tick consent + rights first, load a local video, extract mouth frames, align subtitles/transcript, read uncertainty, human-validate, only then add to graph. No identification or surveillance.

## V5 — connected to more things
1. Press **Fetch live public sources**: Nexus tries 49 browser-live connectors with 6 parallel workers and reports CORS/rate/timeout blocks honestly.
2. Search the **Connector catalogue** by text/category/mode. Live cards show endpoint + docs; guide cards show free-key/server setup, CORS, quota and licence.
3. In MCP, use `list_connectors` with `query/category/mode`, `connector_guide` for free-key setup, and `search_events` with `live:true` plus optional `category`, `connector` or `connectors` filters.
4. Disaster/flood/fire/health/status data are public operational signals, not official emergency, medical or safety instructions.

## V6 — real data display

1. The page starts empty. Press **Fetch live public sources**.
2. Read each connector card: live OK, live empty, blocked with exact reason, not tested, or guide/server/key required; fetched-at, latency, event count and newest-data age are shown.
3. Server-guide connectors (adsb.lol, AviationWeather, CelesTrak, CISA KEV) are fetched by the local MCP/server with caching, not by the public browser page.
4. Prices appear only after a real quote is fetched. No static or invented market price is displayed.
5. Investment information never executes. Any investment is your manual decision outside Nexus.

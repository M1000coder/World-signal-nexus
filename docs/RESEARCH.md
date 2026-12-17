# Research notes

Coverage: 4 web searches on free public sources, market API free tiers, OSINT dashboards and World Bank/RSS. Titles, descriptions and indexed extracts only — no video watched in full, no third-party code copied.

Patterns retained from open-source OSINT dashboards (e.g. WorldMonitor AGPL-3.0 and OSIRIS MIT, studied as references only): multi-source fusion, map layers, local/optional AI synthesis, entity correlation, public-data-only honesty. This repo is an original, dependency-free MIT implementation.

Key verified constraints: GDELT updates in 15-minute batches; Open-Meteo free tier is non-commercial with daily limits; SEC EDGAR needs a declared User-Agent and ≤10 req/s; Alpha Vantage free is 25 req/day with delayed data; Twelve Data free is credit-limited; CoinGecko demo needs attribution; Binance public data is fast but geo/terms/weight limited.


V4 research: OSIRIS MIT, Crucix/Shadowbroker/World Monitor AGPL pattern-only, OSINT Framework/Bellingcat verification, PocketWorld/MonitorWorld catalogues, Auto-AVSR/AV-HuBERT/LipNet research licences and WER limits, MediaPipe Apache-2.0 landmarks, Whisper MIT transcription. No third-party code, weights or datasets copied.

V5 research: three domain research passes plus official-doc checks for transport, weather, space, earth/disasters, aggregated public health, energy, cyber, markets, news, governments, science, culture, sport, traffic, air/water and internet/status. CORS claims are labelled as official, reported by independent probes, conditional, unknown or restricted; anything not clean for a public browser app became a guide/free-key/server connector instead of a fake live claim. Examples kept guide-only: Energy-Charts restricted CORS, WHO non-commercial/CORS unknown, Sensor.Community contactable User-Agent, NewsAPI/GNews localhost-delay restrictions, MLB unofficial restrictions, CoinPaprika CORS/redistribution conflict, REST Countries retired keyless route. No third-party code, datasets, weights or personal data copied.

V6 research/audit: every claimed browser-live endpoint was re-tested from a web origin and classified by HTTP status, CORS header, parsed event count and provider cache/quota rules. Endpoints that worked only server-side were demoted to server-guide instead of being presented as browser-live. A valid empty response is distinguished from parser failure, and rate-limit responses are treated as blocked, never replaced with simulated data.

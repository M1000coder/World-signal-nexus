# Satellite imagery search — what is really possible

Nexus searches **public catalogues**. It does not task a satellite, does not give live video, and cannot see through every cloud or identify private people. A scene exists only if a satellite/aerial survey passed, daylight/weather allowed it, processing finished, and the licence allows access.

## Catalogues connected

| Catalogue | Search | Download | Resolution / revisit | Licence / account |
|---|---|---|---|---|
| Copernicus Sentinel (CDSE OData) | Public catalogue search, no account: collection + polygon + dates + `cloudCover` for Sentinel-2 | Free CDSE account + access token for product download | Sentinel-2 10/20/60 m, about 5-day revisit at equator with two satellites; Sentinel-1 radar sees through clouds, not a photo | Copernicus free/open data, attribution. Docs: https://documentation.dataspace.copernicus.eu/APIs/OData.html |
| NASA Earthdata CMR | Public collections/granules search, CORS supported, `bounding_box`, `temporal`, `cloud_cover=0,30` on granules | Free Earthdata Login for most granule files | Collection dependent: MODIS/VIIRS coarse/frequent, HLS/Landsat finer/slower | NASA data policy per collection. Docs: https://cmr.earthdata.nasa.gov/search/site/docs/search/api.html |
| USGS Landsat STAC | Public STAC search by bbox/datetime/`eo:cloud_cover` | EarthExplorer free; AWS `usgs-landsat` S3 is requester-pays and can cost money — Nexus never auto-downloads it | 30 m multispectral, 15 m panchromatic; 16 days per satellite, 8 days combined nominal | USGS public domain, cite USGS. Docs: https://www.usgs.gov/landsat-missions/spatiotemporal-asset-catalog-stac |
| OpenAerialMap | Public metadata API `/meta`, `/tms`, `/analytics` | Official scene/TMS links | Variable; sometimes centimetre drone/aerial, archive only, patchy coverage | CC BY 4.0 for Open Imagery Network imagery; verify each scene. Docs: https://docs.openaerialmap.org/api/api/ |
| CelesTrak | Public GP/TLE satellite catalogue | Public elements | Orbit data, not imagery; cache at least 2 hours | Provider terms |

## How to search in the app

1. Enter latitude/longitude, or press **Use my location** and accept the browser consent prompt. Coordinates stay in the page until you press search.
2. Pick radius, date range, max clouds and type: optical, radar, Landsat, NASA, aerial archive, or all.
3. Press **Search satellite catalogues**. Cards show date, cloud %, resolution, licence, official catalogue and download/product links. Preview images appear when the catalogue exposes a thumbnail.
4. Tick **compare** on two scenes to compare dates. Seasonal vegetation, shadows, sensor and processing can look like ground change.
5. **Save watch / check new images** stores the watch locally in your browser and, next time you press it, reports scenes newer than the last check. There is no background push in a static page; Copernicus OData Subscriptions are the official route for catalogue notifications with an account.

## Free accounts (guide only — Nexus creates nothing)

- **Copernicus Data Space**: create a free account on the official CDSE site, then use its identity/token flow for downloads. Never paste your password into Nexus or an AI chat; use a token locally and revoke it if leaked.
- **NASA Earthdata**: create a free Earthdata Login on the official NASA site for granule downloads. Catalogue search needs no login.
- **USGS EarthExplorer**: free account for Landsat downloads. Avoid requester-pays cloud buckets unless you deliberately accept AWS charges.
- **OpenAerialMap**: reading/searching needs no account; uploading imagery is outside Nexus.

## Honest limits

- Cloud % is usually scene/tile-level: a 10% scene can still have a cloud exactly on your point.
- Optical satellites need daylight and clear sky. Radar (Sentinel-1) works day/night/through clouds but looks like radar backscatter, not a photo.
- Revisit is days for fine optical imagery, not seconds. Processing/publication adds hours to days.
- Resolution is not identification: 10–30 m pixels show fields, water, construction and burn scars, not faces or licence plates.
- Always check the scene licence and attribution before reuse or publication.

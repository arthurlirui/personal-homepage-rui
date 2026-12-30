# Dubai city source and attribution notes

## Scope

This is a proportional architectural study of the selected Downtown Dubai–DIFC–Business Bay–Dubai Water Canal corridor. It is not a survey of the entire emirate, an official city information system, BIM, or a documented municipal light-performance schedule.

## Geographic data

- Map footprints, highways, waterways, parks and OSM metadata are derived from OpenStreetMap. **© OpenStreetMap contributors, Open Database License (ODbL)**.
- Copyright and attribution: <https://www.openstreetmap.org/copyright>
- licence: <https://opendatacommons.org/licenses/odbl/1-0/>
- Current local source candidate: Geofabrik's Asia extract at `E:\Data\geofabrik\asia-261220.osm.pbf`. Consult `data/source-ledger.csv` and `data/source-audit.json` for the actual accepted extract, request bounds, SHA-256 and extraction completion. A cached file is not represented as a just-downloaded snapshot.
- The bounded local tangent-plane system is not WGS84 surveying or a legal parcel definition. Every centred feature retains its source identifier where supplied.

## Images and orthographic maps

Photographic references, reference-generated material studies and author-owned procedural materials are separate categories.

1. Existing CC-licensed architectural references retain their individual author, source and licence fields. In particular, `game/world-landmarks/data/references.json` lists the reused Burj Khalifa/skyline reference by Tim Reckmann under CC BY 2.0, with its original Wikimedia Commons link. A view is not itself terrain imagery.
2. Public pages and user-provided photographs without established redistribution licences remain research references only. They are not automatically repackaged as runtime textures or sold as assets.
3. Satellite or orthographic imagery is packaged only after a usable source and its actual attributes are reviewed. Browser display alone is not treated as redistribution permission. The accepted map source, its attribution and local bounds are recorded in `data/source-ledger.csv`; an unavailable map is declared rather than replaced by a Google screenshot.
4. **Accepted ground alternative:** the delivered `data/osm-derived-ground.png` is an original map-style raster drawn from this project's bounded OSM polygons and roads. It has its own ODbL attribution, pixel size, localBounds and source-geometry hash. It is **not satellite imagery** and not evidence of present-day roof colours. A public high-resolution orthophoto was not established for this offline build, so no such acquisition is asserted. Exact generated-map metadata is in `geo.imagery`, `reports/osm-derived-ground.json` and the source ledger.
5. No image-generation or Seedream account/credential is assumed. If a reference is subsequently generated, it is marked inferred and does not independently establish hidden architecture or construction dimensions.

## Original and reused models

- Dubai-specific procedural helpers and models created in this project are original generative geometry, not recovered BIM meshes.
- The Opus model, when accepted, retains its source identity from `game/opus/blender/output/opus.blend` and its measurable GLB envelope. Reuse does not transfer unrelated model photographs or their undefined permissions.
- Burj Khalifa geometry is rebuilt / adapted from the local `game/world-landmarks` procedural model and its documented references. The delivery retains its source engineering record where applicable.
- Every regenerated `.blend` or `.glb` requires its own reopening / import audit. Verification reports from other projects are evidence only about their own source versions, not acceptance of this new city.

## Software

- **three.js** is bundled locally; MIT licence: <https://github.com/mrdoob/three.js/blob/LICENSE>
- **esbuild**: MIT licence — <https://github.com/evanw/esbuild/blob/main/LICENSE.md>
- **Playwright**: Apache-2.0 licence — <https://github.com/microsoft/playwright/blob/main/LICENSE>
- **Blender** is used as the authoring tool; project exports do not claim Blender's GPL source as their own: <https://www.blender.org/about/license/>
- **osmium-tool 1.14.0**, acquired via a checksummed conda-forge archive, performed the bounded smart crop. It is licensed under **GPL-3.0-only** (<https://www.gnu.org/licenses/gpl-3.0.html>) and is a local data-acquisition tool, not a runtime dependency embedded in the HTML. Its source URL, fetched version and checksum are retained in the ledger and download acquisition record.
- Python geometry tools used by the build include Shapely and pyosmium. Their installed dependencies are not renamed as original work. A distributed derivative dataset retains its source licence as described above.

Where an exact fetched version or a source has not been accepted yet, it is tracked in the project's source ledger / review, not silently omitted as though verified.

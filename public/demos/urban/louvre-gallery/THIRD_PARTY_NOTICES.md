# Third-party notices and source boundaries

## Project original work

The following are original to `game/louvre-gallery`:
- Louvre-inspired courtyard and gallery geometry, generated with this project's Blender source,
- the light frame implementations, scene routing, first-person movement, collision proxies, touch controls, UI and query hooks,
- the three walkable artistic environments (`starry-night`, `great-wave`, `girl-with-pearl`), including their procedural geometry, lighting and shaders,
- packaging and verification scripts.

The native `louvre_gallery.blend` contains the individually editable construction pieces. The published browser GLB is produced by the same Blender source, not a separately redrawn model. The browser's static batching merges presentation meshes only after semantic part and collider data has been read. The GLB is the same byte stream inspected on reopening in Blender and used by both the portal and the packaged offline HTML.

## Three.js and local assets

- **Three.js r165 / 0.165.0** is included locally with its MIT license at `vendor/three/LICENSE`. No CDN is used for libraries, glyphs, scenes or textures. The local runtime is prepared by `npm ci` and `npm run sync-vendor`.
- **Blender 5.3.1** is used as the local model-generation and exchange-validation tool. No Blender executable is bundled in this project. The generated project assets do not borrow a separate third-party building model.
- **esbuild** is a build-time dependency; it is not a runtime service. The local single-file builder is adapted from the repository's `city-sandbox` workflow, with GLB/PNG/JPEG validation and validated, compressed resource slots.

## Prior local work explicitly reused for this request

User-directed integration of the existing local project:

- `D:/Code/AIforEducation/ArtRealm3D/backend/app/data/masterpieces.py` provides the artistic prescriptions used for the three compositions.
- `D:/Code/AIforEducation/ArtRealm3D/backend/app/services/renderer.py` generates the local RGBA layers. The complete composite images are newly alpha-composited from those layers by `tools/build_art_assets.py`.
- `D:/Code/AIforEducation/ArtRealm3D/frontend/src/three/PaintingScene.js` inspired the physical frame/layer and disposal approach. The accessible first-person gallery and scene-transition implementation in this project is new.

The resulting image files are **programmatic artistic reconstructions, not recovered photographic copies** and not the backend's ad-hoc cache copied silently. `assets/art/data/asset-manifest.json` records the exact local backend source, rendering script, source-length SHA-256 and output SHA-256 values, plus the image dimensions. Output is determined by the current local source rather than a remote art service. Historical collection locations included in `data/paintings.json` are descriptive; the UI does not imply that these three works are shown together in an actual Louvre gallery.

The following local repository implementations are reference points for small input features, not external model dependencies:
- `game/bridge-horror-house/src/player/Player.js` — light first-person input and two-dimensional collision ideas,
- `game/jungle-trail/src/mobile/touch.js` — shared key state and safe coarse-pointer handling,
- `game/world-landmarks/js/main.js` — lazy scene construction/cache organization,
- `game/community-apartment/js/interactions.js` — pointer ray and obstruction checks.

## Architectural reference photograph

**Martin Falbisoner — *Louvre at dusk***

- Source/license page: <https://commons.wikimedia.org/w/index.php?curid=44266900>
- Original media: <https://upload.wikimedia.org/wikipedia/commons/8/81/Louvre_at_dusk.JPG>
- License: **CC BY-SA 3.0** — <https://creativecommons.org/licenses/by-sa/3.0/>
- Local image: `references/08-louvre-pyramid.jpg`, reused from this repository's `game/world-landmarks/references/08-louvre-pyramid.jpg` and the corresponding `image/world-landmarks-sources.json` record.

The photograph is used as an architectural reference and shown with attribution in the source panel. Where dimensions and unobserved building parts are authored, they are identified as proportions/estimates. No claim of a surveyed Louvre reconstruction, officially affiliated virtual museum or exact exhibition layout is made.

## Institutional architecture information

Musée du Louvre, **Italian painting in perspective — The Grande Galerie**:

<https://www.louvre.fr/en/explore/the-palace/italian-painting-in-perspective>

This public institutional description supplies the architectural cues of nine bays / columns supporting arches and overhead daylight. No image from that page is downloaded or redistributed here. The accessible gallery in this project is a smaller authored virtual exhibition; no dimensions or walkable room layout are claimed to be measured from that institutional page.

Additional public architectural references consulted, without redistributing their page images or switching to an unlicensed third-party model:

- **Louvre / "A pyramid for a symbol"** — <https://www.louvre.fr/en/explore/the-palace/a-pyramid-for-a-symbol>: approximately 21 m by 35 m pyramid proportions, 21 mm extra-clear glazing, metal bars/nodes and public-wing connections. Published pane-count variants are not merged as a definitive grid survey; the implementation records its actual generated cells and omissions.
- **Louvre / Cour Puget and Cours Marly et Puget** — <https://www.louvre.fr/en/explore/visitor-trails/secret-treasures-of-the-richelieu-wing/the-cour-puget>, <https://www.louvre.fr/decouvrir/le-palais/lumiere-sur-la-sculpture>: courtyard types, 1990s glass coverings, terraces and aluminium environmental control.
- **Louvre / Discovering Islamic Art — Cour Visconti** — <https://www.louvre.fr/decouvrir/le-palais/a-la-decouverte-des-arts-de-l-islam>: a glazed upper gallery and undulating golden metal-grid protection. **Waagner-Biro, Cour Visconti** — <https://www.wb-sg.com/projects/courvisconti/> describes the tubes, tessellated glazing, golden aluminium shading and approximately 1,700 m² roof; the project does not reproduce a proprietary connection drawing or invent a literal 8,000-tube count.
- **Guangdong University of Technology / architectural history** — <https://jianzhushi.gdut.edu.cn/info/1172/1197.htm>: east-facade proportion targets (172 m facade, 9.9 m podium, 13.3 m giant order). These are historical design proportions, not newly measured survey geometry. The mapped palace positions are not globally stretched to force these exact numbers.
- **Louvre learning resources / Premiers pas au Louvre** — <https://www.louvre.fr/se-former-et-transmettre/trouver-des-ressources/premiers-pas-au-louvre>: three-wing circulation, painting/sculpture/gilding vocabulary and the distinction between the palace exterior and approximately 403 exhibition rooms.

The differentiated facade accents, three additional supported pavilion crowns, public entry/stair, public hall, modern-court roof geometry, navigation code and synthetic PBR images are project-generated geometry or materials. They use those references as evidence categories, not as geometrical source models. Their named courtyard associations and exact elevated construction remain explicitly provisional where no OSM name tag or dimensioned source exists.

## Public plan and geographic data

- **Paris 16 — *Plan du palais du Louvre avec le Carrousel et l'échelle en mètre***: source page <https://www.musee-du-louvre.com/plan.php>; local reference `references/site/louvre-plan-scale-paris16.png`; licensed **CC BY-SA 4.0** (<https://creativecommons.org/licenses/by-sa/4.0/>). Used for whole-site topology, a metre-scale cross-check and Carrousel relationships, not as a construction survey.
- **OpenStreetMap contributors — Palais du Louvre relation 3262297**: <https://www.openstreetmap.org/relation/3262297>; data notice and license **ODbL** at <https://www.openstreetmap.org/copyright>. Local reference `references/site/louvre-nominatim.json`. The normalized footprint/retained-courtyard representation is in `data/site-layout.json`; this project attribution is included in the native scene and browser/offline source records. Map heights, individual rooms, roof construction and ornament are not implied by this community footprint.

The source map and plan are kept separately from executable scripts. The facade heights, artistic placements and exhibition interiors are expressly authored, not inferred from the geographic data.

## Additional photographic references and authored surface materials

Selected photographs from user-provided `image/louvre` are retained locally with copies under `references/`. They guide the pyramid and water relationships, shaped pavilion roofs, repeated arcades, foliate classical orders, gilded framing and inset ornament. Individual roles and uncertainties are registered in `data/references.json`. Unknown authorship or licensing is not replaced with an invented permission or attribution. Supplied wayfinding images (`design.jpg` and `design01.jpg`) do not establish architectural scale, wall thickness or a surveyed room layout.

Eight material roles are generated locally by `tools/build_surface_textures.py`: limestone, trim, warm stone, parquet, vault plaster, roof, gilding and ceiling insets. Coordinates are explicit metre-scaled UVs. Base color, roughness/ORM and, where present, real normal textures are distinguished. The manifest records source hashes, color-space roles and the absence of a required normal map where one is not needed (gilt and fresco inset). These are deterministic generated textures, not claims of photo-derived material scans or acquired historical ceiling paintings.

The supplied `inside01` reference guides decorative relationships only; it does not license a claim that this smaller authored gallery is a particular surveyed historic room. The ceiling illustration is an original abstract architectural composition. Roof terminology such as aged zinc describes the material role, not a metallurgical survey of a specific roof. The model remains a proportioned architectural and interactive exhibition study rather than an exact complete-palace survey.

## Data and privacy boundaries

- No model-download API, telemetry service, cloud image generation, account or API key is required at runtime.
- This reconstruction uses one cited OSM palace footprint and its courtyard rings. It does not introduce DEM terrain, a live map service or the full `city-sandbox` geographical-data pipeline. Never-versioned source files under `_research` hold download diagnostics; the model consumes the checked local normalized layout.
- Both the website and its single-file distribution run without a backend art API. The offline distribution decodes the same local GLB/JSON/image byte streams from compressed embedded slots. External links in the sources dialog only navigate when the operator deliberately opens them; they are not dependencies of the experience.

Historical painting subjects and collection metadata must not be confused with permission to redistribute any arbitrary photograph found online. This project does not use such arbitrary photographs for its three framed compositions. Its source boundary is the separately generated raster material described above.

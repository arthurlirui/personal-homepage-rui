# Louvre Gallery · Walk into Art

A reference-informed architectural exhibit of the mapped outer Louvre complex, a freely walkable Cour Napoléon vignette and an attached, accessible nine-bay gallery with three framed artworks and three painting-inspired three-dimensional worlds. It is not a surveyed palace, BIM model, historical collection claim or scanned reconstruction. The palace exterior and the smaller authored exhibition interior are distinct scopes.

**Default interface language is English; Chinese is available in the language menu.**

## Scope

- A mapped full outer-palace footprint and authored facades/roofs, a declared 35.42 × 35.42 m primary pyramid, three auxiliary pyramids and distinct water basins around a retained bearing island;
- a ground-level entrance into an east-wing gallery with nine vault bays and overhead glazing,
- *The Starry Night*, *The Great Wave off Kanagawa* and *Girl with a Pearl Earring* as framed programmatic compositions,
- click a frame to roam the corresponding painterly world; return to the exact camera pose before entry,
- shared WASD / mouse controls and coarse-pointer touch controls.

The building is created in editable Blender and published from the same GLB used by the browser. Painting source files are locally generated, not scans of the historical artworks. The imagined worlds and their colliders are original to this project.

### Reference-informed architecture and materials

The selected local `image/louvre` photographs guide the primary/auxiliary pyramid relationship, reflective basins, rounded stone arcades, paired foliate orders, mansard-like pavilion roofs and classical facade ornaments. The corresponding inside image guides the authored gilded vault framework and inset decoration. These are proportioned reconstructions, not survey measurements. Arcade backs and pavilion cores remain closed unless a documented public connection is explicitly constructed. Unmapped museum rooms are not generated or claimed.

The refined public route reaches the main pyramid's south entry, descends four 15-riser flights to a representative Hall Napoleon at **Z=-9 m**, and continues through a level corridor into the preserved Carrousel/inverted-pyramid concourse. Stair sweeping, glazing omissions and navigation share one section contract; these do not claim a complete reconstruction of underground service, security or retail areas. Cour Marly and Cour Puget retain separate mapped rings and stepped terrace structures beneath glazed roofs; Cour Visconti has a separate undulating gold metal-grid and tessellated glazing system. Denon, Richelieu, Sully/Cour Carrée and the eastern colonnade have differentiated facade and supported-pavilion-roof accents rather than one universal template. Courtyard-name associations remain documented plan/visitor-flow interpretations rather than OSM name-tag facts.

The stone, roof, parquet, plaster, gilding and painted-inset surfaces use deterministic local textures with explicit metre-scaled UV coordinates. The written `assets/textures/manifest.json` separates base color from Non-Color roughness/ORM and normal inputs, with tangent-openGL normal maps only where a real normal image exists. Editing and exports use the same texture images; the offline file embeds the model and images rather than depending on runtime texture downloads. Regenerate and verify the sources with:

```bash
cd game/louvre-gallery
python tools/build_surface_textures.py --verify
```

The user-supplied plan and gallery-guide images are spatial/wayfinding context, not dimensioned construction drawings. Their exact evidence roles and uncertainties are recorded in `data/references.json`; the source photographs are not silently recycled as measured PBR scans. The palace perimeter and six retained open courtyard contours are metre-normalized from the documented OSM relation, not filled rectangles. Elevations, ornament schedules and the separately authored underground Carrousel vignette remain proportioned studies, not surveyed rooms.

The main diamond and seven satellite basins are actual inner holes in the outer substrate, with the main pyramid's supported island retained rather than flooded. A separate source-module ray contract checks all four principal water samples and seven triangle-interior samples against the authored −35 mm water datum. The geometric samples do not replace photographic comparison and rendered-pixel review.

## Build and run

The portal must be started after adding this folder so its scanner can find it:

```bash
npm --prefix portal start
# Open /game/louvre-gallery, or /games/louvre-gallery/index.html
```

The site uses bundled local Three.js assets and needs no runtime CDN or backend API. Rebuild the local runtime when `three` changes:

```bash
cd game/louvre-gallery
npm ci
npm run sync-vendor
```

### Native Blender / exchange verification

Use `--factory-startup --disable-autoexec` through the provided wrapper:

```bash
cd game/louvre-gallery
python tools/build_surface_textures.py --verify
npm run blender -- --camera all
npm run blender -- --reopen blender/output/louvre_gallery.blend --output-dir review/reopen-check --camera all
npm run blender -- --import-glb assets/models/louvre-gallery.glb --output-dir review/glb-check --camera all
```

The script invokes Blender `--background --factory-startup --disable-autoexec --python-exit-code 1`. If `BLENDER` is not provided, the wrapper uses `blender` on PATH or the verified local installation at `D:/Code/blender-5.3.1-windows-x64/blender.exe`.

`--output-dir` is interpreted relative to this project directory, even when invoked from the repository root. Use `review/runs/<run-name>` (or an absolute path), not `game/louvre-gallery/review/...` inside that argument. Input filenames passed to `--reopen` or `--import-glb` likewise resolve from this project; the corresponding `.blend`, GLB and `build-report.json` should stay in the same verification run so their two hashes can be checked without borrowing an older default report.

The three modes write `build-report.json` beneath `blender/output`, `blender/reopen-check` or `review/reopen-check`, and `blender/glb-check` or `review/glb-check` with real PNGs, tokenized part IDs and input artifact hashes. Use explicit new verification directories when preserving older evidence; never treat a stale report as proof of a newer GLB.

### Offline single file

```bash
cd game/louvre-gallery
npm run build
# Double-click dist/louvre-gallery.html; no server or internet is required.
```

`src/shell.html` is the packaging shell. `build-manifest.json` contains only bounded local model/JSON/image inputs, with GLB/PNG/JPEG magic checks. Both web and offline interfaces consume the same GLB and art bytes. This file is not a separately maintained geometric copy.

### Reproduce artwork, UI and verification

The three compositions are regenerated locally from the existing ArtRealm3D prescriptions; they are not fetched from an art service. Use any Python environment that contains NumPy and Pillow:

```bash
PYTHONDONTWRITEBYTECODE=1 "D:/conda-envs/story-studio/python.exe" -I \
  "D:/Code/AIforGame/game/louvre-gallery/tools/build_art_assets.py" \
  --backend-source "D:/Code/AIforEducation/ArtRealm3D/backend"

npm --prefix game/louvre-gallery run sync-shell
node portal/tools/test-louvre-gallery.mjs
TEST_REPORT_PATH="D:/Code/AIforGame/game/louvre-gallery/review/portal-compatibility.json" \
  node portal/tools/test-demos.mjs --base http://127.0.0.1:4409 --slug louvre-gallery
```

`LOUVRE_BASE` can change the test server origin. The real input harness additionally captures Blender and WebGL images while testing, with per-run files in `review/runs/`. It does not treat a DOM button or a timer as a movement test: the player must actually move through the entry, reach a wall, move inside each world and recover its pose. **Capture-pose fixtures freeze controller updates independently of rendering; call `window.sandboxCapture.resume()` before subsequent input checks.** Readiness checks require both progressing controller ticks and a new rendered frame. Touch is tested through CDP touch events in a coarse-pointer context. The packaged HTML is exercised through `file://` with all HTTP access blocked; this is different from an HTTP-hosted compatibility check.

Run focused, separately reported stages when isolating an issue. Keep the offline file built before running the offline stage:

```bash
LOUVRE_TEST_STAGE=desktop node portal/tools/test-louvre-gallery.mjs
LOUVRE_TEST_STAGE=mobile node portal/tools/test-louvre-gallery.mjs
LOUVRE_TEST_STAGE=offline node portal/tools/test-louvre-gallery.mjs
```

`LOUVRE_TEST_STAGE=all` runs all three stages. Reports distinguish each stage's browser version, draw calls and rendered triangles from its source mesh counts and the selected GLB SHA-256. The eight required texture roles must all appear with decoded images and explicit UVs; loaded byte counts and screenshot existence alone are not acceptance evidence.

### Verification and retained artifacts

The earlier nine-view and 54-check reports belong to the smaller courtyard-only version. They are retained as historical evidence, not as acceptance of the current mapped full-palace version. Current checks must use the reports and image hashes produced for the selected GLB version; a build, fresh `.blend` reopen and GLB import are separate checks.

- `blender/output` contains the native build report and its real camera renders. Its declared camera list is not equivalent to a completed render of every listed camera; count the actual `renders` entries in the report.
- `review/reopen-check` and `review/glb-check` preserve independent reopen and imported-GLB evidence, with real PNGs and input artifact hashes. Older reports under `blender/reopen-check` and `blender/glb-check` are not evidence for newer geometry.
- Each browser-test invocation creates `review/runs/<stage>-<UTC timestamp>-<GLB hash prefix>/` so concurrent rendering/review cannot invalidate screenshots through shared filenames. Its `browser-report-*.json` names the stage and carries `outputDirectory`, the selected GLB SHA-256 and per-screenshot hashes. Older `review/browser-report-*.json` files are retained history, not automatic evidence for a newer run.
- `review/portal-compatibility.json` is reserved for the portal discovery, detail, lazy Play iframe and input checks, rather than overwriting the shared portal report.
- `review.md` distinguishes native structure, runtime interaction, offline delivery and independent visual review. All are required for final acceptance; none is inferred from another stage.

The standalone three-dimensional worlds use actual 3D objects and bounded collision/walk surfaces. A frame opens a differently styled scene and returns to the saved gallery camera. Roaming includes the courtyard, the explicitly authored exhibition gallery and those three artistic worlds, not every interior room of the real Louvre.


## References and source boundaries

- Observed footprint and retained open-courtyard contours: OpenStreetMap contributors, relation `3262297`, **ODbL**, `https://www.openstreetmap.org/relation/3262297` and `https://www.openstreetmap.org/copyright`. Normalized metre coordinates and the mapping/elevation distinction are recorded in `data/site-layout.json`.
- Public topology and scale cross-check: Paris 16, *Plan du palais du Louvre avec le Carrousel et l'échelle en mètre*, **CC BY-SA 4.0**, `https://www.musee-du-louvre.com/plan.php`. It is used for topology and scale, not a historical room/elevation survey.
- Louvre exterior photograph: Martin Falbisoner, *Louvre at dusk*, **CC BY-SA 3.0**, Commons page `https://commons.wikimedia.org/w/index.php?curid=44266900`. Original media: `https://upload.wikimedia.org/wikipedia/commons/8/81/Louvre_at_dusk.JPG`. Reused from `game/world-landmarks/references/08-louvre-pyramid.jpg`, with ledger at `data/references.json`.
- Interior architectural cues: Musée du Louvre, *Italian painting in perspective — The Grande Galerie*, `https://www.louvre.fr/en/explore/the-palace/italian-painting-in-perspective`. Nine bays and overhead daylight are cues for an authored gallery; no exact room-710 spatial claim is made.
- Three visual prescriptions and raster generators: user's local `D:/Code/AIforEducation/ArtRealm3D/backend/app/data/masterpieces.py` and `backend/app/services/renderer.py`, copied through the reproducible local export script into `assets/art`. Manifest records source and output digests.
- Frame/layer lifecycle is inspired by `ArtRealm3D/frontend/src/three/PaintingScene.js`; light-weight player input is adapted from `game/bridge-horror-house/src/player/Player.js`; touch controls share one input table, after `game/jungle-trail/src/mobile/touch.js`.
- Louvre geometry, environment, colliders and three painting worlds are original to `game/louvre-gallery`.

See `THIRD_PARTY_NOTICES.md` for redistributed code, runtime licenses and source-boundary notes. `review.md` records actual verification and retained limitations; do not infer unexecuted checks as passes.

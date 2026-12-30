# Dubai — Canal & Downtown · 迪拜：运河与市中心

An interactive architectural city sandbox across **Downtown Dubai, DIFC, Business Bay, Safa Park and the Dubai Water Canal**. The Marina, Palm Jumeirah and Burj Al Arab are deliberately outside this district. This is not a survey of the whole emirate.

这是一个 **Downtown Dubai／DIFC／Business Bay／Safa Park／Dubai Water Canal** 连续走廊的可交互城市建筑沙盘，不包含远处滨海与棕榈岛。街区来源、原生模型、估算尺寸与参考图分别记录；不是全迪拜官方测绘或 BIM。

## Deliverables · 交付物

- `blender/`: native editable authoring scripts and `.blend` scenes.
- `models/*.glb`: individual metre-scale native landmarks.
- `dist/dubai-sandbox.html`: named offline single-file deliverable, opened directly as `file://`.
- `dist/index.html`: identical-portal entry used by `/games/dubai-city/index.html`.
- `city-brief.json`, `data/scene-contract.json`, `data/source-ledger.csv`, `THIRD_PARTY_NOTICES.md`: geography, coordinate handoff and provenance.
- `reports/`: native/GLB audits, actual browser checks, screenshots and remaining limitations.

## Explore · 操作

- Drag to orbit; wheel to zoom; right-drag to pan.
- Four preset views: Downtown, Fountain, Canal, DIFC. Keys **1–4** select the same views; **Space** pauses/resumes motion.
- Select a landmark in the browser to focus its position and reference dossier.
- Switch between day and an animated night sequence. The **48 second** shared timeline carries the whole district — ordinary buildings and native landmarks — through four continuous lighting acts; it is an artistic visualisation, not a municipal performance schedule.
- Pause/resume motion and toggle roads, water, vegetation, landmarks and traffic.
- Use **中 / EN** for the city UI. Portal pages also provide independent English / Chinese metadata.

## Rebuild / verify · 重建与核验

From the repository root, after the authoring/data pipeline has produced the required assets:

```bash
npm --prefix game/dubai-city ci
npm --prefix game/dubai-city run build
npm --prefix game/dubai-city run verify
npm --prefix game/dubai-city run verify:antiflicker
node portal/tools/test-demos.mjs --base http://localhost:4410 --slug dubai-city --timeout 300000
node portal/tools/test-dubai-city.mjs --base http://localhost:4410 --timeout 300000
py -3 -I game/dubai-city/validation/fingerprint_delivery.py
py -3 -I game/dubai-city/validation/verify_delivery_chain.py
```

Start a fresh portal on an unused port:

```bash
PORT=4410 npm --prefix portal start
```

Static tests must not be treated as visual approval. The generated daytime, night, rear, contact and animated-view PNGs require separate visual review; older reports on another source model are not accepted for regenerated files. `tools/artifacts/browser-results.json`, `reports/portal/browser-report.json` and `reports/delivery-chain.json` describe actual results, including failures when prerequisites are missing.

## Source limitations · 来源限制

OpenStreetMap footprints and tags are not an official cadastre, and building levels / estimated heights are distinguished from direct tag values. Missing surfaces and hidden backsides are inferred only to the stated degree. Photo licences are kept per asset. Publicly viewable images are not automatically redistributable textures. Google imagery is not silently embedded as a purported licensed satellite base.

Twelve native GLBs are displayed, but only eleven landmarks have a matched source polygon/anchor. **DIFC Gate remains an explicit placement exception:** its view position uses the separately recorded Gate Village way/319521202 area centroid, not a measured Gate footprint. That OSM entity is not deleted, renamed, or used as evidence of the Gate's geometry. Gate's public architectural height is not supplied; `64 m` in the dossier is only the current local display-model envelope, not a building-height survey. Its `cityReady` status remains false.

展示中有 12 个原生 GLB，其中 11 栋已匹配源轮廓／锚点。**DIFC Gate 保留明确落位例外**：网页使用单独登记的 Gate Village way/319521202 区域质心，并非实测 Gate 主楼足迹；相关 OSM 要素没有被删除、重命名或冒充 Gate 几何。Gate 的公共建筑高度未提供，档案中的 64 m 只是当前本地展示模型包络高度，不是建筑实测高度，其 `cityReady` 仍为 false。

### Current model-review limitations · 当前单体评审限制

O-14 has a newly measured native and GLB pair whose inner-tower glass actually retains alpha blending and transmission on reimport. Its recessed glazing, spatial ribs and colonnade are separately visible in the current street-height comparisons, but the body outline, atrium legibility and retail-space reading are **not certified as a full photographic match**. This is a targeted optical reconstruction, not a blanket visual approval.

Museum of the Future retains the independently reopenable frozen native/GLB pair. A later explicit-wall shell did pass native topology, UV and GLB reimport gates; actual front, rear and close renders nevertheless showed crumpled surfaces and crossing seams. **That candidate was rejected and did not replace the frozen delivery.** Its residual facade-density and edge-shape approximation is disclosed rather than marked visually certified.

O-14 已生成并重开新的原生／GLB，透明内塔的比值与材质链均经核验；但整栋外轮廓、中央凹腔及商业空间的还原仍不是摄影级认证。MOTF 的后续显式孔壁候选虽然通过拓扑与回导，实拍正反／近景却存在折皱与交叉接缝，故明确拒绝，不进入正式包。冻结交付继续保持原身份。

See [the current review report](./reports/review.md) for the corresponding native/GLB hashes, rejected-candidate evidence, independent review limits and exact GUI results. `reports/review.md` 按当前文件身份区分冻结交付、失败候选、已完成核验与仍未解决的造型限制，不把拓扑 PASS 当作整栋视觉通过。

Consult [source notices](./THIRD_PARTY_NOTICES.md), [source ledger](./data/source-ledger.csv) and [review notes](./reports/review.md) for the accepted source versions and any outstanding verification gaps.

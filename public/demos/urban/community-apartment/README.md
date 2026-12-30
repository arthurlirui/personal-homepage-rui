# Warm Oak & Sage · 暖橡自然风三居室

根据用户提供的 `image/community/01.png`（用户写作 `01.jpg`，目录内实际为 PNG）制作的可编辑 Blender 户型展示模型。保留原白膜图的三间卧室、两处卫浴、开放客餐厅、L 形厨房、右侧入口以及前后阳台关系，采用暖白、浅橡木、鼠尾草绿、灰蓝与少量陶土色的现代自然风。

本项目是**按比例的室内设计展示模型**，不是根据实测图纸完成的建筑施工图。原图未标注尺寸，空间尺寸均为与视觉比例相符的设计假定；被遮挡或无法确认的构件、材质及纹理属于设计补全。

## 文件

- `blender/community_apartment.py`：原生 `bpy` 生成脚本，几何、材质、贴图、家具、灯光与相机均在本地构造。
- `blender/render_views.py`：从保存的场景输出更多检查机位，不重建模型、不覆盖 `.blend`。
- `blender/output/community_apartment.blend`：可编辑场景，按结构、饰面、家具、灯光相机分 Collection。
- `blender/output/renders/`：总览、俯视及室内细节 PNG。
- `blender/output/build-report.json`：生成时的几何统计、材质、闭合结构实体及贴图打包信息。
- `blender/output/independent-audit.json`：另一个 Blender 进程重新打开保存场景后的尺寸、结构、材质与贴图检查。
- `blender/output/independent-overview.png`：独立重开进程输出的核验图。
- `references/01-white-model.png`：保留的参考图规范命名副本。
- `data/parts.json`：空间、台板和功能区域的边界与设计条件。
- `data/references.json`：原图映射、配色与纹理设计说明、参考局限。

## 材质与细节

错拼浅橡木地板、细纹灰泥墙、鼠尾草绿柜门、浅石台面、织物床品、编织地毯、深色窗框细节与暖金属拉手；加入原创并打包的几何地毯纹理和装饰画，不依赖在线贴图或模型。交付包含门扇开启关系、软装靠垫、柜体分缝、浴室玻璃、厨卫器具、绿植和阳台洗衣位。

## 互动装修 Demo

网页入口为 `index.html`，使用同一套 Blender 导出的 `models/community-apartment.glb`，不是另绘的一组近似房间。三间卧室的隔墙关系保留；左前大睡卧中除主床外，另按原参考图加入了一张小日榻。床的数量与独立卧室的数量分开记录，不据此把房间数改成其它值。

四套方案由 `data/design-schemes.json` 统一定义：

| 方案 | 木色与柜体 | 软装与点缀 |
| --- | --- | --- |
| Sage Oak / 暖橡鼠尾草 | 浅橡木、鼠尾草绿 | 自然亚麻、少量陶土色 |
| Cotton Minimal / 奶油极简 | 漂白橡木、奶白与香槟 | 米白、燕麦与灰绿 |
| Walnut Evening / 胡桃暮色 | 深胡桃、墨蓝绿 | 烟灰织物、暖光 |
| Terracotta Sunset / 日落陶土 | 蜂蜜木、橄榄绿 | 陶土织物、奶白墙面 |

- 配色按钮直接改变实际材质中的颜色，墙漆、木地板、柜体、织物和照明联动。锁定的玻璃透射、金属、装饰画与植物不会被统一换色。
- 桌面左侧为可拖动、缩放的场景，右侧为方案卡；低屏幕使右侧控件独立滚动，不把画布撑出视口。移动端把画布置于方案卡上方。
- `1–5` 五个机位，`N` 切换日夜，`R` 自动环绕，`0` 复位，`G` 查看参考，`Esc` 关闭对话框。原生按钮支持键盘聚焦和实体触控。
- 下载区提供原始 `.blend`、网页使用中的 `.glb` 和 `community-apartment-demo.zip` 完整项目包。PNG 导出直接使用当前 WebGL 相机。
- `window.__apartment` 暴露实际模型、材质记录、相机、renderer、stats 和动作，只有真实 GLB 加载、几何检查和首帧渲染通过之后，`window.__ready` 才置 `true`。

运行依赖复制在 `vendor/three/`，全部来自本仓库既有 Three.js 使用环境；不依赖运行时 CDN 下载。`js/themes.js` 保留材质引用和原始颜色快照，防止多次切换导致累积混色；`js/scene.js` 把静态几何合并为同材质批次，同时保留 UV 与部件指标。

## 原生模型、GLB 与纹理边界

- 原始 `.blend` 是权威可编辑场景，含完整程序化木纹、织物、灰泥、石材节点和原始贴图。
- GLB 保留实体构造、柜体、软装、玻璃透射及三张原创装饰画，不要求与现代网格画布的每一个 Bump/Noise 节点逐字一致；部分木纹和织物微凹凸以兼容 PBR 基色/粗糙度表现，明确记录在 `blender/output/export-web-report.json`。
- `blender/export_web.py` 不重新保存原 `.blend`；导出前后 SHA-256 必须相同。`verify_glb.py` 在独立 Blender 进程重置默认场景后重新导入、检查尺寸、材质和纹理并渲染对照图。
- `audit_scene.py` 另外检查三间卧室、两处卫浴、六个餐位及四张具名实际床体，避免简单对象数量被误当作户型验证。

## 重建与验收

在仓库根目录使用本机 Blender 5.3.1：

```bash
blender --background --factory-startup --python-exit-code 1 --python game/community-apartment/blender/community_apartment.py -- --render --resolution 1600 --samples 64
```

补充检查机位：

```bash
blender --background --factory-startup game/community-apartment/blender/output/community_apartment.blend --python-exit-code 1 --python game/community-apartment/blender/render_views.py -- --samples 64 --resolution 1600
```

独立重开场景并审计、出图：

```bash
blender --background --factory-startup game/community-apartment/blender/output/community_apartment.blend --python-exit-code 1 --python game/community-apartment/blender/audit_scene.py -- --render --samples 64 --resolution 1600
```

预构建空间规格检查使用 `py -I game/community-apartment/blender/validate_parts.py`。它会核对全部区域的必需字段、正负尺寸和未声明的包络重叠，不以单纯对象数量代替视觉验收。模型第一轮和第二轮均接受了独立上下文图片评审；实际修改包括降低过曝、增强木色与绿色层次、降低右侧展示隔墙，以及将右卧高柜移至入口旁实墙，避免遮挡会客区。

所有尺寸单位为米，`1 Blender 单位 = 1 m`。采用剖切无顶展示，不按完整楼层净高保留所有墙顶。参考图源许可与摄影信息未随文件提供，因此仅标注为“用户提供素材”，不虚构署名或开放许可。

## 网页、GLB 与浏览器验收

在仓库根目录执行：

```bash
blender --background --factory-startup --python-exit-code 1 --python game/community-apartment/blender/export_web.py -- --blend game/community-apartment/blender/output/community_apartment.blend --output game/community-apartment/models/community-apartment.glb --report game/community-apartment/blender/output/export-web-report.json --textures-dir game/community-apartment/models/textures
```

独立回导检查：

```bash
blender --background --factory-startup --python-exit-code 1 --python game/community-apartment/blender/verify_glb.py -- --glb game/community-apartment/models/community-apartment.glb --source-report game/community-apartment/blender/output/export-web-report.json --report game/community-apartment/blender/output/export-web-verify-report.json --render game/community-apartment/blender/output/export-web-overview.png --samples 24 --resolution 960
```

预览使用门户自有端口，避免占用其它会话：

```bash
PORT=4399 node portal/server.js
```

若该端口已有其它服务，应先释放一个空闲端口而未获授权不要终止它。网页入口为 `http://localhost:4399/games/community-apartment/`。新增目录或修改元数据后，必须重新启动当前预览实例，因为门户只在启动时扫描。

真实 Chromium 与门户回归：

```bash
BASE=http://127.0.0.1:4399 node portal/tools/test-community-apartment.mjs
node portal/tools/test-demos.mjs --base http://127.0.0.1:4399 --slug community-apartment
```

专项涵盖四种实际配色、初始化模型计数、四张具名床体、五组机位、日夜切换、鼠标与真实 CDP 触控、键盘、参考对话框、双语同步、手机布局，以及下载字节哈希。`screenshots/` 保存四方案全景、室内与移动端证据。报告由 `tools/check-browser.mjs` 输出，未通过时不会宣称交付通过，`community-apartment-demo.zip` 的生成脚本也将强制检查最新 PASS 报告。

## 原生交付验证

- 全部六个检查机位以 **1600 px、64 samples** 实际渲染；另有独立重开审计总览，共 8 张最终 PNG（含源场景总览和独立重开总览）。
- 当前原生场景为 **1,453 个对象、1,237 个网格对象、112,988 个基础三角面**；GLB 为 **1,434 个源网格、771,024 个三角面及 36 个使用中的材质**。原生照片风格和补充小床版本均以对应最新报告为准。
- **33 个结构实体**的闭合边检查和正向有向体积检查通过，坐标均为有限数值。独立审计还验证 `Master king bed`、`Master shared-room daybed`、`Guest bed`、`Right room queen bed` 四类具名床体，明确使用三个卧睡空间与四张床，而不将床数误算成房间数。
- 原参考图与 3 张原创纹理全部打包；独立进程检查结果为 **PASS**，不依赖网络加载纹理。
- 独立格局评审、材质初审及最终视觉终审均已执行。最终评审 **P0 = 0、P1 = 0，PASS**；P2 为可选择的风格与展示角度取舍，不代表未声明或隐藏的实测几何差异。

初始原生模型交付的历史包 `blender/output/community-apartment-delivery.zip` 由 `py -I game/community-apartment/blender/delivery_package.py` 生成，逐项进行 ZIP CRC 和归档内容与源文件的字节一致性核验。

**当前交互 Demo 下载包**为 `blender/output/community-apartment-demo.zip`，共 60 个文件（含交付清单），约 31.4 MB。由 `py -I game/community-apartment/tools/package_demo.py` 生成，使用本地依赖扫描，不下载注释或示例中的外部 URL；复制所需 Three.js 模块，与 GLB、四套装修配色、原始 `.blend`、最终原生视图、浏览器检查和完整性报告一并交付。ZIP 执行 CRC 与逐文件字节一致性核验，预览页的下载入口也指向这一版本。
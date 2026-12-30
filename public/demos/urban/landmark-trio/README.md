# Landmark Quartet — 地标四重奏

哈利法塔、Opus 大厦、迪拜相框与平安金融中心四座已验收重建的同框陈列 demo。
不做任何新建模：两份 GLB 逐字节复制、两份程序化模型模块逐字节复制自各自独立项目，
本 demo 只负责装载、按实际高度缩放、布点、光照与对比展示。

## 内容与来源

| 地标 | 公开高度 | 来源（复制，未修改） |
| --- | --- | --- |
| 哈利法塔（迪拜 · SOM · 2010） | 828 m | 程序化：`game/world-landmarks/js/burj-khalifa-complex.js` 及其依赖（`model-utils.js` / `palette.js` / `material-library.js`），副本在 `js/procedural/burj-khalifa/` |
| Opus 大厦（迪拜 · ZHA · 2020） | ≈90 m（实测 92.73 m） | GLB：`game/dubai-city/models/opus.glb`（published-reimport 报告确认的正式单体版本，sha `4375c8ed…`） |
| 迪拜相框（迪拜 · 2018） | 150 m（框宽 93 m） | 程序化：`game/dubai-frame/js/{frame,materials,site}.js`，副本在 `js/procedural/dubai-frame/` |
| 平安金融中心（深圳 · KPF · 2017） | 599.1 m（实测 599.43 m） | GLB：`game/pingan-financial-center/models/pingan.glb` |

两份 GLB 为米制、Y 轴向上；两份程序化模型源为展示单位（哈利法塔原始高 7.6、
迪拜相框原始高 7.585，均为含场地的整体包围盒）。页面装载后按各自包围盒归一
（楼底贴 y=0、平面居中），**程序化模型按公开实际高度等比缩放**（828 / 150 m），
GLB 保持 1:1，再按当前模式沿 X 轴布点；源模型、源 .blend 与源项目均不受影响。

## 功能

- **真实比例**（默认）：828 / ≈90 / 150 / 599.1 米原始对比，配广场基准环。
- **等高陈列**：四座统一缩放到 320 单位高度，便于逐栋细读。
- **逐栋机位**：每座三档——全景（含顶）、基座仰视、中段细节；另有四座同框全景。
- **日夜光照**：日间为柔和渐变天空环境 + 太阳投影；夜景压暗天空、放大模型自带自发光
  （幕墙灯、空腔 LED、大堂暖光、程序化窗格与相框灯带）并点亮基座泛光灯。
  灯光强度记录原始值，切回日间无损恢复。
- **射灯装置**：每座三盏真实射灯（共 12 盏），含灯杆、金属灯头、发光镜片与指向塔身的
  窄角 SpotLight；体积光束用沿光轴渐隐的加色锥表现。白天装置静立不发光且从灯光列表
  剔除，静夜仅正面一盏暖光。照度按光程补偿，90 米与 828 米塔面亮度一致。
- **48 秒四幕灯光秀**（`L`）：金色曙光（四塔依次点亮、光束爬升）→ 蓝紫幻境（光束上下扫面）
  → 热情狂欢（四塔轮值主秀与脉冲，每塔 3 秒）→ 星河同辉（白金绕塔缓转、末段渐暗收束）。
  表演状态条显示幕名与进度；切回日间自动谢幕，光束不悬空。
- **场地与绿化**（随布局重建）：
  - 地砖与铺装：三套 **ambientCG CC0 摄影测量 PBR 贴图（2K：Color + NormalGL + Roughness）**
    用于广场大板砖（PavingStones136，2.2 m 平铺）、主大道/迎宾大道条砖（PavingStones144，2.4 m）、
    停车场沥青（Asphalt033，2.5 m）；草坪、条纹草坪、砂砾为程序化 canvas 纹理。贴图缺失时
    自动回退 canvas 铺装；
  - 主步行大道：16 m 宽条砖大道横贯全部展位前方，两侧 7 m 草带（树阵、花带、长椅、灯柱）；
  - 逐栋入口：34 × 14 m 迎宾广场、石柱铭牌（楼名 / 英文名 / 高度）、入口花池与警戒柱，
    12 m 宽迎宾大道接主大道；哈利法塔因自身场地深，入口直连主大道；
  - 停车场：场地东端 63 × 42 m，88 个白色车位线（22 × 4 排）、7 辆 **ToyCar**（Khronos glTF-Sample-Assets，CC0，车体 91,331 三角/辆，逐辆乘色）、绿篱边界与灯柱；ToyCar 缺失时回退低模车；
  - 城市级柏油支路：约 1404 m 双向两车道（PBR 沥青），中央双黄线、两侧白色实线、
    80 枚车道导向箭头、1 条斑马线（连主大道）、468 块路缘石、156 个雨水篦子、
    60 盏边灯、两侧 3 m 人行道，东隅专用匝道接入停车场；
  - 成形花圃：主大道与迎宾道旁 20 处石缘花床——7 个矩形香草境（裸土 + 迷迭香 + 石框）、
    椭圆木槿花境、薰衣草花床与槭树点景，共 990 簇混色花团；
  - 分街道统一树列（每条街一种树型 + 专属配色）：**主步行大道**粉紫槭树（28 株）、
    **城市支路**深绿黑松（72 株）、**Opus 迎宾道**银绿橄榄（14 株）、**相框迎宾道**玫红槭树
    （14 株）、**平安迎宾道**黄金银杏（12 株）、**哈利法塔前场**金棕椰枣棕榈（20 株）。
    每路独立叶材质克隆并染色；低模 LOD 0.012–0.016 控制面数，树干树皮关注保持原生纹理。
    局部四大花园的混植组成不整体替换。
  - 多样性园林植被（树种 11 个，228 株）：在原有棕榈/橄榄/银杏/黑松/九重葛/夹竹桃/薰衣草/
    枣椰基础上新增 **Japanese Maple 槭树**（平安中式园林 + 花圃点景）、**Hibiscus 木槿**
    （金色花境 + 椭圆花床）、**Rosemary 迷迭香**（平安香草境 + 沙漠园香草层）；
  - 四大主题花园：哈利法塔西侧**沙漠棕榈园**（砂砾 + Date Palm + Bismarck Palm + 九重葛）、
    Opus **现代几何花园**（条纹草坪 + 修剪绿篱 + 橄榄 + 薰衣草）、迪拜相框**金色花径**
    （九重葛 + 夹竹桃 + 暖色花带）、平安**中式园林**（银杏 + 黑松 + 景石 + 白红花）；
  - 植物：**ProcThreeTree（threejs-tree-gen v2.24.0，MIT）** 在浏览器运行时生成 11 个树种变体，
    经 createMeshLOD(0.03) 或逐路更低 LOD 降模后克隆种植（共 228 株，共享几何；各街独立叶配色材质）；
    花团 990 簇（InstancedMesh 按实例着色）、灯柱 144 盏、警戒柱 32、长椅 7、景石 6。
  - 自动行走的行人：23 个程序化低模行人（主大道 10、Opus / 相框 / 平安迎宾道各 3、
    停车场周边 4）。四组 InstancedMesh（头 / 躯干 / 双臂 / 双腿），按路径往返回转、
    步幅摆臂摆腿、平滑转向；不投影以免静态阴影图留下移动残影；P 键或按钮停走。
- 楼体名称标签（屏幕空间投影）、几何统计条、PNG 快照、Opus / 平安 GLB 直接下载。
- 装载即校验：GLB 实测高度、程序化模型原始高度与缩放后目标高度均须落在预期区间内，
  否则报错不进场景。

## 操作

- 鼠标拖动 / 滚轮 / 右键：环绕 / 缩放 / 平移。
- `0` 四座同框全景；`1 / 2 / 3 / 4` 逐栋全景（哈利法塔 / Opus / 迪拜相框 / 平安）；
  `5 / 6 / 7 / 8` 逐栋基座仰视；`Shift+1 / 2 / 3 / 4` 逐栋中段细节。
- `N` 日夜切换；`L` 开启 / 谢幕灯光秀（未在夜景时会自动切夜景）；
  `R` 自动环绕；`S` 真实比例 / 等高陈列切换；`H` 隐藏界面。

## 本地素材

- `vendor/three/`：Three.js r186（MIT，见 `vendor/three/LICENSE`），复制自 pingan demo，
  无运行时 CDN 依赖；含程序化模型所需的 `RoundedBoxGeometry`。
- `models/cars/ToyCar.glb`：Khronos glTF-Sample-Assets ToyCar（CC0 1.0，Guido Odendahl / Eric Chadwick），来源与许可见 `models/cars/README.md`。
- `textures/paving/`：ambientCG CC0 PBR 贴图（PavingStones136 / PavingStones144 / Asphalt033，
  2K JPG 共 9 张，约 48 MiB，来源与资产页见 `textures/paving/README.md`）。
- `vendor/threejs-tree-gen/`：ProcThreeTree（threejs-tree-gen v2.24.0，MIT，见同名 LICENSE）
  的 `src/` 运行时副本 + `../docs/phenology/michigan-phenology.json` 数据，供场地树木在
  浏览器内生成；无运行时下载。
- `models/`：两份 GLB（约 19 MiB），与上表来源逐字节一致。
- `js/procedural/`：两份程序化模型及最小依赖副本（含 `material-library.js` 的 canvas
  程序化纹理），无外部贴图或运行时下载。
- `tools/measure-trees.mjs`（Node 端候选树种成本）、`tools/test-tree-runtime.mjs`（浏览器
  运行时兼容与降模实测）、`tools/measure-layout.mjs`（双模式展位坐标）为选型证据脚本。
- 无参考图集：各地标的参考图与照片校核保留在各自源项目内。

## 运行与验收

```bash
# 本地直开（仓库根目录）
py -3 -m http.server 8931 --directory game/landmark-trio
# 量测程序化模型原始尺寸/网格/材质（写入 review/procedural-measure.json）
node game/landmark-trio/tools/measure-procedural.mjs
# 探针：四模型装载、双比例、日夜、逐栋机位、四幕灯光秀截图 → review/
node game/landmark-trio/tools/probe.mjs
# 截图像素统计（防黑屏/空图）
node game/landmark-trio/tools/pixel-stats.mjs
# 门户回归（需门户已启动且扫描到本 demo）
node portal/tools/test-demos.mjs --slug landmark-trio
```

探针就绪断言：`window.__ready === true && window.__trio?.getState().buildings === 4
&& window.__trio?.getState().meshes > 100`；实测 meshes 1237、triangles 1 357 710、
materials 118、高度 828 / 92.73 / 150 / 599.43。场地断言：trees 53、treeSpecies 8、
parkingSpaces 88、cars 7、lamps 144、bollards 32、flowerClusters 990、rocks 6、pbrSets 3、
trees 228、treeSpecies 11、leafAvenues {黑松 72 / 枪紫槭 28+14 / 银绿橄榄 14 / 金棕椰棕 20 / 黄金银杏 12}、
roadLanes 2、laneArrows 80、crosswalks 1、curbs 468、rainGrates 156、roadLength 1404.2、
flowerBeds 20、herbBeds 7、roadLamps 60、carModel ToyCar；另有行人 23 名的真实位移断言
（x/z 坐标 + 步幅相位随 rAF 推进），步行及步幅断言失败会累计非零探针退出码。灯光秀另有场景断言：12 束射灯齐备、
SwiftShader 下 rAF 时钟真实推进、四幕幕名与进度正确、等高陈列四座均 320、谢幕后光束
全部隐藏、切日间自动收场。SwiftShader 下 136 万三角形 + 大面积光束单张截图可需数十秒，
探针单图超时已放宽至 90 秒。

## 措辞边界

四座地标均为各自源项目中按公开资料与照片校核的展示级重建，本 demo 不新增任何认证：
不声称 BIM / 施工图复刻；程序化模型缩放到公开实际高度只是尺度校准，不代表测绘尺寸；
等高陈列模式为展示缩放，不代表真实高度关系；夜景灯光为模型自带自发光与泛光灯的
展示效果，不是实景照明复原。四幕灯光秀为本 demo 的原创程序化编排，不代表哈利法塔、
Opus、迪拜相框或平安金融中心的真实灯光演出与官方编排。场地（铺装、道路、停车场、花园、
铭牌、车辆与灯具）同样是本 demo 的原创展示设计，不是四座地标实际场地的测绘复原；
ProcThreeTree 树木与花丛为程序化近似，不代表实地植物配置或树种清单。
周边城市支路、花圃和行人同样是展示级原创设计：行人低模仅示意人流动线，不是真实人流仿真。
铺装贴图来自 ambientCG（CC0 1.0），资产 ID 与下载来源见 textures/paving/README.md，
贴图平铺尺度为展示估算；未使用第三方 GLB 地砖扫描模型（评估记录见答复与
_research/paving-search/）。

import type { BlogLink, BlogPost } from './blog'

// City Sandbox Engineering Notes (6 posts).
// Source: D:\Code\interactive-3d-city-sandbox, including its README, scene modules,
// build pipeline, original scene images and Nanshan capture. Diagrams are drawn for
// this series. Geographic and model credits are stated in the relevant articles.
const DIR = '/uploads/blog/city-sandbox'
const PROJECT = 'https://github.com/Kyrie11123/interactive-3d-city-sandbox'
const VIDEO = '/uploads/showcase/interactive-3d-city-sandbox/interactive-3d-city-sandbox.mp4'
const POSTER = `${DIR}/nanshan-dusk.jpg`

const projectLinks = (source?: string): BlogLink[] => [
  { href: PROJECT, label: 'Interactive 3D City Sandbox on GitHub', labelZh: 'Interactive 3D City Sandbox 项目仓库' },
  ...(source
    ? [{ href: `${PROJECT}/blob/main/${source}`, label: `Source: ${source}`, labelZh: `对应源码：${source}` }]
    : []),
  { href: '/research/world-simulation#urban-buildings', label: 'World Simulation: Urban & Building', labelZh: 'World Simulation：城市建筑模拟' },
]

const nanshanVideo = {
  type: 'video' as const,
  src: VIDEO,
  poster: POSTER,
  alt: 'A guided video through Shenzhen Nanshan, from daytime bay views to dusk and the night light score',
  altZh: '深圳南山导览视频，从湾区日景、暮色到夜间灯光秀',
  caption:
    'Recorded from the Shenzhen Nanshan scene in Interactive 3D City Sandbox, Kyrie AI Lab. Geography includes OpenStreetMap contributors data, ODbL 1.0. This is an offline camera and lighting film, not a live traffic or environmental simulation.',
  captionZh:
    '画面来自 Kyrie AI Lab 的 Interactive 3D City Sandbox 深圳南山场景。地理数据含 OpenStreetMap contributors，遵循 ODbL 1.0。这是离线相机与灯光导览，不是实时交通或环境仿真。',
}

export const citySandboxPosts: BlogPost[] = [
  {
    id: 'city-sandbox-browser-architecture',
    title: 'City Sandbox Architecture: Four Cities in One Browser Experience',
    titleZh: '城市沙盘架构：在四座城市之间漫游',
    excerpt:
      'How Interactive 3D City Sandbox combines geographic data, procedural districts, detailed landmarks, water, lighting and guided cameras in a browser. Part one maps the shared scene system, the four city scenes and the boundary between visual animation and urban simulation.',
    excerptZh:
      'Interactive 3D City Sandbox 如何把地理数据、程序化楼群、精细地标、水面、灯光与导览相机放进浏览器。系列首篇先看共同场景系统、四座城市的分工，以及视觉动画与城市仿真之间的真实边界。',
    date: '2027-01',
    tags: ['Three.js', 'WebGL', 'Interactive 3D', 'City Sandbox', 'Architecture'],
    category: 'digital-twin',
    readTime: '9 min',
    status: 'published',
    cover: `${DIR}/nanshan-night-start.jpg`,
    sections: [
      {
        title: 'A Shared Shell for Four Distinct Places',
        titleZh: '一套共同外壳，四座不同的城市',
        blocks: [
          {
            type: 'paragraph',
            text: 'Interactive 3D City Sandbox is a browser-based city-scale 3D experience built with Three.js r174, OrbitControls, GLTFLoader and custom GLSL. Its current source includes Shenzhen Nanshan, Shanghai Pudong and the Bund, Hangzhou, and Guangzhou, with 42 detailed landmarks that can also be examined independently. Rather than treating every city as a separate web application, the project gives them a common experience for navigation, lighting, model inspection and presentation.',
            textZh:
              'Interactive 3D City Sandbox 是一个城市尺度的浏览器三维体验，使用 Three.js r174、OrbitControls、GLTFLoader 与自定义 GLSL。当前源码包含深圳南山、上海浦东及外滩沿岸、杭州和广州，共有 42 座可以单独观察的精细地标。它没有把每座城市做成彼此独立的网页应用，而是为它们提供统一的漫游、灯光、模型观察与展示体验。',
          },
          {
            type: 'metrics',
            items: [
              { label: '城市场景', labelEn: 'City scenes', value: '4 座', valueEn: '4' },
              { label: '可独立观察的地标', labelEn: 'Inspectable landmarks', value: '42 座', valueEn: '42' },
              { label: '深圳精细地标', labelEn: 'Shenzhen detailed landmarks', value: '9 座', valueEn: '9' },
              { label: '运行时依赖', labelEn: 'Rendering runtime', value: 'Three.js r174', valueEn: 'Three.js r174' },
            ],
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/nanshan-day-skyline.jpg`,
                alt: 'A district view of Shenzhen Nanshan without interface overlays',
                altZh: '去除界面图层后的深圳南山街区视角',
                caption: 'District scale: geographic packets and ordinary city-building meshes.',
                captionZh: '街区尺度：地理批次与普通建筑网格。',
              },
              {
                type: 'image',
                src: `${DIR}/nanshan-day.jpg`,
                alt: 'The detailed Nanshan bay skyline without interface overlays',
                altZh: '去除界面图层后的南山湾区精细天际线',
                caption: 'Bay scale: authored landmarks, continuous water and reflected skyline.',
                captionZh: '湾区尺度：精模地标、连续水面与城市倒影。',
              },
              {
                type: 'image',
                src: `${DIR}/nanshan-dusk.jpg`,
                alt: 'Nanshan bay at dusk without interface overlays',
                altZh: '去除界面图层后的南山湾区暮色',
                caption: 'Dusk composition: shared sky, exposure, terrain and water.',
                captionZh: '暮色构图：统一的天空、曝光、地形与水面。',
              },
              {
                type: 'image',
                src: `${DIR}/nanshan-night-start.jpg`,
                alt: 'The Shenzhen night scene without interface overlays',
                altZh: '去除界面图层后的深圳夜景',
                caption: 'The light score uses the same geometry and cameras as the interactive district view.',
                captionZh: '灯光编排沿用了交互街区的几何与相机，而不是另一套演示模型。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The scenes share the viewer, not a universal geography format. Nanshan consumes quantized terrain and building packets, road detail, vegetation and embedded near and far GLBs. Hangzhou, Shanghai and Guangzhou have their own packed assets and scene modules. That difference matters: the application is portable in use, but it does not pretend that four acquired datasets naturally share one schema.',
            textZh:
              '这些场景共享的是观察器，而不是一套强行统一的地理数据格式。南山使用量化地形、建筑批次、道路细节、植被以及内嵌的远近 GLB；杭州、上海和广州各自拥有打包资产与场景模块。这个差别很关键：它让使用体验保持统一，却不要求四份来自不同渠道的数据天然拥有同一种结构。',
          },
        ],
      },
      {
        title: 'From Data Packages to a Living Scene',
        titleZh: '从数据包到可以漫游的场景',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/architecture.svg`,
              alt: 'Layered architecture connecting geographic inputs, a shared scene shell, districts, landmarks, water, lighting, cameras and the offline capture pipeline',
              altZh: '分层架构：从地理输入、共同场景外壳、楼群和地标，到水面、灯光、相机及离线录制管线',
              caption:
                'The shared shell coordinates city-specific scenes. Motion and lighting are scene capabilities, not an external urban operating platform.',
              captionZh:
                '共同外壳协调各城市的专属场景。动画与灯光属于场景能力，而不是外接的城市运营平台。',
            },
          },
          {
            type: 'paragraph',
            text: 'The Shenzhen scene in engine-scene.js separates terrain, water, roads, buildings, trees and landmarks into groups. main.js owns the viewer state, while night-show.js, water-motion.js and the landmark loader add time-dependent behaviour. For the other cities, dedicated modules mount their own terrain, models, environmental motion and lighting. This is the real common unit: a scene updates its internal state, then the viewer asks it to draw.',
            textZh:
              '深圳的 engine-scene.js 将地形、水面、道路、建筑、植被和地标拆成独立分组。main.js 负责观察器状态，night-show.js、water-motion.js 与地标加载器补充随时间变化的行为。其余城市则由专属模块装配各自的地形、模型、环境动画与灯光。这里真正的共同单元是：场景更新内部状态，观察器再请求绘制。',
          },
          {
            type: 'bullets',
            items: [
              'Geographic input becomes quantized meshes, terrain samples, water masks and local building footprints, not a remote map tile viewer.',
              'Procedural districts provide the city fabric while separately authored GLB landmarks preserve recognizable silhouette and facade detail.',
              'A common camera vocabulary supports district exploration, a bay-side walk and isolated landmark inspection.',
              'The output is an interactive local experience and an offline HTML bundle. The video is one deterministic export of that scene, not its only presentation.',
            ],
            itemsZh: [
              '地理输入被组织为量化网格、地形采样、水面掩码与局部建筑轮廓，而不是不断请求远程地图切片的阅读器。',
              '程序化楼群铺开城市肌理，独立制作的 GLB 地标则保留辨识度和立面细节。',
              '共同的相机语言支持街区探索、湾区步行视角和独立地标观察。',
              '最终产物是可以本地交互的离线 HTML。视频只是这一场景的一次确定性导出，而不是项目唯一的呈现方式。',
            ],
          },
          {
            type: 'quote',
            text: 'This is an interactive, open-data-driven city visualization. Its strongest contribution is a coherent scene and asset system, not a claim that city operations are already being simulated.',
            textZh:
              '这是一个由开放数据驱动的可交互城市可视化项目。它最值得研究的是完整连贯的场景与资产系统，而不是宣称已经完成城市运营仿真。',
          },
        ],
      },
      {
        title: 'Release Scope and the Series Route',
        titleZh: '发行范围与本系列阅读路线',
        blocks: [
          {
            type: 'paragraph',
            text: 'The current source builds all four cities. The v1.0.0 offline release described in the project README packages the first three, so the release package and current source should not be conflated. The build script uses esbuild to bundle the viewer and its city-specific code, validates landmark GLBs and ground elevations, embeds images and compressed data as document payloads, then writes one self-contained city-sandbox.html.',
            textZh:
              '当前源码能够构建全部四座城市；README 所述 v1.0.0 离线发行包包含前三座城市，因此发行包与当前源码不能混为一谈。构建脚本用 esbuild 打包观察器与城市专属代码，校验地标 GLB 和落位标高，把图像与压缩数据写入文档载荷，最后产出自包含的 city-sandbox.html。',
          },
          {
            type: 'paragraph',
            text: 'The next five parts follow that system in implementation order: geographical inputs, district and landmark geometry, animated water and ecology, the day to night lighting path, and finally navigation, rendering budgets and deterministic video capture. The focus stays on Shenzhen Nanshan where the recording was made, with other cities used only where their distinct modules clarify the design.',
            textZh:
              '接下来的五篇按实现顺序走进这套系统：地理输入、楼群与地标几何、动态水面与生态、日夜光照路径，最后是漫游、渲染预算与确定性视频录制。深圳南山是录制画面所在，因此作为主要案例；只有需要解释不同模块的设计时，才把其他城市的实现拿来对照。',
          },
          {
            type: 'bullets',
            items: [
              'This series uses original scene renders, screenshots and diagrams, with project and geographic-data credits retained.',
              'Code-level discussions link back to the corresponding repository modules. The final article returns to the homepage World Simulation topic.',
              'Existing interactive city demos on the research page remain separate from this MP4: one is a live Three.js scene, the other is a recorded Nanshan tour.',
            ],
            itemsZh: [
              '系列使用项目原创场景渲染、截图和示意图，并保留项目与地理数据署名。',
              '涉及源码的讨论会链接对应仓库模块，最后一篇回到本站 World Simulation 专题。',
              '研究页原有的实时 Three.js 交互场景与这份 MP4 各自独立：前者可以直接操作，后者是南山导览记录。',
            ],
          },
        ],
      },
    ],
    links: projectLinks('scripts/build.cjs'),
  },
  {
    id: 'city-sandbox-geodata-to-geometry',
    title: 'From OpenStreetMap to Geometry: Building the Nanshan Ground',
    titleZh: '从 OpenStreetMap 到几何：生成南山地面',
    excerpt:
      'A city scene starts before its first shader. This part follows OSM footprints, roads and water, Sentinel ground imagery and DEM terrain through city-specific packing, quantization and layer assembly, ending in a geometric surface that both cameras and buildings can share.',
    excerptZh:
      '城市三维场景并不是从第一行 shader 才开始。本文沿着 OSM 建筑轮廓、道路与水系、Sentinel 地表影像和 DEM 地形，走进各城市的数据打包、量化与图层装配，最后形成相机与建筑可以共享的几何地面。',
    date: '2027-01',
    tags: ['OpenStreetMap', 'Geospatial Data', 'Sentinel-2', 'BufferGeometry', 'Digital Twin'],
    category: 'digital-twin',
    readTime: '9 min',
    status: 'published',
    cover: `${DIR}/geodata-pipeline.svg`,
    sections: [
      {
        title: 'Several Kinds of Evidence, Not One Perfect Map',
        titleZh: '多种数据来源，不是一张万能地图',
        blocks: [
          {
            type: 'paragraph',
            text: 'A geographic outline answers a different question from a terrain model or an aerial image. The Nanshan project combines OSM footprints, roads, water and place information with processed Sentinel imagery and Copernicus terrain where applicable. Its credits explicitly distinguish their licences and changes: OSM derivatives are shared under ODbL 1.0, while Sentinel, DEM and WorldCover sources have their own notices. The renderable city is an edited spatial product, not a neutral drop-in copy of open data.',
            textZh:
              '建筑轮廓、地形模型与航空影像回答的是不同问题。南山项目把 OSM 的建筑、道路、水系与地名数据，和处理后的 Sentinel 地表影像、适用区域的 Copernicus 地形结合在一起。署名文件明确区分了它们的许可与改动：OSM 的改编数据按 ODbL 1.0 提供，Sentinel、DEM 与 WorldCover 各自也有来源说明。因此屏幕上的城市是一份经过编辑的空间产品，而不是开放数据未经处理的直接拷贝。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/geodata-pipeline.svg`,
              alt: 'Pipeline from OSM outlines, roads and water, Sentinel imagery and DEM to city-specific coordinate transforms, terrain, water and procedural buildings',
              altZh: 'OSM 轮廓、道路和水系、Sentinel 地表影像与 DEM 经城市专属坐标转换后形成地形、水面和程序化建筑的管线',
              caption:
                'The shared objective is a geometric stage, but the packed asset layouts stay city-specific. Source: Interactive 3D City Sandbox build modules and THIRD_PARTY_NOTICES.',
              captionZh:
                '共同目标是形成可计算的几何舞台，打包布局则保留城市差异。依据项目构建模块及 THIRD_PARTY_NOTICES 整理。',
            },
          },
          {
            type: 'paragraph',
            text: 'Shenzhen stores its prepared assets in compressed city data and supplements them with street details. The build also consumes Hangzhou geography and street data, while Shanghai and Guangzhou provide separate packing modules. Consequently, a truthful integration discussion must keep the source facts alongside the city ID rather than assuming that every city has identical completeness or a common altitude reference.',
            textZh:
              '深圳使用压缩后的城市数据，并补充道路细节；构建过程还读取杭州的地理与道路信息，上海和广州则分别提供打包模块。因此讨论数据接入时，必须让具体事实与城市标识一起出现，不能假定所有城市拥有同样完整的数据，或使用同一套高度基准。',
          },
        ],
      },
      {
        title: 'Coordinates, Quantization and Shared Height',
        titleZh: '坐标、量化与共享高度',
        blocks: [
          {
            type: 'paragraph',
            text: 'In engine-scene.js, Shenzhen maps longitude and latitude differences to local metres with explicit scale constants. Web coordinates use east, up and south, with negative z for north. Terrain height is a bilinear lookup into a quantized grid; worldAt can therefore return both a ground-aligned position and its sampled height. This gives the camera, landmarks and pan interaction a common question to ask: what is the ground height at this x and z?',
            textZh:
              '在 engine-scene.js 中，深圳通过显式比例把经纬度差转换为局部米制坐标。Web 坐标使用东、上、南，北方对应负 z。地形高度来自量化网格上的双线性采样，worldAt 因而能同时返回对齐地面的坐标与高度。相机、地标和地面平移都可以问同一个问题：给定 x 和 z，这里的地面有多高？',
          },
          {
            type: 'paragraph',
            text: 'Other geographic batches are stored as compact typed-array payloads with an origin, quantization scale and palette. geometry reconstructs floating-point positions, applies the colour lookup and computes normals and a bounding sphere before handing the packet to BufferGeometry. Ordinary building records keep their own local coordinates too. The approach reduces embedded payload size while keeping individual tile geometry local enough for visibility decisions and incremental detail.',
            textZh:
              '其它地理批次以紧凑的 TypedArray 载荷存储，附带原点、量化比例与调色板。geometry 将其还原为浮点坐标、完成颜色查找，并计算法线和包围球，再交给 BufferGeometry。普通建筑记录也保留局部坐标。这样既压缩内嵌数据，又让每个瓦片的几何保有局部参照，便于判断可见性与逐步细化。',
          },
          {
            type: 'bullets',
            items: [
              'OSM building footprints remain the source for ordinary city fabric; detailed landmark footprints are excluded to avoid duplicate geometry.',
              'Ground contact masks supplement the terrain shading instead of implying that every pixel of satellite imagery becomes a small mesh.',
              'Roads, water and buildings are separate scene groups, so style changes and layer switches do not require rebuilding the entire ground.',
              'The height lookup is a geometric service used by interaction, not a physical elevation, drainage or traffic model.',
            ],
            itemsZh: [
              '普通城市肌理继续来自 OSM 建筑轮廓；精细地标占据的轮廓会被排除，避免两套几何重叠。',
              '地表接触掩码用于补充地形着色，不等于把每一颗卫星影像像素都变成小网格。',
              '道路、水面和建筑属于不同场景组，风格切换与图层开关无需重建整片地面。',
              '高度采样是服务于交互的几何查询，不是物理高程、排水或交通模型。',
            ],
          },
        ],
      },
      {
        title: 'What a Geometric Ground Enables',
        titleZh: '几何地面带来的能力',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/nanshan-day-skyline.jpg`,
              alt: 'A high oblique view of Shenzhen Nanshan showing terrain, water, road corridors and ordinary building geometry',
              altZh: '深圳南山高位斜视画面，展示地形、水面、道路廊道与普通建筑几何',
              caption:
                'The skyline contains both district-scale geography and detailed landmark models. Image from the Nanshan deterministic capture.',
              captionZh:
                '天际线同时容纳街区尺度的地理结构与精细地标模型。画面来自南山确定性录制。',
            },
          },
          {
            type: 'paragraph',
            text: 'The high camera reveals why a simple textured map is insufficient. The city has to hold its shape when the viewer changes azimuth, pitch and zoom; it has to place water at a consistent level; and it has to tell a landmark where its base belongs. At the same time, the map-derived scene retains the character of an illustrative model: generalized buildings, controlled palettes and stylized vegetation are deliberate visual approximations rather than survey-grade property models.',
            textZh:
              '高位相机说明了仅靠一张纹理地图为什么不够。城市在改变方位、俯仰和缩放时仍需保持形体；水面需要一致的高度；地标也需要正确的落位。同时，地图衍生的场景依然保持示意模型的性质：概括后的建筑、受控配色和风格化植被都是有意为之的视觉近似，而不是测绘级的不动产模型。',
          },
          {
            type: 'quote',
            text: 'Use the source as a spatial foundation. Preserve its provenance, coordinate conventions and omissions before adding a simulation layer on top.',
            textZh: '把它当作空间底座之前，先保留数据来源、坐标约定与缺失项，再考虑在其上叠加仿真层。',
          },
        ],
      },
    ],
    links: [
      ...projectLinks('src/engine-scene.js'),
      { href: `${PROJECT}/blob/main/THIRD_PARTY_NOTICES.md`, label: 'Geographic data credits and licences', labelZh: '地理数据来源与许可说明' },
      { href: 'https://www.openstreetmap.org/copyright', label: 'OpenStreetMap copyright and ODbL', labelZh: 'OpenStreetMap 版权与 ODbL 说明' },
    ],
  },
  {
    id: 'city-sandbox-buildings-landmarks',
    title: 'Procedural Districts and Detailed Landmarks: Two Asset Paths',
    titleZh: '程序化楼群与精细地标：两条资产路径',
    excerpt:
      'A recognizable city needs more than extruded footprints. createBuildings batches the urban fabric and adds detail near the camera, while installLandmarks loads authored GLBs with far models, detail bands and a small work queue. This article explains why the two paths stay separate.',
    excerptZh:
      '可辨识的城市远不止把建筑轮廓拉成盒子。createBuildings 批量组织城市肌理，并在靠近时补充细节；installLandmarks 则为精模安排远模型、细节分级与小并发加载队列。本文解释两条资产路径为什么需要并存。',
    date: '2027-01',
    tags: ['Procedural Geometry', 'GLTF', 'Level of Detail', 'Three.js', 'Asset Pipeline'],
    category: 'digital-twin',
    readTime: '10 min',
    status: 'published',
    cover: `${DIR}/spring-materials.jpg`,
    sections: [
      {
        title: 'The Urban Fabric Is Built in Local Batches',
        titleZh: '城市肌理按局部批次构建',
        blocks: [
          {
            type: 'paragraph',
            text: 'createBuildings consumes prepared OSM records and assigns buildings to local tiles according to their position and footprint class. A batch contains walls, roofs, colour and selected articulation rather than one mesh per property. This makes a district economical to assemble and keeps most ordinary geometry separate from the heavier authored landmark objects.',
            textZh:
              'createBuildings 消费预处理后的 OSM 建筑记录，按照位置和轮廓类别把建筑分配到局部瓦片。每个批次合并墙体、屋顶、颜色和部分立面表达，而不是每栋物业都保留一个独立网格。街区因此可以低成本装配，普通建筑也不会和更重的精模对象挤在同一套资产流程里。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/landmark-lod.svg`,
              alt: 'Diagram of the two building paths: procedural district batches with near detail, and far plus near GLB landmark models controlled by screen-space thresholds',
              altZh: '双资产路径示意：程序化街区批次与近景细化，以及按屏幕占比切换的远近 GLB 地标模型',
              caption: 'Districts use local geometry batches. Authored landmarks use near and far GLBs, projected-size thresholds and a bounded loading queue.',
              captionZh: '街区采用局部几何批次，精细地标采用远近 GLB、投影尺寸阈值与受限加载队列。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Walls follow the original rings and roof triangles. Courtyard structures and short edge cases stay in the same footprint space.',
              'Material tags select facade colours, roof tones and night behaviour; gable-like quadrilateral roofs receive special construction.',
              'Detailed tiles can add recessed balcony bands, roof equipment and daylight strips to existing geometry rather than remaking a whole district.',
              'A clay material replaces the district and landmark surface treatment for form inspection. It is a viewing mode, not another geographic dataset.',
            ],
            itemsZh: [
              '墙体沿原始轮廓环展开，屋顶按三角化结果生成，围合结构和短边情况都在同一个轮廓空间中处理。',
              '材质标签参与选择立面颜色、屋顶色调和夜间表现，符合条件的四边形轮廓会另行生成坡屋顶。',
              '近景细化可以在原有几何附近补充凹入的阳台带、屋顶设备与采光带，无需重做整个街区。',
              '白模材质替换街区与地标表面，用于观察形体。它是观察模式，并不是另一份地理数据。',
            ],
          },
        ],
      },
      {
        title: 'Near Detail Has a Measured Budget',
        titleZh: '近景细化也受预算约束',
        blocks: [
          {
            type: 'paragraph',
            text: 'The ordinary-building update first checks the camera range and tile bounds, then estimates distance to the nearest tile boundary. Only relevant candidates enter the queue, ordered from near to far, and at most two new detailed tiles are built in an update. The current detailed tile is not a universal second version of the entire city. It is a local visual investment driven by where the viewer actually is.',
            textZh:
              '普通建筑的更新先检查相机距离和瓦片范围，再估计相机与最近瓦片边界之间的距离。只有相关候选进入队列，按远近排序，每次更新最多新建两个细化瓦片。细化版本不是全城常备的第二套几何，而是根据观察者所在位置投入的局部视觉预算。',
          },
          {
            type: 'paragraph',
            text: 'The same test controls visibility of already built detail and lets distant tiles return to their lighter form. There is no need to claim more: this is an incremental geometry policy, not a total frame-time guarantee. The budget limits how much new work occurs at once, but the actual cost still depends on the device, pixel ratio, view and scene content.',
            textZh:
              '同样的判断也控制已生成细化的可见性，让远处瓦片回到更轻的形态。这里不需要夸大：这是渐进式的几何策略，不是全场景帧时间保证。预算限制了单次新增工作量，实际成本仍取决于设备、像素比、视角与场景内容。',
          },
        ],
      },
      {
        title: 'Authored Landmarks Need Their Own LOD',
        titleZh: '精模地标需要自己的分级策略',
        blocks: [
          {
            type: 'paragraph',
            text: 'The nine Shenzhen landmark roots come from a validated index carrying id, name, centre, radius, placement and viewing metadata. installLandmarks loads a near and a far GLB for each. GLTFLoader parses compressed embedded bytes, while a queue admits at most two active load jobs. Each near mesh can contain detail bands, so facade-level elements can also disappear below their useful projected size.',
            textZh:
              '深圳九座地标的根节点来自经过校验的索引，记录编号、名称、中心、半径、落位与观察参数。installLandmarks 为每座地标加载近、远两个 GLB。GLTFLoader 解析内嵌的压缩字节流，加载队列最多允许两个任务并行。近景网格还细分了细节层级，因此立面构件在投影尺寸不再有辨识度时也能停止显示。',
          },
          {
            type: 'paragraph',
            text: 'The update builds a frustum from the current camera, sorts visible landmark records by distance and estimates apparent pixel size using field of view, viewport height and the landmark bounding sphere. Thresholds select near or far geometry and adjust two detail bands. A single-landmark tower mode can force the full model, making these screen-space choices support both roaming and deliberate inspection.',
            textZh:
              '更新函数先从当前相机构建视锥，按距离排列可见地标，再根据视场角、视口高度与地标包围球估计投影像素尺寸。阈值决定使用近模还是远模，并调整两个细节带。独立地标观察模式可以强制使用完整模型，让自由漫游与刻意观察共享同一套屏幕空间规则。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/spring-clay.jpg`,
                alt: 'Clay render of the China Resources Headquarters landmark model',
                altZh: '中国华润大厦地标白模渲染',
                caption: 'Clay inspection tests the spring bamboo silhouette without facade colour.',
                captionZh: '白模观察排除立面颜色，重点检查春笋的整体轮廓。',
              },
              {
                type: 'image',
                src: `${DIR}/spring-materials.jpg`,
                alt: 'Facade material study of the China Resources Headquarters model',
                altZh: '中国华润大厦地标立面材质研究图',
                caption: 'Material treatment restores the characteristic glazing and fine facade structure.',
                captionZh: '材质处理恢复具有辨识度的幕墙与细密立面结构。',
              },
              {
                type: 'image',
                src: `${DIR}/spring-angles.jpg`,
                alt: 'Multiple viewing angles of the detailed landmark model',
                altZh: '精细地标模型的多角度观察图',
                caption: 'An authored model has to hold its identity beyond one promotional camera.',
                captionZh: '精细模型不能只在一个宣传机位成立，换角度仍需保持辨识度。',
              },
              {
                type: 'image',
                src: `${DIR}/spring-night.jpg`,
                alt: 'The landmark model with its night lighting treatment',
                altZh: '地标模型的夜景灯光效果',
                caption: 'Night facade roles are assigned to the authored meshes, not painted over the whole city.',
                captionZh: '夜景立面角色绑定在精模网格上，不是给全城统一换一张发光贴图。',
              },
            ],
          },
        ],
      },
      {
        title: 'Why the Division Matters',
        titleZh: '为什么要保留这种分工',
        blocks: [
          {
            type: 'paragraph',
            text: 'Putting every ordinary building into a GLB would create tens of thousands of independent objects and a difficult authoring burden. Asking every landmark to be procedural would lose the small cues that make a place recognizable. The split model lets each asset pay for the fidelity it needs while giving the viewer a consistent interface for visibility, materials and lighting.',
            textZh:
              '如果把每栋普通建筑都放进 GLB，就会产生数以万计的独立对象与沉重的制作负担；如果让所有地标都程序化生成，又会丢失场所辨识度依赖的细节。分开的资产模型让每种对象把成本花在真正需要的保真度上，同时让可见性、材质与灯光通过统一接口接入观察器。',
          },
          {
            type: 'metrics',
            items: [
              { label: '深圳精细地标', labelEn: 'Shenzhen landmarks', value: '9 座', valueEn: '9' },
              { label: '每座远近模型', labelEn: 'Models per landmark', value: '近 + 远 GLB', valueEn: 'Near + far GLB' },
              { label: '地标加载并发', labelEn: 'GLB loading concurrency', value: '不超过 2', valueEn: 'Up to 2' },
              { label: '单次新增细化瓦片', labelEn: 'New detailed tiles per update', value: '不超过 2', valueEn: 'Up to 2' },
            ],
          },
          {
            type: 'quote',
            text: 'LOD here is not one distance switch. It combines projected size, visibility, model parts and a bounded amount of new work per update.',
            textZh: '这里的 LOD 不是一次距离切换，而是把投影尺寸、可见性、模型部件和单次更新工作量放在一起考虑。',
          },
        ],
      },
    ],
    links: [
      ...projectLinks('src/landmark-models.js'),
      { href: `${PROJECT}/blob/main/src/building-city.js`, label: 'Source: src/building-city.js', labelZh: '对应源码：src/building-city.js' },
    ],
  },
  {
    id: 'city-sandbox-water-ecology-motion',
    title: 'Water, Vegetation and Motion: Giving the City a Pulse',
    titleZh: '水面、植被与动态：让城市拥有节奏',
    excerpt:
      'The city moves without becoming a fluid or traffic solver. This part examines graded ocean geometry, procedural wave normals, reused planar reflections, instanced trees and scripted birds or boats, with a recorded Nanshan tour to show the result.',
    excerptZh:
      '城市拥有动态，并不意味着必须出现流体或交通求解器。本文分析渐变海面网格、程序化波纹法线、复用的平面倒影、实例植被与预设飞鸟或船只动画，并通过南山实录展示这些模块合成的画面。',
    date: '2027-01',
    tags: ['GLSL', 'Water Rendering', 'Planar Reflection', 'InstancedMesh', 'Animation'],
    category: 'digital-twin',
    readTime: '10 min',
    status: 'published',
    cover: `${DIR}/nanshan-day.jpg`,
    sections: [
      {
        title: 'Water Starts with the Mesh and the Camera',
        titleZh: '水面先从网格与相机开始',
        blocks: [
          {
            type: 'paragraph',
            text: 'The ocean grid in water-motion.js is dense near the point of interest, then opens gradually towards the horizon. Its central spacing begins at four metres and its outer cells expand up to fourteen kilometres. Inland OSM water is handled differently: makeInlandMesh adaptively bisects long triangle edges while sharing midpoint coordinates. This keeps lagoons and banks geometrically legible and allows the shader to work at the scale the camera actually sees.',
            textZh:
              'water-motion.js 的海面网格在关注区域附近较密，朝远方逐渐扩展。中心间距从 4 米起步，最外层可以扩展到 14 公里。内陆 OSM 水域采用另一种处理：makeInlandMesh 对长边进行自适应二分，并让相邻边共享中点。这样既保留潟湖与岸线的几何，又让后续着色能够作用于相机真正看得见的尺度。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/water-motion.svg`,
              alt: 'Water and environmental motion pipeline showing a graded ocean grid, shared clock, filtered wave normals, reused reflection, instances and scripted birds or boats',
              altZh: '水面与环境动态管线：渐变海面网格、共享时钟、频率过滤波纹、倒影复用、实例植被与预设飞鸟或船只',
              caption:
                'The system combines geometry, shading and animation. It is not a fluid-dynamics, ecological or traffic simulation.',
              captionZh:
                '系统由几何、着色与动画共同构成，而不是流体动力学、生态或交通仿真。',
            },
          },
          {
            type: 'paragraph',
            text: 'The surface shader adds travelling gravity-wave groups, smaller wind ripples and frequency filtering. fwidth measures projected phase change so that ripples which would become subpixel noise recede into a smoother average. A common water clock drives the height field, slope and shoreline effects. These choices are aimed at readable water from district, bay and filmed viewpoints rather than solving the Navier-Stokes equations.',
            textZh:
              '水面着色器叠加行进的涌浪组、较小的风成涟漪与频率过滤。fwidth 测量屏幕上的相位变化，让即将进入亚像素尺度的波纹回到平滑平均，而不是变成闪烁噪声。同一水面时钟驱动高度场、坡度和岸线效果。这些选择服务于街区、湾区及电影镜头的可读性，而不是求解纳维尔斯托克斯方程。',
          },
        ],
      },
      {
        title: 'A Reflection Is a Reused Image of the City',
        titleZh: '倒影是城市图像的一次复用',
        blocks: [
          {
            type: 'paragraph',
            text: 'night-reflections.js searches a grid of downward view rays for unoccluded water. If water is visible, it mirrors a perspective camera about the locally measured water elevation and renders the scene into a reduced-resolution target. An oblique near plane clips the ground beneath the water, and shadows are temporarily disabled during that auxiliary render.',
            textZh:
              'night-reflections.js 在一组朝下的视线中寻找未被遮挡的水面。只要水面可见，就以局部测得的水面高度镜像透视相机，并将场景渲染到低分辨率目标。倾斜近平面裁掉水下地面，辅助渲染时还会暂时关闭阴影更新。',
          },
          {
            type: 'paragraph',
            text: 'The texture is not necessarily produced again on every frame. Camera movement, water visibility, landmark-model revision and night-light time decide whether a new image is needed. The target width is capped at 672 pixels, with a minimum of 192, and reused after resizing. In the surface shader, ripple slopes distort and soften the lookup before fresnel and distance attenuation bind that mirrored image to the water.',
            textZh:
              '这份纹理不需要每一帧都重新生成。相机运动、水面可见性、地标模型修订和夜间灯光时间共同决定是否补拍。目标宽度限制在最高 672 像素、最低 192 像素之间，尺寸变化时也复用同一目标。水面着色器随后用波纹坡度扭曲和柔化采样，再通过菲涅耳项与距离衰减将镜像融合到水面。',
          },
          { type: 'video', media: nanshanVideo },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/nanshan-day.jpg`,
              alt: 'Nanshan bay with textured moving water, a continuous shoreline and the city skyline',
              altZh: '南山湾区动态水面、连续岸线与城市天际线',
              caption:
                'The daylight bay shot makes the water grid, reflection treatment and city geometry visible together.',
              captionZh: '白天湾区镜头把水面网格、倒影处理与城市几何同时呈现出来。',
            },
          },
        ],
      },
      {
        title: 'Instancing and Scripted Motion Fill the Gaps',
        titleZh: '实例化与预设动画填满场景间隙',
        blocks: [
          {
            type: 'paragraph',
            text: 'Trees use InstancedMesh rather than individual draw calls. In Shenzhen the positions, heights, radii and colour indices are read from prepared arrays; the district and the Houhai area receive appropriately simpler crowns, with trunks and a second local level where needed. The repeated forms are intentionally economical, but per-instance transforms and colours keep them from becoming an identical row of symbols.',
            textZh:
              '树木使用 InstancedMesh，而不是每棵树一次绘制调用。深圳从预处理数组中读取位置、高度、半径与色彩索引，为远景街区和后海分别配置合适的树冠简化程度，也按需补充树干与局部第二层级。重复形体节省了工作量，而逐实例的位置变换和颜色让树木不会变成一排完全相同的符号。',
          },
          {
            type: 'bullets',
            items: [
              'Shenzhen includes birds following preset flight paths. They add motion and scale to the bay without introducing an ecological decision model.',
              'Shanghai has animated boats on the river, and Guangzhou includes egrets. Those capabilities belong to their specific scenes, not to a universal Shenzhen feature list.',
              'The road light trails at night illustrate traffic direction and rhythm. The repository does not contain vehicle agents, collision negotiation or an urban traffic-flow solver.',
              'There is no general pedestrian system or full weather simulator. Rain, crowds, hydrological drainage and route-level travel time remain outside the current scope.',
            ],
            itemsZh: [
              '深圳包含沿预设航迹飞行的鸟群，为湾区增加运动和尺度感，但不包含生态决策模型。',
              '上海有江面船只动画，广州有白鹭；这些属于各自城市的专属场景，不能写成深圳统一具备的功能。',
              '夜间道路光迹表达了交通方向与节奏。仓库没有车辆智能体、碰撞协商或城市交通流求解器。',
              '项目也没有通用行人系统或完整天气仿真；降雨、人群、水文排水和逐路线通行时间均不属于当前实现范围。',
            ],
          },
          {
            type: 'quote',
            text: 'The useful distinction is animation versus simulation. Water motion, birds and boats make a scene legible and alive; they do not claim to predict the real environment.',
            textZh: '需要分清的是动画与模拟。水波、飞鸟和船只会让场景鲜活且可读，但不等于预测真实环境。',
          },
        ],
      },
    ],
    links: [
      ...projectLinks('src/water-motion.js'),
      { href: `${PROJECT}/blob/main/src/night-reflections.js`, label: 'Source: src/night-reflections.js', labelZh: '对应源码：src/night-reflections.js' },
      { href: `${PROJECT}/blob/main/src/engine-scene.js`, label: 'Source: instanced vegetation in engine-scene.js', labelZh: '对应源码：engine-scene.js 的实例植被' },
    ],
  },
  {
    id: 'city-sandbox-lighting-reflections',
    title: 'Lighting Nanshan: Daylight, Reflections and a District Light Score',
    titleZh: '点亮南山：日光、倒影与分区灯光编排',
    excerpt:
      'Night mode changes the composition, not just the background colour. Follow the shared sky and exposure settings into the facade GLSL, landmark-specific lighting roles, planar reflections and a 48-second district light sequence.',
    excerptZh:
      '夜景改变的是完整画面，而不只是背景颜色。本文从共享天空与曝光设置进入立面 GLSL、地标专属灯光角色、平面倒影和一段 48 秒的分区灯光编排，解释南山日暮夜的视觉系统。',
    date: '2027-01',
    tags: ['Lighting', 'GLSL', 'Reflection', 'Emissive Materials', 'Night Rendering'],
    category: 'digital-twin',
    readTime: '10 min',
    status: 'published',
    cover: `${DIR}/nanshan-night-coral.jpg`,
    sections: [
      {
        title: 'Changing the Light Model as One Composition',
        titleZh: '把灯光当作完整构图切换',
        blocks: [
          {
            type: 'paragraph',
            text: 'main.js gives day, dusk and night different scene backgrounds, hemisphere and directional-light colours, intensities, key-light positions and tone-mapping exposures. The fog follows the background so that distant terrain stays inside the same atmosphere. The scene update also adjusts its own theme and the sky module, which keeps model, sky and water from feeling like unrelated layers.',
            textZh:
              'main.js 为日景、暮色和夜景分别设置背景色、半球光与方向光颜色、光源强度、主光位置和色调映射曝光。雾色跟随背景变化，让远方地形处于一致的氛围中。场景更新还会改变自身主题与天空模块，使模型、天空和水面看起来不像彼此无关的图层。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/nanshan-day.jpg`,
                alt: 'Nanshan bay in daylight with readable architecture and surface texture',
                altZh: '日光下的南山湾区，建筑与表面纹理清晰可读',
                caption: 'Daylight emphasizes geography, materials and the shape of the shoreline.',
                captionZh: '日光强调地理结构、材料与岸线形态。',
              },
              {
                type: 'image',
                src: `${DIR}/nanshan-dusk.jpg`,
                alt: 'The Nanshan China Resources Headquarters and bay at dusk',
                altZh: '暮色中的南山中国华润大厦与湾区',
                caption: 'Warm directional light, a cooler sky and residual texture separate dusk from night.',
                captionZh: '暖色方向光、偏冷的天空与仍在的材质细节，把暮色与黑夜区分开。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Reflection connects these lighting states to the bay. In daylight the reflected city sits below a relatively fixed sky while the water normals move. At night the low-resolution mirror is refreshed as the scene changes, but the same visibility, revision and timing cache limits redundant work. The reflected image is distorted by the procedural surface normal instead of becoming a rigid upside-down photograph.',
            textZh:
              '倒影把不同光照状态与湾区连接起来。白天，城市倒映在相对固定的天空下，水面法线负责运动；夜间，低分辨率镜像随着场景变化按需更新，但原有的可见性、模型修订和时间缓存仍能限制重复渲染。程序化的水面法线扭曲倒影，使它不会变成僵硬的倒置照片。',
          },
        ],
      },
      {
        title: 'The District Is Lit by a Time Score',
        titleZh: '用时间谱点亮一个城区',
        blocks: [
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/night-score.svg`,
              alt: 'Night rendering pipeline from theme and a 48-second score through district facade lighting, landmark roles and planar reflection',
              altZh: '夜景渲染管线：从主题和 48 秒编排，经分区立面照明、地标角色到平面倒影',
              caption:
                'The score coordinates the skyline, distinctive landmark structures and the reflection, instead of applying one uniform emissive layer.',
              captionZh:
                '时间编排协调天际线、地标结构与倒影，而不是给整个城市套一层均匀发光效果。',
            },
          },
          {
            type: 'paragraph',
            text: 'createLandmarkLighting binds a material-level onBeforeCompile extension to the authored landmarks. The extension tracks object-local position, per-landmark identity and surface role, then adds computed radiance to the emissive term. In particular, the China Resources tower receives upward wavefronts, Tencent’s linked bridges receive chasing relays, and the stadium receives opposing packets through its lattice. Material classification distinguishes glass, metal, stone, landscape and other roles so that every surface does not glow in the same way.',
            textZh:
              'createLandmarkLighting 为精模材质绑定 onBeforeCompile 扩展。扩展跟踪物体局部坐标、地标身份和表面角色，再把计算得到的辐射量加入自发光项。春笋塔身会出现向上推进的波前，腾讯滨海大厦的连桥有追逐接力，体育场的网格则有相向光包。材质分类区分玻璃、金属、石材、景观与其它角色，因此每种表面不会以相同方式发亮。',
          },
          {
            type: 'paragraph',
            text: 'The clock wraps every 48 seconds. The illumination of fitted GLBs is complemented by facade treatments for ordinary buildings, district-colour movement and road light trails. Meanwhile the frame loop updates show time, reflection and water at a common time base. Selecting an explicit night introduction also lets the interface coordinate camera choice and theme rather than treat them as unrelated controls.',
            textZh:
              '灯光时钟以 48 秒为一个周期。精模灯光之外还有普通建筑立面、街区颜色运动与道路光迹。渲染循环则用统一时基更新灯光、倒影和水面。选择明确的夜景介绍时，界面也能协调相机与主题，而不会把两者当作互不相关的开关。',
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'image',
                src: `${DIR}/nanshan-night-start.jpg`,
                alt: 'Night skyline with cool architectural lighting at the start of the light sequence',
                altZh: '灯光编排起始阶段，冷色建筑灯光下的南山夜景',
                caption: 'The opening establishes a cool, legible architectural field.',
                captionZh: '开场建立一片冷色且轮廓清晰的建筑光场。',
              },
              {
                type: 'image',
                src: `${DIR}/nanshan-night-coral.jpg`,
                alt: 'Coral light travelling through the tower and detailed skyline',
                altZh: '珊瑚色灯光沿塔身与精细天际线运动',
                caption: 'A coral phase brings the detailed tower geometry forward.',
                captionZh: '珊瑚色阶段让精细塔身成为视觉中心。',
              },
              {
                type: 'image',
                src: `${DIR}/nanshan-night-copper.jpg`,
                alt: 'Copper and gold light across the Nanshan bay skyline',
                altZh: '铜金色灯光铺满南山湾区天际线',
                caption: 'The copper phase links individual towers into a district-scale composition.',
                captionZh: '铜金色阶段把独立塔楼连成城区尺度的整体构图。',
              },
            ],
          },
        ],
      },
      {
        title: 'Avoiding the Flat-Neon Failure Mode',
        titleZh: '避免整城变成一片平面霓虹',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Arc position and wall orientation modulate ordinary-building windows, so brightness still respects where the facade is.',
              'Large authored structures receive different routes according to their actual geometry: tube ascent, bridge relay or lattice traversal.',
              'Reflection, fog and the night environment sit below the district effects, preserving skyline contrast and depth.',
              'Light trails follow stored ribbons and routing; they are not individual cars with origin, destination, steering or collision avoidance.',
            ],
            itemsZh: [
              '弧形位置与墙面朝向会调制普通建筑窗格，亮度仍然顾及立面的空间位置。',
              '大型精模按实际几何使用不同路径：管状塔身向上、连桥接力或格栅穿行。',
              '倒影、雾与夜间环境处于街区灯光效果之下，保留天际线对比度与纵深。',
              '光迹沿预先存储的光带与路线发光，并不对应拥有起点、终点、转向或避碰逻辑的独立车辆。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The rendered result is a choreographed city portrait. It is not measured lighting from physical street fixtures, a daylight simulator or a photometric model. Recognizing that distinction makes the craft visible: the goal is an intelligible geographic composition with changing colour and movement, implemented through reusable materials, camera-aware reflection and a controlled time score.',
            textZh:
              '这是一幅经过编排的城市肖像，不是道路灯具的实测配光、日光轨迹仿真或以物理照度为单位的模型。分清这一点，才能看见其中的图形工程：它通过可复用材质、相机感知倒影与受控时间谱，形成变化易读的城市空间。',
          },
        ],
      },
    ],
    links: [
      ...projectLinks('src/night-show.js'),
      { href: `${PROJECT}/blob/main/src/night-reflections.js`, label: 'Source: src/night-reflections.js', labelZh: '对应源码：src/night-reflections.js' },
      { href: `${PROJECT}/blob/main/src/main.js`, label: 'Source: day, dusk and night in main.js', labelZh: '对应源码：main.js 的日暮夜主题' },
    ],
  },
  {
    id: 'city-sandbox-navigation-performance-capture',
    title: 'Navigation, Rendering Budgets and a Repeatable City Film',
    titleZh: '漫游、渲染预算与可复现的城市影片',
    excerpt:
      'The last part follows a pointer gesture through OrbitControls and ground navigation, the thirteen-stop tour and measurement tools, then into on-demand drawing, bounded detail work and the single-file package. Finally, render-video.js turns explicit poses and time into a deterministic MP4.',
    excerptZh:
      '系列最后一篇从指针操作进入 OrbitControls 与地面导航，经过十三站导览与测距工具，再看按需绘制、受限细化开销和单文件打包。最后通过 render-video.js，把明确的相机参数和时间控制变成可复现的 MP4。',
    date: '2027-01',
    tags: ['OrbitControls', 'Rendering Performance', 'Offline HTML', 'Video Capture', 'WebGL'],
    category: 'digital-twin',
    readTime: '11 min',
    status: 'published',
    cover: `${DIR}/render-capture.svg`,
    sections: [
      {
        title: 'Interaction Works in More Than One Camera Space',
        titleZh: '交互发生在不止一个相机空间中',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Shenzhen viewer has district, Houhai and isolated-tower modes. A smooth flight interpolates camera target, logarithmic distance and viewing angles, with reduced-motion handling for instant changes. The thirteen-stop tour extends that machinery to named sites rather than declaring a follow spot every frame. Selecting a landmark can hide other landmark roots and load its detailed model deliberately.',
            textZh:
              '深圳观察器拥有街区、后海和独立地标三种模式。平滑飞行分别插值相机目标、对数距离与观察角度，并在用户要求减少动态时直接落位。十三站导览把同一套飞行机制延伸到有名称的地点，而不是每帧重新指定一个观察点。选择某个地标时，可以隐藏其它地标根节点并有目的地加载其精细模型。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/render-capture.svg`,
              alt: 'Pipeline from guided navigation and scene inspection through on-demand rendering and explicit capture controls to deterministic image frames and ffmpeg output',
              altZh: '从导览交互、场景观察，经按需渲染和明确录制参数，到确定性图像帧及 ffmpeg 输出的流程',
              caption:
                'Interactive navigation and offline capture share the scene, but their clocks are different. Capture quality does not imply runtime frame rate.',
              captionZh:
                '实时交互与离线录制共用场景，但使用不同时间控制。录制质量不代表实时帧率。',
            },
          },
          {
            type: 'paragraph',
            text: 'OrbitControls retains pointer capture, orbit, wheel and multi-touch tracking. groundNavigation adds a separate pan mode which raycasts to the terrain only on pointer-down, blends screen-plane and terrain-plane motion, and enforces a minimum eye height from the shared height field. In this way the user can grab the ground to move across it without the camera sinking into a hillside.',
            textZh:
              'OrbitControls 继续负责指针捕获、环视、滚轮和多指追踪。groundNavigation 另外提供平移模式：仅在按下时向地形投射射线，把屏幕平面与地形平面上的运动混合，再用共享高度场限制最低视点。用户可以像抓住地面一样移动，而相机不会因此陷入山坡。',
          },
          {
            type: 'bullets',
            items: [
              'Thirteen guide stops select real place records and reuse the camera’s fly transition.',
              'Two-point measurement computes ground intersections and a live scale indicator. Tower inspection disables measurement to avoid changing the inspection context.',
              'The clay switch keeps geometry fixed while changing material appearance, allowing form to be inspected independently of texture or facade colour.',
              'Single-pointer gestures coexist with pinch and multi-touch handling; label drags can be handed back to the canvas without breaking the underlying button action.',
            ],
            itemsZh: [
              '十三个导览站点选择真实地点记录，复用相机飞行过渡。',
              '两点测距通过地面交点得到距离，并配有实时比例尺。地标观察时禁用测距，避免改变观察上下文。',
              '白模切换不改变几何，只改变材质外观，让形态可以独立于纹理和立面颜色检查。',
              '单指手势与双指缩放、多指追踪并存；从一个标签开始的拖拽可以交还画布，同时保留标签本身的按钮语义。',
            ],
          },
        ],
      },
      {
        title: 'Drawing Is a Decision, Not an Endless Default',
        titleZh: '绘制是一项决策，而不是无休止的默认循环',
        blocks: [
          {
            type: 'paragraph',
            text: 'invalidate schedules a requestAnimationFrame only when the viewer needs to draw. frame returns early if it is disposed, the document is hidden or the Shenzhen scene is not selected. Camera transition and automatic orbit can request further frames. Continuous animation is limited to an active presentation when the night score is running or relevant water and birds are visible. This is more deliberate than drawing every hidden city on every display refresh.',
            textZh:
              'invalidate 只在观察器真正需要绘制时安排 requestAnimationFrame。如果实例已经销毁、页面处于隐藏状态或当前不是深圳场景，frame 就直接返回。相机过渡和自动环视可以继续请求后续绘制；持续动画则只在使用中的演示、夜间灯光编排或相关水面和飞鸟可见时进行。这比让每一个隐藏城市都在每次屏幕刷新中绘制更克制。',
          },
          {
            type: 'bullets',
            items: [
              'Renderer pixel ratio is capped at 2, avoiding unbounded fragment cost on very dense displays.',
              'Building detail creation is limited to two new tiles per update; GLB models use at most two simultaneous loading jobs.',
              'Landmark visibility, projected pixel size and detail bands choose what actually needs to be drawn.',
              'Reflections reuse a target capped at 672 pixels wide and can keep the previous texture when the relevant scene state is unchanged.',
              'The viewer requests a redraw when city visibility changes, so a hidden city does not continue to demand rendering just because another one is active.',
            ],
            itemsZh: [
              '渲染器像素比上限为 2，避免高密度屏幕上的片元开销无限扩张。',
              '建筑细化每次更新最多新建两个瓦片，GLB 模型最多两个同时加载。',
              '地标可见性、投影像素尺寸和细节分级共同决定哪些内容值得绘制。',
              '倒影复用最高 672 像素宽的渲染目标，相关场景状态不变时可以继续使用上一张纹理。',
              '城市切换时也会请求重绘，避免隐藏的城市因另一个场景在运行而继续产生绘制需求。',
            ],
          },
          {
            type: 'paragraph',
            text: 'These mechanisms establish a rendering budget, not a universal frame-rate guarantee. Without timing a defined device and camera path, there is no justified claim of a permanent 60 FPS. A useful performance evaluation should record the hardware, scene, viewport, pixel ratio and camera route before interpreting the result.',
            textZh:
              '这些机制构成的是渲染预算，而不是全设备通行的帧率保证。在没有明确设备与相机路径的计时结果时，不能宣称始终达到 60 FPS。有意义的性能评估应当先记录硬件、场景、视口、像素比和相机路线，再解释测量结果。',
          },
        ],
      },
      {
        title: 'The Offline Package Is a Scene Archive',
        titleZh: '离线包是一份场景档案',
        blocks: [
          {
            type: 'paragraph',
            text: 'scripts/build.cjs validates unique landmark IDs, placement elevations, material-label payloads and the GLB container structure before bundling. It gzips geometry and other data into base64 script payloads, embeds authored reference images, bundles city-specific code with esbuild and writes a single HTML through a temporary file followed by a rename. A Three.js licence is included in the package. The runtime knows how to decode those document fragments without a server or a model URL.',
            textZh:
              'scripts/build.cjs 在打包前校验唯一地标编号、落位标高、材质标记载荷与 GLB 容器结构。它把几何和其它数据 gzip 后写成 base64 脚本载荷，内嵌制作参考图，用 esbuild 打包城市专属代码，再经临时文件与重命名生成单个 HTML。Three.js 的许可也随包保留。运行时直接解读这些文档片段，不需要服务器或远程模型链接。',
          },
          {
            type: 'metrics',
            items: [
              { label: '渲染像素比', labelEn: 'Renderer pixel ratio', value: '≤ 2', valueEn: '≤ 2' },
              { label: '地标加载并发', labelEn: 'Landmark load concurrency', value: '≤ 2', valueEn: '≤ 2' },
              { label: '单次近景细化', labelEn: 'Detailed tiles per update', value: '≤ 2', valueEn: '≤ 2' },
              { label: '倒影目标宽度', labelEn: 'Reflection target width', value: '192–672 px', valueEn: '192–672 px' },
            ],
          },
          {
            type: 'paragraph',
            text: 'That packaging choice is especially useful for a large geographic scene. It does not make the payload small, and it does not remove the browser’s WebGL capability requirement. It does remove network setup from playback and lets the entire authored scene travel as one inspectable artifact, with its sources and notices attached.',
            textZh:
              '这样的打包选择特别适合大型地理场景。它不会让载荷天然变小，也不消除浏览器对 WebGL 的能力要求，但确实把网络配置从播放环节中移除，让完整制作的场景连同源码说明与署名，作为一个可以检查的制品一起交付。',
          },
        ],
      },
      {
        title: 'A Film Uses Explicit Pose and Time',
        titleZh: '影片来自明确的相机和时间参数',
        blocks: [
          {
            type: 'paragraph',
            text: 'capture/render-video.js defines seven shots for Shenzhen Nanshan. Each supplies a starting and ending camera pose, a theme and a light-score interval. The renderer warms each path before capture so that streamed detail and GLB models have time to arrive. It then interpolates position, orientation, field of view and lighting, advances an explicit clock and saves actual canvas frames. Headless Chrome supplies the images and an ffmpeg pipe encodes the result as H.264.',
            textZh:
              'capture/render-video.js 为深圳南山定义了七个镜头。每个镜头提供起止相机参数、主题以及灯光时谱区间。正式捕获前先让镜头路径预热，使本地细化与 GLB 有时间加载。随后逐帧插值位置、朝向、视场角与灯光，推进显式时钟并保存真实画布帧；无头 Chrome 提供图像，ffmpeg 管道将其编码为 H.264。',
          },
          {
            type: 'metrics',
            items: [
              { label: '原始导览分镜', labelEn: 'Shots in the original tour', value: '7 个', valueEn: '7' },
              { label: '原始录制时长', labelEn: 'Original capture length', value: '62 秒', valueEn: '62 s' },
              { label: '录制帧序列', labelEn: 'Capture frames', value: '1488 帧', valueEn: '1488' },
              { label: '输出采样', labelEn: 'Sampling rate', value: '24 FPS', valueEn: '24 FPS' },
            ],
          },
          {
            type: 'paragraph',
            text: 'The master records 1920 by 1080 drawing buffers into a 4K image sequence, which is then converted to 1080p. The website uses compressed 16:9 and 4:3 derivatives of that recording. Its last shot contains an obstructed low-water view and an unsuitable closing composition, so the homepage tour keeps useful earlier shots rather than presenting that defect as finished material. The 24 FPS export rate is a sampling property of the film, not a measurement of the interactive renderer’s frame rate.',
            textZh:
              '母版把 1920×1080 绘制缓冲记录为 4K 图像序列，再转成 1080p。网站使用由这份录制压成的 16:9 与 4:3 版本。原片最后一个镜头存在贴近水面的遮挡与不适合作为收束的构图，因此主页导览保留前面有效的镜头，不把这段缺陷当成完成素材。24 FPS 是影片的采样参数，不是交互渲染器的帧率测量。',
          },
          {
            type: 'quote',
            text: 'A repeatable render controls pose, scene time and capture order. An interactive frame loop responds to the viewer, the device and visibility. Sharing the scene does not make those two clocks equivalent.',
            textZh:
              '可复现录制控制相机、场景时间与捕获顺序；交互渲染则响应用户、设备与可见性。共用同一个场景，并不意味着两种时基是等价的。',
          },
          {
            type: 'paragraph',
            text: 'The resulting architecture can be evaluated at several levels: geography gives the scene shape, assets decide what can be shown, animation decides how it changes, and rendering and packaging determine whether it travels well. For World Simulation experiments, that is a practical starting point. Subsequent work would need to declare new data contracts and agent behaviours rather than silently relabelling visual animation as intelligence.',
            textZh:
              '这套架构可以从多个层次检验：地理数据决定形态，资产决定能展示什么，动画决定如何变化，渲染与打包决定能否顺畅交付。对 World Simulation 的后续实验而言，这是一个实用的起点。要加入真正的智能体，需要明确新的数据契约与行为模型，而不能把视觉动画悄悄改名为智能。',
          },
        ],
      },
    ],
    links: [
      ...projectLinks('capture/render-video.js'),
      { href: `${PROJECT}/blob/main/src/map-navigation.js`, label: 'Source: src/map-navigation.js', labelZh: '对应源码：src/map-navigation.js' },
      { href: `${PROJECT}/blob/main/scripts/build.cjs`, label: 'Source: scripts/build.cjs', labelZh: '对应源码：scripts/build.cjs' },
      { href: `${PROJECT}/releases/tag/v1.0.0`, label: 'Offline release and project notices', labelZh: '离线发行包与项目说明' },
    ],
  },
]

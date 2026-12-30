import type { BlogPost } from './blog'

//
// 「艺术、代码与教育 / Art, Code & Education」系列（10 篇）
// 素材来源：D:\Code\AIforEducation（九个研究项目、Portal 门户与共享文档）
// 图片目录：public/uploads/blog/ai-for-education/
// 界面截图取自本地运行，示意图为本系列自绘 SVG。
//

const DIR = '/uploads/blog/ai-for-education'

export const aiForEducationPosts: BlogPost[] = [
  {
    id: 'art-code-education-overview',
    title: 'Art, Code and Education: A Lab Tour',
    titleZh: '艺术、代码与教育：一次实验室全景导览',
    excerpt:
      'A monorepo with nine research projects and a portal, all circling one loop: generate art with algorithms, read the painting process, and turn both into teaching systems. This overview maps the groups, the papers and the honest state of each prototype.',
    excerptZh:
      '一个包含九个研究项目与一个门户的 monorepo，围绕同一条回路展开：用算法生成艺术、读懂绘画过程，再把这些方法变成教学系统。这篇总览先画出四组项目、论文线索，以及每个原型当前的真实状态。',
    date: '2026-12',
    tags: ['AI for Art', 'AI for Education', 'Research Lab', 'Overview'],
    category: 'ai-for-art',
    readTime: '10 min',
    status: 'published',
    cover: `${DIR}/portal-home.jpg`,
    sections: [
      {
        title: 'Why These Projects Sit Together',
        titleZh: '这些项目为什么放在一起',
        blocks: [
          {
            type: 'paragraph',
            text: 'AIforEducation is a research monorepo with nine independent projects plus the Artilus portal that introduces them. The projects are not one product suite. They are four ways of working on the same question: what can computation do at each stage of an art or learning practice? Some projects generate new images and motion, one studies the making process itself, three turn content into interactive classrooms, and two provide the shared platform layer.',
            textZh:
              'AIforEducation 是一个研究型 monorepo，包含九个独立子项目，外加负责介绍全部作品的 Artilus 门户。它们不是一个产品套件，而是围绕同一个问题的四种工作方式：计算能在艺术与学习过程的每个环节做什么？有的项目生成图像与动态，有的研究创作过程本身，有的把内容变成可交互的课堂，还有两个承担共享平台层。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/lab-map.svg`,
              alt: 'Map of the lab: Generate, Embody Process, Teach and Platform groups, with shared assets and research output',
              altZh: '实验室地图：生成、过程理解、教学与平台四组项目，以及共享资产与研究产出',
              caption: 'Four working groups, one shared asset folder and a short list of research outputs.',
              captionZh: '四组工作线、一份共享资产目录，以及一份并不算长的研究产出清单。',
            },
          },
          {
            type: 'metrics',
            items: [
              { label: '研究项目', labelEn: 'Research projects', value: '9 个', valueEn: '9' },
              { label: '门户', labelEn: 'Portal', value: '1 个', valueEn: '1' },
              { label: '共享名画', labelEn: 'Shared paintings', value: '18 幅', valueEn: '18' },
              { label: '论文草稿', labelEn: 'Paper drafts', value: '4 份', valueEn: '4' },
            ],
          },
          {
            type: 'quote',
            text: 'The through-line is not a single model. It is a pipeline: parse a creative artifact, represent it explicitly, let a person edit that representation, and turn the edit into a lesson.',
            textZh: '贯穿这些项目的不是某一个模型，而是一条流水线：解析创作物，显式表示它，允许人直接编辑这个表示，再把编辑过程变成一节可讲的课。',
          },
        ],
      },
      {
        title: 'Four Groups, One Map',
        titleZh: '四条工作线，一张地图',
        blocks: [
          {
            type: 'bullets',
            items: [
              'Generate: DotArtKit turns photos into eight styles of dot art; OilPaintingStudio animates paintings with a screenplay pipeline and a 3D scene pipeline; OilPaintingPlatform combines oil painting teaching with six image providers; AIforChinesePatterns represents traditional motifs with elliptic Fourier descriptors.',
              'Embody process: GestureCoach tracks hands while people paint, compares them with artist references and returns concrete correction advice instead of a score for the final picture.',
              'Teach: ArtRealm3D turns masterpieces into procedural 3D layers with a chapter tour and quiz; HistorySandbox lets students intervene in historical scenarios through a world model; TechLearnStudio compiles technical docs into interactive hyperframes.',
              'Platform: Artilus is the front door, a 3D museum and working studio; AlgoHub is an agent platform that observes host software and takes over algorithm tasks the UI does not cover.',
            ],
            itemsZh: [
              '生成：DotArtKit 把照片变成八种波点艺术；OilPaintingStudio 用剧本管线和三维场景管线让油画动起来；OilPaintingPlatform 把油画教学与六个图像模型放在同一个网站；AIforChinesePatterns 用椭圆傅里叶描述子表达传统纹样。',
              '理解过程：GestureCoach 在绘画时追踪手部动作，与艺术家参考比较，给出可执行的纠正建议，而不是只给最终画作打分。',
              '教学：ArtRealm3D 把名画拆成程序化三维画层，配章节导览与测验；HistorySandbox 让学生通过世界模型干预历史剧本；TechLearnStudio 把技术文档编译成可交互的超帧课件。',
              '平台：Artilus 是对外的入口、三维美术馆与创作工坊；AlgoHub 是观测宿主软件并接管界面未覆盖算法任务的智能体中台。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The engineering habit across the repo is consistent. Heavy dependencies such as YOLO, ComfyUI, LLMs, MediaPipe and GPUs all have deterministic mock or rule-based fallbacks, so tests and demos can run without a key or a GPU. The cost is that some paths are prototypes by design, and the documentation says so instead of hiding it.',
            textZh:
              '整个仓库的工程习惯很一致：YOLO、ComfyUI、LLM、MediaPipe 与 GPU 这类重依赖都配有确定性的 mock 或规则回退，没有 Key、没有显卡也能跑测试与演示。代价是部分路径本身就是原型，文档会直接写明这一点，而不是藏起来。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/dotart-cover.jpg`,
                alt: 'Depth-aware Kusama style polka dot rendering of a pumpkin in black and red',
                altZh: '黑红配色的深度感知草间弥生风格波点南瓜',
                caption: 'DotArtKit: a monocular depth map drives dot radius, so near surfaces get large dots and the distance dissolves into specks.',
                captionZh: 'DotArtKit：单目深度图直接决定波点半径，近处是大点，远处化成细小的点。',
              },
              {
                type: 'image',
                src: `${DIR}/oilpaint-demo-poster.jpg`,
                alt: 'Animated Starry Night world with a 3D village, cypress and swirling sky',
                altZh: '动起来的星月夜世界：三维村庄、丝柏与旋转的夜空',
                caption: 'OilPaintingStudio: a still painting becomes a small 3D world with controllable camera and scene relations.',
                captionZh: 'OilPaintingStudio：一幅静止油画变成一个可以控制镜头与空间关系的小型三维世界。',
              },
              {
                type: 'image',
                src: `${DIR}/pattern-cover.png`,
                alt: 'A generated rosette pattern with symmetric petals and dots',
                altZh: '由对称花瓣与圆点组成的程序化团花纹样',
                caption: 'AIforChinesePatterns: motifs are Fourier curves, and a pattern is a list of placements in a small JSON spec.',
                captionZh: 'AIforChinesePatterns：母题是傅里叶曲线，纹样则是一份小型 JSON 里的摆放列表。',
              },
              {
                type: 'image',
                src: `${DIR}/gesture-cover.jpg`,
                alt: 'Procedural oil landscape painted by the Krita demo plugin',
                altZh: 'Krita 演示插件程序化绘制的油画风景',
                caption: 'GestureCoach connects hand tracking and process diagnosis to a Krita plugin; this landscape is the plugin demo canvas.',
                captionZh: 'GestureCoach 把手部追踪与过程诊断接到 Krita 插件上，这幅风景就是插件的演示画布。',
              },
            ],
          },
        ],
      },
      {
        title: 'What It Looks Like Running',
        titleZh: '实际跑起来的样子',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Artilus portal ties the projects into a dark museum interface with four languages and light and dark themes. It serves the museum scene, a close-looking scan exhibit, a remix studio, a small market with sandbox payments and live labs for DotArtKit and image-to-video. Every project has a page and a demo, and missing media hides its card instead of breaking the page.',
            textZh:
              'Artilus 门户把这些项目收进一套深色美术馆界面，支持四种语言与明暗主题。它提供三维展厅、高清扫描观察展、创变工坊、带沙盒支付的展位交易，以及 DotArtKit 与图生视频实验台。每个项目都有介绍页与演示，素材缺失时卡片自动隐藏，不会让整页报错。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/portal-projects.jpg`,
              alt: 'Artilus exhibition catalog showing nine project cards and category filters',
              altZh: 'Artilus 展品目录，展示九张项目卡片与类别筛选',
              caption: 'The portal catalog: nine projects across art creation, teaching and platform.',
              captionZh: '门户的展品目录：九个项目分布在艺术创作、教学与平台三类。',
            },
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/artrealm-cover.jpg`,
                alt: 'ArtRealm3D tour scene of the Starry Night with layered 3D parallax',
                altZh: 'ArtRealm3D 的星月夜导览场景，多层三维视差',
                caption: 'ArtRealm3D: procedural layers, a six-chapter camera and a backend-graded quiz.',
                captionZh: 'ArtRealm3D：程序化画层、六章镜头叙事与后端判分的测验。',
              },
              {
                type: 'image',
                src: `${DIR}/history-cover.jpg`,
                alt: 'HistorySandbox Chibi battle scenario on a low-poly 3D sandbox map',
                altZh: 'HistorySandbox 的赤壁之战三维低多边形沙盘',
                caption: 'HistorySandbox: a low-poly sandbox for four scenarios, with narration and intervention.',
                captionZh: 'HistorySandbox：四个历史剧本的低多边形沙盘，配讲解与交互干预。',
              },
              {
                type: 'image',
                src: `${DIR}/oilplat-create.jpg`,
                alt: 'OilPaintingPlatform create page with prompt input, style selector and model settings',
                altZh: 'OilPaintingPlatform 创作页：提示词输入、风格选择与模型设置',
                caption: 'OilPaintingPlatform: prompt input, twelve styles and six image providers behind one form.',
                captionZh: 'OilPaintingPlatform：一个表单背后是十二种风格与六个图像提供方。',
              },
              {
                type: 'image',
                src: `${DIR}/techlearn-library.jpg`,
                alt: 'TechLearnStudio course library showing fourteen generated courses',
                altZh: 'TechLearnStudio 课程库，展示十四门自动生成的课程',
                caption: 'TechLearnStudio: a local scheduler run published fourteen courses from seven sources.',
                captionZh: 'TechLearnStudio：本地跑一轮调度器，从七个内容源发布了十四门课程。',
              },
            ],
          },
        ],
      },
      {
        title: 'From Projects to Papers',
        titleZh: '从项目到论文',
        blocks: [
          {
            type: 'paragraph',
            text: 'The lab keeps its research claims checked against code and documentation. None of the items below is reported as accepted, and the drafts still mark what is pending.',
            textZh: '实验室把研究声明与代码、文档对齐。下面几项都不宣称已经录用，草稿里仍标明哪些数据还在等待。',
          },
          {
            type: 'bullets',
            items: [
              'Depth-as-Radius: an IJCAI Arts track draft for Kusama-style polka dot generation from monocular vision and Voronoi stippling. Its pipeline is implemented in DotArtKit, including the learned DepthRadiusNet. Submission status is a draft in the repo.',
              'Canvas3D-v2: an IJCAI 2027 draft with seven modules for scene-graph-grounded, viewpoint-controllable painting animation. The repo contains the 18-page draft and a real-painting study with verification artifacts.',
              'InkFlow: an early framework draft on dual-conditioned video diffusion for Chinese ink-wash painting. The method is not implemented yet.',
              'GestureCoach: an IJCAI 2027 draft at roughly 80 percent. The prototype runs on synthetic data, while artist recordings, IRB approval and the user study remain the critical path.',
            ],
            itemsZh: [
              'Depth-as-Radius：IJCAI Arts track 方向的草稿，讨论如何从单目视觉与 Voronoi 点绘生成草间弥生风格波点。对应管线已在 DotArtKit 实现，包括可学习的 DepthRadiusNet；仓库中它的状态是草稿。',
              'Canvas3D-v2：IJCAI 2027 草稿，包含七个模块，研究以三维场景图为基础、视角可控的油画动态视频。仓库里有 18 页的论文稿，以及一份带验证产物的真实油画研究记录。',
              'InkFlow：关于双条件视频扩散生成中国水墨的早期框架稿，方法尚未实现。',
              'GestureCoach：IJCAI 2027 草稿，进度约 80%。原型能在合成数据上运行，真实画家录制、IRB 审批与用户研究仍是关键路径。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The documentation also records test suites as reported by each subproject: 177 for DotArtKit, 85 for OilPaintingStudio, 21 for OilPaintingPlatform, 22 for ArtRealm3D, 27 for HistorySandbox, 64 for TechLearnStudio, 332 for GestureCoach, 39 for Portal and 91 for AlgoHub in their latest changelog. These are repo-reported numbers, not a claim that every subsystem is production ready.',
            textZh:
              '文档还记录了各子项目自行报告的单测数量：DotArtKit 177 项、OilPaintingStudio 85 项、OilPaintingPlatform 21 项、ArtRealm3D 22 项、HistorySandbox 27 项、TechLearnStudio 64 项、GestureCoach 332 项、Portal 39 项、AlgoHub 91 项，均见各自最新变更记录。这些是仓库自报数据，并不代表每个子系统都已达到生产可用状态。',
          },
        ],
      },
      {
        title: 'How to Read This Series',
        titleZh: '这一系列怎么读',
        blocks: [
          {
            type: 'paragraph',
            text: 'The next nine posts follow the map. Each one takes a project, states the problem it addresses, walks through its pipeline with a diagram, shows real output, and ends with what works and what is still a prototype. Diagrams in English stay the same in both languages; screenshots come from local runs of the projects themselves.',
            textZh:
              '接下来九篇按这张地图展开。每篇聚焦一个项目：先说它解决什么问题，再用示意图拆解管线，展示真实产物，最后写明哪些已经能跑、哪些仍是原型。英文示意图在两种语言下保持一致；界面截图都来自各项目的本地运行。',
          },
          {
            type: 'bullets',
            items: [
              '1. DotArtKit: eight stipple languages, the depth-aware Kusama mode, and a small learned radius network.',
              '2. OilPaintingStudio: two animation pipelines, the Canvas3D scene graph and the tricks that make a still painting move.',
              '3. OilPaintingPlatform: prompt assembly, six image providers and a compact teaching site.',
              '4. AIforChinesePatterns: elliptic Fourier descriptors for motifs, PatternSpec and where the planned diffusion stage would enter.',
              '5. ArtRealm3D: procedural layers, chapter camera and a quiz loop with no answer leak.',
              '6. HistorySandbox: historical scenarios with a narrator and an interactive world model.',
              '7. TechLearnStudio: hyperframes, SVG animations and three decoupled modules.',
              '8. GestureCoach: hand tracking, improved DTW, four-axis diagnosis and Krita-side gesture commands.',
              '9. Artilus and AlgoHub: the portal and agent platform that bind the lab together.',
            ],
            itemsZh: [
              '1. DotArtKit：八种波点语言、深度感知草间弥生模式，以及一个小型可学习半径网络。',
              '2. OilPaintingStudio：两条动态化管线、Canvas3D 场景图，以及让静止油画动起来的关键技巧。',
              '3. OilPaintingPlatform：提示词装配、六个图像提供方与一个轻量教学网站。',
              '4. AIforChinesePatterns：用椭圆傅里叶描述子表示母题、PatternSpec，以及规划中的扩散阶段会在哪里接入。',
              '5. ArtRealm3D：程序化画层、章节镜头与不泄露答案的测验闭环。',
              '6. HistorySandbox：带讲解员与交互世界模型的历史沙盘。',
              '7. TechLearnStudio：超帧课件、SVG 动画与三个解耦模块。',
              '8. GestureCoach：手部追踪、改进 DTW、四轴诊断与 Krita 端手势指令。',
              '9. Artilus 与 AlgoHub：把实验室串起来的前台门户与智能体中台。',
            ],
          },
          {
            type: 'quote',
            text: 'The portal is the front door, but the useful part is behind it: explicit representations that a student, a teacher or a researcher can inspect and edit.',
            textZh: '门户是入口，真正有用的部分在它背后：学生、老师或研究者能查看并直接编辑的显式表示。',
          },
        ],
      },
    ],
    links: [
      {
        href: '/blog?series=art-code-education',
        label: 'Browse the full series',
        labelZh: '浏览整个专题系列',
      },
    ],
  },
  {
    id: 'dotartkit-polka-dot-styles',
    title: 'DotArtKit: Eight Ways to Draw with Dots',
    titleZh: 'DotArtKit：八种波点流派的算法与编辑器',
    excerpt:
      'DotArtKit unifies eight stipple and dot-art styles in one Python package, then adds a depth-aware Kusama pipeline and a 47K-parameter network that learns dot radius. Here is how the math, the three-layer renderer and the desktop editor fit together.',
    excerptZh:
      'DotArtKit 把八种点绘与波点风格统一进一个 Python 包，并加入深度感知的草间弥生管线，以及一个约 47K 参数、学习波点半径的小网络。本文拆解数学原理、三层渲染器与桌面编辑器如何拼在一起。',
    date: '2026-12',
    tags: ['AI for Art', 'Computational Art', 'Stippling', 'Voronoi', 'Python'],
    category: 'ai-for-art',
    readTime: '9 min',
    status: 'published',
    cover: `${DIR}/dotart-cover.jpg`,
    sections: [
      {
        title: 'One Toolkit, Eight Visual Languages',
        titleZh: '一个工具包，八种波点语言',
        blocks: [
          {
            type: 'paragraph',
            text: 'DotArtKit began as two separate projects, one focused on Kusama-style polka dots and depth, the other on pure mathematical dot styles. The unified package exposes eight modes through one generate() entry. Five of them need only numpy: Seurat pointillism, Ben-Day halftone, Vasarely optical warp, Secord density stippling and Vogel phyllotaxis. The remaining three are Kusama basic, Kusama depth and a learned radius mapping.',
            textZh:
              'DotArtKit 最初是两个独立项目：一个专攻草间弥生风格波点与深度感知，另一个收集纯数学的波点流派。整合后的包通过统一的 generate() 入口提供八种模式。其中五种只依赖 numpy：点彩派 Seurat、Ben-Day 半调、Vasarely 欧普、Secord 密度点绘与 Vogel 黄金角叶序；另外三种是草间弥生基础版、深度感知版与可学习半径映射。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/dotart-style-grid.jpg`,
              alt: 'Dot art style grid: pumpkin and cat rendered in Seurat, Ben-Day, Warp, Stipple and Vogel styles',
              altZh: '波点风格对比图：南瓜与猫分别用点彩、Ben-Day、欧普、点绘与叶序五种风格渲染',
              caption: 'Two inputs, five pure-numpy styles. Columns from left to right after the source: Seurat, Ben-Day, Warp, Stipple, Vogel.',
              captionZh: '两张输入图、五种纯 numpy 风格。除最左的原图外，从左到右依次是 Seurat、Ben-Day、Warp、Stipple、Vogel。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Seurat: complementary color area mixing inspired by Chevreul, with Bayer dithering for tonal balance.',
              'Ben-Day: a four-color pop halftone whose dot radius follows r = lambda * sqrt((1 - g) / pi).',
              'Warp: a radial deformation field that creates a Vasarely-style bulge in the dot grid.',
              'Stipple: density-driven rejection sampling with GridHash lookup; radius scales as r proportional to rho^(-1/2).',
              'Vogel: a phyllotaxis spiral with r_n = c * sqrt(n) and the golden angle 137.508 degrees.',
              'Kusama basic: Voronoi stippling relaxed with Lloyd iterations, multiple size layers and horror vacui density.',
              'Kusama depth: the three-layer depth-aware pipeline described below, driven by YOLO26 depth and semantic segmentation.',
              'Learned: a small CNN replaces the fixed power law for radius and density.',
            ],
            itemsZh: [
              'Seurat：受 Chevreul 启发的互补色面积混合，配 Bayer 抖动平衡明暗。',
              'Ben-Day：四色波普半调，波点半径满足 r = lambda * sqrt((1 - g) / pi)。',
              'Warp：径向变形场，让波点网格形成 Vasarely 风格的凸起。',
              'Stipple：密度驱动的拒绝采样，用 GridHash 做近邻查询；半径满足 r 正比于 rho^(-1/2)。',
              'Vogel：叶序螺旋，r_n = c * sqrt(n)，角度取黄金角 137.508 度。',
              'Kusama 基础版：Voronoi 点绘加 Lloyd 松弛、多层尺寸与高密度填满感。',
              'Kusama 深度版：下文的三层深度感知管线，由 YOLO26 深度与语义分割驱动。',
              'Learned：一个小型 CNN 替代固定幂律，学习半径与密度。',
            ],
          },
        ],
      },
      {
        title: 'Depth-as-Radius',
        titleZh: '深度即半径',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Kusama depth mode makes one decision explicit: dot size encodes scene depth, not luminance. A monocular depth map is normalized over the foreground, passed through a power-law falloff with multiplicative Gaussian jitter, and mapped to a radius range. Near surfaces receive large dots while distant content dissolves into fine specks. Semantic segmentation from the same YOLO26 backbone assigns distinct colors to foreground and background, producing the figure-ground split typical of Kusama installations.',
            textZh:
              '草间弥生深度模式把一件事说得非常明确：波点大小编码的是场景深度，不是亮度。单目深度图先在前景区域归一化，经过带高斯抖动乘子的幂律衰减映射到半径范围。近处表面得到大波点，远处内容化成一粒粒细点。同一个 YOLO26 骨干给出的语义分割为前景与背景分配不同颜色，形成草间弥生装置作品常见的图底分离。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/dotart-pipeline.svg`,
              alt: 'DotArtKit pipeline: RGB image, YOLO26 depth and semantic, three-layer stipple, overlap pruning and render',
              altZh: 'DotArtKit 管线：RGB 图像、YOLO26 深度与语义、三层点绘、重叠剪枝与渲染',
              caption: 'Depth and semantics drive a three-layer renderer; cross-layer overlap pruning keeps dots from merging.',
              captionZh: '深度与语义驱动三层渲染器；跨层重叠剪枝防止波点粘连。',
            },
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/dotart-depth.jpg`,
                alt: 'Monocular depth map of a pumpkin on a dark to bright color scale',
                altZh: '南瓜的单目深度图，由暗到亮的色阶表示远近',
                caption: 'Monocular depth map: foreground pumpkin is near and receives large radii; the background falls away quickly.',
                captionZh: '单目深度图：前景南瓜较近，得到较大半径；背景数值迅速衰减。',
              },
              {
                type: 'image',
                src: `${DIR}/dotart-semantic.jpg`,
                alt: 'Semantic segmentation of the pumpkin into foreground and background classes',
                altZh: '南瓜的语义分割图，分成前景与背景两类',
                caption: 'Semantic segmentation: two classes are enough to give foreground and background different dot colors.',
                captionZh: '语义分割：两类标签就足以让前景与背景使用不同颜色的波点。',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'A single stipple layer cannot span radii from roughly 0.5 to 15 pixels without dots merging. The renderer therefore splits the drawing into three layers: fine stipple for distant surfaces, depth emphasis for near surfaces, and an edge and background layer. A cross-layer overlap-pruning pass then resolves collisions. The paper draft reports a radius span of 0.5 to 15.4 pixels within one composition and keeps the largest blob below 0.65 percent of the canvas on its test images.',
            textZh:
              '单一点绘层很难同时覆盖约 0.5 到 15 像素的半径范围而不让波点粘连。渲染器因此把画面拆成三层：负责远景的细点层、强调近景的深度层，以及边缘与背景层，再用跨层重叠剪枝处理碰撞。论文草稿报告在同一幅画面内半径跨度达到 0.5 到 15.4 像素，并在其测试图上把最大连块压到画布的 0.65% 以下。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/dotart-radius-curve.png`,
              alt: 'Two plots showing how alpha and Gaussian jitter sigma shape the radius falloff with depth',
              altZh: '两张曲线图：展示 alpha 与高斯抖动 sigma 如何影响半径随深度的衰减',
              caption: 'The fixed power law gives an interpretable control knob: alpha sets the falloff, sigma adds jitter to break the regularity.',
              captionZh: '固定幂律提供了可解释的控制旋钮：alpha 控制衰减速度，sigma 增加抖动以打破过于规则的排列。',
            },
          },
        ],
      },
      {
        title: 'A Small Network for the Radius',
        titleZh: '用一个小网络学半径',
        blocks: [
          {
            type: 'paragraph',
            text: 'A hand-written power law is a strong prior, but it is still a guess. DotArtKit also ships a learned alternative: DepthRadiusNet, a four-layer CNN with about 47K parameters. It takes depth, luminance and gradient channels, plus curvature in the GUI variant, and outputs a radius field and a density field. A composite perceptual loss combines depth alignment, coverage, histogram matching and smoothness, and trains in a self-supervised loop without manual dot labels.',
            textZh:
              '手写幂律是很强的先验，但终究是一个猜测。DotArtKit 另外提供了可学习版本 DepthRadiusNet：四层 CNN，约 47K 参数。它接收深度、亮度与梯度通道，在编辑器版本里还会加入曲率，输出半径场与密度场。复合感知损失组合了深度对齐、覆盖率、直方图匹配与平滑项，用自监督循环训练，不需要人工标注每个点的半径。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/dotart-compare.jpg`,
              alt: 'Comparison of three stipple methods on the same image: Secord baseline, fixed depth power-law and learned DepthRadiusNet',
              altZh: '同一张图上的三种点绘方法对比：Secord 基线、固定深度幂律与可学习 DepthRadiusNet',
              caption: 'Same input, same palette: the Secord baseline stays uniform, the fixed law adds depth, and the learned mapping sharpens the transition and keeps edges tighter.',
              captionZh: '同一输入、同一配色：Secord 基线保持均匀，固定幂律加入深度，可学习映射则让近远过渡更清晰、边缘更紧。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Evaluation is visual and quantitative at the repo level, not a claim of state-of-the-art performance.',
              'The repo contains experiment outputs on 30 test images across 6 categories, with fixed, learned and baseline comparisons.',
              'The paper draft is not reported as accepted; the DotArtKit README describes it as an IJCAI Arts track draft.',
              'Torch is optional: without it the learned mode falls back or reports clearly, and all pure-numpy styles keep working.',
            ],
            itemsZh: [
              '评估停留在仓库层面的视觉与定量对照，并不宣称达到领域最优。',
              '仓库内保存了 30 张测试图、6 个类别的实验产物，包含固定公式、可学习映射与基线的对比。',
              '论文草稿未宣称录用；DotArtKit 的 README 将它记为 IJCAI Arts track 方向的草稿。',
              'torch 是可选依赖：缺失时可学习模式会回退或明确报错，所有纯 numpy 风格照常使用。',
            ],
          },
        ],
      },
      {
        title: 'The Editor and the Engineering',
        titleZh: '编辑器与依赖分级',
        blocks: [
          {
            type: 'paragraph',
            text: 'The tkinter desktop editor turns the algorithm into something you can finish by hand. You load an image, choose a depth backend (YOLO26 or a luminance pseudo-depth), pick one of ten activation functions, choose pruning rules (overlap, minimum distance, density or none), select a palette and generate. On the canvas you can select, move, add, erase and resize dots, undo changes, re-map radii inside a circular region, and export a PNG.',
            textZh:
              'tkinter 桌面编辑器让算法变成可以手工收尾的工具。载入图片后，可以选择深度后端（YOLO26 或亮度伪深度）、十种激活函数之一、波点滤除规则（overlap、min_dist、density 或 none）与配色，再生成结果。在画布上可以选择、移动、添加、擦除和调整波点半径，支持撤销、在圆形选区内局部重映射，并导出 PNG。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/dotart-radius-field.png`,
              alt: 'Radius field visualization across the pumpkin image',
              altZh: '南瓜图像上的半径场可视化',
              caption: 'A radius field makes the model visible: every dot radius is a value you can inspect and edit before it becomes a circle.',
              captionZh: '半径场把模型摊在明面上：每个波点半径都是一个可以查看、可以修改的数值，之后才变成圆。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Core dependencies are numpy, Pillow and OpenCV; scipy adds Lloyd relaxation; ultralytics unlocks depth and semantics; torch unlocks DepthRadiusNet.',
              'The package reports 177 pytest tests in the lab changelog, including the desktop editor document model.',
              'CLI entry points: dotartkit list, generate and demo; the editor launches with python -m dotartkit.gui.',
              'Depth mode needs the YOLO26 weights in models/; both depth and segmentation checkpoints are kept in the repo.',
            ],
            itemsZh: [
              '核心依赖是 numpy、Pillow 与 OpenCV；scipy 提供 Lloyd 松弛；ultralytics 解锁深度与语义；torch 解锁 DepthRadiusNet。',
              '实验室变更记录报告该包有 177 项 pytest 测试，覆盖桌面编辑器的文档模型。',
              '命令行入口有 dotartkit list、generate 与 demo；编辑器通过 python -m dotartkit.gui 启动。',
              '深度模式需要 models/ 下的 YOLO26 权重，深度与分割两个检查点都保存在仓库里。',
            ],
          },
        ],
      },
      {
        title: 'Try It and Where It Goes Next',
        titleZh: '上手方式与下一步',
        blocks: [
          {
            type: 'paragraph',
            text: 'Running the pure styles is short enough to try in a terminal. The depth mode needs the polkadot-art environment with PyTorch and ultralytics, or the GUI backend will report which capability is missing.',
            textZh: '纯 numpy 风格在终端里就能试；深度模式需要带 PyTorch 与 ultralytics 的 polkadot-art 环境，否则编辑器会直接报告缺了哪项能力。',
          },
          {
            type: 'bullets',
            items: [
              'python -m dotartkit list',
              'python -m dotartkit generate kusama_basic inputs/pumpkin.jpg -o outputs/out.png --palette yellow_black',
              'python -m dotartkit generate seurat inputs/cat.jpg -o outputs/seurat.png --seed 42',
              'python -m dotartkit demo --input-dir inputs --output-dir outputs/demo',
              'py -m dotartkit.gui inputs/pumpkin.jpg',
            ],
            itemsZh: [
              'python -m dotartkit list',
              'python -m dotartkit generate kusama_basic inputs/pumpkin.jpg -o outputs/out.png --palette yellow_black',
              'python -m dotartkit generate seurat inputs/cat.jpg -o outputs/seurat.png --seed 42',
              'python -m dotartkit demo --input-dir inputs --output-dir outputs/demo',
              'py -m dotartkit.gui inputs/pumpkin.jpg',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '风格模式', labelEn: 'Style modes', value: '8 种', valueEn: '8' },
              { label: '激活函数', labelEn: 'Activations', value: '10 种', valueEn: '10' },
              { label: '配色方案', labelEn: 'Palettes', value: '10 套', valueEn: '10' },
              { label: '测试（仓库自报）', labelEn: 'Tests (reported)', value: '177 项', valueEn: '177' },
            ],
          },
          {
            type: 'quote',
            text: 'A dot drawing is just a list of circles, so every design choice stays visible: changing the radius map changes the drawing, not a hidden latent vector.',
            textZh: '波点画本质上就是一张圆列表，所以每个设计选择都看得见：改半径映射就是改画面本身，而不是改一个藏在隐空间里的向量。',
          },
        ],
      },
    ],
  },
  {
    id: 'oilpaintingstudio-canvas3d',
    title: 'OilPaintingStudio: From a Still Painting to a Controllable 3D Scene',
    titleZh: 'OilPaintingStudio：从静止油画到可控三维场景',
    excerpt:
      'Two complementary pipelines bring classical paintings to life: a screenplay-driven short film and Canvas3D-v2, which lifts a single painting into a 3D scene graph with editable viewpoints and spatial relations. A walk through the stages, the workstation and the honest boundaries.',
    excerptZh:
      '两条互补管线让经典油画动起来：一条由 LLM 剧本驱动生成短片，另一条 Canvas3D-v2 把单幅油画抬升成带可编辑视角与空间关系的三维场景图。本文按阶段拆解、看工作站，也说明哪些部分仍有边界。',
    date: '2026-12',
    tags: ['AI for Art', 'Canvas3D', '3D Gaussian Splatting', 'ControlNet', 'Video'],
    category: 'ai-for-art',
    readTime: '11 min',
    status: 'published',
    cover: `${DIR}/oilpaint-demo-poster.jpg`,
    sections: [
      {
        title: 'Two Ways to Make a Painting Move',
        titleZh: '让油画动起来的两种方式',
        blocks: [
          {
            type: 'paragraph',
            text: 'OilPaintingStudio combines two earlier projects that answered different questions. The video pipeline starts from a theme and produces a multi-shot short film: a language model writes a screenplay, ComfyUI renders oil-painting keyframes, an image-to-video model animates each shot, and ffmpeg assembles the result. The revive pipeline, now called Canvas3D, starts from one painting and tries to understand its objects in 3D before animating them.',
            textZh:
              'OilPaintingStudio 整合了两个原本回答不同问题的项目。video 管线从一个主题出发生成多镜头短片：语言模型写剧本、ComfyUI 渲染油画关键帧、图生视频模型为每个镜头加动画，最后由 ffmpeg 合成。revive 管线（现在叫 Canvas3D）则从单幅油画出发，先尝试理解画面中的三维物体，再让它们动起来。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/oilpaint-pipeline.svg`,
              alt: 'OilPaintingStudio two pipelines: screenplay to video, and Canvas3D-v2 seven modules from PainParse to ArtiFlow',
              altZh: 'OilPaintingStudio 两条管线：剧本到视频，以及 Canvas3D-v2 从 PaintParse 到 ArtiFlow 的七个模块',
              caption: 'Lane A writes and animates shot by shot; Lane B lifts the painting into a 3D scene graph and controls view and relations.',
              captionZh: 'A 管线逐镜头写作与动画化；B 管线把油画抬升为三维场景图，并控制视角与空间关系。',
            },
          },
          {
            type: 'video',
            media: {
              type: 'video',
              src: `${DIR}/oilpaint-demo.mp4`,
              poster: `${DIR}/oilpaint-demo-poster.jpg`,
              caption: 'An eight-second animated Starry Night world from the Artilus portal assets. The Canvas3D pipeline builds comparable object-level animation from a still painting.',
              captionZh: '来自 Artilus 门户素材的八秒星月夜动态世界。Canvas3D 管线则从一幅静止油画构建类似的物体级动态。',
            },
          },
        ],
      },
      {
        title: 'Lane A: Screenplay to Short Film',
        titleZh: 'A 管线：从剧本到短片',
        blocks: [
          {
            type: 'paragraph',
            text: 'The video lane is a director with four responsibilities. An OpenAI-compatible LLM writes a structured JSON screenplay; parse failures are fed back for up to three retries. Four style presets cover impressionism, baroque, realism and romanticism, and each shot can name its own painter. ComfyUI with ControlNet produces oil-painting keyframes. LTX-Video handles fast shots while Wan 2.2 I2V handles quality shots. Finally ffmpeg concatenates clips, matches background music to mood and burns in subtitles, in 16:9 or 9:16.',
            textZh:
              'video 管线像一个分四个环节的导演。OpenAI 兼容的 LLM 写出结构化 JSON 剧本，解析失败会回灌重试最多三轮；四种风格预设覆盖印象派、巴洛克、现实主义与浪漫主义，每个镜头还能指定画家。ComfyUI 加 ControlNet 生成油画关键帧；LTX-Video 负责快速镜头，Wan 2.2 I2V 负责高质量镜头。最后 ffmpeg 拼接片段、按情绪匹配背景音乐并烧录字幕，画幅支持 16:9 与 9:16。',
          },
          {
            type: 'bullets',
            items: [
              'Screenplay output is validated with Pydantic models; every external dependency has a deterministic mock fallback.',
              'Audio TTS is explicitly marked as a stub in the repo; background music matching is implemented.',
              'Mesh2Video is a separate extension that turns a 3D white model into depth and normal guides for image-to-video.',
              'Commands: oilpaint-video generate, render, compose and full.',
            ],
            itemsZh: [
              '剧本输出用 Pydantic 模型校验；每个外部依赖都有确定性的 mock 回退。',
              '仓库明确标注语音合成 TTS 尚未实现；背景音乐按情绪匹配已经可用。',
              'Mesh2Video 是独立扩展，把三维白模转成深度与法线引导，再交给图生视频模型。',
              '命令行入口：oilpaint-video 的 generate、render、compose 与 full。',
            ],
          },
        ],
      },
      {
        title: 'Lane B: Canvas3D-v2',
        titleZh: 'B 管线：Canvas3D-v2',
        blocks: [
          {
            type: 'paragraph',
            text: 'Canvas3D-v2 keeps the original four modules as a perception and synthesis base and adds three independent modules. PaintParse segments objects and estimates monocular depth. MonoSplat turns each object into a 3D Gaussian splat with metric rescaling. SceneGraph3D builds a graph of nodes and eleven spatial relation types such as left_of, behind, occludes, supports and leans_on. SketchComp remains the object-placement entry, while ViewCtrl adds orbit, dolly and crane cameras, and SpatialFlow turns text plus graph edits into relation-controlled video. ArtiFlow combines depth and edge controls with Wan or LTX to synthesize the final clip.',
            textZh:
              'Canvas3D-v2 保留原来四个模块作为感知与合成底座，再增加三个可独立升级的模块。PaintParse 分割物体并估计单目深度；MonoSplat 把每个物体转成带度量重缩放的三维高斯泼溅；SceneGraph3D 构建带节点与十一种空间关系（如 left_of、behind、occludes、supports、leans_on）的场景图。SketchComp 仍是物体位置编辑入口，ViewCtrl 增加环绕、推拉与升降镜头，SpatialFlow 把文本与关系图编辑变成空间关系可控的视频，ArtiFlow 用深度与边缘双路控制配合 Wan 或 LTX 合成最终片段。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/oilpaint-starry.jpg`,
              alt: 'Vincent van Gogh, The Starry Night, full painting',
              altZh: '文森特·梵高《星月夜》全画',
              caption: 'The input is one painting. Canvas3D separates its objects, lifts them into 3D and offers three entry points for editing: object placement, camera view and spatial relations.',
              captionZh: '输入是一幅油画。Canvas3D 分离其中物体、抬升到三维，并提供三个编辑入口：物体摆放、相机视角与空间关系。',
            },
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/oilpaint-relief.jpg`,
                alt: 'Grayscale apparent relief map computed from the Starry Night painting',
                altZh: '从《星月夜》计算得到的灰度表观浮雕图',
                caption: 'A diagnostic relief map from the repo real-painting study: structure is separated before animation.',
                captionZh: '仓库真实油画研究中的诊断用浮雕图：在动画之前先把画面结构分离出来。',
              },
              {
                type: 'image',
                src: `${DIR}/oilpaint-clay.jpg`,
                alt: 'Clay-style geometry render of the Starry Night village and cypress',
                altZh: '星月夜村庄与丝柏的黏土风格几何渲染',
                caption: 'Clay geometry: the scene is lifted into 3D before viewpoint or relation changes are applied.',
                captionZh: '黏土几何：先抬升成三维场景，再施加视角或空间关系变化。',
              },
            ],
          },
          {
            type: 'bullets',
            items: [
              'Canvas3D-v2 paper draft: seven modules, 18 pages, six evaluation questions Q1 to Q6, compile passing in the repo.',
              'ViewCtrl supports manual, orbit, dolly, crane and auto_orbit trajectories; SpatialFlow has a consistency verification loop.',
              'ArtiFlow uses dual ControlNet with depth weight 0.85 and HED edge weight 0.6.',
              'The repo records a mock revive run of Starry Night producing 16 objects and 120 frames at 24 fps; TripoSplat real inference is a mock placeholder in tests.',
            ],
            itemsZh: [
              'Canvas3D-v2 论文草稿：七个模块、18 页、六个评测问题 Q1 到 Q6，仓库记录编译通过。',
              'ViewCtrl 支持 manual、orbit、dolly、crane 与 auto_orbit 轨迹；SpatialFlow 带一致性校验闭环。',
              'ArtiFlow 使用双 ControlNet，深度权重 0.85，HED 边缘权重 0.6。',
              '仓库记录了一次《星月夜》的 revive mock 全链路运行，得到 16 个物体与 120 帧 24fps 视频；测试中 TripoSplat 真实推理仍是 mock 占位。',
            ],
          },
        ],
      },
      {
        title: 'The Workstation and the Desktop Demo',
        titleZh: '三维工作站与桌面演示',
        blocks: [
          {
            type: 'paragraph',
            text: 'The GUI workstation runs FastAPI on port 8710 and a Vue 3 plus Three.js front end. It walks through five steps: segmentation review, 3DGS generation, scene assembly, keyframe line art and video synthesis. Projects live in self-contained folders with atomic writes, an undo stack and a serialized GPU task queue. A separate pywebview desktop demo compresses the pipeline into three one-click steps (segment, depth, 3D avatar) with automatic GPU, CPU and mock fallback and per-step timing.',
            textZh:
              'GUI 工作站由端口 8710 的 FastAPI 服务与 Vue 3、Three.js 前端组成，按五步工作：分割审校、三维高斯生成、场景组装、关键帧线稿与视频合成。项目保存在自包含目录里，使用原子写、撤销栈与串行 GPU 任务队列。另有 pywebview 桌面演示，把管线压缩成分割、深度、三维化身三步一键操作，按 GPU、CPU、MOCK 三档自动回退并记录每步耗时。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/oilpaint-brand.jpg`,
              alt: 'Canvas3D visual identity and logo system preview',
              altZh: 'Canvas3D 视觉标识与标志系统预览',
              caption: 'Canvas3D positions itself as an editable scene with an explicit scene graph, not just a stylized animation filter.',
              captionZh: 'Canvas3D 把自己定位成带显式场景图的可编辑场景，而不只是一个风格化动画滤镜。',
            },
          },
        ],
      },
      {
        title: 'InkFlow and the Open Edges',
        titleZh: 'InkFlow 与尚未闭合的部分',
        blocks: [
          {
            type: 'paragraph',
            text: 'A third direction exists as a paper framework rather than a working pipeline. InkFlow targets Chinese ink-wash video diffusion with dual-stage conditioning: line maps enter early and ink-density maps enter later, while a five-level ink histogram is matched with Earth Mover distance, a blank-space loss follows the painting idea of counting white as black, and a brush-rhythm prior shapes motion. The repo marks it as an early draft with experiments still to run.',
            textZh:
              '第三个方向目前是论文框架而不是可运行管线。InkFlow 研究中国水墨视频扩散，采用双阶段条件注入：线稿图在早期进入，墨密度图在后期进入；同时用五级墨色直方图做推土机距离匹配，以留白损失呼应计白当黑的观念，并用运笔节奏先验约束运动。仓库将其标为早期草稿，实验尚未完成。',
          },
          {
            type: 'bullets',
            items: [
              'Real video synthesis needs ComfyUI and video model weights; tests run through deterministic mocks.',
              'Audio TTS is a stub; the desktop demo and GUI depend on local GPU capacity for real inference.',
              'Canvas3D-v2 figures for the paper are still a set of preview candidates rather than a final selection.',
              'InkFlow has a full LaTeX skeleton and protocol but no trained model yet.',
            ],
            itemsZh: [
              '真实视频合成需要 ComfyUI 与视频模型权重；测试都走确定性 mock。',
              '语音合成是占位实现；桌面演示与 GUI 的真实推理依赖本地 GPU。',
              'Canvas3D-v2 论文配图仍是若干预览候选，尚未完成最终挑选。',
              'InkFlow 已有完整 LaTeX 骨架与实验协议，但还没有训练好的模型。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '互补管线', labelEn: 'Pipelines', value: '2 条', valueEn: '2' },
              { label: 'Canvas3D 模块', labelEn: 'Canvas3D modules', value: '7 个', valueEn: '7' },
              { label: '剧本风格预设', labelEn: 'Style presets', value: '4 种', valueEn: '4' },
              { label: '测试（仓库自报）', labelEn: 'Tests (reported)', value: '85 项', valueEn: '85' },
            ],
          },
          {
            type: 'quote',
            text: 'The useful split is not between real and mock. It is between what the system can reason about explicitly, such as objects, views and spatial relations, and what still depends on an external generative model.',
            textZh: '真正有用的分界不在真推理与 mock 之间，而在于系统能显式推理什么（物体、视角、空间关系），以及哪一步仍要交给外部生成模型。',
          },
        ],
      },
    ],
  },
  {
    id: 'oilpaintingplatform-prompt-studio',
    title: 'OilPaintingPlatform: A Prompt Studio with Six Image Models',
    titleZh: 'OilPaintingPlatform：六个画图模型与一套油画提示词工作台',
    excerpt:
      'A compact teaching site for oil painting: twelve styles, twenty-eight prompt templates, a prompt builder and a provider registry with six image models behind one interface. The mock provider keeps the full flow runnable without a key, and the repo is clear about the gaps.',
    excerptZh:
      '一个轻量的油画教学网站：十二种风格、二十八条提示词模板、一套提示词合成引擎，以及用一个接口包住六个图像模型的服务注册表。内置 mock 让没有 Key 也能跑完整流程，仓库也如实列出了当前缺口。',
    date: '2026-12',
    tags: ['AI for Art', 'Oil Painting', 'Prompt Engineering', 'FastAPI', 'Vue 3'],
    category: 'ai-for-art',
    readTime: '8 min',
    status: 'published',
    cover: `${DIR}/oilplat-cover.jpg`,
    sections: [
      {
        title: 'A Small Website with a Clear Split',
        titleZh: '一个分工清楚的小网站',
        blocks: [
          {
            type: 'paragraph',
            text: 'OilPaintingPlatform is a Vue 3 and FastAPI website with six pages: Home, Create, Teaching, Article, Gallery and About. The front end uses Pinia and Vue Router; the back end exposes routes for health, styles, teaching, prompts, providers, gallery and generation. The user enters a short idea, picks one of twelve oil painting styles, optionally chooses a model and size, and receives a generated image saved to local disk and indexed in the gallery.',
            textZh:
              'OilPaintingPlatform 是一个前后端分离的网站，前端为 Vue 3 加 Pinia，后端为 FastAPI。它共有首页、AI 创作、油画教学、文章详情、作品画廊与关于六个页面；后端提供健康检查、风格、教学、提示词模板、模型列表、画廊与生成等接口。用户输入一句简短想法，选择十二种油画风格之一，按需选择模型与尺寸，就能得到一张落盘并进入画廊的生成图。',
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'image',
                src: `${DIR}/oilplat-home.jpg`,
                alt: 'OilPaintingPlatform home page with beige hero and three feature cards',
                altZh: 'OilPaintingPlatform 首页：米色主视觉与三张功能卡片',
                caption: 'Home: creation, teaching and a gallery share one navigation bar.',
                captionZh: '首页：创作、教学与画廊共用一条导航。',
              },
              {
                type: 'image',
                src: `${DIR}/oilplat-create.jpg`,
                alt: 'Create page with prompt input, style selector, model selector and size options',
                altZh: '创作页：提示词输入、风格选择、模型选择与尺寸选项',
                caption: 'Create: prompt, style, provider, credentials and output size in one form.',
                captionZh: '创作页：提示词、风格、提供方、凭据与输出尺寸集中在一个表单里。',
              },
              {
                type: 'image',
                src: `${DIR}/oilplat-teaching.jpg`,
                alt: 'Teaching page listing six oil painting articles with category filters',
                altZh: '教学页：按分类筛选的六篇油画文章',
                caption: 'Teaching: six articles grouped under basics, technique, school appreciation and AI creation.',
                captionZh: '教学页：六篇文章分在入门基础、技法、流派鉴赏与 AI 创作四类下。',
              },
            ],
          },
        ],
      },
      {
        title: 'How a Prompt Is Built',
        titleZh: '提示词是怎么拼出来的',
        blocks: [
          {
            type: 'paragraph',
            text: 'The prompt builder is the part that gives the site its oil painting character. It concatenates the user prompt, style keywords, medium hints, reference artists and a negative prompt in a fixed order. The twelve styles cover impressionism, realism, classicism, baroque, romanticism, renaissance, post-impressionism, expressionism, surrealism, pointillism, abstract expressionism and contemporary Chinese oil painting. A separate template library holds twenty-eight reusable prompts that can be filtered by category.',
            textZh:
              '提示词合成引擎是这个网站最有油画味道的部分。它按固定顺序拼接用户提示词、风格关键词、媒介提示、参考艺术家与负面词。十二种风格覆盖印象派、写实主义、古典主义、巴洛克、浪漫主义、文艺复兴、后印象派、表现主义、超现实主义、点彩派、抽象表现主义与中国当代油画。另有一个模板库保存二十八条可复用提示词，支持按分类筛选。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/oilplat-pipeline.svg`,
              alt: 'OilPaintingPlatform architecture: user input, PromptBuilder, GenerateService, provider registry and teaching content',
              altZh: 'OilPaintingPlatform 架构：用户输入、提示词引擎、生成服务、提供方注册表与教学内容',
              caption: 'One request path with a provider registry in the middle: keys are optional and missing support falls back to mock.',
              captionZh: '一条请求链中间放着提供方注册表：Key 可不填，支持缺失时自动回退到 mock。',
            },
          },
          {
            type: 'metrics',
            items: [
              { label: '风格预设', labelEn: 'Style presets', value: '12 种', valueEn: '12' },
              { label: '提示词模板', labelEn: 'Prompt templates', value: '28 条', valueEn: '28' },
              { label: '图像提供方', labelEn: 'Image providers', value: '6 个', valueEn: '6' },
              { label: '教学文章', labelEn: 'Teaching articles', value: '6 篇', valueEn: '6' },
            ],
          },
        ],
      },
      {
        title: 'Six Providers Behind One Interface',
        titleZh: '一个接口后面的六个模型',
        blocks: [
          {
            type: 'paragraph',
            text: 'An ImageProvider base class defines availability and generation, and a ProviderRegistry registers six implementations: mock, Pollinations, OpenAI DALL-E 3, DashScope Tongyi Wanxiang, Zhipu CogView and Stable Diffusion WebUI. If the configured provider lacks a key or endpoint, the registry falls back to mock, which returns an SVG placeholder while preserving the rest of the request flow. The frontend may also pass per-request credentials, which stay in browser localStorage and are not stored by the back end.',
            textZh:
              'ImageProvider 基类定义可用性检查与生成接口，ProviderRegistry 注册六个实现：mock、Pollinations、OpenAI DALL-E 3、阿里 DashScope 通义万相、智谱 CogView 与 Stable Diffusion WebUI。所选提供方缺少 Key 或端点时，注册表会回退到 mock，返回 SVG 占位图并让整个请求链照常走完；前端也可以按请求传入凭据，凭据只留在浏览器 localStorage，不落到后端。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/oilplat-generated-2.jpg`,
              alt: 'Oil painting of a fisherman in an apron by a misty harbor, generated through the Pollinations provider',
              altZh: '通过 Pollinations 提供方生成的海港薄雾中穿围裙的渔夫油画',
              caption: 'A Pollinations sample output from the local output folder. The small watermark is part of the provider response.',
              captionZh: '本地输出目录里由 Pollinations 生成的样张，角落的小水印是提供方返回的一部分。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Pollinations is free and keyless, which makes a real image path available without a paid account.',
              'DashScope uses an asynchronous task and polling flow; OpenAI stores base64 results to disk; SD WebUI talks to A1111.',
              'The generate route maps parameter errors to HTTP 400 and upstream failures to 502 and records elapsed time.',
              'Static content lives in styles.json, teaching.json and prompts.json; the gallery uses an append-only gallery.json capped at 200 entries.',
            ],
            itemsZh: [
              'Pollinations 免费且不需要 Key，不买账号也能走通真实的出图链路。',
              'DashScope 走异步任务与轮询；OpenAI 将 base64 结果落盘；SD WebUI 连接 A1111 接口。',
              '生成路由把参数错误映射为 400、上游失败映射为 502，并记录耗时。',
              '静态内容放在 styles.json、teaching.json 与 prompts.json；画廊使用追加写的 gallery.json，上限 200 条。',
            ],
          },
        ],
      },
      {
        title: 'Teaching Next to the Canvas',
        titleZh: '画布旁边的教学',
        blocks: [
          {
            type: 'paragraph',
            text: 'The teaching section is not filler. Six long-form articles cover the basics of materials and tools, the fat-over-lean layering rule, impressionist light and color, chiaroscuro from Caravaggio to Rembrandt, color theory with hue, value and chroma, and how to write better AI painting prompts. Each article opens from the teaching list with a category tag and an article page, so the tool and the course notes explain each other: the prompt article refers to the style presets, and the style notes explain why those keywords exist.',
            textZh:
              '教学板块不是凑数的。六篇长文分别讲材料与工具入门、肥盖瘦分层原则、印象派的光与色、从卡拉瓦乔到伦勃朗的明暗对照法、色相明度纯度与色彩理论，以及如何写好 AI 油画提示词。文章从教学列表进入详情页，带分类标签；工具与课程笔记互相解释：提示词文章会引用风格预设，流派文章则解释这些关键词为什么存在。',
          },
          {
            type: 'bullets',
            items: [
              'Each style entry carries era, description and prompt keywords, so styles are data rather than code.',
              'The gallery keeps prompt, style and model metadata next to the image, allowing a user to retrace how a picture was made.',
              'Articles are stored as Markdown-like text in teaching.json and rendered by the article page.',
              'The zero-key mock mode gives a complete classroom demo without network access.',
            ],
            itemsZh: [
              '每个风格条目都带时代、描述与提示词关键词，风格是数据而不是写死在代码里。',
              '画廊把提示词、风格与模型信息跟图片一起保存，用户可以回看一幅画是怎么来的。',
              '文章以类 Markdown 文本存在 teaching.json，由文章详情页渲染。',
              '零 Key 的 mock 模式在没有网络时也能完成整套课堂演示。',
            ],
          },
        ],
      },
      {
        title: 'What Is Real and What Is Still a Demo',
        titleZh: '哪些是真的，哪些还是演示',
        blocks: [
          {
            type: 'paragraph',
            text: 'The project summary is deliberately modest. It is a teaching and demonstration website with a working prompt pipeline and provider abstraction, not a production image SaaS. The repo notes that the generate endpoint is synchronous and can occupy a worker during a long request, the append-only gallery JSON has a concurrency race, there are no user accounts, and the test suite is small.',
            textZh:
              '项目对自身的定位很克制：它是一个带可用提示词管线与提供方抽象的教学演示网站，不是生产级图像 SaaS。仓库文档写明生成接口是同步阻塞的，长请求期间会占住一个 worker；画廊 JSON 追加写存在并发竞态；目前没有用户体系；测试套件规模也不大。',
          },
          {
            type: 'bullets',
            items: [
              'Twenty-one API tests are reported in the lab changelog for prompt building, providers and routes.',
              'A README note says the provider table was missing Pollinations at one point; the documentation is behind the code there.',
              'The mock output is an SVG placeholder, not a fake painting; the UI labels it as Mock (placeholder).',
              'Real output quality depends entirely on the chosen provider and its model, which the gallery records per image.',
            ],
            itemsZh: [
              '实验室变更记录报告该项目有 21 项接口测试，覆盖提示词构建、提供方与路由。',
              'README 曾记录模型表漏了 Pollinations，说明文档在这里落后于代码。',
              'mock 输出就是一张 SVG 占位图，不伪装成画作，界面会标明它是内置占位图。',
              '真实出图质量完全取决于所选提供方与模型，画廊会按图记录来源。',
            ],
          },
          {
            type: 'quote',
            text: 'A teaching tool does not need to hide its provider. Making the model, style and prompt visible on every image is part of the lesson.',
            textZh: '教学工具不需要藏起它背后的提供方。把模型、风格与提示词摊在每张图上，本身就是课程的一部分。',
          },
        ],
      },
    ],
  },
  {
    id: 'chinese-patterns-fourier',
    title: 'AIforChinesePatterns: Traditional Motifs as Fourier Descriptors',
    titleZh: '传统纹样的傅里叶骨架：EFD、PatternSpec 与生成路线',
    excerpt:
      'Traditional Chinese patterns are built from repeated closed contours. This project encodes each contour with elliptic Fourier descriptors, stores a pattern as a compact PatternSpec JSON, and splits generation into an LLM spec layer, a rule and Fourier renderer, and a planned diffusion stage.',
    excerptZh:
      '中国传统纹样由重复的封闭轮廓构成。这个项目用椭圆傅里叶描述子表达每条轮廓，把整幅纹样存成紧凑的 PatternSpec JSON，并把生成拆成三层：LLM 生成规格、规则与傅里叶渲染，以及规划中的扩散阶段。',
    date: '2026-12',
    tags: ['AI for Art', 'Chinese Patterns', 'Fourier Descriptors', 'Creative Tools', 'Python'],
    category: 'ai-for-art',
    readTime: '10 min',
    status: 'published',
    cover: `${DIR}/pattern-cover.png`,
    sections: [
      {
        title: 'Why Fourier Descriptors',
        titleZh: '为什么是傅里叶描述子',
        blocks: [
          {
            type: 'paragraph',
            text: 'A Chinese traditional pattern such as a rosette or a fret border is not a raster texture first. It is a small library of motifs placed with symmetry, scale and repetition. The project takes that structure literally. Every closed contour is written as a truncated elliptic Fourier series, a handful of harmonic coefficients for x(t) and y(t). Five to twenty harmonics already capture the main shape of a petal, cloud or scroll, and the whole curve serializes to less than a kilobyte of JSON.',
            textZh:
              '宝相花团花或回纹边框这类传统纹样，本质上不是一张栅格贴图，而是一个由母题通过对称、缩放与重复摆放组成的小型结构。这个项目直接按这个结构建模：每条封闭轮廓写成截断的椭圆傅里叶级数，用少量谐波系数描述 x(t) 与 y(t)。五到二十阶就能抓住花瓣、云纹或卷草的主要形态，整条曲线序列化后通常不到 1KB。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/pattern-pipeline.svg`,
              alt: 'AIforChinesePatterns pipeline: image, preprocessing, contour tracing, Fourier descriptors, PatternSpec and three-layer generation',
              altZh: 'AIforChinesePatterns 管线：图像、预处理、轮廓追踪、傅里叶描述子、PatternSpec 与三层生成',
              caption: 'Contours become harmonic coefficients; a PatternSpec lists motif placements; rendering stays a separate, deterministic step.',
              captionZh: '轮廓变成谐波系数，PatternSpec 列出母题摆放，渲染则保持独立且确定。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/pattern-gallery.jpg`,
              alt: 'Eight Chinese traditional patterns used as real test images: Baoxiang, peony, lotus petal, scroll grass, fret, cloud-thunder, ice crack and round longevity',
              altZh: '用作真实测试图的八张中国传统纹样：宝相花、牡丹、莲瓣、卷草、回纹、云雷、冰裂与团寿',
              caption: 'Eight real motif images used to calibrate symmetry matching and validate reconstruction: 002 Baoxiang, 003 Peony, 005 Lotus, 006 Scroll, 041 Fret, 043 Cloud-Thunder, 051 Ice Crack and 092 Longevity.',
              captionZh: '用于校准对称匹配与验证重建的八张真实纹样：002 宝相花、003 牡丹、005 莲瓣、006 卷草、041 回纹、043 云雷、051 冰裂与 092 团寿。',
            },
          },
        ],
      },
      {
        title: 'From Mask to Motif',
        titleZh: '从掩膜到母题',
        blocks: [
          {
            type: 'paragraph',
            text: 'The input path is a small image-processing pipeline. OpenCV preprocesses a photo or scan with thresholding and morphological operations, optionally inverting colors and stripping borders or title strips. A pure Python breadth-first search finds connected components, Moore boundary tracing extracts each outer contour, and arc-length resampling puts points at uniform spacing before the Fourier transform. A Placement stores scale, rotation, mirror and offset; three modes cover a single instance, an n-fold rosette and a rectangular tile.',
            textZh:
              '输入路径是一条小型图像处理流水线。OpenCV 先对照片或扫描件做阈值与形态学预处理，可按需反色，并剥离边框或标题条。纯 Python 的广度优先搜索找出连通域，Moore 邻域边界追踪提取每条外轮廓，再按弧长均匀重采样，之后再做傅里叶变换。Placement 记录缩放、旋转、镜像与偏移，三种模式分别覆盖单实例、n 重旋转对称团花与矩形格点平铺。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/pattern-decomposition.png`,
              alt: 'Component decomposition of a real Baoxiang pattern mask into color segments and reconstructed Fourier curves',
              altZh: '真实宝相花纹掩膜的部件分解：彩色部件与傅里叶曲线重建结果',
              caption: 'Decompose a real mask into components, pick a harmonic order per component, and rebuild the pattern from coefficients.',
              captionZh: '把真实掩膜分解为部件，为每个部件自动选择谐波阶数，再用系数重建纹样。',
            },
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/pattern-harmonics.png`,
              alt: 'Harmonic convergence grid from K = 1 to K = 20 with reconstruction error values',
              altZh: '从 K = 1 到 K = 20 的谐波收敛网格与重建误差',
              caption: 'Order K is the simplification knob: early harmonics give the general silhouette, higher orders recover notches and fine lobes.',
              captionZh: '阶数 K 就是简化旋钮：低阶给出大致轮廓，高阶逐步找回缺口与细花瓣。',
            },
          },
          {
            type: 'bullets',
            items: [
              'Symmetry merge clusters identical motifs under rotation and mirror. A third-moment normalization fixes the reflection convention, and a frequency-domain correlation prefilter gives a roughly twenty-fold speedup on the Baoxiang motif.',
              'A 27-instance rosette serializes to about 6.5 KB of PatternSpec JSON, small enough for a language model to write directly.',
              'Memory: the core layer is pure numpy and avoids OpenCV, so the GUI path preprocesses with OpenCV while the algorithm library stays lightweight.',
              'The repo reports ninety-four tests, all offline.',
            ],
            itemsZh: [
              '对称归并把旋转与镜像下的同形母题聚成一类；三阶矩规范化统一镜像约定，频域相关预筛在宝相花上带来约二十倍提速。',
              '一个 27 个曲线实例的团花序列化后约 6.5KB，小到足够让语言模型直接生成。',
              '取舍：核心算法层只用 numpy、不引 OpenCV；GUI 路径用 OpenCV 做预处理，算法库保持轻量。',
              '仓库报告九十四项测试，全部离线运行。',
            ],
          },
        ],
      },
      {
        title: 'PatternSpec as the Meeting Point',
        titleZh: 'PatternSpec 作为交汇点',
        blocks: [
          {
            type: 'paragraph',
            text: 'PatternSpec is the contract between human, rule engine and model. It lists named motifs and placements rather than pixels. A Fourier curve can also transform in coefficient space: scale, rotation, mirror and offset compose without resampling the contour, so shape and position stay decoupled. The project sketches a three-layer generation route around this spec: a planned language-model layer would write PatternSpec from a text brief, the implemented rule layer solves placements and renders the Fourier skeleton, and a planned diffusion layer would add material, lighting and brush-like richness while keeping the structure fixed.',
            textZh:
              'PatternSpec 是人、规则引擎与模型之间的契约：它列的是命名母题与摆放参数，不是像素。傅里叶曲线还能直接在系数域复合变换，缩放、旋转、镜像与平移都不需要重新采样轮廓，形状与位置因此解耦。项目围绕这份规格设计了三层生成路线：规划中的语言模型层根据文字描述生成 PatternSpec，已实现的规则层求解摆放并渲染傅里叶骨架，规划中的扩散层负责材质、光线与笔触质感，同时把结构锁住。',
          },
          {
            type: 'quote',
            text: 'The middle layer is the one that works today: PatternSpec in, validated placements and a deterministic Fourier render out. The diffusion layer is still a design target, not a finished feature.',
            textZh: '目前真正跑通的是中间层：输入 PatternSpec，输出经过校验的摆放与确定性的傅里叶渲染。扩散层仍是设计目标，不是已经完成的功能。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/pattern-real-002.jpg`,
              alt: 'Original Baoxiang floral pattern image used as a real test case',
              altZh: '用作真实测试样例的宝相花纹原图',
              caption: 'A real Baoxiang pattern card. The target is not pixel copying; the target is recovering the motif library and placements that would generate it.',
              captionZh: '一张真实的宝相花纹样卡。目标不是逐像素复刻，而是还原出能够生成它的母题库与摆放规则。',
            },
          },
        ],
      },
      {
        title: 'The Desktop Editor and Real Tests',
        titleZh: '桌面编辑器与真实纹样测试',
        blocks: [
          {
            type: 'paragraph',
            text: 'The desktop editor packages the algorithm for inspection. It loads an image, runs OpenCV preprocessing, decomposes motifs, lets the user fill closed line regions and recolor parts by clicking, supports symmetry merge for repeated motifs, and exports either a PNG or a PatternSpec JSON. The project reports three rounds of visual acceptance on eight real patterns, all passing, and later rounds fixed concrete bugs such as all-foreground hole filling, decoupling border stripping from title stripping, and switching connected components to eight-neighbor connectivity to match Moore tracing.',
            textZh:
              '桌面编辑器把算法包装成可检查的工具：载入图片、OpenCV 预处理、分解母题，允许在封闭线条区域内填色并点击部件改色，支持重复母题的对称归并，最后导出 PNG 或 PatternSpec JSON。项目记录了对八张真实纹样的三轮视觉验收并全部通过；后续修复轮处理了具体问题，例如全前景孔洞填充、标题条剥离与边框剥离解耦，以及把连通域改成八邻域以与 Moore 追踪保持一致。',
          },
          {
            type: 'bullets',
            items: [
              'Known limit 1: only outer contours are extracted. A motif with a hole, such as a fret center, reconstructs as solid until a contour tree is added.',
              'Known limit 2: connected-component marking is pure Python BFS, so a 1024-pixel image takes seconds; limit image size with max_side first.',
              'Known limit 3: the eight source motif images are kept locally, not in git, with sources documented in images/SOURCES.md.',
              'The planned diffusion stage (LoRA plus ControlNet with symmetry awareness) has not been implemented; the README lists it as planned.',
            ],
            itemsZh: [
              '已知限制一：只提取外轮廓。回纹中心孔这类含孔母题会被重建为实心，需要轮廓树才能补全。',
              '已知限制二：连通域标记是纯 Python BFS，1024 像素图需要数秒，建议先用 max_side 限缩尺寸。',
              '已知限制三：八张真实纹样源图保存在本地、未入 git，出处记录在 images/SOURCES.md。',
              '规划中的扩散阶段（LoRA 加对称感知 ControlNet）尚未实现，README 仍将其列为计划。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '真实纹样', labelEn: 'Real motifs', value: '8 张', valueEn: '8' },
              { label: '摆放模式', labelEn: 'Placement modes', value: '3 种', valueEn: '3' },
              { label: '谐波阶数范围', labelEn: 'Harmonic order', value: '5-20 阶', valueEn: '5-20' },
              { label: '测试（仓库自报）', labelEn: 'Tests (reported)', value: '94 项', valueEn: '94' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'artrealm3d-immersive-painting',
    title: 'ArtRealm3D: Walk Into a Painting, Then Pass the Quiz',
    titleZh: '艺境 ArtRealm3D：走进名画的三维画层，再完成一次学习检验',
    excerpt:
      'ArtRealm3D decomposes a masterpiece into procedural RGBA layers with depth, drives a six-chapter camera narrative through them, and closes the lesson with a backend-graded quiz whose answers never leave the server. A look at the rendering, the tour timeline and the limits of abstraction.',
    excerptZh:
      'ArtRealm3D 把名画拆成带深度的程序化 RGBA 画层，用六章镜头叙事穿过这些画层，并用后端判分、答案不下发的测验完成闭环。本文看渲染管线、导览时间线，以及这种抽象式重建的边界。',
    date: '2026-12',
    tags: ['AI for Education', 'Art Education', 'Three.js', 'Procedural Rendering', 'FastAPI'],
    category: 'ai-for-education',
    readTime: '8 min',
    status: 'published',
    cover: `${DIR}/artrealm-cover.jpg`,
    sections: [
      {
        title: 'A Painting with Depth, Not a Flat Page',
        titleZh: '有深度的名画，而不是一张网页',
        blocks: [
          {
            type: 'paragraph',
            text: 'ArtRealm3D is an immersive teaching platform for world-famous paintings. Its central design choice is extreme: no external painting images are used at all. Each masterpiece is described by a style recipe with a palette and geometry semantics, and a numpy plus Pillow renderer produces three or four RGBA layers with alpha and depth. The Starry Night has four layers, The Great Wave has four, and Girl with a Pearl Earring has three. A content-signature cache keyed by the recipe hash stores the generated layers and rebuilds if the cache is corrupted.',
            textZh:
              'ArtRealm3D 是一个面向世界名画的三维沉浸式教学平台，它最核心的设计选择很极端：完全不使用外部名画图片。每幅名画由一份风格处方描述，包含调色板与几何语义，numpy 加 Pillow 的渲染器据此生成三到四个带透明通道与深度的 RGBA 画层。《星月夜》四层，《神奈川冲浪里》四层，《戴珍珠耳环的少女》三层。按处方哈希签名建立的内容缓存负责保存图层，缓存损坏时会丢弃并重新渲染。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/artrealm-pipeline.svg`,
              alt: 'ArtRealm3D pipeline from knowledge base and procedural renderer to layer cache, Three.js scene, chapters and quiz',
              altZh: 'ArtRealm3D 管线：从知识库与程序化渲染器到图层缓存、Three.js 场景、章节与测验',
              caption: 'From a recipe to layers, from layers to a 3D scene, from chapters to a graded quiz.',
              captionZh: '从处方到画层，从画层到三维场景，从章节导览到判分测验。',
            },
          },
          {
            type: 'gallery',
            cols: 3,
            images: [
              {
                type: 'image',
                src: `${DIR}/artrealm-home.jpg`,
                alt: 'ArtRealm3D home page with three masterpiece cards: Starry Night, Great Wave and Girl with a Pearl Earring',
                altZh: 'ArtRealm3D 首页：星月夜、神奈川冲浪里与戴珍珠耳环的少女三张名画卡片',
                caption: 'The library page lists three masterpieces, their layer count and chapter count.',
                captionZh: '目录页列出三幅名画、各自的画层数与章节数。',
              },
              {
                type: 'image',
                src: `${DIR}/artrealm-ch2.jpg`,
                alt: 'Chapter two of the Starry Night tour zoomed into the swirling sky layer',
                altZh: '星月夜导览第二章：镜头放大到旋转的夜空画层',
                caption: 'Chapter two focuses the camera on the sky layer; the subtitle card explains the composition.',
                captionZh: '第二章把镜头聚焦到天空画层，字幕卡同步解释构图。',
              },
              {
                type: 'image',
                src: `${DIR}/artrealm-quiz.jpg`,
                alt: 'ArtRealm3D quiz page with multiple choice questions about the Starry Night',
                altZh: 'ArtRealm3D 测验页：关于星月夜的多选题',
                caption: 'The quiz page after the tour: three questions for each masterpiece, graded on the server.',
                captionZh: '导览之后的测验页：每幅名画三道题，由服务端判分。',
              },
            ],
          },
        ],
      },
      {
        title: 'Six Chapters That Drive the Camera',
        titleZh: '六章叙事驱动镜头',
        blocks: [
          {
            type: 'paragraph',
            text: 'The Three.js scene places each layer in 3D space at z equal to depth times 0.42. Layers breathe slightly on their own and react to pointer movement, which gives a parallax that a flat image cannot. A six-chapter narrative then drives the camera: intro, composition, era context, inner core, details and coda. Each chapter focuses on a layer or a region and shows a subtitle card; optional speech synthesis reads the card aloud. The tour timeline is pure JavaScript logic kept in a composable and covered by frontend tests, separate from the rendering engine.',
            textZh:
              'Three.js 场景按 z 等于 depth 乘 0.42 把各画层摆进三维空间。画层会轻微呼吸，并随指针移动产生视差，这是平面图片给不了的层次感。六章叙事随后驱动镜头：进入画中、构图分析、时代背景、精神内核、细节与尾声。每章聚焦某一画层或区域并配字幕卡，可选择用浏览器语音合成朗读。导览时间线是独立的纯 JavaScript 逻辑，放在 composable 里并有前端测试，与渲染引擎解耦。',
          },
          {
            type: 'bullets',
            items: [
              'Chapters auto-advance on a timer with pause, previous and next controls; switching chapters re-arms the timer.',
              'The scene supports pointer look-around, breathing micro-motion, a picture frame and depth fog.',
              'Three.js textures set SRGBColorSpace explicitly, otherwise colors wash out.',
              'The repo fixed an early bug where star halos pasted black squares over the sky; layers now paste with their own alpha mask.',
            ],
            itemsZh: [
              '章节按计时自动推进，配暂停、上一章与下一章；手动切章会重新设定计时器。',
              '场景支持指针环视、呼吸微动、画框与景深雾效。',
              'Three.js 纹理显式设置 SRGBColorSpace，否则画面会发灰发白。',
              '仓库修复过星晕把黑方块贴到天空上的早期问题，现在图层会用自己的透明通道作为遮罩粘贴。',
            ],
          },
        ],
      },
      {
        title: 'The Quiz Loop and the Answer-Leak Fix',
        titleZh: '测验闭环与答案泄露修复',
        blocks: [
          {
            type: 'paragraph',
            text: 'The lesson does not end at the coda. Each masterpiece has a three-question quiz, and the guide moves into it after the tour. Grading happens in the FastAPI backend, which returns a score, per-question correctness and an explanation for each choice, plus a short comment. The detail endpoint intentionally strips answer and explain fields, so a student cannot read the answers from network traffic before submitting. An early version leaked them in GET /api/masterpieces/{id}; the changelog records the fix and the frontend now reads explanations only from the graded result.',
            textZh:
              '课程并不在尾声结束。每幅名画配三道题的测验，导览结束后自动进入。判分在 FastAPI 后端完成，返回总分、逐题对错、每个选项的解析和一段评语。名画详情接口故意不返回 answer 与 explain 字段，学生无法在提交前从网络响应里提前看到答案。早期版本曾在 GET /api/masterpieces/{id} 泄露答案，变更记录写明了修复，前端现在只从判分结果里读取解析。',
          },
          {
            type: 'bullets',
            items: [
              'GET /api/masterpieces lists briefs; GET /api/masterpieces/{id} returns detail plus the layer manifest without quiz answers.',
              'POST /api/masterpieces/{id}/quiz validates answers and returns per-question explanations.',
              'POST with malformed input returns 400; unknown ids return 404.',
              'The repo reports 22 backend tests and a separate frontend timeline test script.',
            ],
            itemsZh: [
              'GET /api/masterpieces 返回列表；GET /api/masterpieces/{id} 返回详情与图层清单，不含测验答案。',
              'POST /api/masterpieces/{id}/quiz 校验答案并返回逐题解析。',
              '格式错误的提交返回 400，未知 id 返回 404。',
              '仓库报告 22 项后端测试与一份独立的前端时间线测试脚本。',
            ],
          },
          {
            type: 'paragraph',
            text: 'This is a small design detail with a clear teaching reason: an art history quiz loses its value if the answer is one browser devtools tab away, so the answer stays on the server until the learner commits to a choice.',
            textZh:
              '这是一个很小的设计细节，却有明确的教学理由：如果答案就在浏览器开发者工具的一个标签页里，艺术史测验就失去了意义，所以答案留在服务端，直到学习者真正提交选择。',
          },
        ],
      },
      {
        title: 'Design Choices and Limits',
        titleZh: '设计取舍与边界',
        blocks: [
          {
            type: 'paragraph',
            text: 'The procedural approach has a visible cost and a visible benefit. The benefit is a zero-image deployment where every layer is generated from a recipe, deterministic and cached, and where the abstraction makes compositional structure easy to point at. The cost is that the result is a stylized interpretation, not a faithful reproduction: the Starry Night scene is made of simple shapes and color fields, not Van Gogh brushwork. The project documents this plainly: layer roles are fixed semantic groups such as sky, hills, waves, village, cypress, pearl and figure, and the rendering is consciously an abstraction.',
            textZh:
              '程序化路线有一个看得见的代价，也有一个看得见的好处。好处是部署时零图片依赖：每个画层都由处方确定性地生成并缓存，抽象化的结构也更容易在讲解时被指认。代价是结果属于风格化诠释而非忠实复刻：《星月夜》场景由简化形状与色块组成，不是梵高的笔触。项目把这一点写得很直接：图层角色固定为天空、山丘、海浪、村庄、丝柏、珍珠、人物等语义层，渲染是有意为之的抽象。',
          },
          {
            type: 'bullets',
            items: [
              'Speech synthesis relies on the browser API and can occasionally drop an utterance in Chrome; subtitles stay visible either way.',
              'The cache signature covers layer data, not renderer code; after changing the renderer, data/generated must be cleared to re-render.',
              'The repo notes 27 tests in its early README and 22 in later docs; either way the suite is backend-focused and small.',
              'The platform is a teaching prototype, not a museum digitization pipeline; adding a new painting means writing a recipe and knowledge entry.',
            ],
            itemsZh: [
              '语音朗读依赖浏览器 API，Chrome 上偶发吞掉一句，字幕始终可见。',
              '缓存签名只覆盖图层数据、不覆盖渲染器代码；修改渲染器后需要清理 data/generated 重新生成。',
              '仓库早期 README 记录 27 项测试，后续文档写 22 项；无论哪个数字，测试都以服务端为主且规模不大。',
              '它是教学原型，不是博物馆数字化管线；新增一幅画意味着新写一份风格处方与知识条目。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '内置名画', labelEn: 'Masterpieces', value: '3 幅', valueEn: '3' },
              { label: '画层', labelEn: 'Layers', value: '3-4 层', valueEn: '3-4' },
              { label: '章节', labelEn: 'Chapters', value: '6 章', valueEn: '6' },
              { label: '测验题', labelEn: 'Quiz items', value: '每幅 3 题', valueEn: '3 each' },
            ],
          },
          {
            type: 'quote',
            text: 'The abstraction is the lesson: when a painting is rebuilt from layers and depth, composition stops being a vague word and becomes something the camera can move through.',
            textZh: '抽象本身就是课程：当一幅画由画层与深度重新搭起来，构图就不再是一个空泛的词，而变成镜头可以穿过的空间。',
          },
        ],
      },
    ],
  },
  {
    id: 'historysandbox-world-model',
    title: 'HistorySandbox: A History Class Where Students Can Intervene',
    titleZh: '读史 HistorySandbox：可以干预历史的历史课堂',
    excerpt:
      'Four scenarios, six acts each, a low-poly 3D sandbox, an AI narrator and a world model that accepts five commands. HistorySandbox lets students move, attack, retreat, ally and ask what-if questions, with every departure from the record marked as hypothetical.',
    excerptZh:
      '四个剧本、每个六幕、低多边形三维沙盘、AI 讲解员，以及接受五种命令的世界模型。HistorySandbox 让学生机动、进攻、后撤、结盟并提出假想问题，同时把每一步脱离史实的推演明确标为假想。',
    date: '2026-12',
    tags: ['AI for Education', 'History Education', 'World Model', 'Three.js', 'FastAPI'],
    category: 'ai-for-education',
    readTime: '9 min',
    status: 'published',
    cover: `${DIR}/history-cover.jpg`,
    sections: [
      {
        title: 'History as a Sandbox, Not a Timeline',
        titleZh: '把历史做成沙盘，而不是时间轴',
        blocks: [
          {
            type: 'paragraph',
            text: 'HistorySandbox takes four historical scenarios and turns each into a six-act 3D sandbox: the Age of Discovery from 1415 to 1522, the Battle of Red Cliffs in 208, the Silk Road from 138 BCE to 166, and Europe in the Second World War from 1939 to 1945. Each act has territory changes, actor positions, march arrows, flags and narration. A Three.js low-poly terrain maps latitude and longitude to world coordinates and supports raycast picking, so the camera can orbit and the scene can step forward with a timeline.',
            textZh:
              'HistorySandbox 选了四个历史剧本，每个拆成六幕三维沙盘：1415 到 1522 年的大航海时代、208 年的赤壁之战、公元前 138 年到公元 166 年的丝绸之路，以及 1939 到 1945 年的二战欧洲战场。每一幕包含疆域进退、势力位置、行军箭头、旗帜与讲解。Three.js 低多边形地形把经纬度映射到世界坐标，并支持射线拾取，镜头可以环绕，时间线可以逐步推进。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/history-pipeline.svg`,
              alt: 'HistorySandbox architecture: scenario pack, 3D sandbox, playback and narrator, info panel, world model commands and rule dynamics',
              altZh: 'HistorySandbox 架构：剧本包、三维沙盘、播放与讲解、信息面板、世界模型命令与规则动力学',
              caption: 'A scenario drives the sandbox; a narrator explains each act; the world model accepts five kinds of intervention.',
              captionZh: '剧本驱动沙盘，讲解员解释每一幕，世界模型接受五类干预。',
            },
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/history-home.jpg`,
                alt: 'HistorySandbox Age of Discovery scenario with scenario list, sandbox view and narration panel',
                altZh: 'HistorySandbox 大航海时代剧本：剧本列表、沙盘视图与讲解面板',
                caption: 'The Age of Discovery scenario: side list, 3D map, AI narrator and the act timeline share one screen.',
                captionZh: '大航海时代剧本：剧本列表、三维地图、AI 讲解员与幕时间线共处一屏。',
              },
              {
                type: 'image',
                src: `${DIR}/history-worldmodel.jpg`,
                alt: 'World model interactive panel with move, attack, alliance, retreat and hypothetical modes',
                altZh: '世界模型交互面板：机动、进攻、结盟、后撤与假想推演五种模式',
                caption: 'The world model panel offers move, attack, alliance, retreat and hypothetical counterfactual prompts.',
                captionZh: '世界模型面板提供机动、进攻、结盟、后撤与假想反事实五种入口。',
              },
            ],
          },
        ],
      },
      {
        title: 'The Narrator and the Offline Classroom',
        titleZh: '讲解员与离线课堂',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each act carries background, narration, spirit core, historical significance and actor strengths. The AI narrator explains the current act with a typewriter effect, and learners can type a question such as why Sun Quan agreed to an alliance. The LLM is optional: when no key is configured, a local retrieval engine answers from the scenario text, and narration falls back to pre-written scripts. The whole flow runs with no network, which matters for a classroom.',
            textZh:
              '每一幕都带有背景、沙盘解说、精神内核、历史意义与各方势力信息。AI 讲解员用打字机效果讲当前一幕，学习者也可以提问，例如孙权为什么同意结盟。LLM 是可选项：没有配置 Key 时，本地检索引擎会从剧本文本里找答案，讲解则回退到预写文稿。整套流程断网也能运行，这对课堂很重要。',
          },
          {
            type: 'bullets',
            items: [
              'Local retrieval slices Chinese text with a sliding window, so no tokenizer dependency is needed.',
              'The narrator uses a generation token to cancel in-flight typewriter output when switching acts quickly.',
              'The narration panel watches both event id and step id, so switching scenarios at the same act number refreshes correctly.',
              'The ask endpoint accepts a question and top_k retrieval size; narration accepts event_id, step_id and style.',
            ],
            itemsZh: [
              '本地检索对中文按滑窗切词，不需要额外分词依赖。',
              '讲解员用 generation token 取消在途的打字输出，快速切幕不会串音。',
              '讲解面板同时监听剧本 id 与幕 id，同幕号切换剧本时也能正确刷新。',
              '问答接口接收问题与 top_k 检索数；讲解接口接收 event_id、step_id 与 style。',
            ],
          },
        ],
      },
      {
        title: 'The World Model: Five Commands',
        titleZh: '世界模型：五种干预命令',
        blocks: [
          {
            type: 'paragraph',
            text: 'The sandbox becomes a world model when the learner can change it. The simulate endpoint accepts five commands. Move clamps an actor to an allowed range. Attack fights the nearest enemy with strength and morale losses, and returns a structured 409 when no enemy exists. Retreat falls back toward home territory. Alliance changes camp relationships. Hypothetical asks a what-if question and returns a counterfactual narrative, using an LLM when available or a local rule engine otherwise. A simulated step is stored with id equal to 900 plus the step id and hypothetical set to true, and the frontend applies it incrementally to the 3D scene.',
            textZh:
              '当学习者可以改变局势，沙盘就变成了世界模型。simulate 接口接受五种命令：机动把势力移动到允许范围内；进攻向最近敌军开战并造成兵力与士气损耗，无敌军时返回结构化的 409；后撤退向己方区域；结盟改变阵营关系；假想推演提出一个如果问题并返回反事实叙述，有 LLM 时用 LLM，否则用本地规则引擎。模拟步的 id 固定为 900 加原幕号，hypothetical 为真，前端把它增量应用到三维场景。',
          },
          {
            type: 'bullets',
            items: [
              'Rule dynamics evolve strength, morale and position deterministically. Home defense bonus checks every territory polygon of an actor, not only the first one.',
              'Hypothetical steps are labeled in the panel as hypothetical simulation, not shown as an act number, and carry a distinct marker.',
              'When a single-camp act has no enemy, the back end returns a structured 409 and the front end disables the attack button as a second guard.',
              'The panel updates strength bars after simulation, and the camera resumes auto-rotation while paused.',
            ],
            itemsZh: [
              '规则动力学按确定性规则演化兵力、士气与位置。主场防御加分会检查势力的全部疆域多边形，而不是只看第一个。',
              '假想步在面板中明确标为假想推演，不显示为第几幕，并带独立标记。',
              '单阵营幕没有敌人时，后端返回结构化 409，前端同时禁用进攻按钮作为第二道保险。',
              '推演后面板会同步更新兵力强度条，暂停时镜头恢复自动环绕。',
            ],
          },
          {
            type: 'paragraph',
            text: 'The design keeps a clear line between recorded history and intervention. The original acts remain intact in the scenario data; simulated steps sit beside them with sentinel identifiers and explicit flags, so a teacher and a class can compare the real outcome with the counterfactual path without confusing the two.',
            textZh:
              '这个设计在史实记录与干预之间画了一条清楚的线：原始幕数据保持不变，模拟步用哨兵 id 与显式标记放在旁边，老师和学生可以把真实结局与反事实路径并排对比，而不会把两者混为一谈。',
          },
        ],
      },
      {
        title: 'What It Teaches',
        titleZh: '它教给学生什么',
        blocks: [
          {
            type: 'paragraph',
            text: 'A timeline tells students what happened. A world model asks them what could have happened and why one path was chosen. The Red Cliffs scenario becomes more than a date when a learner moves an army, sees supply lines stretch and hears the narrator explain the consequences. The code deliberately exposes the rule engine, the strengths, the defense bonus and the structured refusal states, so the counterfactual stays inspectable rather than becoming a single confident sentence from a model.',
            textZh:
              '时间轴告诉学生发生了什么，世界模型则追问本来还可能怎样，以及为什么历史走了这一条路。当学习者移动一支军队、看到补给线拉长、听讲解员解释后果，赤壁之战就不再只是一个年份。代码把规则引擎、兵力数据、防御加成与结构化拒绝状态都摆在外面，让反事实保持可检查，而不是变成模型口中一句自信的断言。',
          },
          {
            type: 'bullets',
            items: [
              'Scenario data is plain JSON; adding an event means writing a script with acts, actors, territories and narration.',
              'The backend exposes events, narrate, ask, simulate and health endpoints; all narration, Q&A and counterfactuals have local fallbacks.',
              'The repo reports twenty-seven backend tests, including structured 409 paths and every simulation command.',
              'The current frontend and data are Chinese-first; the scenario texts are written as classroom narration rather than encyclopedia entries.',
            ],
            itemsZh: [
              '剧本数据是普通 JSON，新增历史事件就是写一份包含各幕、势力、疆域与讲解的脚本。',
              '后端提供 events、narrate、ask、simulate 与 health 接口；讲解、问答与反事实都有本地回退。',
              '仓库报告二十七项后端测试，覆盖结构化 409 路径与全部推演命令。',
              '当前前端与剧本以中文为主，文本按课堂讲解来写，而不是百科条目。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '历史剧本', labelEn: 'Scenarios', value: '4 个', valueEn: '4' },
              { label: '每剧本幕数', labelEn: 'Acts per scenario', value: '6 幕', valueEn: '6' },
              { label: '推演命令', labelEn: 'World commands', value: '5 种', valueEn: '5' },
              { label: '测试（仓库自报）', labelEn: 'Tests (reported)', value: '27 项', valueEn: '27' },
            ],
          },
          {
            type: 'quote',
            text: 'Intervening in a sandbox is only useful if the boundary between what happened and what might have happened stays visible. The sentinel step and the hypothetical flag are there to keep that boundary honest.',
            textZh: '沙盘干预只有在史实与假想的分界始终可见时才有教学价值，哨兵步与假想标记的作用就是守住这条边界。',
          },
        ],
      },
    ],
  },
  {
    id: 'techlearnstudio-hyperframes',
    title: 'TechLearnStudio: Turning Technical Docs into Hyperframes',
    titleZh: 'TechLearnStudio：把技术文档拆成可交互的超帧',
    excerpt:
      'TechLearnStudio reads docs and lectures, composes frame-driven interactive web slides with SVG animations, and stores them for a reveal.js player. This walkthrough covers the hyperframe model, the three decoupled modules and the parts that are still stubs.',
    excerptZh:
      'TechLearnStudio 读取技术文档与讲义，自动编排帧驱动的可交互网页课件与 SVG 动画，再交给 reveal.js 播放器。本文拆解超帧模型、三个解耦模块，以及目前仍是占位的部分。',
    date: '2026-12',
    tags: ['AI for Education', 'Hyperframes', 'Interactive Slides', 'SVG', 'FastAPI'],
    category: 'ai-for-education',
    readTime: '9 min',
    status: 'published',
    cover: `${DIR}/techlearn-library.jpg`,
    sections: [
      {
        title: 'The Gap Between Long Docs and Dense Videos',
        titleZh: '长文档与高密度视频之间的空隙',
        blocks: [
          {
            type: 'paragraph',
            text: 'Official documentation is long and hard to route through. Video tutorials have low information density: thirty minutes often contain five minutes of substance. Authoring custom animations in Manim or Motion Canvas is powerful but demands a programming skill most lecturers do not have. TechLearnStudio targets the middle: read a technical source, extract the design motivation, core abstraction and a minimal runnable example, then compile them into frame-driven interactive web slides with local animations. The repository covers seven sources: Python, Rust, Go and TypeScript docs, plus signal processing, wireless communication and large language model courses.',
            textZh:
              '官方文档很长，新人不容易找到主线；视频教程信息密度又低，三十分钟里常常只有五分钟干货；用 Manim 或 Motion Canvas 手写动画很灵活，但门槛高到大多数讲师不会写。TechLearnStudio 瞄准中间地带：读取技术资料，抽取设计动机、核心抽象与最小可运行示例，再编译成带局部动画的帧驱动交互网页课件。仓库覆盖七个内容源：Python、Rust、Go、TypeScript 文档，以及信号与系统、无线通信、大模型原理三门专业课。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/techlearn-pipeline.svg`,
              alt: 'TechLearnStudio architecture: hyperframe definition, Studio producer, Backend repository and Frontend player',
              altZh: 'TechLearnStudio 架构：超帧定义、Studio 生产者、Backend 仓库与 Frontend 播放器',
              caption: 'Studio produces frames, Backend stores and serves them, Frontend renders reveal.js sections with the hyperframes plugin.',
              captionZh: 'Studio 生产帧文件，Backend 存储与托管，Frontend 用 hyperframes 插件渲染 reveal.js 页面。',
            },
          },
          {
            type: 'paragraph',
            text: 'A recent local run tells the practical story better than a diagram. With the backend on port 8010, the scheduler checked all seven sources, saw seven content changes and published fourteen courses with zero errors. The course library then showed fourteen cards, from Python asynchronous programming and decorators to Rust ownership and borrowing, Go goroutines and interfaces, TypeScript type systems and generics, signal convolution and Fourier transforms, OFDM and wireless channel models, attention mechanisms and Transformer architecture.',
            textZh:
              '一次本地实跑比示意图更能说明问题：后端跑在 8010 端口，调度器检查了全部七个内容源，发现七处内容变化，发布十四门课程且零错误。课程库随即显示十四张卡片，从 Python 异步编程与装饰器，到 Rust 所有权与借用、Go goroutine 与接口、TypeScript 类型系统与泛型、信号卷积与傅里叶变换、OFDM 与无线信道模型、注意力机制与 Transformer 架构。',
          },
        ],
      },
      {
        title: 'What a Hyperframe Is',
        titleZh: '什么是超帧',
        blocks: [
          {
            type: 'paragraph',
            text: 'A hyperframe is a learning unit that behaves like a small stateful web page, not a static slide. Structurally it has an id, a title, a layout, blocks and speaker notes. Blocks can be text, code, formulas, diagrams or runnable examples, and each can carry a fragment index so reveal.js reveals them step by step. Three ideas make it hyper: hyper-links let any element jump to another frame, forming a knowledge graph instead of a linear deck; hyper-media embeds SVG, SMIL, KaTeX formulas and code inside a frame; hyper-timeline allows narration, animation and execution tracks to run in parallel.',
            textZh:
              '超帧是学习内容的最小单元，它像一张带状态机的小网页，而不是静态幻灯片。结构上它由 id、标题、布局、内容块与讲者备注组成；内容块可以是文本、代码、公式、示意图或可运行示例，每块可带分步序号，由 reveal.js 按 fragment 依次展开。让它成为超帧的是三个想法：超链接让任意元素跳到另一帧，形成知识图谱而不是线性幻灯片；超媒体把 SVG、SMIL 动画、KaTeX 公式与代码放进同一帧；超时间线让讲解、动画与代码执行多条轨道并行。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/techlearn-frame.jpg`,
              alt: 'A CLI lesson frame in the Portal demo: a terminal-style frame with install and demo commands',
              altZh: '门户演示中的命令行教学帧：终端风格的安装与运行命令示例',
              caption: 'A frame from the portal demo: a terminal-style lesson step. The player supports linear fragment playback and outline jumps.',
              captionZh: '门户演示里的一帧：终端风格的教学步骤。播放器支持线性分步播放与大纲跳转。',
            },
          },
        ],
      },
      {
        title: 'Studio, Backend, Frontend',
        titleZh: '生产者、仓库、播放器',
        blocks: [
          {
            type: 'paragraph',
            text: 'The three modules communicate over HTTP and can run as separate processes. Studio is the producer: a crawler works through seven registered sources, a composer turns a section into frames with an LLM and a rule fallback, an animation client fetches SVG or SMIL from the backend, and a scheduler patrols with APScheduler, diffs content fingerprints and publishes versioned updates. Backend is the repository: FastAPI with SQLModel and SQLite provides course and frame CRUD, static hosting, an admin token that rejects all writes when unset, in-memory search and a sandbox endpoint that currently only echoes. Frontend is the consumer: Vue 3, reveal.js and a custom hyperframes plugin.',
            textZh:
              '三个模块通过 HTTP 通信，可以作为独立进程运行。Studio 是生产者：爬虫遍历七个注册内容源，composer 用 LLM 加规则回退把章节组织成帧，动画客户端向后端取 SVG 或 SMIL，调度器用 APScheduler 巡检、比对内容指纹并发布版本化更新。Backend 是仓库：FastAPI 加 SQLModel 与 SQLite，提供课程与帧的增删改查、静态托管、未配置就拒绝一切写入的 admin token、内存搜索与目前只会回显的 sandbox 端点。Frontend 是消费者：Vue 3、reveal.js 与自研 hyperframes 插件。',
          },
          {
            type: 'bullets',
            items: [
              'Four SVG/SMIL animation templates live in the backend animation generator: convolution, ownership, OFDM and attention.',
              'Composer composes with an LLM when configured and falls back to rules; animation requests degrade to a static placeholder when not available.',
              'Publishing is idempotent per course_id, so a title rename updates the same course instead of creating a duplicate.',
              'Tests: 64 pytest tests including a real uvicorn e2e process, plus 25 frontend pure-function tests.',
            ],
            itemsZh: [
              '后端的动画生成器提供四个 SVG/SMIL 模板：卷积、所有权、OFDM 与注意力。',
              'composer 在有 LLM 时调用模型，否则走规则回退；动画请求不可用时降级为静态占位图。',
              '发布按 course_id 幂等，标题改名会更新同一门课而不是新建重复条目。',
              '测试：64 项 pytest，包含启动真实 uvicorn 子进程的端到端测试，另有 25 项前端纯函数测试。',
            ],
          },
        ],
      },
      {
        title: 'Live Demo and Honest Limits',
        titleZh: '实跑结果与诚实的边界',
        blocks: [
          {
            type: 'paragraph',
            text: 'The current build is honest about being an MVP. The most visible missing piece is the runnable sandbox: the endpoint echoes its input instead of executing code, so the interactive example blocks are not truly executed in the browser. Reveal.js, highlight.js and KaTeX load from a CDN, which means offline playback degrades. Code blocks are read-only, search is an in-memory placeholder, and there is no learning path or progress persistence. The repo status table marks M1 through M7 as implemented and M8 polish as pending.',
            textZh:
              '当前版本很清楚自己还是 MVP。最明显的缺口是可运行沙箱：sandbox 端点只回显输入而不执行代码，所以交互式示例块并没有在浏览器里真正运行。reveal.js、highlight.js 与 KaTeX 从 CDN 动态加载，离线播放会降级。代码块是只读的，搜索是内存占位，也还没有学习路径与进度持久化。仓库状态表把 M1 到 M7 标为已实现，M8 打磨列为待完成。',
          },
          {
            type: 'bullets',
            items: [
              'Reveal.js, highlight.js and KaTeX are still loaded from CDN; localizing them is on the todo list.',
              'The sandbox is a safe stub. Wiring Pyodide or Docker is listed as the core missing feature.',
              'Search is an in-memory placeholder; learning paths and progress storage are not implemented.',
              'The front end has no TypeScript and no Monaco code editor in this build.',
            ],
            itemsZh: [
              'reveal.js、highlight.js 与 KaTeX 仍从 CDN 加载，本地化依赖还在待办列表里。',
              'sandbox 是安全占位实现，接入 Pyodide 或 Docker 被列为核心缺口。',
              '搜索是内存占位，学习路径与进度存储尚未实现。',
              '当前前端没有 TypeScript，也没有 Monaco 代码编辑器。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '解耦模块', labelEn: 'Modules', value: '3 个', valueEn: '3' },
              { label: '内容源', labelEn: 'Sources', value: '7 个', valueEn: '7' },
              { label: '本地实跑课程', labelEn: 'Courses in local run', value: '14 门', valueEn: '14' },
              { label: '动画模板', labelEn: 'SVG templates', value: '4 个', valueEn: '4' },
            ],
          },
          {
            type: 'quote',
            text: 'A good learning frame does not have to animate everything. It needs to reveal the right idea at the right step and keep the rest of the page inspectable.',
            textZh: '好的教学帧不必把所有东西都做成动画，它只需要在正确的步骤呈现正确的想法，并让页面其余部分保持可检查。',
          },
        ],
      },
    ],
  },
  {
    id: 'gesturecoach-painting-process',
    title: 'GestureCoach: Judging the Painting Process, Not Just the Painting',
    titleZh: 'GestureCoach：评的是绘画过程，不只是画作',
    excerpt:
      'GestureCoach treats painting as motion. MediaPipe landmarks feed joint angles, trajectory and rhythm features, then improved DTW and Procrustes MPJPE diagnose four axes of deviation and return coach-like feedback. The prototype runs on synthetic data; real artist recordings and a user study are next.',
    excerptZh:
      'GestureCoach 把绘画看作运动：MediaPipe 关键点提取关节角度、轨迹与节奏特征，再用改进 DTW 与 Procrustes MPJPE 从四个轴诊断偏差并给出教练式反馈。原型目前跑在合成数据上，下一步是真实画家录制与用户研究。',
    date: '2026-12',
    tags: ['AI for Education', 'Art Education', 'Gesture Analysis', 'DTW', 'Krita'],
    category: 'ai-for-education',
    readTime: '10 min',
    status: 'published',
    cover: `${DIR}/gesture-cover.jpg`,
    sections: [
      {
        title: 'Process-Oriented Feedback',
        titleZh: '过程导向的绘画反馈',
        blocks: [
          {
            type: 'paragraph',
            text: 'Most painting tools evaluate the finished picture. GestureCoach asks a different question: how did the learner move their hand while making it? The project is a process-oriented skill assessment system. It represents an artist technique as a motion template, diagnoses a learner deviation across several axes, and turns that diagnosis into concrete corrective advice. The current phase is a working prototype rather than a finished product: MediaPipe and the LLM are optional, and the full loop runs offline on synthetic hand sequences.',
            textZh:
              '大多数绘画工具评估的是完成后的画面，GestureCoach 换了一个问题：学习者画的时候手部是怎么动的？这个项目做过程导向的技能评估：把艺术家技法表示为动作模板，从多个轴诊断学习者的偏差，再把诊断变成具体的纠正建议。当前阶段是能跑通的原型而不是成品：MediaPipe 与 LLM 都是可选项，完整闭环可以在合成手部序列上离线运行。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/gesture-pipeline.svg`,
              alt: 'GestureCoach pipeline from video through MediaPipe, features, DTW, diagnosis and feedback, plus vision path and gesture commands',
              altZh: 'GestureCoach 管线：从视频经 MediaPipe、特征、DTW、诊断与反馈，加上视觉路径与手势指令',
              caption: 'Tracking, features, template, DTW, diagnosis, feedback; a parallel vision path refines landmarks and the Krita plugin consumes canvas commands.',
              captionZh: '追踪、特征、模板、DTW、诊断、反馈；一条并行视觉路径细化关键点，Krita 插件负责执行画布指令。',
            },
          },
        ],
      },
      {
        title: 'From Landmarks to a Technique Signature',
        titleZh: '从关键点到技法特征',
        blocks: [
          {
            type: 'paragraph',
            text: 'The feature pipeline starts with twenty-one MediaPipe hand landmarks. Occlusion gaps are filled by interpolation and smoothing, then coordinates are normalized relative to the wrist so scale and position do not dominate. Three feature families describe technique: joint angles from finger PIP and DIP joints, trajectory features including speed, acceleration and curvature of the brush tip, and rhythm features from a Hann-windowed FFT power spectral density of the trajectory. Each painting stage, sketch, block-in or detail, has its own artist template with per-finger angle statistics.',
            textZh:
              '特征管线从二十一个 MediaPipe 手部关键点开始。遮挡缺口用插值与平滑补上，随后以手腕为原点归一化坐标，避免尺度和位置主导比较。三类特征描述技法：手指 PIP 与 DIP 关节的关节角序列，笔尖轨迹的速度、加速度与曲率，以及对轨迹做 Hann 窗 FFT 得到的节奏功率谱。起稿、铺色、细节刻画三个阶段各自保存艺术家模板与每指角度统计。',
          },
          {
            type: 'bullets',
            items: [
              'Improved DTW cost: d(i, j) = alpha * ||l_i - r_j||_2 + beta * (1 - cos(l_i, r_j)), with alpha 0.6 and beta 0.4 by default.',
              'Procrustes alignment followed by mean per-joint position error measures spatial deviation along the DTW path.',
              'A sliding window of 90 frames with stride 15 at 30 fps feeds the realtime path; offline mode compares full sequences.',
              'Severity thresholds are 0.85 for good and 0.65 for minor; posture rules flag grip PIP angles over 95 degrees and wrist bends over 45 degrees.',
              'Speed outside 0.05 to 1.5 normalized units gets a temporal warning.',
            ],
            itemsZh: [
              '改进 DTW 代价：d(i, j) = alpha * ||l_i - r_j||_2 + beta * (1 - cos(l_i, r_j))，默认 alpha 0.6、beta 0.4。',
              '在 DTW 路径上先做 Procrustes 对齐，再用平均每关节位置误差衡量空间偏差。',
              '30fps 下窗口 90 帧、步长 15 帧驱动实时路径，离线模式比较完整序列。',
              '严重度阈值：good 为 0.85，minor 为 0.65；姿态规则在握笔 PIP 角超过 95 度或手腕弯曲超过 45 度时报警。',
              '速度超出 0.05 到 1.5 归一化单位范围时给出时间维度警告。',
            ],
          },
        ],
      },
      {
        title: 'Feedback That Sounds Like a Coach',
        titleZh: '像教练一样的反馈',
        blocks: [
          {
            type: 'paragraph',
            text: 'Diagnosis is split into four axes. Spatial deviation uses Procrustes MPJPE along the DTW path. Posture deviation compares joint angle z-scores against the template and adds rigid grip checks. Direction deviation runs a cosine-only DTW on frame-to-frame motion vectors. Temporal deviation compares speed distribution and rhythm energy. The rule engine converts these into Chinese guidance and separates rigid constraints, such as grip and wrist bend, from elastic suggestions, such as speed and style. An optional GPT-4o rewrite can polish the language, but failure falls back to rules and the wording stays supportive, saying you could try rather than you are wrong.',
            textZh:
              '诊断拆成四个轴：空间轴沿 DTW 路径算 Procrustes MPJPE；姿态轴比较关节角 z 分数并加入握笔刚性检查；方向轴只对帧间运动向量做余弦 DTW；时间轴比较速度分布与节奏能量。规则引擎把结果转成中文指导，并把握笔、手腕弯曲这类刚性约束与速度、风格这类弹性建议分开。可选接 GPT-4o 改写语言，失败时回退规则，措辞保持支持性，说可以尝试而不是你错了。',
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/gesture-panel-annotation.jpg`,
                alt: 'GestureCoach teacher annotation panel for marking student artwork',
                altZh: 'GestureCoach 教师批注面板，用于在学生作品上标注',
                caption: 'Teacher annotation panel: mark a student artwork and keep it as a classroom teaching case.',
                captionZh: '教师批注面板：在学生作品上标注，并保存为课堂教学案例。',
              },
              {
                type: 'image',
                src: `${DIR}/gesture-panel-classroom.jpg`,
                alt: 'GestureCoach classroom co-creation group panel with concept input and group generation',
                altZh: 'GestureCoach 课堂分组共创面板：小组构思输入与生成',
                caption: 'Classroom co-creation: a group describes a concept together, then the system generates an oil painting for discussion.',
                captionZh: '课堂分组共创：小组成员共同描述一个构思，系统生成油画用于课堂讨论。',
              },
            ],
          },
        ],
      },
      {
        title: 'Vision Path, Gesture Commands and Classroom',
        titleZh: '视觉并行路径、手势指令与课堂',
        blocks: [
          {
            type: 'paragraph',
            text: 'A parallel visual path handles the brush. A YOLOv5-style detector finds the brush region, a U-Net separates background, hand and brush, and the brush mask marks occluded landmarks as missing before interpolation. Each learned component has a deterministic heuristic fallback. A StageNet combining ST-GCN skeleton graph convolution with a Bi-GRU head segments a recording into sketch, block-in and detail stages, with a heuristic fallback based on speed and curvature. In version four, a gesture command pipeline maps recognized hand gestures such as open palm, fist, pinch, victory or ok to canvas operations. GLM chooses a context-aware operation when available; a fixed rule table keeps it working offline. The backend only decides a declarative command; the Krita plugin executes it locally.',
            textZh:
              '一条并行视觉路径负责画笔：YOLOv5 风格检测器找出画笔区域，U-Net 分离背景、手与画笔，画笔掩膜把被遮挡的关键点标记为缺失再交给插值。每个学习组件都有确定性的启发式回退。结合 ST-GCN 骨架图卷积与 Bi-GRU 头的 StageNet 把录制自动分成年起稿、铺色与细节阶段，也有基于速度与曲率的启发式回退。第四版加入手势指令管线，把张开手掌、握拳、捏合、比耶、OK 等识别手势映射到画布操作；有 GLM 时由模型结合上下文选择操作，没有时固定规则表保证离线可用。后端只决定一条声明式指令，Krita 插件在本地执行。',
          },
          {
            type: 'bullets',
            items: [
              'Valid gesture labels include no_hand, open_palm, fist, pinch, point_index, two_finger, thumbs_up, thumbs_down, victory and ok.',
              'Canvas operations include set_brush, set_color, pick_color, undo, redo, clear_layer, new_layer, zoom, pan, rotate_canvas, save_document, start_stroke, end_stroke, deselect and toggle_eraser.',
              'The Krita plugin ships a procedural oil landscape demo canvas that draws sky, mountains, ground, tree and brushwork layers.',
              'Classroom groups are stored in SQLite with a collecting, discussing and completed status; artwork archive and teacher annotations back the teaching workflow.',
            ],
            itemsZh: [
              '可用手势标签包括 no_hand、open_palm、fist、pinch、point_index、two_finger、thumbs_up、thumbs_down、victory 与 ok。',
              '画布操作包括 set_brush、set_color、pick_color、undo、redo、clear_layer、new_layer、zoom、pan、rotate_canvas、save_document、start_stroke、end_stroke、deselect 与 toggle_eraser。',
              'Krita 插件自带一幅程序化油画风景演示画布，分层绘制天空、远山、地面、树木与笔触。',
              '课堂小组存在 SQLite 里，带收集中、研讨中与已完成三种状态；作品档案与教师批注支撑教学流程。',
            ],
          },
        ],
      },
      {
        title: 'Research Status and What Is Missing',
        titleZh: '研究状态与仍缺的部分',
        blocks: [
          {
            type: 'paragraph',
            text: 'The repository is explicit that the current demo data is synthetic. Synthetic hand sequences and RGB frames let tests run without a camera and cover the whole pipeline deterministically. Real value depends on artist recordings and a properly approved user study. The data collection package already contains an IRB application, consent forms for artists and learners, a recording protocol, annotation guidelines, a learner study protocol, a questionnaire, an expert rubric, an annotation tool and an ingestion script. The paper draft marks the learning-effect and user-perception results as pending.',
            textZh:
              '仓库明确写着当前演示数据是合成的。合成手部序列与 RGB 帧让测试不依赖摄像头，也能确定性地覆盖整条管线。真正的说服力取决于画家录制与合规审批后的用户研究。数据采集包已经包含 IRB 申请、画家与学习者知情同意书、录制协议、标注指南、学习者研究协议、问卷、专家评分标准、标注工具与数据摄入脚本。论文草稿把学习效果与用户感知的结果标为待补。',
          },
          {
            type: 'bullets',
            items: [
              'The lab changelog reports 332 tests for GestureCoach, while an earlier README line mentions a smaller synthetic suite; the project has grown in stages.',
              'The paper is an IJCAI 2027 draft reported at roughly eighty percent, with real data collection on the critical path.',
              'MediaPipe and the LLM client are optional by design, which keeps a classroom demo possible without a GPU or API key.',
              'No real artist templates are included in git; the prototype ships a synthetic demo dataset instead.',
            ],
            itemsZh: [
              '实验室变更记录报告 GestureCoach 有 332 项测试，较早的 README 提到的是较小的合成测试集，项目分阶段长大。',
              '论文是 IJCAI 2027 草稿，进度约八成，真实数据采集在关键路径上。',
              'MediaPipe 与 LLM 客户端按设计都是可选的，课堂演示不需要 GPU 或 API Key 也能进行。',
              'git 中没有真实艺术家模板，原型自带的是合成演示数据集。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: '诊断轴', labelEn: 'Diagnosis axes', value: '4 轴', valueEn: '4' },
              { label: '手部关键点', labelEn: 'Landmarks', value: '21 个', valueEn: '21' },
              { label: '手势 / 画布操作', labelEn: 'Gestures / ops', value: '10 / 16', valueEn: '10 / 16' },
              { label: '测试（仓库自报）', labelEn: 'Tests (reported)', value: '332 项', valueEn: '332' },
            ],
          },
          {
            type: 'quote',
            text: 'A painting coach should not tell a learner that the picture is wrong. It should tell them what their hand did at a specific moment and what they could try next.',
            textZh: '绘画教练不该告诉学习者这幅画是错的，而应该告诉他某一刻手是怎么动的，以及下一步可以怎么试。',
          },
        ],
      },
    ],
  },
  {
    id: 'artilus-algohub-platform',
    title: 'Artilus and AlgoHub: The Platform Layer of an Art Lab',
    titleZh: 'Artilus 与 AlgoHub：一个艺术实验室的平台层',
    excerpt:
      'Artilus is the front door: a walkable 3D museum, a close-looking scan exhibit, a remix studio, a sandbox market and live labs. AlgoHub is the backstage agent platform: a probe SDK, three capability tiers and a sandbox for long-tail algorithm tasks. This last post covers both and where they stop.',
    excerptZh:
      'Artilus 是对外入口：可漫游的三维美术馆、高清扫描观察展、创变工坊、沙盒交易市场与在线实验台。AlgoHub 是后台智能体中台：观测 SDK、三层能力体系与面向长尾算法任务的沙箱。最后一篇同时介绍两者，也说明它们停在哪里。',
    date: '2026-12',
    tags: ['AI for Art', 'Platform', 'Portal', 'Agent', 'FastAPI'],
    category: 'ai-for-art',
    readTime: '11 min',
    status: 'published',
    cover: `${DIR}/portal-gallery.jpg`,
    sections: [
      {
        title: 'Artilus: A Walkable Index of the Lab',
        titleZh: 'Artilus：把实验室做成可漫游的索引',
        blocks: [
          {
            type: 'paragraph',
            text: 'Artilus is the portal that introduces the nine projects. It is built with Vue 3, Vue Router, Pinia, vue-i18n and axios on the front end, and FastAPI on the back end at port 8760. Four languages are supported, including Arabic right-to-left layout, and the interface switches between light and dark themes. Its routes cover a home page with a motion lab, a museum with twenty-one paintings, a close-looking scan exhibit, reimagine views, a remix studio, a market, a demo page for each project and a research archive. Missing local media hides its card instead of failing the page.',
            textZh:
              'Artilus 是介绍九个项目的门户，前端用 Vue 3、Vue Router、Pinia、vue-i18n 与 axios，后端是监听 8760 端口的 FastAPI。它支持四种语言（含阿拉伯语从右到左排版），界面可在明暗主题间切换。路由覆盖带图生视频实验台的首页、馆藏二十一幅画的空间展厅、高清扫描观察展、名画再创作、创变工坊、展位交易、各项目独立演示页与研究档案。本地素材缺失时卡片自动隐藏，而不是让整页失败。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/artilus-architecture.svg`,
              alt: 'Artilus architecture: Vue frontend pages, FastAPI routers, local Blender and media assets, SQLite state',
              altZh: 'Artilus 架构：Vue 前端页面、FastAPI 路由、本地 Blender 与媒体素材、SQLite 状态',
              caption: 'One FastAPI process serves the SPA, allowlisted local media, SQLite-backed market state and lazy bridges to DotArtKit and video providers.',
              captionZh: '一个 FastAPI 进程同时托管单页应用、白名单本地媒体、SQLite 交易状态，以及懒加载的 DotArtKit 与视频提供方桥接。',
            },
          },
          {
            type: 'gallery',
            cols: 2,
            images: [
              {
                type: 'image',
                src: `${DIR}/portal-home.jpg`,
                alt: 'Artilus home page in English with a 3D museum hall and key statistics',
                altZh: 'Artilus 英文首页：三维美术馆展厅与关键数据',
                caption: 'Home in English: 21 paintings, a six-chapter guided tour, one editable 3D world and eight rentable booths.',
                captionZh: '英文首页：二十一中期馆藏、六章导览、一个可编辑三维世界与八个可租展位。',
              },
              {
                type: 'image',
                src: `${DIR}/portal-scan.jpg`,
                alt: 'Hi-Res Close-Looking Exhibition page with the Starry Night zoomed in and hotspot notes',
                altZh: '高清扫描观察展页面：放大《星月夜》并展示细节热点与导览卡片',
                caption: 'Close-looking scan exhibit: seven works with deep zoom, hotspots, 3x detail crops and an art education guide.',
                captionZh: '高清扫描观察展：七幅作品支持深缩放、热点、三倍细节裁切与艺术教育导览。',
              },
              {
                type: 'image',
                src: `${DIR}/portal-studio.jpg`,
                alt: 'Remix studio page showing a 3D relief of the Starry Night with depth and mesh controls',
                altZh: '创变工坊页面：星月夜三维浮雕与深度、网格参数控制',
                caption: 'Remix studio: turn a painting into a 3D relief GLB, a 9:16 WebM clip or one of six merch mockups.',
                captionZh: '创变工坊：把画作变成三维浮雕 GLB、9:16 竖版视频或六类艺术周边样机。',
              },
              {
                type: 'image',
                src: `${DIR}/portal-market.jpg`,
                alt: 'Market page with eight gallery booths, rent prices and account panel',
                altZh: '展位交易页面：八个展厅展位、租金与账户面板',
                caption: 'Market: eight booths, rent and order state machines with thirty-minute payment timeouts; payments are sandbox records.',
                captionZh: '展位交易：八个展位、带三十分钟支付超时的租赁与订单状态机；支付是沙盒记录。',
              },
            ],
          },
        ],
      },
      {
        title: 'Remix Studio and the Market',
        titleZh: '创变工坊与展位交易',
        blocks: [
          {
            type: 'paragraph',
            text: 'The remix studio has four practical tools. A 3D relief view samples painting luminance to displace a plane mesh and exports a real GLB with texture and frame. A 9:16 short video maker offers four templates and records WebM in the browser with MediaRecorder, with optional scene plans when a multimodal provider is configured. Six merchandise mockups produce 1200 by 1200 PNGs for posters, tote bags, T-shirts, phone cases, mugs and postcards. A publishing center writes bilingual copy and hashtags, opens platform creator pages and records shared or downloaded actions, while never claiming to post automatically.',
            textZh:
              '创变工坊有四件实用工具：三维浮雕视图按画面明度给平面网格顶点加位移，导出带纹理与画框的 GLB；9:16 短视频提供四种模板，用浏览器 MediaRecorder 录成 WebM，配置多模态提供方时可接场景脚本；六类艺术周边生成 1200 乘 1200 的 PNG 样机，覆盖海报、帆布袋、T 恤、手机壳、马克杯与明信片；发布中心生成双语文案与话题标签，打开平台创作页并记录分享、下载动作，但从不宣称自动发帖。',
          },
          {
            type: 'paragraph',
            text: 'The market reuses the same museum scene. Eight exhibition wall slots avoid the curated paintings and carry coordinates, orientation, size and daily rent. A learner can register, pick a slot, upload an artwork image after server-side MIME, magic-bytes and six-megabyte checks, pay rent in sandbox mode, list the work in the hall, then receive an order, enter shipping details and let a buyer confirm delivery. SQLite partial unique indexes prevent duplicate slot occupation and duplicate orders, and unpaid slots or orders expire after thirty minutes. The repo states clearly that payment is simulated and does not connect to any payment provider.',
            textZh:
              '交易市场复用同一座展厅场景。八个墙面展位避开馆藏画作，各自带坐标、朝向、尺寸与日租金。学习者可以注册、选位、上传作品图（服务端校验 MIME、文件魔数与 6MB 上限）、在沙盒模式下支付租金并上架，随后接单、填写物流信息、由买家确认收货。SQLite 部分唯一索引防止重复占位与重复下单，未支付的展位或订单三十分钟后自动取消。仓库明确写着支付为模拟沙盒，不连接任何支付机构。',
          },
          {
            type: 'bullets',
            items: [
              'The scan exhibit explicitly labels its 3x Lanczos enhanced crops as digital enlargement, not museum microscopy.',
              'There is no native app: the portal uses a responsive mobile-web layout, with screenshots down to 320 pixels wide in its review assets.',
              'The repository reports 39 backend tests in its changelog, covering content, media, scan exhibits, market state machine, video jobs and DotArtKit generation.',
              'DotArtKit cloud generation runs only when the sibling package and optional dependencies are available; otherwise the mode hides itself with a reason.',
            ],
            itemsZh: [
              '高清扫描展明确标注三倍 Lanczos 细节裁切是数字放大，不冒充馆藏显微扫描。',
              '没有独立原生应用：门户采用响应式移动网页布局，评审素材里保留到 320 像素宽的移动端截图。',
              '仓库变更记录报告 39 项后端测试，覆盖内容、媒体、扫描展品、交易状态机、视频任务与 DotArtKit 生成。',
              'DotArtKit 云端生成只有在兄弟目录包与可选依赖可用时才开放，缺失时该模式会说明原因并隐藏。',
            ],
          },
        ],
      },
      {
        title: 'AlgoHub: The Agent Layer Beside the Software',
        titleZh: 'AlgoHub：站在软件旁边的智能体中台',
        blocks: [
          {
            type: 'paragraph',
            text: 'The projects have different interfaces: a tkinter editor, a pywebview desktop window and several web front ends. A common classroom need is an operation the interface never exposed, such as median filtering, watermark removal or batch transcoding. AlgoHub is the lab answer. A host embeds a Probe SDK or starts a local sidecar that exposes a read-only GET /algohub/probe endpoint with software metadata, runtime state and recent user actions, with secrets masked. An Agent runtime then routes a request by rules, matches a skill, or plans a sequence of tool, skill, code and cli steps.',
            textZh:
              '这些项目有不同的界面：tkinter 编辑器、pywebview 桌面窗口与多套网页前端。课堂里常见的一种需求，是界面从未提供过的操作，例如中值滤波、去水印或批量转码。AlgoHub 就是实验室的回答。宿主嵌入 Probe SDK 或启动本地 sidecar，提供只读的 GET /algohub/probe 接口，返回软件信息、运行状态与近期用户操作，敏感字段做掩码。Agent 运行时随后按规则路由请求、匹配技能，或规划一条由 tool、skill、code 与 cli 步骤组成的计划。',
          },
          {
            type: 'image',
            media: {
              type: 'image',
              src: `${DIR}/algohub-architecture.svg`,
              alt: 'AlgoHub architecture: hosts with Probe SDK, agent runtime, T1 plugins, T2 skills, T3 dynamic takeover, sandbox, artifact store',
              altZh: 'AlgoHub 架构：带 Probe SDK 的宿主、Agent 运行时、T1 插件、T2 技能、T3 动态接管、沙箱与工件库',
              caption: 'Three capability tiers with different trust levels; a successful dynamic takeover can crystallize into a reusable skill.',
              captionZh: '三层能力对应不同信任级别；一次成功的动态接管可以沉淀为可复用技能。',
            },
          },
          {
            type: 'bullets',
            items: [
              'T1 plugins are in-process functions with pydantic schemas, auto approval and deterministic caching. They cover core project algorithms such as DotArtKit styles and Fourier kernels.',
              'T2 skills follow a SKILL.md plus params.json plus scripts/run.py directory convention. Sources are builtin, community import, crystallized or manual; import runs an AST safety scan.',
              'T3 dynamic takeover asks an LLM to write Python against a restricted contract, checks it with an AST pass, requires a user diff confirmation, and runs it in a subprocess sandbox with timeout, memory limits, environment scrubbing and optional Docker network isolation.',
              'A CLI whitelist covers ffmpeg, ImageMagick and LibreOffice with argv arrays and no shell; TaskRunner adds a thread pool, GPU semaphore, cancellation and SSE progress, and artifacts are content-addressed by SHA-256.',
            ],
            itemsZh: [
              'T1 插件是进程内函数，带 pydantic 模式、自动审批与确定性缓存，覆盖 DotArtKit 风格、傅里叶内核等核心算法。',
              'T2 技能遵循 SKILL.md、params.json 与 scripts/run.py 的目录约定，来源包括内置、社区导入、动态沉淀与手写；导入时执行 AST 安全检查。',
              'T3 动态接管让 LLM 在受限契约下写 Python，经 AST 静态检查与用户 diff 确认后，放进带超时、内存限制、环境变量裁剪的独立子进程沙箱，可选 Docker 断网隔离。',
              '命令行白名单包含 ffmpeg、ImageMagick 与 LibreOffice，用参数数组传参、不走 shell；TaskRunner 提供线程池、GPU 信号量、取消与 SSE 进度，工件按 SHA-256 内容寻址。',
            ],
          },
        ],
      },
      {
        title: 'What the Platform Layer Adds',
        titleZh: '平台层真正增加了什么',
        blocks: [
          {
            type: 'paragraph',
            text: 'Artilus solves the presentation problem: a visitor can walk into a 3D museum, zoom into a brushstroke, make a relief model, rent a booth, or open a DotArtKit lab without installing anything. AlgoHub solves the repetition problem: a one-off generated algorithm can be reviewed and saved as a skill, so the next similar request never invokes code generation again. Both are deliberately scoped as research platforms rather than cloud services. AlgoHub does not target multi-tenancy or public deployment; its baseline sandbox is not hard isolation without Docker, and the status note lists the Vue 3 front end, live Pydantic AI integration and multi-host deployment as still pending.',
            textZh:
              'Artilus 解决展示问题：访客不用安装任何东西，就能走进三维展厅、放大笔触、制作浮雕模型、租一个展位，或直接打开 DotArtKit 实验台。AlgoHub 解决重复劳动问题：一次生成的算法经过审核可保存为技能，下一次相似请求就不必再走代码生成。两者都刻意限定为研究平台而不是云端服务：AlgoHub 不做多租户与公网部署，没有 Docker 时的基线沙箱也不是硬隔离，状态说明把 Vue 3 前端、Pydantic AI 实测与多宿主部署都列为待完成。',
          },
          {
            type: 'bullets',
            items: [
              'Portal: four languages, two themes, 21 paintings, seven scan works, eight booths and a marketplace with sandbox payment.',
              'AlgoHub: backend milestones M1 to M3 implemented, 91 pytest tests reported, Probe adapters exist for DotArtKit and the Fourier pattern project.',
              'Both repositories document their gaps in README files instead of rounding unfinished work up to done.',
              'The whole lab can be run locally: Python back ends and Vite front ends on separate ports, with mock fallbacks for heavy models.',
            ],
            itemsZh: [
              'Portal：四种语言、两套主题、二十一幅馆藏、七幅扫描展品、八个展位，以及沙盒支付的交易市场。',
              'AlgoHub：后端里程碑 M1 到 M3 已实现，报告 91 项 pytest 测试，已有 DotArtKit 与傅里叶纹样项目的 Probe 适配器。',
              '两个仓库都在 README 里写明缺口，而不是把未完成的工作说成已经完成。',
              '整个实验室都能本地运行：Python 后端与 Vite 前端各占端口，重模型都配 mock 回退。',
            ],
          },
          {
            type: 'metrics',
            items: [
              { label: 'Portal 支持语言', labelEn: 'Portal languages', value: '4 种', valueEn: '4' },
              { label: '馆藏 / 扫描展品', labelEn: 'Paintings / scans', value: '21 / 7', valueEn: '21 / 7' },
              { label: '展厅展位', labelEn: 'Gallery booths', value: '8 个', valueEn: '8' },
              { label: 'AlgoHub 测试（自报）', labelEn: 'AlgoHub tests (reported)', value: '91 项', valueEn: '91' },
            ],
          },
          {
            type: 'quote',
            text: 'A research lab needs two kinds of glue: a front door that makes the work legible, and a backstage that turns repeated ad hoc requests into reusable capability. Artilus and AlgoHub are those two glues.',
            textZh: '研究实验室需要两种胶水：让成果可读的前台入口，以及把重复临时需求变成可复用能力的后台中台。Artilus 与 AlgoHub 就是这两种胶水。',
          },
        ],
      },
    ],
    links: [
      {
        href: '/blog?series=art-code-education',
        label: 'Browse the full series',
        labelZh: '浏览整个专题系列',
      },
    ],
  },
]

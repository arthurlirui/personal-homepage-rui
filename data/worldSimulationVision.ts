// World Simulation 方向愿景数据 — 直接内嵌在 /research/world-simulation 专题页。
// 页面由「方向愿景」与四个子方向的详细介绍板块组成：
// 城市建筑模拟、住宅社区模拟、植物动物模拟、人体的三维结构模拟，
// 末尾是以 AI 社会管理体系为核心的治理层介绍。
import type { ShowcaseMedia } from './showcase/types'

export type VisionIconKey =
  | 'globe'
  | 'layers'
  | 'society'
  | 'brain'
  | 'buildings'
  | 'home'
  | 'trees'
  | 'heart'
  | 'eye'
  | 'radar'
  | 'workflow'
  | 'shield'

export interface VisionPillar {
  icon: VisionIconKey
  title: string
  titleZh: string
  text: string
  textZh: string
}

export interface VisionFocus {
  title: string
  titleZh: string
  text: string
  textZh: string
}

export interface VisionLink {
  label: string
  labelZh: string
  href: string
  external?: boolean
}

export interface VisionSubDirection {
  id: string
  index: string
  icon: VisionIconKey
  title: string
  titleZh: string
  tagline: string
  taglineZh: string
  overview: string
  overviewZh: string
  focus: VisionFocus[]
  media?: ShowcaseMedia
  links: VisionLink[]
}

export interface WorldSimulationVision {
  title: string
  titleZh: string
  tagline: string
  taglineZh: string
  pillars: VisionPillar[]
  subDirections: VisionSubDirection[]
  governance: {
    title: string
    titleZh: string
    tagline: string
    taglineZh: string
    intro: string
    introZh: string
    pillars: VisionPillar[]
    note: string
    noteZh: string
  }
}

export const worldSimulationVision: WorldSimulationVision = {
  title: 'Simulating a City Society',
  titleZh: '模拟城市社会',
  tagline:
    'World Simulation is a long-term research direction. We build the 3D structure of a simulated world, let a city society run inside it, and deploy an AI-based social management system over the whole.',
  taglineZh:
    '世界模拟是一条长期研究方向：通过模拟世界场景的三维结构模拟城市社会的运转，并部署基于 AI 的社会管理体系。',
  pillars: [
    {
      icon: 'layers',
      title: '3D World Structure',
      titleZh: '三维世界结构',
      text:
        'Represent the simulated world in 3D: city buildings and roads, residential communities, plants and animals, and the human body. Each layer is reconstructed, editable and ready to take part in the simulation.',
      textZh:
        '以三维方式表达模拟世界：城市建筑与路网、住宅社区、植物动物以及人体结构，每一层都可重建、可编辑，并能直接参与仿真。',
    },
    {
      icon: 'society',
      title: 'City Society in Operation',
      titleZh: '城市社会运转',
      text:
        'Let residents, robots, vehicles, services and the environment act together inside the simulated city, so that mobility, community life, resource flows and public services can be replayed and tested at city scale.',
      textZh:
        '让居民、机器人、车辆、服务与环境在模拟城市中共同行动，使出行、社区生活、资源流动与公共服务能够在城市尺度上被重演与验证。',
    },
    {
      icon: 'brain',
      title: 'AI Social Management',
      titleZh: 'AI 社会管理体系',
      text:
        'Place an AI-based social management system above the simulated world: it perceives the state of the city, predicts what happens next, allocates resources and coordinates actions, then feeds the outcome back into the simulation.',
      textZh:
        '在模拟世界之上部署基于 AI 的社会管理体系：感知城市状态、预测演化趋势、调配资源与协调行动，再把结果反馈回仿真之中。',
    },
  ],
  subDirections: [
    {
      id: 'urban-buildings',
      index: '01',
      icon: 'buildings',
      title: 'Urban & Building Simulation',
      titleZh: '城市建筑模拟',
      tagline: 'City-scale 3D structures of buildings, roads and infrastructure as the stage of society.',
      taglineZh: '城市级建筑、路网与基础设施的三维结构，构成城市社会运转的物理舞台。',
      overview:
        'The city is the stage on which society runs. This sub-direction reconstructs urban structure at city scale: buildings with their real silhouettes and heights, the road network, intersections, public spaces and supporting infrastructure. Built on 3D Gaussian Splatting and digital twin data, the city model is not a static map but an interactive 3D world that vehicles, robots and residents can move through. Day-night cycles, traffic flow and changing lighting turn the same city into a repeatable testbed for perception and planning.',
      overviewZh:
        '城市是社会运转的舞台。这个子方向在城市尺度重建城市结构：具有真实轮廓与高度的建筑、路网、交叉口、公共空间与配套设施。以三维高斯泼溅与数字孪生数据为基础，城市模型不是一张静态地图，而是车辆、机器人与居民可以穿行的可交互三维世界。昼夜循环、交通流与光影变化，让同一座城市成为感知与规划可反复验证的试验场。',
      focus: [
        {
          title: 'City-scale reconstruction',
          titleZh: '城市级三维重建',
          text:
            'Buildings, roads and infrastructure reconstructed and organised into a unified, lightweight city model.',
          textZh: '将建筑、路网与基础设施重建并组织成统一、轻量的城市模型。',
        },
        {
          title: 'Road network & traffic',
          titleZh: '路网与交通',
          text:
            'Real road topology, intersections and lane-level geometry supporting vehicle and robot navigation.',
          textZh: '真实路网拓扑、交叉口与车道级几何，支撑车辆与机器人导航。',
        },
        {
          title: 'Dynamic environment',
          titleZh: '动态环境',
          text:
            'Day-night cycles, lighting and weather changes that stress-test perception and decision making.',
          textZh: '昼夜循环、光照与天气变化，持续考验感知与决策系统。',
        },
        {
          title: 'Embodied agents on the stage',
          titleZh: '舞台上的具身智能体',
          text:
            'URDF robots, service vehicles and pedestrians moving through the city under physics-grade sensing and communication.',
          textZh: '真实 URDF 机器人、服务车辆与行人，在物理级传感与通信模型中穿行。',
        },
      ],
      media: {
        type: 'video',
        src: '/uploads/showcase/interactive-3d-city-sandbox/interactive-3d-city-sandbox.mp4',
        poster: '/uploads/showcase/interactive-3d-city-sandbox/interactive-3d-city-sandbox-poster.jpg',
        alt: 'Shenzhen Nanshan skyline and bay in the Interactive 3D City Sandbox',
        altZh: '交互式三维城市沙盘中的深圳南山天际线与湾区',
        ratio: 'wide',
        caption:
          'Interactive 3D City Sandbox (Kyrie AI Lab) · Geodata © OpenStreetMap contributors · Modified Copernicus Sentinel data 2025-2026',
        captionZh:
          'Interactive 3D City Sandbox（Kyrie AI Lab）· 地理数据 © OpenStreetMap contributors · 地表影像含修改后的 Copernicus Sentinel 2025-2026 数据',
      },
      links: [
        {
          label: 'AIRobotSim · City Simulation',
          labelZh: 'AIRobotSim · 城市仿真',
          href: 'https://citysim.arthurlirui.com',
          external: true,
        },
        {
          label: 'Real-Time Dynamic 3D Reconstruction',
          labelZh: '实时动态三维重建',
          href: '/showcase/dynamic-gs',
        },
        {
          label: 'City Sandbox Engineering Notes',
          labelZh: '城市沙盘工程手记',
          href: '/blog?series=city-sandbox-engineering',
        },
      ],
    },
    {
      id: 'residential-community',
      index: '02',
      icon: 'home',
      title: 'Residential Community Simulation',
      titleZh: '住宅社区模拟',
      tagline: 'Housing, shared spaces and community services as a living neighbourhood for residents and robots.',
      taglineZh: '住宅、公共空间与社区服务构成鲜活的邻里，居民与机器人在这里共享日常生活。',
      overview:
        'Zooming in from the city to the neighbourhood, this sub-direction models residential communities: housing layouts, shared spaces, community facilities and the daily routines that happen inside them. Service robots carry out community missions such as patrol, delivery, cleaning and care, while resident activity, resource use and emergencies unfold around them. The goal is a community that can be simulated end to end, so that service scheduling and AI-based community governance can be evaluated before they reach a real neighbourhood.',
      overviewZh:
        '从城市走入邻里，这个子方向对住宅社区建模：住宅布局、公共空间、社区设施，以及在其中发生的日常起居。服务机器人执行巡逻、配送、清洁与照料等社区任务，居民活动、资源消耗与突发事件在其周围展开。目标是让一个社区可以被端到端地模拟，使服务调度与基于 AI 的社区治理在进入真实社区之前就能得到评估。',
      focus: [
        {
          title: 'Community scene & facilities',
          titleZh: '社区场景与设施',
          text:
            'Residential buildings, shared spaces and service facilities modelled in 3D as the container of community life.',
          textZh: '住宅楼宇、公共空间与服务设施以三维方式建模，作为社区生活的容器。',
        },
        {
          title: 'Service robots & missions',
          titleZh: '服务机器人与任务',
          text:
            'Multi-robot fleets carrying out patrol, delivery, cleaning and assistance missions inside the community.',
          textZh: '多机器人集群在社区内执行巡逻、配送、清洁与协助任务。',
        },
        {
          title: 'Resident life & flows',
          titleZh: '居民生活与流动',
          text:
            'Daily activity patterns, movement and resource demand that set the rhythm of the community.',
          textZh: '日常活动规律、出行与资源需求，共同构成社区的运转节奏。',
        },
        {
          title: 'Community governance',
          titleZh: '社区治理',
          text:
            'AI scheduling of services and resources, with simulation used to test response plans and policies.',
          textZh: '以 AI 调度服务与资源，用仿真测试应急方案与治理策略。',
        },
      ],
      media: {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-urban-fleet.jpg',
        caption: 'Multi-Robot Service Fleet',
        captionZh: '多机器人服务集群',
      },
      links: [
        {
          label: 'AIRobotSim · City Simulation',
          labelZh: 'AIRobotSim · 城市仿真',
          href: 'https://citysim.arthurlirui.com',
          external: true,
        },
      ],
    },
    {
      id: 'plants-animals',
      index: '03',
      icon: 'trees',
      title: 'Plant & Animal Simulation',
      titleZh: '植物动物模拟',
      tagline: 'Trees, vegetation and animals as living components of the simulated world.',
      taglineZh: '树木、植被与动物是模拟世界中的生命组成部分，以三维方式重建并参与城市生态仿真。',
      overview:
        'A city is not only concrete and steel. This sub-direction brings plants and animals into the simulation as living structure. We reconstruct trees, vegetation and animal forms in 3D, capture how they are distributed across streets, parks and residential areas, and simulate their growth and interaction with the built environment. Vegetation shapes microclimate, sight lines and robot perception; animals add dynamic, unpredictable agents to the scene. Together they make the simulated world closer to the real one.',
      overviewZh:
        '城市不只有钢筋水泥。这个子方向把植物与动物作为有生命的结构带入模拟：三维重建树木、植被与动物形态，刻画它们在街道、公园与住宅区中的分布，并模拟其生长以及与建成环境的相互作用。植被影响微气候、视线与机器人感知，动物则为场景加入动态而不可预测的智能体。它们共同让模拟世界更接近真实世界。',
      focus: [
        {
          title: '3D plant reconstruction',
          titleZh: '植物三维重建',
          text:
            'Reconstructing trees and vegetation with detailed canopy and branch structure from real captures.',
          textZh: '从真实采集数据重建树木与植被，保留树冠与枝干的细部结构。',
        },
        {
          title: 'Urban vegetation & microclimate',
          titleZh: '城市植被与微气候',
          text:
            'Distribution of greenery across streets, parks and communities, and its effect on shade and the local environment.',
          textZh: '刻画绿地在街道、公园与社区中的分布，以及其对遮阴与局部环境的影响。',
        },
        {
          title: 'Animal structure & behaviour',
          titleZh: '动物结构与行为',
          text:
            '3D forms and motion of animals, simulated as autonomous living agents in the scene.',
          textZh: '动物的三维形态与运动，作为场景中的自主生命智能体参与仿真。',
        },
        {
          title: 'Living-system interaction',
          titleZh: '生命系统交互',
          text:
            'How plants and animals interact with buildings, robots and residents over time.',
          textZh: '植物、动物与建筑、机器人、居民之间随时间的相互作用。',
        },
      ],
      media: {
        type: 'image',
        src: '/uploads/showcase/research-tiles/tile-prothree-cover.jpg',
        alt: 'Procedural botanical models with four tree species',
        altZh: '包含四种树木的程序化植物模型',
        ratio: 'wide',
        caption: 'Interactive Plant Models',
        captionZh: '交互式植物模型',
      },
      links: [],
    },
    {
      id: 'human-body',
      index: '04',
      icon: 'heart',
      title: '3D Human Body Structure Simulation',
      titleZh: '人体的三维结构模拟',
      tagline: 'Build and animate full-body digital humans, then bring their bodies and behaviour into the simulated society.',
      taglineZh: '构建并驱动完整的数字人体，让人的身体与行为参与模拟社会运转。',
      overview:
        'Every society is ultimately made of people. This sub-direction builds full-body digital humans through parametric shape, appearance, clothing and skeletal rigs. The characters can be inspected from every angle and animated with reusable motion clips, providing an embodied basis for individuals in a simulated city. The interactive matrix compares different silhouettes and styles of movement before those individuals take part in social simulation.',
      overviewZh:
        '社会归根结底由人组成。这个子方向通过参数化的体型、外观、服装与骨骼绑定构建完整的数字人体。人物可以从各个角度观察，并使用可复用的动画片段驱动，为模拟城市中的个体提供身体基础。九宫格交互展示用于比较不同人物的轮廓与运动方式，让他们进一步参与社会仿真。',
      focus: [
        {
          title: 'Parametric human modelling',
          titleZh: '参数化人体建模',
          text:
            'Full-body characters built from controllable proportions, appearance, clothing and material parameters.',
          textZh: '用可调的身体比例、外观、服装与材质参数构建完整的数字人物。',
        },
        {
          title: 'Rigging & motion',
          titleZh: '骨骼绑定与动画',
          text:
            'Reusable skeletal rigs and animation clips for natural idle motion, posing and inspection.',
          textZh: '以可复用的骨骼绑定和动画片段，呈现自然的待机运动、姿态和细节。',
        },
        {
          title: 'Interactive 3D inspection',
          titleZh: '可交互三维观察',
          text:
            'Nine independent viewpoints for rotating characters and studying anatomy, clothing and motion.',
          textZh: '通过九个独立视口旋转人物，观察身体结构、服装细节与运动方式。',
        },
        {
          title: 'Individual to society',
          titleZh: '从个体到社会',
          text:
            'Connecting human-level structure and behaviour to community and city-level outcomes.',
          textZh: '把人体尺度的结构与行为连接到社区与城市尺度的结果。',
        },
      ],
      links: [],
    },
  ],
  governance: {
    title: 'AI-based Social Management System',
    titleZh: '基于 AI 的社会管理体系',
    tagline: 'The governance layer that turns a simulated world into a managed society.',
    taglineZh: '让模拟世界成为可治理社会的治理层。',
    intro:
      'Once the world and its inhabitants exist, the question becomes how to run them. The AI-based social management system sits above the four sub-directions and operates on the simulated city as a whole. It reads the state of the world, predicts what will happen, makes decisions and dispatches actions, then observes the outcome in simulation before anything is applied to reality.',
    introZh:
      '当世界与其中的居民被建立起来，问题就变成如何让它们运转。基于 AI 的社会管理体系位于四个子方向之上，以整座模拟城市为对象工作：读取世界状态、预测将要发生的变化、作出决策并派发行动，再在仿真中观察结果，之后才考虑应用到现实。',
    pillars: [
      {
        icon: 'eye',
        title: 'Perception & situation awareness',
        titleZh: '感知与态势理解',
        text:
          'Aggregate the state of buildings, roads, communities, living systems and people into a shared picture of the city.',
        textZh: '把建筑、道路、社区、生命系统与人的状态汇聚成对城市的统一认知。',
      },
      {
        icon: 'radar',
        title: 'Prediction & what-if analysis',
        titleZh: '预测与推演',
        text:
          'Use the simulated world to forecast traffic, resource demand, incidents and the effects of interventions.',
        textZh: '利用模拟世界预测交通、资源需求、突发事件以及干预措施的效果。',
      },
      {
        icon: 'workflow',
        title: 'Decision & dispatch',
        titleZh: '决策与调度',
        text:
          'Coordinate robots, services and resources: route planning, task allocation, emergency response and community scheduling.',
        textZh: '协调机器人、服务与资源：路径规划、任务分配、应急响应与社区调度。',
      },
      {
        icon: 'shield',
        title: 'Evaluation & closed loop',
        titleZh: '评估与闭环',
        text:
          'Score decisions in simulation, feed outcomes back into the world model, and keep improving policies safely.',
        textZh: '在仿真中评估决策，把结果反馈回世界模型，安全持续地改进策略。',
      },
    ],
    note:
      'The simulated world is also a policy sandbox. Decisions are tried in the digital city first, so that a rule or dispatch strategy is observed, compared and revised before it reaches a real neighbourhood.',
    noteZh:
      '模拟世界同时也是一个政策沙盒。任何规则或调度策略先在数字城市中试行，被观察、比较与修正之后，再进入真实社区。',
  },
}

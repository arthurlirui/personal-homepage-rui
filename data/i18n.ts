import type { Lang } from '@/components/context/LanguageContext'

// Central UI string dictionary. Components call `t(lang, key)` or destructure
// `ui(lang)` to get the object for the active language.

export interface UIStrings {
  nav: {
    home: string
    research: string
    publications: string
    projects: string
    startup: string
    blog: string
    courses: string
    experience: string
    contact: string
  }
  hero: {
    ctaResearch: string
    ctaStartup: string
  }
  researchPreview: {
    title: string
    subtitle: string
    viewAll: string
  }
  paperHighlights: {
    title: string
    subtitle: string
    viewAll: string
  }
  startupHighlight: {
    title: string
    subtitle: string
    statusActive: string
    statusArchived: string
    website: string
    learnMore: string
    viewAll: string
  }
  latestNews: {
    title: string
    subtitle: string
    viewAll: string
    congrats: string // {name} 为第一作者占位符
  }
  footer: {
    builtWith: string
  }
  researchPage: {
    title: string
    subtitle: string
    relatedPubs: string
    relatedProjects: string
    viewAllPubs: string
    viewAllProjects: string
    exploreTopic: string
  }
  researchTopic: {
    backToResearch: string
    papersLabel: (n: number) => string
    viewPaper: string
    relatedProjects: string
    otherTopics: string
    code: string
    dataset: string
    contentTitle: string
    contentSubtitle: string
    problemLabel: string
    methodLabel: string
    findingLabel: string
    liveDemo: string
  }
  researchVision: {
    visionTitle: string
    subDirectionsTitle: string
    subDirectionsSubtitle: string
    focusLabel: string
    relatedLabel: string
    detailsLink: string
  }
  demoMatrix: {
    title: string
    subtitle: string
    visit: string
    reload: string
  }
  dynamicDemo: {
    play: string
    viewDemo: string
  }
  students: {
    title: string
    enrolled: (year: number) => string
    firstAuthorPubs: string
    viewAllPubs: string
  }
  publicationsPage: {
    title: string
    subtitle: (total: number, journal: number, conference: number, preprint: number) => string
    statTotal: string
    statJournal: string
    statConference: string
    statTopTier: string
    statCcfA: string
    statCsrankings: string
    typeJournal: string
    typeConference: string
    typePreprint: string
    featured: string
    papers: (n: number) => string
    viewScholar: string
    code: string
    dataset: string
  }
  projectsPage: {
    title: string
    subtitle: (n: number) => string
    categories: { research: string; independent: string }
    visitProject: string
    viewResearch: string
    viewProjectPage: string
  }
  subProjectReadme: {
    backToProjects: string
    parentLabel: string
    readmeTitle: string
    readmeSubtitle: string
    viewSource: string
    notAvailable: string
    viewProjectPage: string
  }
  publicationDetail: {
    backToPubs: string
    abstract: string
    highlights: string
    keyResults: string
    keyFormulas: string
    demoVideo: string
    viewProject: string
    noAbstract: string
    code: string
    dataset: string
    bibtex: string
    viewShowcase: string
    viewBlog: string
    copy: string
    copied: string
  }
  startupPage: {
    badge: string
    heroTitle: string
    heroDesc: string
    productsTitle: string
    productsSubtitle: string
    foundedIn: string
    coreFeatures: string
    techStack: string
    visitSite: string
    capabilitiesTitle: string
    capabilitiesSubtitle: string
    timelineTitle: string
    timelineSubtitle: string
    viewFullCv: string
    contactCollab: string
    capabilities: { icon: string; title: string; desc: string; tag: string }[]
    timeline: { date: string; title: string; desc: string }[]
  }
  experiencePage: {
    title: string
    subtitle: string
    education: string
    work: string
    startupBadge: string
    viewStartup: string
    viewPubs: string
  }
  blogPage: {
    title: string
    subtitle: string
    comingSoon: string
    readTime: string
    readPost: string
    backToBlog: string
    categoriesTitle: string
    seriesTitle: string
    seriesSubtitle: string
    sidebarSeriesTitle: string
    allPosts: string
    clearFilter: string
    seriesPosts: (n: number) => string
    seriesOngoing: string
    seriesUpcoming: string
    noPostsTitle: string
    noPostsBody: string
  }
  coursesPage: {
    title: string
    subtitle: string
    comingSoon: string
    level: string
    duration: string
    topics: string
  }
  contactPage: {
    title: string
    subtitle: string
    emails: string
    platforms: string
    about: string
    admissionsTitle: string
    admissionsBody: string
  }
  showcase: {
    indexTitle: string
    indexSubtitle: (n: number) => string
    filterAll: string
    viewProject: string
    back: string
    videoNote: string
    categories: { engineering: string; opensource: string; paper: string }
    kinds: {
      paper: string
      'technical-report': string
      startup: string
      'research-project': string
    }
    abstract: string
    keywords: string
    researchDirections: string
  }
  social: {
    email: string
    cv: string
  }
}

const en: UIStrings = {
  nav: {
    home: 'Home',
    research: 'Research',
    publications: 'Publications',
    projects: 'Projects',
    startup: 'Projects',
    blog: 'Blog',
    courses: 'Courses',
    experience: 'Experience',
    contact: 'Contact',
  },
  hero: {
    ctaResearch: 'Research',
    ctaStartup: 'Projects',
  },
  researchPreview: {
    title: 'Research Directions',
    subtitle: 'From tomographic reconstruction and computational imaging to scene understanding and robotics',
    viewAll: 'View all research directions',
  },
  paperHighlights: {
    title: 'Selected Papers',
    subtitle: 'Representative work · spanning SIGGRAPH / ICCV / ECCV / ACM TOG',
    viewAll: 'View all publications',
  },
  startupHighlight: {
    title: 'Independent Projects',
    subtitle: 'From research to creative tools · AI systems, digital art, and content studios',
    statusActive: 'Active',
    statusArchived: 'Archived',
    website: 'Website',
    learnMore: 'Learn more',
    viewAll: 'View all projects',
  },
  latestNews: {
    title: 'Latest News',
    subtitle: 'Recent updates and milestones',
    viewAll: 'View full experience',
    congrats: 'Congratulations to {name} 🎉',
  },
  footer: {
    builtWith: 'Built with Next.js & Tailwind CSS.',
  },
  researchPage: {
    title: 'Research Directions',
    subtitle: 'Four research topics spanning tomographic reconstruction, scene understanding, computational imaging, and robotics',
    relatedPubs: 'Related Publications',
    relatedProjects: 'Related Projects',
    viewAllPubs: 'View all publications',
    viewAllProjects: 'View all projects',
    exploreTopic: 'Explore this topic',
  },
  researchTopic: {
    backToResearch: 'Back to research directions',
    papersLabel: (n) => `${n} papers`,
    viewPaper: 'View details',
    relatedProjects: 'Related Projects',
    otherTopics: 'Explore other topics',
    code: 'Code',
    dataset: 'Dataset',
    contentTitle: 'Research Content',
    contentSubtitle: 'A thematic walk-through of each paper: the problem it tackles, the method it proposes, and what it achieves',
    problemLabel: 'Problem',
    methodLabel: 'Method',
    findingLabel: 'Findings',
    liveDemo: 'Live Demo',
  },
  researchVision: {
    visionTitle: 'Project Vision',
    subDirectionsTitle: 'Four Sub-directions',
    subDirectionsSubtitle:
      'Each sub-direction builds one layer of the simulated world, together forming a spectrum from city to individual.',
    focusLabel: 'Research focus',
    relatedLabel: 'Related',
    detailsLink: 'View detailed introduction',
  },
  demoMatrix: {
    title: 'Startup Projects',
    subtitle: 'Live in-browser previews of four venture demos, small windows with click-through to explore',
    visit: 'Visit site',
    reload: 'Reload preview',
  },
  dynamicDemo: {
    play: 'Play video',
    viewDemo: 'View demo page',
  },
  students: {
    title: 'PhD Supervision',
    enrolled: (year) => `since ${year}`,
    firstAuthorPubs: 'Selected Publications',
    viewAllPubs: 'View all publications',
  },
  publicationsPage: {
    title: 'Publications',
    subtitle: (total, journal, conference, preprint) =>
      `${total} total · Journal ${journal} · Conference ${conference} · Preprint ${preprint}`,
    statTotal: 'Total',
    statJournal: 'Journal',
    statConference: 'Conference',
    statTopTier: 'Top-tier',
    statCcfA: 'CCF-A',
    statCsrankings: 'CSRankings',
    typeJournal: 'Journal',
    typeConference: 'Conference',
    typePreprint: 'Preprint',
    featured: '★ Featured',
    papers: (n) => `${n} papers`,
    viewScholar: 'View full citations on Google Scholar',
    code: 'Code',
    dataset: 'Dataset',
  },
  projectsPage: {
    title: 'Projects',
    subtitle: (n) => `${n} projects spanning research projects and independent ventures`,
    categories: { research: 'Research Projects', independent: 'Independent Projects' },
    visitProject: 'Visit project',
    viewResearch: 'View research directions',
    viewProjectPage: 'View project page',
  },
  subProjectReadme: {
    backToProjects: 'Back to projects',
    parentLabel: 'Sub-project of',
    readmeTitle: 'README',
    readmeSubtitle: 'Rendered from the project repository',
    viewSource: 'View source',
    notAvailable: 'README not available for this sub-project.',
    viewProjectPage: 'View project page',
  },
  publicationDetail: {
    backToPubs: 'Back to publications',
    abstract: 'Abstract',
    highlights: 'Highlights',
    keyResults: 'Key Results',
    keyFormulas: 'Key Formulas',
    demoVideo: 'Demo Video',
    viewProject: 'View related project',
    noAbstract: 'No abstract available.',
    code: 'Code',
    dataset: 'Dataset',
    bibtex: 'BibTeX',
    viewShowcase: 'View project page',
    viewBlog: 'Read the blog post',
    copy: 'Copy BibTeX',
    copied: 'Copied',
  },
  startupPage: {
    badge: 'Independent Projects',
    heroTitle: 'Turning Research into Creative Tools & Products',
    heroDesc:
      'From research to independent projects — building AI systems, digital art platforms, and content studios with neural rendering, real-time AI, and generative models.',
    productsTitle: 'Independent Projects',
    productsSubtitle: 'Six projects spanning AI systems, digital art, and content creation studios',
    foundedIn: 'Founded',
    coreFeatures: 'Core Features',
    techStack: 'Tech Stack',
    visitSite: 'Visit website',
    capabilitiesTitle: 'Technical Capabilities',
    capabilitiesSubtitle: 'Translating research capability into product capability',
    timelineTitle: 'Project Timeline',
    timelineSubtitle: 'Project milestones',
    viewFullCv: 'View full CV',
    contactCollab: 'Contact for collaboration',
    capabilities: [
      { icon: 'cpu', title: 'AI Systems Engineering', desc: 'Real-time deep learning inference, low-latency signal pipelines, mainstream framework integration', tag: 'Real-time AI' },
      { icon: 'box', title: '3D Reconstruction & Rendering', desc: 'Multiview capture, neural rendering, photo-realistic 3D asset generation', tag: 'Neural Rendering' },
      { icon: 'sparkles', title: 'AIGC & Content Creation', desc: 'Multi-modal AI generation for images, 3D, video, and interactive storytelling', tag: 'AIGC' },
      { icon: 'rocket', title: 'Productization', desc: 'From research prototype to production system and creative platform', tag: 'Product' },
    ],
    timeline: [
      { date: '2018-05', title: 'SigTrading', desc: 'Launched real-time AI quantitative trading system for crypto exchanges' },
      { date: '2021-03', title: 'Capmake', desc: 'Explored blockchain digital art, turning real-scene data into on-chain collectibles' },
      { date: '2024-06', title: 'AIGC Studio', desc: 'Launched umbrella AIGC platform with Paper Studio, Story Studio, and Cosmic Studio as sub-projects' },
      { date: '2024-06', title: 'Paper Studio', desc: 'Built interactive visualization toolkit for academic papers (AIGC Studio sub-project)' },
      { date: '2024-09', title: 'Story Studio', desc: 'Launched AI-assisted narrative and storytelling creation platform (AIGC Studio sub-project)' },
      { date: '2025-01', title: 'Cosmic Studio', desc: 'Developed AI-powered manga and comic generation platform (AIGC Studio sub-project)' },
    ],
  },
  experiencePage: {
    title: 'Academic CV',
    subtitle: 'Education and career · from Xi’an to Shenzhen, spanning academia and industry',
    education: 'Education',
    work: 'Work Experience',
    startupBadge: '★ Independent Project',
    viewStartup: 'View independent projects',
    viewPubs: 'View publications',
  },
  blogPage: {
    title: 'Blog',
    subtitle: 'Research insights and technical deep-dives from computational imaging to neural rendering',
    comingSoon: 'Coming Soon',
    readTime: 'min read',
    readPost: 'Read post',
    backToBlog: 'Back to blog',
    categoriesTitle: 'Categories',
    seriesTitle: 'Featured Series',
    seriesSubtitle: 'Long-running threads that connect several posts into one story',
    sidebarSeriesTitle: 'Series',
    allPosts: 'All posts',
    clearFilter: 'Clear filter',
    seriesPosts: (n) => `${n} ${n === 1 ? 'post' : 'posts'}`,
    seriesOngoing: 'Ongoing',
    seriesUpcoming: 'Coming soon',
    noPostsTitle: 'Nothing here yet',
    noPostsBody: 'Posts in this stream are on the way. Check back soon.',
  },
  coursesPage: {
    title: 'Courses',
    subtitle: 'Courses designed to bridge computational imaging research and practical applications',
    comingSoon: 'Coming Soon',
    level: 'Level',
    duration: 'Duration',
    topics: 'Topics',
  },
  contactPage: {
    title: 'Contact',
    subtitle: 'Feel free to reach out about research collaboration, independent projects or academic exchange',
    emails: 'Primary Emails',
    platforms: 'Academic Platforms',
    about: 'About',
    admissionsTitle: 'Student Recruitment',
    admissionsBody:
      'Peng Cheng Laboratory (PCL) offers scholarships for jointly-supervised Ph.D. students (4 years, 180,000 RMB/year including stipend). Research directions involve computer graphics and wireless communication. Interested applicants please contact',
  },
  showcase: {
    indexTitle: 'Project Showcase',
    indexSubtitle: (n) =>
      `${n} showcase pages · one template for engineering projects, open source and papers`,
    filterAll: 'All',
    viewProject: 'View showcase',
    back: 'Back to showcase',
    videoNote: 'Demo video',
    categories: { engineering: 'Engineering', opensource: 'Open Source', paper: 'Paper' },
    kinds: {
      paper: 'Paper',
      'technical-report': 'Technical Report',
      startup: 'Independent Project',
      'research-project': 'Research Project',
    },
    abstract: 'Abstract',
    keywords: 'Keywords',
    researchDirections: 'Research Directions',
  },
  social: {
    email: 'Email',
    cv: 'CV',
  },
}

const zh: UIStrings = {
  nav: {
    home: '首页',
    research: '研究方向',
    publications: '学术论文',
    projects: '项目',
    startup: '独立项目',
    blog: '博客',
    courses: '课程',
    experience: '经历',
    contact: '联系',
  },
  hero: {
    ctaResearch: '研究方向',
    ctaStartup: '独立项目',
  },
  researchPreview: {
    title: '研究方向',
    subtitle: '从层析重建与计算成像到场景理解与机器人',
    viewAll: '查看全部研究方向',
  },
  paperHighlights: {
    title: '论文精选',
    subtitle: '代表性论文 · 涵盖 SIGGRAPH / ICCV / ECCV / ACM TOG',
    viewAll: '查看全部论文',
  },
  startupHighlight: {
    title: '独立项目',
    subtitle: '从科研到创意工具 · AI 系统、数字艺术与内容创作工作室',
    statusActive: '运营中',
    statusArchived: '已归档',
    website: '官网',
    learnMore: '了解更多',
    viewAll: '查看全部项目',
  },
  latestNews: {
    title: '最新动态',
    subtitle: '近期动态与里程碑',
    viewAll: '查看完整经历',
    congrats: 'Congratulations to {name} 🎉',
  },
  footer: {
    builtWith: 'Built with Next.js & Tailwind CSS.',
  },
  researchPage: {
    title: '研究方向',
    subtitle: '四大研究专题，贯通层析重建、场景理解、计算成像与机器人',
    relatedPubs: '相关论文',
    relatedProjects: '相关项目',
    viewAllPubs: '查看全部论文',
    viewAllProjects: '查看全部项目',
    exploreTopic: '进入专题',
  },
  researchTopic: {
    backToResearch: '返回研究方向',
    papersLabel: (n) => `${n} 篇论文`,
    viewPaper: '查看详情',
    relatedProjects: '相关项目',
    otherTopics: '浏览其他专题',
    code: '代码',
    dataset: '数据集',
    contentTitle: '主题研究内容',
    contentSubtitle: '逐篇解读每篇论文：面对的问题、提出的方法与取得的成果',
    problemLabel: '问题',
    methodLabel: '方法',
    findingLabel: '成果',
    liveDemo: '在线演示',
  },
  researchVision: {
    visionTitle: '方向愿景',
    subDirectionsTitle: '四个子方向',
    subDirectionsSubtitle: '每个子方向构建模拟世界的一层结构，从城市到个体共同组成完整谱系。',
    focusLabel: '研究重点',
    relatedLabel: '相关',
    detailsLink: '查看详细介绍',
  },
  demoMatrix: {
    title: '创业项目',
    subtitle: '四大创业项目在线演示 · 小窗口实时预览，点击直达探索',
    visit: '访问网站',
    reload: '重新加载预览',
  },
  dynamicDemo: {
    play: '播放视频',
    viewDemo: '查看演示页',
  },
  students: {
    title: '指导博士生',
    enrolled: (year) => `${year} 级入学`,
    firstAuthorPubs: '第一作者中稿论文',
    viewAllPubs: '查看全部论文',
  },
  publicationsPage: {
    title: '学术论文',
    subtitle: (total, journal, conference, preprint) =>
      `共 ${total} 篇 · 期刊 ${journal} · 会议 ${conference} · 预印本 ${preprint}`,
    statTotal: '总论文数',
    statJournal: '期刊',
    statConference: '会议',
    statTopTier: '顶会顶刊',
    statCcfA: 'CCF-A',
    statCsrankings: 'CSRankings 收录',
    typeJournal: '期刊',
    typeConference: '会议',
    typePreprint: '预印本',
    featured: '★ 代表作',
    papers: (n) => `${n} 篇`,
    viewScholar: '在 Google Scholar 查看完整引用',
    code: '代码',
    dataset: '数据集',
  },
  projectsPage: {
    title: '项目',
    subtitle: (n) => `共 ${n} 个项目，涵盖科研项目与独立项目`,
    categories: { research: '科研项目', independent: '独立项目' },
    visitProject: '访问项目',
    viewResearch: '查看研究方向',
    viewProjectPage: '查看项目主页',
  },
  subProjectReadme: {
    backToProjects: '返回项目列表',
    parentLabel: '隶属于',
    readmeTitle: '项目说明',
    readmeSubtitle: '源自项目仓库 README',
    viewSource: '查看源码',
    notAvailable: '该子项目暂无 README。',
    viewProjectPage: '查看项目主页',
  },
  publicationDetail: {
    backToPubs: '返回论文列表',
    abstract: '摘要',
    highlights: '核心贡献',
    keyResults: '主要结果',
    keyFormulas: '核心公式',
    demoVideo: '演示视频',
    viewProject: '查看相关项目',
    noAbstract: '暂无摘要',
    code: '代码',
    dataset: '数据集',
    bibtex: 'BibTeX',
    viewShowcase: '查看项目页',
    viewBlog: '阅读博文',
    copy: '复制 BibTeX',
    copied: '已复制',
  },
  startupPage: {
    badge: '独立项目',
    heroTitle: '将科研转化为创意工具与产品',
    heroDesc: '从科研到独立项目 — 用神经渲染、实时 AI 系统与生成模型，构建 AI 系统、数字艺术平台与内容创作工作室。',
    productsTitle: '独立项目',
    productsSubtitle: '六个项目，覆盖 AI 系统、数字艺术与内容创作工作室',
    foundedIn: '创立于',
    coreFeatures: '核心特性',
    techStack: '技术栈',
    visitSite: '访问官网',
    capabilitiesTitle: '技术能力',
    capabilitiesSubtitle: '科研能力到产品能力的转化',
    timelineTitle: '项目历程',
    timelineSubtitle: '项目里程碑',
    viewFullCv: '查看完整履历',
    contactCollab: '联系合作',
    capabilities: [
      { icon: 'cpu', title: 'AI 系统工程', desc: '实时深度学习推理、低延迟信号管线、主流框架集成', tag: 'Real-time AI' },
      { icon: 'box', title: '3D 重建与渲染', desc: '多视角采集、神经渲染、照片级真实 3D 资产生成', tag: 'Neural Rendering' },
      { icon: 'sparkles', title: 'AIGC 与内容创作', desc: '面向图像、三维、视频与交互叙事的多模态 AI 生成', tag: 'AIGC' },
      { icon: 'rocket', title: '产品化落地', desc: '从科研原型到生产系统与创意平台', tag: 'Product' },
    ],
    timeline: [
      { date: '2018-05', title: 'SigTrading', desc: '启动实时 AI 量化交易系统，面向加密货币交易所' },
      { date: '2021-03', title: 'Capmake', desc: '探索区块链数字艺术，将真实场景数据转化为链上藏品' },
      { date: '2024-06', title: 'AIGC Studio', desc: '上线 AIGC 总平台，下辖 Paper Studio、Story Studio 与 Cosmic Studio' },
      { date: '2024-06', title: 'Paper Studio', desc: '构建学术论文交互式可视化工具（AIGC Studio 子项目）' },
      { date: '2024-09', title: 'Story Studio', desc: '上线 AI 辅助叙事与故事创作平台（AIGC Studio 子项目）' },
      { date: '2025-01', title: 'Cosmic Studio', desc: '开发 AI 驱动的漫画生成平台（AIGC Studio 子项目）' },
    ],
  },
  experiencePage: {
    title: '学术履历',
    subtitle: '教育背景与职业经历 · 从西安到深圳，跨越学术界与产业界',
    education: '教育背景',
    work: '工作经历',
    startupBadge: '★ 独立项目',
    viewStartup: '查看独立项目',
    viewPubs: '查看论文成果',
  },
  blogPage: {
    title: '博客',
    subtitle: '从计算成像到神经渲染的研究洞察与技术深度解析',
    comingSoon: '即将发布',
    readTime: '分钟阅读',
    readPost: '阅读全文',
    backToBlog: '返回博客',
    categoriesTitle: '文章分类',
    seriesTitle: '专题系列',
    seriesSubtitle: '把多篇文章串成一条主线的长期连载栏目',
    sidebarSeriesTitle: '专题系列',
    allPosts: '全部文章',
    clearFilter: '清除筛选',
    seriesPosts: (n) => `${n} 篇`,
    seriesOngoing: '连载中',
    seriesUpcoming: '即将开启',
    noPostsTitle: '暂无文章',
    noPostsBody: '该栏目正在筹备中，敬请期待。',
  },
  coursesPage: {
    title: '课程',
    subtitle: '连接计算成像研究与实际应用的课程设计',
    comingSoon: '即将上线',
    level: '级别',
    duration: '时长',
    topics: '主题',
  },
  contactPage: {
    title: '联系方式',
    subtitle: '欢迎就科研合作、独立项目或学术交流与我联系',
    emails: '主要邮箱',
    platforms: '学术平台',
    about: '关于',
    admissionsTitle: '招生信息',
    admissionsBody:
      '鹏城实验室（PCL）为联合培养博士生提供奖学金（4 年，每年 18 万元含生活补贴）。研究方向涉及计算机图形学与无线通信。有意者请联系',
  },
  showcase: {
    indexTitle: '项目演示',
    indexSubtitle: (n) => `共 ${n} 个演示页 · 工程项目、开源项目与论文介绍共用一套模版`,
    filterAll: '全部',
    viewProject: '查看介绍页',
    back: '返回演示列表',
    videoNote: '演示视频',
    categories: { engineering: '工程项目', opensource: '开源项目', paper: '论文介绍' },
    kinds: {
      paper: '论文',
      'technical-report': '技术报告',
      startup: '独立项目',
      'research-project': '研究项目',
    },
    abstract: '摘要',
    keywords: '关键词',
    researchDirections: '研究方向',
  },
  social: {
    email: '邮箱',
    cv: '简历 CV',
  },
}

const strings: Record<Lang, UIStrings> = { en, zh }

export function ui(lang: Lang): UIStrings {
  return strings[lang]
}

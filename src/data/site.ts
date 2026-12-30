export interface ProjectItem {
  name: string;
  tagline: string;
  category: 'open-source' | 'product' | 'flagship';
  badge: string;
  version?: string;
  url: string;
  repoUrl?: string;
  tech: string[];
  highlight?: boolean;
}

export const SITE = {
  title: '万凡手记',
  enTitle: 'amiduai',
  tagline: '独立开发者 · AI Agent 工作流 · 实景寻宝 · 开源工具',
  description: '记录一人公司（OPC）与多 AI Agent 协作的真实实战、避坑教程、开源小工具与年度复盘。',
  url: 'https://amiduai.github.io',
  github: 'https://github.com/amiduai',
  location: 'Hangzhou, China',
  authorName: '万凡 (amiduai)',
  avatar: '/images/avatar/zcw.jpg',
};

export const PROJECTS: ProjectItem[] = [
  {
    name: 'PenBridge',
    tagline: '独立 Figma 插件，将 Pencil (.pen) 设计稿无损导入为原生可编辑的 Auto Layout 图层、Variables、组件与 2,344+ 矢量图标，100% 本地运行。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v1.0.0',
    url: 'https://github.com/amiduai/penbridge',
    repoUrl: 'https://github.com/amiduai/penbridge',
    tech: ['TypeScript', 'Figma Plugin API', 'Variables'],
    highlight: true,
  },
  {
    name: 'ScreenCut',
    tagline: '原生 macOS 录屏与自动缩放剪辑器，基于 SwiftUI、ScreenCaptureKit 与 Metal GPU 硬件合成管线，开源轻装替代方案。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v1.0.0',
    url: 'https://github.com/amiduai/ScreenCut',
    repoUrl: 'https://github.com/amiduai/ScreenCut',
    tech: ['SwiftUI', 'Metal GPU', 'ScreenCaptureKit'],
    highlight: true,
  },
  {
    name: 'Maccy-Share',
    tagline: '基于 Maccy 的开源二开版：多 Mac 共用通用剪贴板时新增「本机 / 远程」来源胶囊标签与顶栏一键共享开关。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v2.8.0-share.1',
    url: 'https://github.com/amiduai/Maccy-Share',
    repoUrl: 'https://github.com/amiduai/Maccy-Share',
    tech: ['Swift', 'macOS 14+', 'Clipboard'],
    highlight: true,
  },
  {
    name: 'Aeye（万凡助手）',
    tagline: '手机拍照或选图，毫秒级直贴 Mac 上活跃的 AI Coding Agent 输入框（支持 Claude Code / Codex / Antigravity / WorkBuddy）。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v0.2.0',
    url: 'https://github.com/amiduai/Aeye',
    repoUrl: 'https://github.com/amiduai/Aeye',
    tech: ['Tauri v2', 'Rust', 'Taro'],
    highlight: true,
  },
  {
    name: 'devconsole',
    tagline: '零依赖、零构建的一人开发驾驶舱，基于 Node.js 内置 SQLite，集中看清本地多项目状态。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v1.0.0',
    url: 'https://github.com/amiduai/devconsole',
    repoUrl: 'https://github.com/amiduai/devconsole',
    tech: ['Node.js', 'SQLite', 'Zero-Dep'],
  },
  {
    name: 'epaper-dashboard',
    tagline: '7.5 寸 ESP32 / LOLIN32 Lite 电子墨水屏桌面看板（TRMNL 风格），含固件、Python 渲染端与待办联动。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v1.0.0',
    url: 'https://github.com/amiduai/epaper-dashboard',
    repoUrl: 'https://github.com/amiduai/epaper-dashboard',
    tech: ['ESP32', 'Python', 'E-Paper'],
  },
  {
    name: 'life101',
    tagline: '面向毕业生与年轻人的中性生活常识与实用信息索引站，持续沉淀高频刚需条目。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v0.1.0',
    url: 'https://github.com/amiduai/life101',
    repoUrl: 'https://github.com/amiduai/life101',
    tech: ['Vite', 'Markdown', 'Static'],
  },
  {
    name: 'MediCheck',
    tagline: '轻量、纯本地的 macOS 14+ 原生菜单栏用药提醒与打卡工具。',
    category: 'open-source',
    badge: 'MIT 开源',
    version: 'v2.0.0',
    url: 'https://github.com/amiduai/MediCheck',
    repoUrl: 'https://github.com/amiduai/MediCheck',
    tech: ['SwiftUI', 'macOS MenuBar'],
  },
  {
    name: 'TasteLens',
    tagline: '面向开发者的移动端 / 小程序设计系统与风格资产库，沉淀 48 套风格图谱与 389 设计词库。',
    category: 'product',
    badge: '在线产品',
    version: 'v0.2.0',
    url: 'https://tastelens.art',
    tech: ['Next.js', 'Vercel', 'Design Systems'],
    highlight: true,
  },
  {
    name: '忙忙碌碌寻宝藏（寻宝新时代）',
    tagline: '杭州金沙湖公园 3 小时强物理综艺感实景寻宝：8 条路线 48 点位 + 3D 打印定制道具 + 自建创作台 SSOT + 万题解谜库。',
    category: 'flagship',
    badge: '线下主线',
    version: 'v2.0.1',
    url: 'https://github.com/amiduai/puzzle-design-skill',
    repoUrl: 'https://github.com/amiduai/puzzle-design-skill',
    tech: ['Taro 4', 'MySQL', 'Bambu A1', 'EPSON'],
    highlight: true,
  },
];

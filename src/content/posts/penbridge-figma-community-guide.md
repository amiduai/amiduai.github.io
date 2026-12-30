---
title: "用 AI 写了个 .pen 转 Figma 开源插件：首次提审 Figma 市场的 5 步实操与 3 个过审暗坑"
description: "拆解 Figma 插件到底是什么、怎么把 Pencil (.pen) 无损导入成原生可编辑图层与 Variables，以及提审 Figma Community 时最容易被打回的 3 个细节（含可直接复制的英文提审模板）。"
pubDate: 2026-12-30
category: "实战教程"
tags: ["Figma插件", "PenBridge", "开源工具", "AI编程"]
cover: "/images/posts/penbridge/thumbnail.png"
featured: true
---

> 先亮结果：**PenBridge Importer v1.0.0** 已完成 MIT 开源并打好全量离线图标包（**2,344 个矢量图标，28/28 单测通过**），零后端纯本地运行。本文既是一篇可抄作业的提审避坑教程，也可以直接按键盘 **`P` 键切到演说模式** 当做 Oil Studio 录屏提纲使用。

- GitHub 开源仓库：[amiduai/penbridge](https://github.com/amiduai/penbridge)
- 预编译插件包：`PenBridge-v1.0.0-plugin.zip`（Releases 页面直接下载）

---

## 一、先打破神秘感：一个 Figma 插件到底是什么？

很多人以为做 Figma 插件要装环境、买服务器、搞复杂签名。其实它**不是** `.app` 或 `.dmg` 安装包，本质上就是一个文件夹里的 **3 个核心运行文件**：

```text
penbridge/
├── manifest.json   # ① 身份证：插件名、入口文件、允许访问的域名
├── ui.html         # ② 弹窗界面：选 .pen 文件、按钮、本地 WebP 转 PNG
└── build/code.js   # ③ 干活的引擎：调 Figma API 创建图层、Auto Layout、变量与图标
```

运行机制也很简单：

1. 你在 Figma 里运行插件 → Figma 读 `manifest.json`，同时启动 `ui.html`（弹窗）和 `build/code.js`（画布沙箱）。
2. 你在弹窗选好 `.pen` 文件 → `ui.html` 在本地读文件、把 WebP 转成带透明通道的 PNG，发消息给 `build/code.js`。
3. `build/code.js` 收到后，直接在当前页面生成**原生可编辑的 Frame、Auto Layout、文字、Variables 和组件实例**。

点 `Publish` 上架后，Figma 会自动把这 3 个文件托管到官方服务器上，**审核通过后完全不依赖你的电脑开机**。

![PenBridge 工作流程](/images/posts/penbridge/workflow.png)

---

## 二、最容易被 Figma 审核打回的 3 个暗坑

在准备把 PenBridge 提审到 Figma Community 时，下面 3 个坑几乎所有第一次发插件的人都会踩：

### 暗坑 1：`manifest.json` 漏写 `documentAccess: "dynamic-page"`

Figma 新规范要求插件显式声明按页动态加载文档，不能再靠旧式全文档扫描。写进 `manifest.json` 的核心配置长这样：

```json
{
  "name": "PenBridge Importer",
  "api": "1.0.0",
  "main": "build/code.js",
  "ui": "ui.html",
  "editorType": ["figma"],
  "documentAccess": "dynamic-page",
  "networkAccess": {
    "allowedDomains": [
      "https://cdn.jsdelivr.net",
      "https://images.unsplash.com"
    ],
    "reasoning": "Fetch unbundled open-source SVG icons from jsDelivr and referenced Unsplash sample images during import."
  }
}
```

### 暗坑 2：`networkAccess` 域名必须和隐私声明「一字不差」

如果你在 `manifest.json` 里申请了 `cdn.jsdelivr.net` 和 `images.unsplash.com`，但在提审页面的隐私说明里只写了一个，审核员会直接退回要求解释。**两者必须完全一致**，而且尽量说明「什么时候才会发请求、绝不上传用户设计稿」。

### 暗坑 3：审核员手里没有你的 `.pen` 文件！

这是最致命也最容易被忽略的一点——如果你做的是「文件导入类」插件，审核员根本没地方找 `.pen` 测试文件，大概率卡在「无法测试功能」。

**解法很简单**：直接在插件 UI 的主按钮下面放一个 **「导入内置示例 (Load Demo .pen)」** 按钮，让审核员在空白画布点一下就能立刻验证 Auto Layout、可编辑文字和 `PenBridge / Imported` 本地变量集合。

---

## 三、首次上架 Figma 市场的 5 步实操

在提审前先跑一遍本地生产构建与契约测试：

```bash
npm install && npm run build && npm run check && npm test
```

> 关键提醒：一定要确认 `npm run build` 重新生成了全量图标目录（PenBridge 会打包 **2,344 个** Lucide + Material Symbols 离线 SVG），**28/28 测试全绿**再继续。

1. **开通 Creator Profile**：打开 Figma Desktop → 左上角头像 → **View profile**，设置一个公开的 `@handle`（没开过的话点 Publish 也会引导开通）。
2. **导入本地插件**：任意空白 Figma Design 文件 → **Plugins → Development → Import plugin from manifest…** → 选中 `/Users/jlsk_zcw/penbridge/manifest.json`。
3. **真机跑通一次 Demo**：运行 **PenBridge Importer** → 点击「导入内置示例 (Load Demo .pen)」→ 亲自验 3 件事：
   - **双击修改一行文字**（证明是原生文本而非死图片）
   - 选中外层框确认右侧有 **Auto Layout**
   - 展开右侧 **Local Variables** 确认有 `PenBridge / Imported` 集合
4. **填表上传并提审**：进入 **Plugins → Manage plugins** → 找到 PenBridge Importer 右侧 **`...` → Publish**：
   - 定价选 **Free**
   - 图标上传 `128 × 128` PNG；主缩略图上传 `1920 × 1080` PNG（再附 1–2 张真实画布截图效果更好）
   - 填入下方英文介绍、隐私披露和审核员测试说明
5. **回写官方 Plugin ID**：提交后 Figma 会分配一个数字 `id`，补回 `manifest.json` 并提交 Git，以后发新版就能直接覆盖更新同一个商店页面。

---

## 四、可直接复制的英文提审模板

### Tagline（一句话简介）

```text
Import .pen design files into native, editable Figma layers, Auto Layout, variables, and components.
```

### Reviewer Testing Instructions（给审核员的测试说明）

```text
Hi Figma Review Team,

To test PenBridge Importer without needing an external .pen file:
1. Open any blank Figma design file and launch "PenBridge Importer".
2. Click the secondary button "导入内置示例 (Load Demo .pen)" right below the main Import button.
3. The plugin will immediately import a bundled sample screen ("Sample Screen") with Auto Layout frames, editable text, corner radius, and a local Figma Variable collection ("PenBridge / Imported").

Thank you!
```

### Privacy Disclosure（数据安全披露）

```text
All .pen parsing and image transcoding run 100% locally inside Figma. No design files or local images are uploaded to any server. Network access is restricted exclusively to:
- https://cdn.jsdelivr.net (fetching unbundled open-source SVG icons on demand)
- https://images.unsplash.com (fetching remote Unsplash image URLs explicitly referenced inside a .pen document)
```

---

## 五、小结与相关链接

做开源小工具最容易卡在「写完 90% 就放硬盘吃灰」。其实把它打包、脱敏、写清楚避坑文档并提交到官方市场，往往只需要一个晚上。

- PenBridge 源码与 Release：[github.com/amiduai/penbridge](https://github.com/amiduai/penbridge)
- 全部 2026 开源工具：[浏览作品页](/projects/)

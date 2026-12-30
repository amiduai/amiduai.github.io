# 万凡手记 · amiduai.github.io

基于 **Astro 5** 的极简静态个人主页与长期维护博客，托管于 **GitHub Pages**（`https://amiduai.github.io`）。

## 特点

- **纯 Markdown 写作**：往 `src/content/posts/` 放一篇 `.md` 文件，`git push` 后 GitHub Actions 自动构建上线。
- **内置「演说 / 录制模式」**：每篇文章页按 **`P`** 键（或点左侧按钮、或 URL 加 `?present=1`）即可隐藏顶栏、放大字号并保留高亮目录，方便用 Oil Studio 一镜到底录屏讲解。
- **零重型依赖**：仅 `astro` + `@astrojs/rss` + `@astrojs/sitemap`，自带 RSS 与 Sitemap。
- 旧版 AcademicPages 模板已完整备份在分支 `legacy-academicpages`。

## 日常写作与发布

```bash
# 1. 一键创建新文章骨架
npm run new -- "文章标题"

# 2. 本地实时预览
npm run dev

# 3. 本地校验构建
npm run build

# 4. 推送即自动上线
git add . && git commit -m "post: xxx" && git push origin master
```

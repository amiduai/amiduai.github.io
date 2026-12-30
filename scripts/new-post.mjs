import fs from 'node:fs';
import path from 'node:path';

const rawTitle = process.argv.slice(2).join(' ').trim();
if (!rawTitle) {
  console.error('用法: npm run new -- "文章标题" [slug]');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const fallbackSlug = rawTitle
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '') || `post-${today}`;
const slug = fallbackSlug.length >= 3 ? fallbackSlug : `post-${today}`;

const targetDir = path.join(process.cwd(), 'src', 'content', 'posts');
fs.mkdirSync(targetDir, { recursive: true });
const filePath = path.join(targetDir, `${slug}.md`);

if (fs.existsSync(filePath)) {
  console.error(`文件已存在: ${filePath}`);
  process.exit(1);
}

const content = `---
title: "${rawTitle.replace(/"/g, '\\"')}"
description: "一句话概括这篇文章解决什么问题。"
pubDate: ${today}
category: "实战教程"
tags: ["AI", "独立开发"]
draft: false
---

> 先用一句话亮出结果：读完这篇你能拿到什么。

## 一、背景与痛点

在这里写你真实遇到的问题。

## 二、实操步骤

\`\`\`bash
# 示例命令
echo "hello vanfaro"
\`\`\`

## 三、踩过的坑与避坑建议

记录官网文档没写、但你真机踩过的细节。

## 四、小结与链接

- 相关仓库：https://github.com/amiduai
`;

fs.writeFileSync(filePath, content, 'utf-8');
console.log(`已创建新文章: ${filePath}`);

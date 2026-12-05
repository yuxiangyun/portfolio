# 喻祥云 · 个人网站

基于 Next.js、React、TypeScript 和 Tailwind CSS。文章以 MDX 保存在 `content/`，个人简介与项目资料在 `src/data/resume.tsx`。

## 本地开发

```bash
pnpm install
pnpm dev
```

打开 `http://localhost:3000` 预览。

## 发布文章

在 `content/` 新建 `.mdx` 文件，使用以下 frontmatter：

```md
---
title: 文章标题
publishedAt: "2026-12-05"
summary: 一句话摘要
tags:
  - 随笔
---

正文从这里开始。
```

提交 PR 会运行 ESLint 和 Next.js 生产构建，并由 Vercel 创建预览部署；合并到 `main` 后发布正式站点。

## 常用命令

```bash
pnpm lint
pnpm build
pnpm start
```

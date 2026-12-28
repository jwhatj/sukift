---
title: 用 Codex 搭建个人博客：Astro + GitHub Pages 实战
published: 2026-12-28
description: 以 sukift 博客为例，记录从检查本地项目、修复 Node.js 版本问题，到 GitHub Pages 自动部署和 Markdown 发文的全过程。
tags: [Codex, Astro, GitHub Pages, 博客]
category: 技术
draft: false
---

这次想做的是把电脑上已有的博客项目真正部署到网上，以后可以随时更新自己的学习笔记和生活记录。本文以 sukift 的实际部署为例，介绍如何用 Codex 协助完成整个流程。此次修复由 ChatGPT 中连接本地项目的编程助手完成，下面的操作同样可以交给 Codex 在项目目录中执行。

## 1. 从已有项目开始

博客采用 Astro、TypeScript、Svelte 和 Tailwind CSS。Astro 负责把 Markdown 文章和页面组件构建成静态网页，Svelte 用于交互组件，Pagefind 提供站内搜索。最终生成的静态文件可以由 GitHub Pages 托管，不必自己维护 Web 服务器。

首先进入项目目录，查看 `package.json`、项目配置和 Git 状态。已有项目时，不必急着重新生成一套代码，先弄清楚它的技术栈、依赖和部署方式。

可以给 Codex 一条具体的指令：

> 检查当前 Astro 博客项目，保留现有主题和文章，找出构建、部署失败的原因。先在本地验证修复，确认后再发布到 GitHub Pages。

## 2. 本地运行和构建

在终端进入项目目录：

```bash
cd ~/Desktop/my-blog
pnpm install
ENABLE_CONTENT_SYNC=false pnpm dev
```

本地开发服务器启动后，按照终端显示的地址打开网页。设置 `ENABLE_CONTENT_SYNC=false` 是为了让这个项目直接使用本地文章，避免触发额外的内容仓库同步。

准备部署时执行：

```bash
ENABLE_CONTENT_SYNC=false pnpm run build
```

构建完成后，生成的网页位于 `dist/`，包括 HTML、CSS、JavaScript、搜索索引和站点地图。此次修复后的完整构建成功生成了 22 个静态页面，搜索索引与字体优化也正常完成。

## 3. 排查 GitHub Actions 部署失败

这次最关键的问题不是页面代码，而是运行环境。

GitHub Actions 原本配置了 Node.js 20，而项目使用的 Astro 6.1.2 要求 Node.js 至少为 22.12.0。之前的部署运行在构建阶段失败。

检查 `.github/workflows/deploy.yml` 后，将工作流中的 Node.js 版本由 20 改成 22：

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: "22"
```

同时，项目部署在 GitHub Pages 的仓库子路径下，因此 Astro 配置中还需要正确设置站点地址和基础路径。本项目对应：

```javascript
site: "https://jwhatj.github.io/sukift/",
base: "/sukift/",
```

如果使用自己的仓库名，需要相应修改 `site` 和 `base`。否则网页本身可能成功加载，但样式、脚本或者文章链接会出现 404。

确认本地构建通过后，提交部署配置并推送到 `main`。GitHub Pages 的发布来源需要设置为 GitHub Actions。工作流会安装依赖、构建静态文件、上传构建产物并部署。

这次 [GitHub Actions 的部署记录](https://github.com/jwhatj/sukift/actions/runs/52235697859) 显示构建和部署均成功。上线后，首页、文章页、归档及搜索资源都经过 HTTP 访问验证。

## 4. 如何创建自己的博客文章

在 sukift 中，每篇文章都是 `src/content/posts/` 目录下的一个 Markdown 文件。项目已经提供了创建文章的脚本：

```bash
cd ~/Desktop/my-blog
pnpm new-post my-first-post
```

命令会生成 `src/content/posts/my-first-post.md`。打开文件后修改顶部的文章信息，例如：

```yaml
---
title: 我的第一篇技术笔记
published: 2026-12-28
description: 记录今天学到的内容。
tags: [学习, 技术]
category: 随笔
draft: false
---
```

在下面使用 Markdown 编写正文即可。可以加标题、列表、代码块、图片和公式。

如果文章还没写完，可以把 `draft` 设置为 `true`，完成后再改成 `false`。在发布前先运行本地开发服务器检查文章排版。

确认内容可以公开后，只提交这篇文章：

```bash
git add src/content/posts/my-first-post.md
git commit -m "docs: publish my first post"
git push origin main
```

推送后等待 GitHub Actions 完成即可。无需手动上传 HTML，博客首页和归档会自动更新。

## 5. 一点实际体会

在已有项目上使用编程助手，最有价值的是把问题拆成可以验证的步骤：先确定运行环境，再判断构建问题，最后检查部署结果。不要只是让 AI 修改代码后便认为网站已经上线。应该查看真实构建日志，并实际访问页面验证结果。

写博客也是一样。内容始终由自己决定，Codex 可以协助生成初稿、整理排版、检查代码示例和构建，但发布前仍应确认文章没有包含密码、API Key 或其他不适合公开的信息。

博客地址：[sukift](https://jwhatj.github.io/sukift/)。

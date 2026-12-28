# Bing16 个人博客

[在线阅读](https://remnants.cc/) · [随思乱想](https://remnants.cc/#/sslx) · [发布服务](https://github.com/bingjiaqin/bing16Service)

Bing16 是用 Vue 3、Vue Router、Element Plus 和 Vite 构建的静态博客。文章正文是 Markdown 文件，文章索引在构建时生成，随想保存在 Git 仓库里。浏览内容只需要静态站点。Gitalk 负责 GitHub 登录和评论，独立的 Go 服务管理文章草稿和图床上传，并把文章和随想写回本仓库。

## 本地运行

安装 Git、Node.js 和 npm。仓库已提交 `package-lock.json`。以下命令在 Node.js 25.2.1、npm 11.6.2 下验证过构建，项目没有锁定 Node.js 版本。

```sh
git clone https://github.com/bingjiaqin/bing16.git
cd bing16
npm ci
npm run dev -- --host 127.0.0.1
```

已有仓库时，在项目根目录先执行 `git pull --ff-only origin main`。锁文件变化后重新运行 `npm ci`。按终端打印的地址打开页面，通常是 <http://127.0.0.1:5173/>。Vite 配置默认监听所有网卡，上面的命令将开发服务限制在本机。

本地浏览文章不需要启动 Docker。图片、GitHub 评论和发布接口仍依赖外部服务。开发模式也会调用线上发布地址，调试时不要提交测试随想。

## 页面与源码

[路由](src/router/index.js) 使用 Hash 模式。`#` 后的路径交给 Vue Router。栏目页由 [HomeView.vue](src/views/HomeView.vue) 按[菜单配置](src/components/topbar/config/Menu.js)切换组件，文章详情单独按需加载。

| 页面 | 地址示例 | 维护位置 |
| --- | --- | --- |
| 主页 | [#/](https://remnants.cc/#/) | [Index.vue](src/components/index/Index.vue) 控制欢迎页和分屏顺序，[PicConfig.js](src/components/index/PicConfig.js) 管理图片 |
| 乌有之乡 | [#/wyzx](https://remnants.cc/#/wyzx) | [技术文章](public/article/wyzx) 与 [HTML 项目](public/article/wyzx/links.json) |
| 随思乱想 | [#/sslx](https://remnants.cc/#/sslx) | [Sslx.vue](src/components/sslx/Sslx.vue) 处理搜索、年份筛选、评论和发布，[sslx.js](src/components/sslx/sslx.js) 保存内容 |
| 浮光掠影 | [#/fgly](https://remnants.cc/#/fgly) | [书影音和随感](public/article/fgly) |
| 关于 | [#/about](https://remnants.cc/#/about) | [Intro.vue](src/components/intro/Intro.vue) |
| 文章详情 | [#/article/wyzx/macos-docker-openclaw](https://remnants.cc/#/article/wyzx/macos-docker-openclaw) | [Article.vue](src/views/Article.vue) 加载正文，生成目录并挂载评论 |

两个卡片栏目共用 [useMasonry.js](src/composables/useMasonry.js) 和 [瀑布流样式](src/styles/_masonry.scss)，按窗口宽度分为 1 到 5 列。Markdown 预览主题和 Prism 高亮在 [main.js](src/main.js) 注册。

## 新增或修改文章

新增文章只需提交一个 Markdown 文件。技术文章放在 `public/article/wyzx/`，书影音和随感放在 `public/article/fgly/`。开发和构建时，[Vite 索引插件](scripts/articles.mjs) 扫描这两个目录的直接子文件，按文件名生成文章链接。原来的 `wyzx.js` 和 `fgly.js` 仅留作历史参考，不再参与前端构建。

以 `public/article/wyzx/example.md` 为例，文件开头可写 YAML 元数据。元数据不会显示在阅读页。

```markdown
---
title: 示例文章
date: 2026-12-27
description: 文章简介
cover: /favicon.ico
tags: [Vue, 笔记]
---

# 示例文章

正文从这里开始。
```

- `title` 缺省时取第一个一级标题，找不到时用文件名。技术文章可省略封面。浮光掠影用 `group: 书籍` 等字段指定分类，默认“随感”。
- 先按 `order` 从小到大排列，默认 0。旧文章用显式序号保持原有顺序。相同序号内按 `date` 从新到旧，再按路径排列。
- 独立 HTML 项目保留在 [links.json](public/article/wyzx/links.json)。修改已有 Markdown 文件名会改变链接和 Gitalk 评论标识。
- 打开 `/#/wyzx` 和 `/#/article/wyzx/example` 核对卡片、正文和图片。可用 `node --test tests/articles.test.mjs` 测试索引生成。

## 图片加载

首页优先加载第一张图，首图加载后预取下一张，浏览器开启节省流量模式时不主动预取。摄影区靠近视口才请求缩略图，点击后使用原图。卡片首行优先，其余卡片、随想配图和 Markdown 图片使用延迟加载。主图床和备用图床保持不变。

## 随想如何发布

1. 在 [正式站点](https://remnants.cc/#/sslx) 使用 GitHub 登录。页面根据 Gitalk 用户名显示管理员输入框，写入权限由后端独立校验。
2. 浏览器向 `https://blog.remnants.cc:2096/blog/sslx` 发送 POST，正文包含 `data` 和本次发布的唯一编号 `requestId`，通过 Authorization 请求头传递登录凭据。
3. Lucky 将请求转发至发布主机的 2399 端口，Docker 映射到 Go 服务的 8081 端口。后端验证 GitHub 身份，拉取前端 `main`，向 `sslx.js` 最后一组的 `lists` 追加内容，再提交并推送。
4. Cloudflare Pages 构建并部署新版本。接口成功后，先看 GitHub 的最新提交，再检查 Pages 部署状态。构建完成后刷新网页。

手工编辑时保留 `export const DATA = ` 前缀，后面使用严格 JSON 数组。每组包含 `year`、`subTitle` 和 `lists`，每条随想包含 `content`、`time` 和 `pic`。换年时检查最后一组是否已更新。页面用 `v-html` 渲染内容，只写入可信 HTML。

**网页发布和本地开发都会更新同一个 main 分支。** 网页发文后，本地副本不会自动更新。再次编辑前先检查 `git status` 并拉取最新提交，尤其注意 `sslx.js` 的并发修改。

### 发布失败后如何恢复

提交时会禁用按钮，并在当前浏览器保存待确认草稿。遇到断网、超时或登录失效时，重新打开同一站点、登录后选择原草稿，点“重试发布”。已成功的请求会通过 Git 历史中的编号识别，原文重试不会重复追加。改变正文后提交属于新发布，请先确认原文是否已上线。移除草稿只删除本机副本。未点提交的输入不会自动保存。

随想草稿以明文保存在当前浏览器的 localStorage 中，不包含登录令牌。清除站点数据、更换浏览器或切换域名后无法从原位置读取。发布服务串行处理写入，并在推送冲突时重新拉取再试一次。409 表示编号与原文不一致，503 时先查远端提交和后端日志。

## 公开配置

默认值集中在 [src/config/site.js](src/config/site.js)。可在本地 `.env.local` 或 Cloudflare Pages 构建环境覆盖，修改后重启开发服务或重新构建。默认无需新增环境变量。Vite 会把这些值打进浏览器资源，请勿填写任何私密凭据。

| 变量 | 用途 |
| --- | --- |
| `VITE_SITE_URL`、`VITE_API_URL` | 站点链接、发布服务根地址。发布服务会收到 GitHub 令牌，仅使用可信 HTTPS 地址 |
| `VITE_IMAGE_URL`、`VITE_IMAGE_FALLBACK_URL` | 首页和列表图片主地址与备用地址。Markdown 正文里的历史链接单独维护 |
| `VITE_GITHUB_OWNER`、`VITE_GITHUB_REPO` | Gitalk 所有者和仓库名，所有者也控制发布框显示。后端独立鉴权 |
| `VITE_GITALK_CLIENT_ID`、`VITE_GITALK_PROXY` | Gitalk 的公开应用 ID 和授权代理 |
| `VITE_CONTACT_EMAIL`、`VITE_BILIBILI_URL` | 主页联系方式 |

更换域名时同步检查 GitHub 回调、后端跨域允许来源和 Lucky 代理。Axios 已作为直接依赖用于发布接口，Gitalk 发行包内嵌的请求库独立于该版本。

## 构建与预览

[package.json](package.json) 定义命令，[vite.config.js](vite.config.js) 根据模式选择资源路径。Cloudflare Pages 构建到 `docs/`。该目录仅跟踪旧 GitHub Pages 的跳转页 `index.html`，旧的 Hash 链接会跳转到正式域名。日常改内容请编辑 `src/` 和 `public/`。

| 用途 | 构建 | 资源前缀 | 预览 |
| --- | --- | --- | --- |
| 正式域名 / Cloudflare Pages | `npm run cfbuild` | `/` | `npm run preview -- --mode cf` |
| GitHub Pages 项目路径 | `npm run build` | `/bing16/` | `npm run preview -- --mode gh` |

本地构建请使用 `npm run cfbuild -- --outDir dist` 输出到 Git 忽略的目录。用 `npm run preview -- --mode cf --outDir dist` 预览。不带输出参数的构建会覆盖本地跳转页，勿将构建生成的 `docs/index.html` 提交到 Git。

子路径部署时要额外验证文章详情。当前 `Article.vue` 从站点根路径请求 `/article/…`，不会自动带上 `/bing16/`。本地预览时，同一篇 `macos-docker-openclaw.md` 在根路径模式返回 200，子路径模式下按当前代码请求返回 404。部署到项目子路径前，需让正文请求也使用 Vite 的 `import.meta.env.BASE_URL` 或配置相应的静态文件映射。

## 常见问题

| 现象 | 先检查 |
| --- | --- |
| GitHub 提示 redirect_uri 不匹配 | Gitalk 以当前页面地址发起登录。前台用 `https://remnants.cc/#/sslx`，端口 2096 用于发布接口。核对 OAuth 应用登记的回调地址和请求里的协议、域名、端口及路径。 |
| 浏览器拦截跨域请求 | 检查 OPTIONS 是否返回 204，允许来源是否为 `https://remnants.cc`，允许头是否明确包含 `Authorization` 和 `Content-Type`。当前由 Go 服务处理跨域。 |
| 发布返回 401、403 或 503 | 分别检查登录令牌、管理员身份、GitHub 连接和后端发布日志。 |
| 文章在列表中但打不开 | 检查 Markdown 文件名的大小写、扩展名和栏目目录。 |
| 页面更新后仍显示旧内容 | 对照 GitHub 最新提交与 Pages 实际部署的提交，再检查缓存。 |

**凭据安全**：前端打包文件可被访客读取。当前两个 Gitalk 初始化位置仍包含客户端密钥，维护时应迁移到受控服务端并轮换。不要把真实密钥、访问令牌、SSH 私钥或带授权信息的日志写入文档和提交记录。

## 站长写作

在「随思乱想」用站长 GitHub 账号登录，再进入「乌有之乡」或「浮光掠影」。点击「写文章」新建，或从 Markdown 卡片和文章页点击「编辑」创建修订草稿。[草稿箱](https://remnants.cc/#/drafts) 可跨设备继续写作。服务端会核对账号和 ID。

- 桌面左右对照，手机点击预览。停笔 5 秒或连续输入约 30 秒自动同步，也可按 Cmd/Ctrl + S。离线修改暂存于本机 IndexedDB，重新联网后重试。重开同一草稿时需要联网验证身份。公用电脑请在离开前确认同步完成。
- 设置中可填摘要、日期、排序和文章标识。新稿默认生成唯一地址，修订稿保留原地址。乌有之乡支持封面和标签，浮光掠影支持分组。
- 可选择、粘贴或拖入 JPEG、PNG、GIF、WebP，每张最多 20 MB。由服务端转发至 Lsky。草稿正文私有，但图片上传即公开，删稿不删图。设置中可再次插入或设为封面。
- 版本冲突会暂停同步，请核对本机和服务器内容，再另存新稿或采用服务器版本。原文有变动时请从文章页重新创建修订稿并合并修改。
- 确认发布后服务端写入 public/article 下相应栏目的 Markdown 并推送 main。提交未确认时保留原稿，优先重试同一版本。提交成功后等待 Cloudflare 构建，编辑器最多检查约 3 分钟。上线后刷新栏目获取新索引。

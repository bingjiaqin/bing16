# Bing16 个人博客

[在线阅读](https://remnants.cc/) · [随思乱想](https://remnants.cc/#/sslx) · [发布服务](https://github.com/bingjiaqin/bing16Service)

Bing16 是用 Vue 3、Vue Router、Element Plus 和 Vite 构建的静态博客。文章正文是 Markdown 文件，文章索引和随想保存在 Git 仓库里。浏览内容只需要静态站点。Gitalk 负责 GitHub 登录和评论，独立的 Go 服务负责把新随想写回本仓库。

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
| 乌有之乡 | [#/wyzx](https://remnants.cc/#/wyzx) | [wyzx.js](src/components/wyzx/wyzx.js) 保存技术文章、项目和外链卡片 |
| 随思乱想 | [#/sslx](https://remnants.cc/#/sslx) | [Sslx.vue](src/components/sslx/Sslx.vue) 处理搜索、年份筛选、评论和发布，[sslx.js](src/components/sslx/sslx.js) 保存内容 |
| 浮光掠影 | [#/fgly](https://remnants.cc/#/fgly) | [fgly.js](src/components/fgly/fgly.js) 保存书影音和随感索引 |
| 关于 | [#/about](https://remnants.cc/#/about) | [Intro.vue](src/components/intro/Intro.vue) |
| 文章详情 | [#/article/wyzx/macos-docker-openclaw](https://remnants.cc/#/article/wyzx/macos-docker-openclaw) | [Article.vue](src/views/Article.vue) 加载正文，生成目录并挂载评论 |

两个卡片栏目共用 [useMasonry.js](src/composables/useMasonry.js) 和 [瀑布流样式](src/styles/_masonry.scss)，按窗口宽度分为 1 到 5 列。Markdown 预览主题和 Prism 高亮在 [main.js](src/main.js) 注册。

## 新增或修改文章

以“乌有之乡”为例，正文和列表索引需要一起维护。

1. 在 [public/article/wyzx](public/article/wyzx) 新建 `example.md`。正文里的二到五级标题会出现在文章目录中。
2. 把下列对象加入 [wyzx.js](src/components/wyzx/wyzx.js) 的 `DATA` 数组，换成真实封面地址。相邻对象之间用逗号分隔。
3. 打开 `/#/wyzx` 检查卡片，再进入 `/#/article/wyzx/example` 检查正文、目录和图片。提交时同时包含正文和索引。

```json
{
  "title": "示例文章",
  "pic": "/favicon.ico",
  "intro": "文章简介",
  "href": "wyzx/example",
  "tags": ["笔记"],
  "type": "md"
}
```

- `type: "md"` 时，`href` 省略 `article/` 和 `.md`。详情页会请求 `/article/wyzx/example.md`。其他类型直接打开 `href`，适合独立 HTML 页面或外链。
- “浮光掠影”的正文放在 [public/article/fgly](public/article/fgly)，索引使用 `DATA.itmes`，卡片分类用 `group`。当前源码确实拼作 `itmes`，单独改成 `items` 会导致列表读取失败。
- Gitalk 使用正文路径作为文章评论标识。修改已有文章的路径前要考虑原评论的关联。

## 随想如何发布

1. 在 [正式站点](https://remnants.cc/#/sslx) 使用 GitHub 登录。页面根据 Gitalk 用户名显示管理员输入框，写入权限由后端独立校验。
2. 浏览器向 `https://blog.remnants.cc:2096/blog/sslx` 发送 POST，正文包含 `data` 和本次发布的唯一编号 `requestId`，通过 Authorization 请求头传递登录凭据。
3. Lucky 将请求转发至发布主机的 2399 端口，Docker 映射到 Go 服务的 8081 端口。后端验证 GitHub 身份，拉取前端 `main`，向 `sslx.js` 最后一组的 `lists` 追加内容，再提交并推送。
4. Cloudflare Pages 构建并部署新版本。接口成功后，先看 GitHub 的最新提交，再检查 Pages 部署状态。构建完成后刷新网页。

手工编辑时保留 `export const DATA = ` 前缀，后面使用严格 JSON 数组。每组包含 `year`、`subTitle` 和 `lists`，每条随想包含 `content`、`time` 和 `pic`。换年时检查最后一组是否已更新。页面用 `v-html` 渲染内容，只写入可信 HTML。

**网页发布和本地开发都会更新同一个 main 分支。** 网页发文后，本地副本不会自动更新。再次编辑前先检查 `git status` 并拉取最新提交，尤其注意 `sslx.js` 的并发修改。

### 发布失败后如何恢复

提交时会禁用按钮，并在当前浏览器保存待确认草稿。遇到断网、超时或登录失效时，重新打开同一站点、登录后选择原草稿，点“重试发布”。已成功的请求会通过 Git 历史中的编号识别，原文重试不会重复追加。改变正文后提交属于新发布，请先确认原文是否已上线。移除草稿只删除本机副本。未点提交的输入不会自动保存。

草稿以明文保存在当前浏览器的 localStorage 中，不包含登录令牌。清除站点数据、更换浏览器或切换域名后无法从原位置读取。发布服务串行处理写入，并在推送冲突时重新拉取再试一次。409 表示编号与原文不一致，503 时先查远端提交和后端日志。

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

[package.json](package.json) 定义命令，[vite.config.js](vite.config.js) 根据模式选择资源路径。两种构建都会写入 Git 已跟踪的 `docs/`，后一种会覆盖前一种。日常改内容请编辑 `src/` 和 `public/`。

| 用途 | 构建 | 资源前缀 | 预览 |
| --- | --- | --- | --- |
| 正式域名 / Cloudflare Pages | `npm run cfbuild` | `/` | `npm run preview -- --mode cf` |
| GitHub Pages 项目路径 | `npm run build` | `/bing16/` | `npm run preview -- --mode gh` |

只想检查构建时，可用 `npm run cfbuild -- --outDir dist` 输出到 Git 忽略的目录。用 `npm run preview -- --mode cf --outDir dist` 预览。发布前检查 `git status --short`，避免误提交另一种模式的产物。

子路径部署时要额外验证文章详情。当前 `Article.vue` 从站点根路径请求 `/article/…`，不会自动带上 `/bing16/`。本地预览时，同一篇 `macos-docker-openclaw.md` 在根路径模式返回 200，子路径模式下按当前代码请求返回 404。部署到项目子路径前，需让正文请求也使用 Vite 的 `import.meta.env.BASE_URL` 或配置相应的静态文件映射。

## 常见问题

| 现象 | 先检查 |
| --- | --- |
| GitHub 提示 redirect_uri 不匹配 | Gitalk 以当前页面地址发起登录。前台用 `https://remnants.cc/#/sslx`，端口 2096 用于发布接口。核对 OAuth 应用登记的回调地址和请求里的协议、域名、端口及路径。 |
| 浏览器拦截跨域请求 | 检查 OPTIONS 是否返回 204，允许来源是否为 `https://remnants.cc`，允许头是否明确包含 `Authorization` 和 `Content-Type`。当前由 Go 服务处理跨域。 |
| 发布返回 401、403 或 503 | 分别检查登录令牌、管理员身份、GitHub 连接和后端发布日志。 |
| 文章在列表中但打不开 | 检查 `href` 与实际文件名的大小写、扩展名和栏目目录。 |
| 页面更新后仍显示旧内容 | 对照 GitHub 最新提交与 Pages 实际部署的提交，再检查缓存。 |

**凭据安全**：前端打包文件可被访客读取。当前两个 Gitalk 初始化位置仍包含客户端密钥，维护时应迁移到受控服务端并轮换。不要把真实密钥、访问令牌、SSH 私钥或带授权信息的日志写入文档和提交记录。

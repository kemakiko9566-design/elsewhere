# Elsewhere 接口文档

本站是零构建静态站，没有后端服务。接口分四类：
URL 路由（页面）、JSON 索引（机器可读）、组件 API（可复用代码）、工具命令。

## 1. URL 路由

线上基址：`https://kemakiko9566-design.github.io/elsewhere`
站内一律相对链接，适配 `/elsewhere/` 子路径。

| 路径 | 内容 |
|---|---|
| `/` | 首页，案例目录（板块锚点 `#interactive` `#design` `#research`） |
| `/examples/<案例名>/` | 案例入口：源码阅读器 + 实时预览双栏 |
| `/examples/<案例名>/stage.html` | 案例独立运行页，可单独打开/嵌入 |
| `/examples/<案例名>/assets/<文件>` | 案例专属素材（源图等） |
| `/notes/<主题>.html` | 笔记页，与案例同名对应 |
| `/assets/covers/<案例名>.jpg` | 首页封面，真实截图 1200×735 |
| `/assets/site.css` | 首页与笔记公共样式 |
| `/assets/case-viewer.js` / `.css` | 公共案例阅读器 |
| `/api/index.json` | 机器可读索引（见下） |

约定：案例名小写连字符且发布后不改名；`stage.html` 必须可独立运行；
草稿案例（status=draft）URL 仍可达，但不出现在首页。

## 2. JSON 索引 API

`GET /api/index.json` — 由 `tools/build-api.mjs` 从首页与目录结构生成，
勿手改；新增/下架案例后重跑生成。

```json
{
  "name": "Elsewhere",
  "base_url": "https://kemakiko9566-design.github.io/elsewhere",
  "generated_by": "tools/build-api.mjs",
  "sections": [{ "id": "research", "title": "研究", "url": ".../#research" }],
  "cases": [{
    "slug": "open603-devday",
    "title": "Open 603 DevDay 视觉实验",
    "description": "…",
    "status": "published",
    "url": ".../examples/open603-devday/",
    "stage_url": ".../examples/open603-devday/stage.html",
    "cover_url": ".../assets/covers/open603-devday.jpg",
    "note_url": ".../notes/open603-devday.html"
  }],
  "notes": [{
    "slug": "open603-devday",
    "title": "Open 603 DevDay 视觉实验",
    "url": ".../notes/open603-devday.html",
    "case_slug": "open603-devday"
  }]
}
```

字段约定：

- `status`：`published`（在首页）/ `draft`（未上首页）。判定依据是首页是否有卡片。
- `title` / `description` / `cover_url`：草稿可为 `null`。
- `note_url`：无对应笔记时为 `null`；`case_slug`：无对应案例时为 `null`。
- 所有 URL 为绝对地址，可直接被外部工具消费。

## 3. 组件 API

### 公共案例阅读器（assets/case-viewer.js）

案例 `index.html` 引入 `case-viewer.css` 与 `case-viewer.js` 后，
阅读器按约定 DOM 工作：

- `#source-pane` 的 `data-source` 属性：要展示的源码相对地址（如 `./stage.html`）
- `#source-code` / `#source-lines`：源码与行号容器
- `#source-status` / `#source-reader`：加载状态与阅读区
- `#case-divider`：可拖动分栏（鼠标、键盘均可）
- 预览 iframe 指向本案例 `./stage.html`

### Open 603 图层组件（examples/open603-devday/open603.js）

```html
<script src="./open603.js"></script>
<open603-layers variant="stickers"></open603-layers>
```

- 属性 `variant`：`stickers` | `grid` | `dorm` | `wave`，可动态修改切换画布。
- 渲染为 SVG，场景数据与编辑器共用同一份；
  编辑器（stage.html）在其上提供选层、拖动、隐藏、调层级、改色改字、导出 SVG。

## 4. 工具命令

```bash
node tools/preview.mjs    # 本地静态预览（默认 8767 端口）
node tools/check.mjs      # 发布前检查：相对链接、锚点、源码路径、JS 语法
node tools/build-api.mjs  # 重新生成 api/index.json
```

GitHub Actions 在推送到 `main` 时自动运行 check。
推送后 GitHub Pages 自动部署，部署完成前线上可能是旧版，验证时注意缓存。

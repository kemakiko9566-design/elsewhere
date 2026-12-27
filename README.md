# Elsewhere

这里是 **Elsewhere**，我用来学习网页开发、做交互小实验的个人自留地。

平时学前端、写着色器或者研究动效时，总会冒出一些想动手试试的念头。与其让这些零散的代码躺在本地文件夹里吃灰，不如把它们做成一个个能直接跑起来的小案例，连同背后的实现笔记和源码一起存放在这里。

## 房间里有什么

- **[首页](./index.html)**：按板块整理的总入口——交互实验、设计规范、研究。笔记不再单独成区，挂回对应案例卡；无案例的笔记（如布局与间距参考）挂在其所属板块内。
- **[案例目录](./examples)**：每个独立案例待在自己的子目录里，互不干扰。板块归属：交互实验（语音响应背景、Ambient 液滴停靠）、设计规范（KEMA UI 规范参考实现）、研究（黑客松视觉风格图板、Open 603 DevDay 视觉实验——跨媒介的视觉机制研究，单列研究板块，不与推文案例混放）。
- **[学习笔记](./notes)**：记录踩过的坑、拆解的实现原理和参考资料，与案例同名对应（如 `notes/voice-reactive.html` 对 `examples/voice-reactive/`）。
- **[公共样式](./assets/site.css)**：让首页和笔记保持清爽阅读体验的基础样式。
- **[公共案例阅读器](./assets/case-viewer.js)**：案例共享的源码加载、行号、鼠标与键盘分栏；布局样式在 `assets/case-viewer.css`。
- **[开发工具](./tools)**：本地静态预览、发布前检查与 API 索引生成，不需要安装构建依赖。
- **[规范与接口](./docs)**：[笔记上传与管理规范](./docs/NOTES-SPEC.md)、[视觉限定规范](./docs/VISUAL-SPEC.md)、[接口文档](./docs/API.md)；机器可读索引在 [api/index.json](./api/index.json)，Agent 工作约定见 [AGENTS.md](./AGENTS.md)。

## 在本地跑起来

如果你想在本地翻看或修改这些实验，只需要在仓库根目录敲一行命令（需要 Node.js 环境）：

```bash
node tools/preview.mjs
```

启动后在浏览器打开终端里的地址（默认是 `8767` 端口）。语音响应背景需要联网加载渲染库并允许麦克风权限；Ambient 液滴停靠不需要额外依赖、联网加载或权限，可以独立打开 `examples/ambient-water-drop/stage.html`。

## Ambient 液滴停靠

- [源码与运行效果](./examples/ambient-water-drop/)：沿用可调整宽度的源码 / 预览双栏。
- [独立演示](./examples/ambient-water-drop/stage.html)：拖动、展开、磁吸、水滴隐藏与反向恢复。
- [实现笔记](./notes/ambient-water-drop.html)：独立状态、连续形变、弹簧与涟漪。

此案例同步自 Ambient 的独立动效测试文件，保留已经验证的交互与视觉；播放器和频谱为演示，不包含 Ambient 主体业务逻辑。

## KEMA UI 规范

- [源码与运行效果](./examples/kema-ui-spec/)：一页一屏、图表优先、矢量图标与傻瓜式交互的参考实现，示例数据全部虚构。
- [独立演示](./examples/kema-ui-spec/stage.html)：进度环、堆叠条、快捷金额与底部页签。
- [规范笔记](./notes/kema-ui-spec.html)：原则、颜色、字体、间距、组件、验收与脱敏，全部带编号。

## 黑客松视觉风格图板

- [源码与运行效果](./examples/hackathon-visual-atlas/)：十种视觉机制图板，案例图片为公开来源外链，仅作学习参考，版权归原作者所有。
- [独立演示](./examples/hackathon-visual-atlas/stage.html)：图板独立页，内链三个原型与四份拆解文档。
- [原型 A · 宣言运动型](./examples/hackathon-visual-atlas/prototype-a.html)、[原型 B · 代码原生型](./examples/hackathon-visual-atlas/prototype-b.html)、[原型 C · 活动产品型](./examples/hackathon-visual-atlas/prototype-c.html)：同一占位活动内容，三种互不混合的视觉语言。
- [顶尖公司图板](./examples/hackathon-visual-atlas/companies.html)：Apple、Samsung、Teenage Engineering 等十家公司的细节与品位拆解，配套文档 [top-companies.md](./examples/hackathon-visual-atlas/docs/top-companies.md) 与 [teenage-engineering.md](./examples/hackathon-visual-atlas/docs/teenage-engineering.md)（第 12 类机关玩具型深拆），图片为公开来源外链，仅作学习参考。
- [包豪斯海报图板](./examples/hackathon-visual-atlas/bauhaus.html)：包豪斯本体 7 种海报风格 + 瑞士国际主义后代，配套文档 [bauhaus-posters.md](./examples/hackathon-visual-atlas/docs/bauhaus-posters.md)，图片为公开来源外链，仅作学习参考。
- [现代海报图板](./examples/hackathon-visual-atlas/modern-posters.html)：1945→今天 12 种海报机制，配套文档 [modern-posters.md](./examples/hackathon-visual-atlas/docs/modern-posters.md)，图片为公开来源外链，仅作学习参考。
- [游戏与软件图板](./examples/hackathon-visual-atlas/games-software.html)：游戏 G1–G9 世界先行 + 软件 S1–S7 系统证明（21 张卡），配套文档 [games-software.md](./examples/hackathon-visual-atlas/docs/games-software.md)，图片为公开来源外链，仅作学习参考，版权与游戏 IP 归权利方所有。
- [研究笔记](./notes/hackathon-visual-atlas.html)：十种机制、第一性原理结论与文档索引。

## Open 603 DevDay 视觉实验

- [源码与运行效果](./examples/open603-devday/)：研究板块案例。贴纸、方阵、宿舍、海浪四张 KV 拆成 115 个可编辑图层（拖动、隐藏、调层级、改色改字、导出整图/单层 SVG），青蛙、黄熊、红裤企鹅三只角色贯穿全套视觉。
- [最新动态封面](./examples/open603-devday/stage.html)：V12 像素字体版，三只角色入场后停留，标题保留，卷浪高潮构图持续播放局部浪花。
- [V12 归档](./examples/open603-devday/Open603-DevDay-V12.html)：原始独立 HTML。
- [原图层编辑器](./examples/open603-devday/layer-editor.html)：保留原四张可切换画布与图层编辑功能。
- [可复用组件](./examples/open603-devday/open603.js)：场景数据、抠图素材、SVG 渲染器与 `<open603-layers variant="stickers|grid|dorm|wave">` 自定义元素，编辑器与组件共用同一份数据。
- [源图](./examples/open603-devday/assets/)：宿舍全景、手部特写、DevDay 横图、玩偶特写、像素海浪五张原始素材。
- [拆解笔记](./notes/open603-devday.html)：Visual / Prompt / Breakdown / Implementation / Experiment 五段结构。
- [原始提示词](./examples/open603-devday/prompts.md)：宿舍组图的固定段 + 01–04 镜头段（对应四张源图），及 05–07 待生成镜头、选片与修正规则。

## 公众号黑客松推文三版（草稿，未上首页）

- [源码与运行效果](./examples/wechat-hackathon-styles/)：草稿，尚未打磨到案例级，已从首页下架，打磨好再上。AdventureX、OpenAI DevDay、Luma 分别拆解、互不融合，同一虚构活动各做一版手机端公众号长推文样例（1080px 长图切片式排版），宣言型、代码型、RSVP 型可切换对照，示例数据全部虚构脱敏。
- [独立演示](./examples/wechat-hackathon-styles/stage.html)：三版推文切换，宣言标题 → 身份 → 数字墙 → 信息 → 报名入口。
- [拆解笔记](./notes/wechat-hackathon-styles.html)：创作意图、文案/页面结构、视觉、为什么有效、适合借鉴、不适合照搬、一句话公式、三者对照表与公众号承接方式（正文长图切片 + SVG 互动、文末阅读原文跳 H5、二维码报名）。

## 接下来想做的事

- [x] 搭建零构建依赖的静态目录与本地预览脚本
- [x] 完成第一个语音驱动的 WebGL 交互背景
- [x] 在案例页并排展示带行号的源码和实时预览
- [ ] 陆续把平时做的 UI 小组件都搬进来
- [ ] 多写几篇把原理讲透的博客更新

## 更新内容

1. **先定板块，再建目录。** 板块共三个：交互实验、设计规范、研究（公众号板块待推文案例打磨完成后再恢复）。新案例先判断归哪个板块，再在 `examples/<名称>/` 建目录，用 `index.html` 作为入口（接入公共源码阅读器），`stage.html` 为独立运行页。公众号类案例名统一 `wechat-` 前缀。
2. 新笔记放在 `notes/`，与案例同名对应（`notes/<名称>.html` ↔ `examples/<名称>/`），链接挂回首页对应板块的案例卡，不再单独设笔记区；无案例的笔记挂在其所属板块内。站内链接使用相对路径，适配线上 `/elsewhere/` 子路径。
3. 用 `node tools/preview.mjs` 在本地检查。`test/` 用来留本地草稿，Git 会忽略这个目录。

## 目录约定与扩展

```text
index.html                    首页与案例目录
assets/
  site.css                    首页和笔记的公共样式
  case-viewer.css             共享的案例双栏布局
  case-viewer.js              共享的源码阅读与分栏交互
examples/
  <案例名>/
    index.html                案例入口，接入公共阅读器
    stage.html                可单独打开的运行页
    ...                       仅属于这个案例的脚本、样式、图片
notes/
  <主题>.html                 实现笔记，可以对应一个或多个案例
tools/
  preview.mjs                 本地预览
  check.mjs                   站内链接、源码路径与 JavaScript 语法检查
  build-api.mjs               生成 api/index.json 机器可读索引
```

案例目录使用稳定的小写连字符名称。每个案例拥有自己的运行资源，避免相互引用其他案例的内部文件；确实需要多个案例复用的代码才放入 `assets/`。公共阅读器通过源码栏的 `data-source` 指定相对源码地址，预览通过 iframe 指向本案例的 `stage.html`。

新增案例时，在首页添加入口；需要解释原理时，再添加笔记。当前保持手写静态 HTML，方便独立打开与直接部署。案例多到首页需要筛选、分页，或目录信息需要在多处复用时，再引入统一目录数据和静态生成步骤，不必提前换成大型应用框架。

发布前运行：

```bash
node tools/check.mjs
```

检查会覆盖所有公开页面的相对链接、页面内锚点、源码阅读器地址和 JS 语法。GitHub Actions 会在 PR 和推送到 main 时自动运行同一检查。实际动效与需要权限的功能仍需在浏览器中检查。

## GitHub Pages

线上入口：[Elsewhere](https://kemakiko9566-design.github.io/elsewhere/)。发布源是 `main` 分支根目录。改动推送或合并到 `main` 后，GitHub Pages 会部署新版本。

语音案例在 HTTPS 页面上请求麦克风权限。部署状态可在 [仓库的 Actions](https://github.com/kemakiko9566-design/elsewhere/actions) 查看。

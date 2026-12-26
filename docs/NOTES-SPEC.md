# 笔记上传与管理规范

适用于 `notes/` 下每一篇笔记。视觉限定见 VISUAL-SPEC.md，
Agent 硬性规则见仓库根目录 AGENTS.md。

## 1. 命名与位置

- 一篇笔记一个文件：`notes/<主题>.html`，主题用小写连字符英文，
  与案例同名对应（`notes/voice-reactive.html` ↔ `examples/voice-reactive/`）。
- 无案例的笔记（如布局与间距参考）同样放 `notes/`，挂在其所属板块内。
- 案例专属的长文档（拆解、提示词等）放案例目录内
  （如 `examples/<案例>/docs/*.md`、`prompts.md`），笔记里链接过去，
  不在笔记里整段复制。
- 文件名一旦发布不改名；确需改名时旧地址留跳转页并更新 API 索引。

## 2. 笔记骨架（HTML 模板）

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title><标题> · Elsewhere</title>
    <link rel="stylesheet" href="../assets/site.css">
  </head>
  <body>
    <header class="site-header wrap">
      <a class="wordmark" href="../">Elsewhere</a>
      <nav aria-label="站内导航">
        <a href="../#<板块锚点>"><板块名></a>
        <a href="../examples/<案例名>/">运行案例</a>
      </nav>
    </header>
    <main class="article wrap">
      <h1><标题></h1>
      <p class="lead"><一句话说清这篇笔记解决什么问题，附运行案例链接></p>
      <!-- 正文 -->
      <div class="links">
        <a class="primary" href="../examples/<案例名>/">运行案例</a>
        <a href="../#<板块锚点>">返回<板块名></a>
      </div>
    </main>
  </body>
</html>
```

- 只用 `assets/site.css` 的公共类（`wrap / article / lead / links / primary`），
  不在笔记里写内联样式；新样式先加进 site.css 并说明用途。
- 标题层级：`h1` 唯一，`h2` 分节，`h3` 子节，不跳级。
- 代码与提示词原文放 `<pre><code>`，原文照录，不改写、不截断关键部分。

## 3. 内容结构（按类型选）

实现笔记（交互实验）：问题 → 机制（状态/算法/参数）→ 关键代码 → 踩坑 → 可调参数表。

拆解笔记（研究）：Visual（带图）→ Prompt/来源 → Breakdown
（构图/色彩/字体/材质，讲意图与效果）→ Implementation → Experiment（待记录项）。

规范笔记（设计规范）：原则 → 令牌（颜色/字体/间距，带编号）→ 组件 → 验收 → 脱敏说明。

通用要求：

- 区分已验证事实、合理推断、未知；推断必须标注。
- 参考图/外链图片注明来源与版权归属，仅作学习参考。
- 多个参考对象分别拆解，不合并结论。
- 文末保留「待记录 / 未完成」清单，不把没做的写成已完成。

## 4. 图片与素材

- 笔记配图优先用案例真实截图与源图，存案例目录 `assets/`，
  笔记用相对路径引用；不热链不稳定的签名 CDN 图。
- 图片格式诚实：扩展名与实际格式一致（JPEG 就写 .jpg）。
- 单图建议 ≤ 400 KB；大图先压缩再入库，画质损失要肉眼核对。
- 每张图在正文里有说明文字，不许只有图没有解释。

## 5. 生命周期

| 状态 | 含义 | 首页 | API status |
|---|---|---|---|
| draft | 草稿/未打磨 | 不上 | `draft` |
| published | 案例级，可公开 | 上卡片 | `published` |
| archived | 已下架保留 | 不上 | `archived` |

- 上首页前过 VISUAL-SPEC.md 验收线；过不了就保持 draft。
- 下架不删文件：移首页卡片、README 标草稿、API 改状态。

## 6. 上传清单（每篇笔记发布前逐项核对）

- [ ] 文件名小写连字符，与案例同名对应
- [ ] 骨架完整：title、lead、返回链接、运行案例链接
- [ ] 配图为真实截图/源图，格式诚实，已压缩，有说明
- [ ] 事实/推断/未知已区分，外链图片注明来源
- [ ] 无个人信息，示例数据虚构脱敏
- [ ] 首页卡片与 README 条目已同步（或明确标 draft 不上）
- [ ] `node tools/build-api.mjs` 已重跑，`api/index.json` 已更新
- [ ] `node tools/check.mjs` 通过
- [ ] 浏览器核对桌面 + 手机尺寸，无截断、无横向滚动
- [ ] 推送后验线上 URL 200 且为新版

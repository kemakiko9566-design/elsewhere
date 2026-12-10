# Elsewhere

这里是 **Elsewhere**，我用来学习网页开发、做交互小实验的个人自留地。

平时学前端、写着色器或者研究动效时，总会冒出一些想动手试试的念头。与其让这些零散的代码躺在本地文件夹里吃灰，不如把它们做成一个个能直接跑起来的小案例，连同背后的实现笔记和源码一起存放在这里。

## 房间里有什么

- **[首页](./index.html)**：所有交互案例和学习笔记的总入口。
- **[案例目录](./examples)**：每个独立的小实验都待在自己的子目录里，互不干扰。包括用 p5.js 和 Shader Park 写的语音响应背景，以及用 SVG Gooey 与 Spring 写的 Ambient 液滴停靠。
- **[学习笔记](./notes)**：记录做这些案例时踩过的坑、拆解的实现原理和参考资料。
- **[公共样式](./assets/site.css)**：让首页和笔记保持清爽阅读体验的基础样式。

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

## 接下来想做的事

- [x] 搭建零构建依赖的静态目录与本地预览脚本
- [x] 完成第一个语音驱动的 WebGL 交互背景
- [x] 在案例页并排展示带行号的源码和实时预览
- [ ] 陆续把平时做的 UI 小组件都搬进来
- [ ] 多写几篇把原理讲透的博客更新

## 更新内容

1. 新案例放在 `examples/<名称>/`，用 `index.html` 作为打开后的入口，相关源码放在同一目录。语音案例的 `stage.html` 是嵌入在右侧的运行页，`sketch.js` 同时用于运行和左侧源码展示。
2. 新笔记放在 `notes/`，再到首页加上案例或笔记链接。站内链接使用相对路径，适配线上 `/elsewhere/` 子路径。
3. 用 `node tools/preview.mjs` 在本地检查。`test/` 用来留本地草稿，Git 会忽略这个目录。

## GitHub Pages

线上入口：[Elsewhere](https://kemakiko9566-design.github.io/elsewhere/)。发布源是 `main` 分支根目录。改动推送或合并到 `main` 后，GitHub Pages 会部署新版本。

语音案例在 HTTPS 页面上请求麦克风权限。部署状态可在 [仓库的 Actions](https://github.com/kemakiko9566-design/elsewhere/actions) 查看。

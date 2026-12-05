# Elsewhere

Elsewhere 是一个网页开发学习网站，收录可运行的交互案例、学习笔记与源码。

## 本地预览

在仓库根目录运行以下命令，需要 Node.js。

```sh
node tools/preview.mjs
```

浏览器打开终端显示的地址，默认端口为 `8767`。语音响应背景需要 WebGL 2 和联网加载 p5.js、Shader Park。点击预览中的麦克风按钮并授权即可驱动动画。浏览器在本地分析响度和音高。

## 目录

- [首页](index.html) 提供案例和笔记入口。
- [案例目录](examples/) 为每个可运行的案例保留独立子目录。
- [学习笔记](notes/) 记录案例中的方法和实现原理。
- [公共样式](assets/site.css) 用于首页和笔记。

每个新案例放在 `examples/<名称>/index.html`，相关源码放在同一目录。把对应入口加到首页即可。

## GitHub Pages

在仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，将发布源设为 `main` 的 `/(root)`。页面使用相对路径，可以部署在 GitHub Pages 的仓库子路径。线上用 HTTPS 打开，以便浏览器请求麦克风权限。

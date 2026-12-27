# 信息组织：分组、Accordion、Tabs、树形与卡片

> Elsewhere · Interaction Design Decision Library · v1.0 · 2026-12-28
>
> [返回决策库目录](interaction-design-decision-library.md)｜调研综合建议；未做用户实测。

## 01 · 本质需求与设计变量

在有限屏幕中让用户先看到关键内容，在需要时展开细节。折叠节省空间但牺牲可见性，组织依据必须来自信息之间的关系。

**判断维度：** 内容关系（并列/层级）、阅读顺序、比较需求、展开频率、密度、可搜索性。

## 02 · 同一需求的多种方案

| 方案 | 主要机制 | 核心收益 | 使用情境或边界 |
| --- | --- | --- | --- |
| 分组标题 | 内容全部可见 | 适合顺序扫描、同时比较 | 长页滚动 |
| Accordion | 逐段折叠/展开 | 细节按需显示 | 伤害全局搜索与比较 |
| Tabs | 互斥面板 | 同层相关内容空间复用 | 隐藏其他面板 |
| 树形目录 | 父子节点层级 | 适合按路径定位 | 深层缩进、键盘复杂 |
| 卡片分组 | 视觉独立的内容集合 | 支持多属性和行动 | 少量高密度信息不如表格 |
| 渐进披露 | 先展示核心参数 | 减少专业设置的初始负担 | 不可隐藏关键条件 |

上述为归纳性建议，不能单以组件外观、选项数量或固定尺寸替代任务分析。表中场景为虚构示例。

## 03 · 选型决策树

```mermaid
flowchart TD
    A[识别当前交互需求] --> B{"数据有明确父子层级"}
    B -->|是| C["树形目录"]
    B -->|否| D{"是否必须横向同时比较"}
    D -->|是| E["分组全部展示或表格"]
    D -->|否| F{"是否为同级独立内容视角"}
    F -->|是| G["Tabs"]
    F -->|否| H["使用 Accordion 或渐进披露"]
```

示意图为决策逻辑，并非任何品牌的真实界面。根据风险、设备、权限及业务约束复核，不机械套用。

## 04 · 设计系统证据（独立拆解）

### Apple HIG · Disclosure controls

[官方规范](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)：优先展示常用控件，让高级选项在相关时才揭示。

### Carbon · Accordion

[官方规范](https://www.carbondesignsystem.com/building-blocks/core/components/accordion/guidelines)：以标题关联可展开面板，将相关内容分段组织。

### WAI-ARIA APG · Tree view / Accordion

[官方规范](https://www.w3.org/WAI/ARIA/apg/patterns/treeview/)：树需要表达父子关系及展开状态；Accordion 则在标题下揭示关联区域。

上文为官方资料的摘要；第二、三节及后续规则为基于资料与任务机制的研究综合建议，并非所有公司统一或强制规定。引用资料查阅日期：2026-12-28。

## 05 · 真实产品案例及迁移

- **Word for Windows**：[产品官方文档](https://support.microsoft.com/en-gb/word/use-the-navigation-pane-in-word)。导航窗格可展开下级标题，并跟随当前阅读位置，说明层级导航能服务长文档。
- **Finder / Keynote**：[产品官方文档](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls)。HIG 展示 Finder 以折叠三角揭示文件夹、Keynote 导出时揭示高级参数，分别对应结构关系和按需披露。

证据来自所列官方说明；未亲自操作、计时或获取实际界面截图。不把示意图冒充截图。

## 06 · 设计陷阱与优化规则

1. 有关键内容不能默认藏在折叠内。
2. 要比较选项时允许并列显示，而不是频繁切 Tab。
3. 不要用树形组件表示没有父子关系的数据。
4. 折叠标题应有可辨认的主题与展开状态。
5. 深链接到隐藏内容时自动展开并定位；搜索应涵盖可搜索的折叠文本。

## 07 · 实现验收与后续实验

- [ ] 关键信息无需展开即可读
- [ ] 键盘能展开和收起
- [ ] 深链接定位到正确条目
- [ ] 状态恢复后展开保持
- [ ] 长标题在手机端可读

**待做实验：** 把相同的模型参数配置做为全展开分组、Accordion 和 Tabs；测试找到参数及跨组比较。 未运行实验，表中效率收益为机制上的设计预期，而非经过测量的数据。

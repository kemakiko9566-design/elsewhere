# 详情展示：行内展开、Hover 预览、分栏、Drawer、Modal、独立页

> Elsewhere · Interaction Design Decision Library · v1.0 · 2026-12-28
>
> [返回决策库目录](interaction-design-decision-library.md)｜调研综合建议；未做用户实测。

## 01 · 本质需求与设计变量

帮助用户先辨别对象，再深入查看或处理；详情与列表的关系决定是否保留上下文、是否允许连续切换，及是否建立独立任务空间。

**判断维度：** 详情长度、操作频率、对照需求、设备宽度、独立 URL、是否必须集中决策。

## 02 · 同一需求的多种方案

| 方案 | 主要机制 | 核心收益 | 使用情境或边界 |
| --- | --- | --- | --- |
| 行内展开 | 少量补充字段 | 保留行关系 | 展开多行容易拉长列表 |
| Hover 预览 | 无需提交的快速辨认 | 桌面低摩擦 | 触屏不可依赖 hover |
| 分栏 | 列表和详情长期并列 | 逐条审阅、对照 | 宽度不足时冲突 |
| Drawer | 临时详情或编辑 | 保留原区域视觉 | 模态行为下无法操作背景 |
| Modal | 短暂聚焦任务 | 明确进入与退出 | 不利于逐条比较 |
| 独立页面 | 深层详情、独立地址 | 可分享及完整导航 | 离开原列表 |

上述为归纳性建议，不能单以组件外观、选项数量或固定尺寸替代任务分析。表中场景为虚构示例。

## 03 · 选型决策树

```mermaid
flowchart TD
    A[识别当前交互需求] --> B{"只有少量补充信息"}
    B -->|是| C["行内展开或可点击预览"]
    B -->|否| D{"需要频繁逐条对照"}
    D -->|是| E["分栏或可连续切换 Drawer"]
    D -->|否| F{"需要短暂集中决策"}
    F -->|是| G["Modal"]
    F -->|否| H["独立页面并保留回列表状态"]
```

示意图为决策逻辑，并非任何品牌的真实界面。根据风险、设备、权限及业务约束复核，不机械套用。

## 04 · 设计系统证据（独立拆解）

### Apple HIG · Split views

[官方规范](https://developer.apple.com/design/human-interface-guidelines/split-views)：相邻窗格可以承载不同集合和内容，适合主从关系。

### Ant Design · Drawer

[官方规范](https://5x.ant.design/components/drawer/)：抽屉从边缘承载信息和动作；需保留页面上下文时可评估。

### Android Developers · Canonical layouts

[官方规范](https://developer.android.com/develop/adaptive-apps/guides/canonical-layouts?authuser=131)：list-detail 根据窗口大小呈现列表/详情，窄屏可转为单窗格。

上文为官方资料的摘要；第二、三节及后续规则为基于资料与任务机制的研究综合建议，并非所有公司统一或强制规定。引用资料查阅日期：2026-12-28。

## 05 · 真实产品案例及迁移

- **macOS Finder Quick Look**：[产品官方文档](https://support.apple.com/guide/mac-help/preview-a-file-mchlgtd_prev01/mac)。文件预览可在打开完整编辑流程前查看内容；适用于先判断是否为目标。
- **Microsoft Outlook**：[产品官方文档](https://support.microsoft.com/en-us/outlook/use-and-configure-the-reading-pane-to-preview-messages-in-outlook?facet1=pdf)。阅读窗格在列表与消息之间建立主从关系，支持高频连续查看。

证据来自所列官方说明；未亲自操作、计时或获取实际界面截图。不把示意图冒充截图。

## 06 · 设计陷阱与优化规则

1. 详情不应一律用 Modal；审阅多项时优先保留列表。
2. 预览要支持点击和键盘；不把必要信息放 hover。
3. 详情可分享时配置独立地址及刷新恢复。
4. 切换对象需保存/提示草稿并明确当前对象。
5. 手机上分栏折叠为单窗格；返回后保持列表滚动位置。

## 07 · 实现验收与后续实验

- [ ] 连续查看无需重复返回
- [ ] 详情切换时选中项同步
- [ ] 窄屏与旋转可访问内容
- [ ] 深链接可还原正确对象
- [ ] 关闭后焦点与滚动位置恢复

**待做实验：** 用图片美学评测任务对比 Drawer、分屏和新页面，测连续切换、跨图对照和修改恢复。 未运行实验，表中效率收益为机制上的设计预期，而非经过测量的数据。

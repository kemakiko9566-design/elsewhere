# 选项选择与状态切换：Radio、Select、Combobox、Segmented、Checkbox 与 Switch

> Elsewhere · Interaction Design Decision Library · v1.0 · 2026-12-28
>
> [返回决策库目录](interaction-design-decision-library.md)｜调研综合建议；未做用户实测。
## 01 · 本质需求

用户从一组候选项中设置一个值、多个值，或改变一个状态。选型不是单纯遵循选项数量，而要观察六个变量：

1. **互斥性：** 只能选一个，还是可以选多个？
2. **可见性：** 是否需要同时看到并比较全部选项？
3. **候选规模：** 列表长不长，选项名称是否已知？
4. **提交方式：** 立即生效、暂存草稿，还是批量提交？
5. **选项信息量：** 短标签是否足够，是否必须展示图片、说明、价格等？
6. **错误成本：** 选择错误会不会造成高成本或不可逆后果？

## 02 · 横向机制表

| 方案 | 一次选择数量 | 候选可见性 | 优势 | 代价 | 常见用法 |
| --- | --- | --- | --- | --- | --- |
| Radio | 单选 | 全部 | 可比较、状态直接可见 | 占空间 | 导出格式、配送方式 |
| Select | 单选为主，也有多选变体 | 展开后 | 闭合时紧凑 | 多一步，候选不可见 | 国家、项目、分类 |
| Combobox | 依实现 | 输入或展开后 | 长列表可通过输入定位或接受建议 | 搜索与异步结果状态更复杂 | 选择联系人、城市 |
| Segmented control | 单选或特定多选 | 全部 | 同类短选项快速切换 | 受标签长度和屏幕限制 | 视图、时间范围 |
| Checkbox | 单项布尔或多选 | 全部 | 可独立组合，支持部分选择 | 多选项长列表占空间 | 导出内容、批量选择 |
| Switch | 二元 | 当前状态清晰 | 表意为开启与关闭，通常即时 | 不适合多选或等待提交 | 通知状态 |
| Choice cards | 单选或多选 | 全部 | 允许展示丰富信息、支持比较 | 空间及阅读成本最大 | 套餐、视觉主题 |
| Multiselect dropdown | 多选 | 展开后 | 适合空间紧张的多选；可用标签或数量提示 | 收起时难见完整候选与当前选择 | 多标签过滤 |

以上为本研究综合建议，行为应随平台设计系统和具体上下文调整。尤其是 Switch/Checkbox 的即时生效差异是一种产品交互约定，不是 HTML 元素本身的硬性功能区别。

## 03 · 同一需求改变条件，方案如何变化

示意（非任何品牌真实 UI）：

| 场景 | 交互方案 | 为什么 |
| --- | --- | --- |
| 选择三个图片导出格式：PNG、JPEG、WebP | Radio 或紧凑单选分段 | 选项少、标题短，可一眼比较 |
| 选择数十个输出目录 | 可搜索 Combobox | 减少滚动和寻找成本 |
| 同时导出多个分辨率 | Checkbox / Multiselect | 选择不互斥 |
| 查看评测结果的图表/列表 | Segmented（若同一视图局部切换） | 高频切换，状态始终可见 |
| 启用自动保存 | Switch（即时生效时） | 表达持久二元状态 |
| 选择不同费用和功能的会员方案 | Radio 语义的 Choice cards | 选项必须携带可比较的说明 |

这里的例子均为独立概念示例，不是实测产品。

```mermaid
flowchart TD
    A[用户需要选择或切换] --> B{是否为单独二元状态}
    B -->|是，即时改变设置| C[Switch]
    B -->|是，表单待提交| D[Checkbox]
    B -->|不是| E{是否需要多选}
    E -->|是，选项少| F[Checkbox 或选择卡片]
    E -->|是，选项多| G[Multiselect 或可搜索多选]
    E -->|否| H{是否需要同时比较候选}
    H -->|是，短标签| I[Radio 或 Segmented]
    H -->|是，丰富信息| J[Choice cards]
    H -->|否，列表较长| K{是否可以通过输入定位}
    K -->|是| L[Combobox]
    K -->|否| M[Select]
```

## 04 · 设计系统证据对照

### Ant Design：后台表单的比较效率

[Data Entry](https://ant.design/docs/spec/data-entry/) 将 Radio 用于单选、Checkbox 用于多选，并区分 Switch 的即时效果。[Select](https://ant.design/components/select/) 建议在候选少于 5 个时考虑 Radio；需要输入和建议的交互可评估 AutoComplete。该数量属于 Ant 的设计建议，不是普遍法则。研究推断：如果必须并列比较，候选可见性通常比节省一行空间更重要。

### Apple HIG：平台语义与空间

[Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles) 将 Toggle 定位为对立状态的管理控件；[Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers) 建议 Picker 更适合中长选项列表，短列表可评估下拉按钮；[Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) 强调紧密相关的选择；在宽界面约 5–7 段、iPhone 约 5 段以内是其建议。研究推断：不能把桌面控件数量机械移植到手机。

### Microsoft Fluent 2：提交时机

[Checkbox](https://fluent2.microsoft.design/components/web/react/core/checkbox/usage/) 以待提交选择与即时 Switch 作区分，并推荐以 Radio 或 Dropdown 实现互斥选择。研究推断：应先定义状态何时真实生效，再选择外观。

### IBM Carbon：候选集合的三种结构

[Dropdown guidelines](https://www.carbondesignsystem.com/building-blocks/core/components/dropdown/guidelines) 并列 Dropdown、Multiselect、Combo box；旧版 [Dropdown usage](https://v10.carbondesignsystem.com/components/dropdown/usage/) 明确区分单选和多选选择流程。研究推断：单选弹层选中后通常收起，多选则应允许连续操作，避免每选一项重开。

### Material 3：随版本更新的规范

[Button groups](https://m3.material.io/components/button-groups/overview) 说明 M3 Expressive 中 connected button groups 替代旧 segmented button，支持单选、多选及必选状态。应记录版本区别，不将历史组件命名当作现行规范。

### WAI-ARIA APG：行为与语义

[Switch](https://www.w3.org/WAI/ARIA/apg/patterns/switch/) 区分 on/off 与 Checkbox 可有部分选中态；[Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) 描述可编辑或仅选择的变体；[Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) 支持单选和多选。开发时优先原生控件，并在自定义组件中实现相应语义、键盘操作及焦点反馈。

## 05 · 真实产品案例（官方文档证据）

**Apple Keynote for macOS：** Apple HIG Segmented controls 页展示文字对齐的互斥选择，及字体属性的多项组合选择。相同的分段外观可对应不同的数据约束；必须用选择状态与行为明确告诉用户能否同时启用。此例以 Apple 官方文档展示内容为证据，未实机测试。

**Google Sheets：** [单元格下拉列表官方帮助](https://support.google.com/docs/answer/186103?hl=en) 描述单元格下拉、可选多选、无效值处理等功能；多选功能存在芯片格式和移动端方面的限制。其选择方式之所以适合表格，是因为不展开时占用空间较小，候选值还可由数据验证限制。此例为官方文档证据，未测产品实际任务耗时。

## 06 · 高频踩坑

1. 两三个短选项却一定使用下拉，增加查看选项的操作；若页面空间允许，优先展示候选。
2. 把 Switch 放入需要点击保存才生效的表单，却不给用户延迟提交的提示；统一状态生效逻辑。
3. 单选与多选视觉过于相似；明确选中状态、复选标志和最大可选数。
4. 所有长列表都要求用户手工滚动；若用户知晓目标名称，可尝试搜索、分组和最近使用。
5. 搜索结果为空时不反馈，或远程搜索过程中误显示上一次结果；补齐加载、无结果和失败重试状态。
6. 选择卡只允许点击小圆点；应让整张卡成为合理点击目标，同时保留单选语义。
7. 仅靠颜色表达已选中；增加形状、文字、勾选和焦点提示。
8. 高风险二元设置即刻提交而无法回退；需按风险设计确认、可撤销机制或明确结果。

## 07 · 验收标准与待验证实验

- [ ] 单选/多选约束与字段需求一致。
- [ ] 重要候选的差异在选择前可见。
- [ ] 当前值、未完成选择、已保存值不会产生语义冲突。
- [ ] 搜索支持合适的匹配、空状态和错误恢复。
- [ ] 支持键盘和辅助技术，清楚暴露选中状态。
- [ ] 手机端长标签、触控和弹层位置可用。
- [ ] 高风险选择具有适当防护，低风险选择避免多余确认。
- [ ] 文档区分官方证据、研究推断与实测结论。

后续实验：针对导出格式在 Radio、Select、Segmented 三种原型上完成相同任务；采用平衡顺序并记录首次找到目标的时间、操作次数、错误率、选择信心。再以长列表对比 Select 与可搜索 Combobox。当前尚未运行用户测试，不宣称这些方案有量化性能差异。


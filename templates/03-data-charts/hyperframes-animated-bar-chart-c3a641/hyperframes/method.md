# 柱形数据卡（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-animated-bar-chart-c3a641`
- **分类**：03-数据与图表
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-animated-bar-chart-c3a641/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `title`（卡片标题）：默认 `Animated Bar Chart`
- `subtitle`（卡片说明）：默认 `A compact data card with deterministic bar growth and value `
- `badge`（右侧标记（独立文案））：默认 `+42%`
- `value1`（第1柱高度（%））：默认 `42`
- `value2`（第2柱高度（%））：默认 `72`
- `value3`（第3柱高度（%））：默认 `56`
- `value4`（第4柱高度（%））：默认 `88`
- `value5`（第5柱高度（%））：默认 `64`
- `value6`（第6柱高度（%））：默认 `95`
- `value7`（第7柱高度（%））：默认 `78`
- `growDuration`（柱形与曲线展开时长（秒））：默认 `1.2`

## 编辑边界与注意事项
- 编辑范围：卡片标题；卡片说明；右侧标记（独立文案）；第1柱高度（%）；第2柱高度（%）；第3柱高度（%）；第4柱高度（%）；第5柱高度（%）；第6柱高度（%）；第7柱高度（%）；柱形与曲线展开时长（秒）
- 边界说明：# 来源  固定视频工坊 0.3.8 归档中的 `animated-bar-chart`，原源码和作者信息见随批 source/animated-bar-chart。 HyperFrames 源修订：b687d062353f2dd43a9a4b8b77aafeb1077b3875；部分保留目录来自 5ca2e78383a1db3ed632a2eb5db9233db125afb3。 本工程保留原视觉和时间计算，通过 MotionHarness SDK 0.1.7 的 Pro 参数和绝对时间驱动。

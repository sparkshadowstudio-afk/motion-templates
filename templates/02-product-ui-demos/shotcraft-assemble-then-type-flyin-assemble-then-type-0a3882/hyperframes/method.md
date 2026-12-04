# 骨架装配落字（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-assemble-then-type-flyin-assemble-then-type-0a3882`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.60s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`MISSING_LICENSE`（`review_required`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-assemble-then-type-flyin-assemble-then-type-0a3882/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `title`（标题第一行）：默认 `Frame motion.`
- `secondLine`（标题第二行）：默认 `Craft the `
- `accent`（金色强调词）：默认 `shot.`
- `detail`（一句说明）：默认 `Cinematic product videos, crafted by your agent.`
- `cta`（主按钮）：默认 `Make a promo`

## 编辑边界与注意事项
- 编辑范围：两行标题、金色关键词、说明和主按钮；总时长与主要拍点固定。
- 边界说明：# 骨架装配落字 MotionHarness Pro 0.1.7 工程。快捷参数可改两行标题、金色关键词、说明和主按钮。 按原 30 fps 时间表保留骨架装配、逐字翻飞和灰片擦成暖金的顺序。1080p、5.6 秒，无声。 来源：工作坊固定原包的 Shotcraft AssembleThenTypeFlyin 组件，保留原品牌、绘制和作者注释。

# 黏性文字融合（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-morph-text-1c873f`
- **分类**：01-文字与字幕
- **标准画幅与时长**：`1920×1080` · `30 fps` · `15.00s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-morph-text-1c873f/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `line1`（第1句）：默认 `Do more with less.`
- `line2`（第2句）：默认 `Built for what's next.`
- `line3`（第3句）：默认 `Fast. Focused. Powerful.`
- `line4`（第4句）：默认 `Your work, amplified.`
- `line5`（第5句）：默认 `Start free today.`
- `morphSpeed`（每次融合时长（秒））：默认 `1`
- `morphPause`（每句停留时长（秒））：默认 `1.5`
- `color`（文字颜色）：默认 `#000000`

## 编辑边界与注意事项
- 编辑范围：第1句；第2句；第3句；第4句；第5句；每次融合时长（秒）；每句停留时长（秒）；文字颜色
- 边界说明：# 来源  固定视频工坊 0.3.8 归档中的 `morph-text`，原源码和作者信息见随批 source/morph-text。 HyperFrames 源修订：b687d062353f2dd43a9a4b8b77aafeb1077b3875；部分保留目录来自 5ca2e78383a1db3ed632a2eb5db9233db125afb3。 本工程保留原视觉和时间计算，通过 MotionHarness SDK 0.1.7 的 Pro 参数和绝对时间驱动。

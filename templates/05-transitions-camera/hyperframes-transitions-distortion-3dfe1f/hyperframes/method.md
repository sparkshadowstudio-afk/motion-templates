# 扭曲形变转场集（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-transitions-distortion-3dfe1f`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `21.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-transitions-distortion-3dfe1f/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Distortion Transitions）：默认 `Distortion Transitions`
- `copy2`（文案 2 · Glitch • Chromatic • Ripp）：默认 `Glitch • Chromatic • Ripple`
- `copy3`（文案 3 · ONE）：默认 `ONE`
- `copy4`（文案 4 · Scene A）：默认 `Scene A`
- `copy5`（文案 5 · TWO）：默认 `TWO`
- `copy6`（文案 6 · Scene B）：默认 `Scene B`
- `copy7`（文案 7 · ONE）：默认 `ONE`
- `copy8`（文案 8 · ONE）：默认 `ONE`
- `copy9`（文案 9 · Glitch）：默认 `Glitch`
- `copy10`（文案 10 · Distortion）：默认 `Distortion`
- `copy11`（文案 11 · Chromatic Aberration）：默认 `Chromatic Aberration`
- `copy12`（文案 12 · Distortion）：默认 `Distortion`
- `copy13`（文案 13 · Ripple）：默认 `Ripple`
- `copy14`（文案 14 · Distortion）：默认 `Distortion`
- `copy15`（文案 15 · Distortion Transitions）：默认 `Distortion Transitions`
- `copy16`（文案 16 · End）：默认 `End`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Distortion Transitions；文案 2 · Glitch • Chromatic • Ripp；文案 3 · ONE；文案 4 · Scene A；文案 5 · TWO；文案 6 · Scene B；文案 7 · ONE；文案 8 · ONE；文案 9 · Glitch；文案 10 · Distortion；文案 11 · Chromatic Aberration；文案 12 · Distortion；文案 13 · Ripple；文案 14 · Distortion；文案 15 · Distortion Transitions；文案 16 · End
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

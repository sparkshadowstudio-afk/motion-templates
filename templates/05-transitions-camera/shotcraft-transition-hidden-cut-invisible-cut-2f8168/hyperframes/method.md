# 隐藏切点转场 · invisible-cut 前景遮挡隐形切（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-transition-hidden-cut-invisible-cut-2f8168`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `3.67s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-transition-hidden-cut-invisible-cut-2f8168/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Shot 03）：默认 `Shot 03`
- `copy2`（文案 2 · · Golden hour）：默认 `· Golden hour`
- `copy3`（文案 3 · Launch film · Final cut）：默认 `Launch film · Final cut`
- `copy4`（文案 4 · Direct the film.）：默认 `Direct the film.`
- `copy5`（文案 5 · Let the）：默认 `Let the`
- `copy6`（文案 6 · agent）：默认 `agent`
- `copy7`（文案 7 · shoot it.）：默认 `shoot it.`
- `copy8`（文案 8 · 1080p）：默认 `1080p`
- `copy9`（文案 9 · h264 · beat-synced SFX）：默认 `h264 · beat-synced SFX`
- `copy10`（文案 10 · Render complete）：默认 `Render complete`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Shot 03；文案 2 · · Golden hour；文案 3 · Launch film · Final cut；文案 4 · Direct the film.；文案 5 · Let the；文案 6 · agent；文案 7 · shoot it.；文案 8 · 1080p；文案 9 · h264 · beat-synced SFX；文案 10 · Render complete
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

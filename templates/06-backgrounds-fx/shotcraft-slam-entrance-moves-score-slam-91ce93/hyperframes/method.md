# 砸入式登场 · score-slam（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-slam-entrance-moves-score-slam-91ce93`
- **分类**：06-背景与特效
- **标准画幅与时长**：`1920×1080` · `30 fps` · `4.50s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-slam-entrance-moves-score-slam-91ce93/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · FULL TIME · 90+4′）：默认 `FULL TIME · 90+4′`
- `copy2`（文案 2 · Keyframes）：默认 `Keyframes`
- `copy3`（文案 3 · MOTION CUP FINAL · BUILT O）：默认 `MOTION CUP FINAL · BUILT ON REMOTION`
- `copy4`（文案 4 · Shotcraft lifts the）：默认 `Shotcraft lifts the`
- `copy5`（文案 5 ·  Cup.）：默认 ` Cup.`
- `copy6`（文案 6 · Camera moves I would have ）：默认 `Camera moves I would have keyframed for a week.`

## 编辑边界与注意事项
- 编辑范围：文案 1 · FULL TIME · 90+4′；文案 2 · Keyframes；文案 3 · MOTION CUP FINAL · BUILT O；文案 4 · Shotcraft lifts the；文案 5 ·  Cup.；文案 6 · Camera moves I would have
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

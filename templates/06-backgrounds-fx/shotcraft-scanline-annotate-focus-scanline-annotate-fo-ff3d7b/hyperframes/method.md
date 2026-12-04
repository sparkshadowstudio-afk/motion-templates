# 扫描取景标注（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-scanline-annotate-focus-scanline-annotate-fo-ff3d7b`
- **分类**：06-背景与特效
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-scanline-annotate-focus-scanline-annotate-fo-ff3d7b/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Recipes）：默认 `Recipes`
- `copy2`（文案 2 · Gallery）：默认 `Gallery`
- `copy3`（文案 3 · Docs）：默认 `Docs`
- `copy4`（文案 4 · GitHub）：默认 `GitHub`
- `copy5`（文案 5 · Your product,）：默认 `Your product,`
- `copy6`（文案 6 · in）：默认 `in`
- `copy7`（文案 7 · motion.）：默认 `motion.`
- `copy8`（文案 8 · Cinematic product videos, ）：默认 `Cinematic product videos, crafted by your agent. From screen`
- `copy9`（文案 9 · Render a launch film）：默认 `Render a launch film`
- `copy10`（文案 10 · ▶ Tide Vase launch film）：默认 `▶ Tide Vase launch film`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Recipes；文案 2 · Gallery；文案 3 · Docs；文案 4 · GitHub；文案 5 · Your product,；文案 6 · in；文案 7 · motion.；文案 8 · Cinematic product videos, ；文案 9 · Render a launch film；文案 10 · ▶ Tide Vase launch film
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

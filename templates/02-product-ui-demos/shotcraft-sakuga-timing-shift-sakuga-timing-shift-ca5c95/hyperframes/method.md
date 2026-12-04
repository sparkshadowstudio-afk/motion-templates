# 作画式节奏变拍（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-sakuga-timing-shift-sakuga-timing-shift-ca5c95`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-sakuga-timing-shift-sakuga-timing-shift-ca5c95/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · render 2048）：默认 `render 2048`
- `copy2`（文案 2 · fps）：默认 `fps`
- `copy3`（文案 3 · every frame, crafted）：默认 `every frame, crafted`
- `copy4`（文案 4 · 12 FLD）：默认 `12 FLD`
- `copy5`（文案 5 · ON）：默认 `ON`
- `copy6`（文案 6 · SC 012 · CUT 04）：默认 `SC 012 · CUT 04`
- `copy7`（文案 7 · Exposure sheet）：默认 `Exposure sheet`
- `copy8`（文案 8 · 1 sec · 30 frames）：默认 `1 sec · 30 frames`

## 编辑边界与注意事项
- 编辑范围：文案 1 · render 2048；文案 2 · fps；文案 3 · every frame, crafted；文案 4 · 12 FLD；文案 5 · ON；文案 6 · SC 012 · CUT 04；文案 7 · Exposure sheet；文案 8 · 1 sec · 30 frames
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

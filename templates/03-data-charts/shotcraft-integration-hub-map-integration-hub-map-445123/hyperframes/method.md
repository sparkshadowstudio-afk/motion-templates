# 集成星图（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-integration-hub-map-integration-hub-map-445123`
- **分类**：03-数据与图表
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-integration-hub-map-integration-hub-map-445123/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Launch Film v3）：默认 `Launch Film v3`
- `copy2`（文案 2 · Shot 04 · Crash Zoom Punch）：默认 `Shot 04 · Crash Zoom Punch`
- `copy3`（文案 3 · Pricing Page Captures）：默认 `Pricing Page Captures`
- `copy4`（文案 4 · Hero Frame Design）：默认 `Hero Frame Design`
- `copy5`（文案 5 · Beat Grid · Soundtrack）：默认 `Beat Grid · Soundtrack`
- `copy6`（文案 6 · Render Archive）：默认 `Render Archive`
- `copy7`（文案 7 · Render launch film - 1080p）：默认 `Render launch film - 1080p`
- `copy8`（文案 8 · RECENT）：默认 `RECENT`
- `copy9`（文案 9 · + Add Shot Filter）：默认 `+ Add Shot Filter`
- `copy10`（文案 10 · QUICK FILTERS）：默认 `QUICK FILTERS`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Launch Film v3；文案 2 · Shot 04 · Crash Zoom Punch；文案 3 · Pricing Page Captures；文案 4 · Hero Frame Design；文案 5 · Beat Grid · Soundtrack；文案 6 · Render Archive；文案 7 · Render launch film - 1080p；文案 8 · RECENT；文案 9 · + Add Shot Filter；文案 10 · QUICK FILTERS
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

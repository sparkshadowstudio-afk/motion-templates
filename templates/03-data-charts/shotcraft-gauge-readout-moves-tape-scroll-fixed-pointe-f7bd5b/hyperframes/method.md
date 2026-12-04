# 仪表读数动效 · tape-scroll-fixed-pointer（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-gauge-readout-moves-tape-scroll-fixed-pointe-f7bd5b`
- **分类**：03-数据与图表
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-gauge-readout-moves-tape-scroll-fixed-pointe-f7bd5b/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Old limit）：默认 `Old limit`
- `copy2`（文案 2 · New limit）：默认 `New limit`
- `copy3`（文案 3 · k）：默认 `k`
- `copy4`（文案 4 · · frames / hour）：默认 `· frames / hour`
- `copy5`（文案 5 · Throughput）：默认 `Throughput`
- `copy6`（文案 6 · tripled.）：默认 `tripled.`
- `copy7`（文案 7 · 140k → 420k）：默认 `140k → 420k`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Old limit；文案 2 · New limit；文案 3 · k；文案 4 · · frames / hour；文案 5 · Throughput；文案 6 · tripled.；文案 7 · 140k → 420k
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

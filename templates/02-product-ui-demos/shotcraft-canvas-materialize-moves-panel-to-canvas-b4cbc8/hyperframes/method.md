# 画布物化动效 · panel-to-canvas 行倒卡（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-canvas-materialize-moves-panel-to-canvas-b4cbc8`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-canvas-materialize-moves-panel-to-canvas-b4cbc8/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Crash zoom punch-in）：默认 `Crash zoom punch-in`
- `copy2`（文案 2 · Text as mask opener）：默认 `Text as mask opener`
- `copy3`（文案 3 · Cursor flyover tour）：默认 `Cursor flyover tour`
- `copy4`（文案 4 · Chart axis rescale shock）：默认 `Chart axis rescale shock`
- `copy5`（文案 5 · Grain dissolve outro）：默认 `Grain dissolve outro`
- `copy6`（文案 6 · · Storyboard）：默认 `· Storyboard`
- `copy7`（文案 7 · Launch film）：默认 `Launch film`
- `copy8`（文案 8 · shot）：默认 `shot`
- `copy9`（文案 9 · pinned）：默认 `pinned`
- `copy10`（文案 10 · Shot recipes）：默认 `Shot recipes`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Crash zoom punch-in；文案 2 · Text as mask opener；文案 3 · Cursor flyover tour；文案 4 · Chart axis rescale shock；文案 5 · Grain dissolve outro；文案 6 · · Storyboard；文案 7 · Launch film；文案 8 · shot；文案 9 · pinned；文案 10 · Shot recipes
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

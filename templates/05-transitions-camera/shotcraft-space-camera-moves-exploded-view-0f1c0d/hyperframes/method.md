# 空间运镜 · exploded-view（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-space-camera-moves-exploded-view-0f1c0d`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.67s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-space-camera-moves-exploded-view-0f1c0d/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Add a shot or search recip）：默认 `Add a shot or search recipes…`
- `copy2`（文案 2 · ⌘K）：默认 `⌘K`
- `copy3`（文案 3 · Render volume）：默认 `Render volume`
- `copy4`（文案 4 · Last 14 days）：默认 `Last 14 days`
- `copy5`（文案 5 · Assistant）：默认 `Assistant`
- `copy6`（文案 6 · Hero shot lands 6f late. S）：默认 `Hero shot lands 6f late. Snap the cut to the kick?`
- `copy7`（文案 7 · “Moved the crash zoom to f）：默认 `“Moved the crash zoom to f240, right on the beat, and…”`
- `copy8`（文案 8 · Approve）：默认 `Approve`
- `copy9`（文案 9 · Edit）：默认 `Edit`
- `copy10`（文案 10 · Built in layers.）：默认 `Built in layers.`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Add a shot or search recip；文案 2 · ⌘K；文案 3 · Render volume；文案 4 · Last 14 days；文案 5 · Assistant；文案 6 · Hero shot lands 6f late. S；文案 7 · “Moved the crash zoom to f；文案 8 · Approve；文案 9 · Edit；文案 10 · Built in layers.
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

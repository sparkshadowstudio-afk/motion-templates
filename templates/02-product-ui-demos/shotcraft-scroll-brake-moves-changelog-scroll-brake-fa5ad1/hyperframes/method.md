# 滚动刹停 · changelog-scroll-brake（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-scroll-brake-moves-changelog-scroll-brake-fa5ad1`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-scroll-brake-moves-changelog-scroll-brake-fa5ad1/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Crash zoom shot card）：默认 `Crash zoom shot card`
- `copy2`（文案 2 · Faster Remotion renders）：默认 `Faster Remotion renders`
- `copy3`（文案 3 · Fix: audio drift on long r）：默认 `Fix: audio drift on long renders`
- `copy4`（文案 4 · Beat grid from any BGM）：默认 `Beat grid from any BGM`
- `copy5`（文案 5 · Dolly zoom shot card）：默认 `Dolly zoom shot card`
- `copy6`（文案 6 · Real page captures）：默认 `Real page captures`
- `copy7`（文案 7 · Fix: caption timing at 60 ）：默认 `Fix: caption timing at 60 fps`
- `copy8`（文案 8 · Gallery style filters）：默认 `Gallery style filters`
- `copy9`（文案 9 · Whip pans）：默认 `Whip pans`
- `copy10`（文案 10 · Ink Press template）：默认 `Ink Press template`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Crash zoom shot card；文案 2 · Faster Remotion renders；文案 3 · Fix: audio drift on long r；文案 4 · Beat grid from any BGM；文案 5 · Dolly zoom shot card；文案 6 · Real page captures；文案 7 · Fix: caption timing at 60 ；文案 8 · Gallery style filters；文案 9 · Whip pans；文案 10 · Ink Press template
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

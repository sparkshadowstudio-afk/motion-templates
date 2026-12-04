# 卡片翻面揭示（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-card-flip-reveal-card-flip-reveal-688481`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-card-flip-reveal-card-flip-reveal-688481/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · One line in, a whole film ）：默认 `One line in, a whole film out.`
- `copy2`（文案 2 · faster first cut）：默认 `faster first cut`
- `copy3`（文案 3 · Camera moves, pre-tuned.）：默认 `Camera moves, pre-tuned.`
- `copy4`（文案 4 · time spent keyframing）：默认 `time spent keyframing`
- `copy5`（文案 5 · Every shot, one search awa）：默认 `Every shot, one search away.`
- `copy6`（文案 6 · to find the right move）：默认 `to find the right move`
- `copy7`（文案 7 · Make a 30s launch film,）：默认 `Make a 30s launch film,`
- `copy8`（文案 8 · open on a crash zoom）：默认 `open on a crash zoom`
- `copy9`（文案 9 · and）：默认 `and`
- `copy10`（文案 10 · end on the logo sting.）：默认 `end on the logo sting.`

## 编辑边界与注意事项
- 编辑范围：文案 1 · One line in, a whole film ；文案 2 · faster first cut；文案 3 · Camera moves, pre-tuned.；文案 4 · time spent keyframing；文案 5 · Every shot, one search awa；文案 6 · to find the right move；文案 7 · Make a 30s launch film,；文案 8 · open on a crash zoom；文案 9 · and；文案 10 · end on the logo sting.
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

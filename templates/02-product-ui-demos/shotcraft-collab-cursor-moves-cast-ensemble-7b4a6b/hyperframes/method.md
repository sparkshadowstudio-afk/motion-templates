# 协作光标演出（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-collab-cursor-moves-cast-ensemble-7b4a6b`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.20s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-collab-cursor-moves-cast-ensemble-7b4a6b/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Open on a crash zoom）：默认 `Open on a crash zoom`
- `copy2`（文案 2 · Logo sting outro）：默认 `Logo sting outro`
- `copy3`（文案 3 · Beat map at 120 BPM）：默认 `Beat map at 120 BPM`
- `copy4`（文案 4 · Real page captures）：默认 `Real page captures`
- `copy5`（文案 5 · Renders: 214）：默认 `Renders: 214`
- `copy6`（文案 6 · SFX pass）：默认 `SFX pass`
- `copy7`（文案 7 · Project brief）：默认 `Project brief`
- `copy8`（文案 8 · Due Thu, Oct 16）：默认 `Due Thu, Oct 16`
- `copy9`（文案 9 · 3 owners · 12 shots）：默认 `3 owners · 12 shots`
- `copy10`（文案 10 · Launch Film Kickoff）：默认 `Launch Film Kickoff`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Open on a crash zoom；文案 2 · Logo sting outro；文案 3 · Beat map at 120 BPM；文案 4 · Real page captures；文案 5 · Renders: 214；文案 6 · SFX pass；文案 7 · Project brief；文案 8 · Due Thu, Oct 16；文案 9 · 3 owners · 12 shots；文案 10 · Launch Film Kickoff
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

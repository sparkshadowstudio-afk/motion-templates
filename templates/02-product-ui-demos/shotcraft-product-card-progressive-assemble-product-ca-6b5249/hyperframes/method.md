# 字段逐个落位（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-product-card-progressive-assemble-product-ca-6b5249`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.73s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-product-card-progressive-assemble-product-ca-6b5249/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Shot recipes that ）：默认 `Shot recipes that `
- `copy2`（文案 2 · direct every move）：默认 `direct every move`
- `copy3`（文案 3 · Built on ）：默认 `Built on `
- `copy4`（文案 4 · real page captures）：默认 `real page captures`
- `copy5`（文案 5 ·  and 2.5D,）：默认 ` and 2.5D,`
- `copy6`（文案 6 · cut to the beat, rendered ）：默认 `cut to the beat, rendered in Remotion.`
- `copy7`（文案 7 · VIDEO-SHOTCRAFT · AGENT SK）：默认 `VIDEO-SHOTCRAFT · AGENT SKILL`
- `copy8`（文案 8 · Shotcraft）：默认 `Shotcraft`
- `copy9`（文案 9 · Free）：默认 `Free`
- `copy10`（文案 10 · OPEN SOURCE）：默认 `OPEN SOURCE`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Shot recipes that ；文案 2 · direct every move；文案 3 · Built on ；文案 4 · real page captures；文案 5 ·  and 2.5D,；文案 6 · cut to the beat, rendered ；文案 7 · VIDEO-SHOTCRAFT · AGENT SK；文案 8 · Shotcraft；文案 9 · Free；文案 10 · OPEN SOURCE
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

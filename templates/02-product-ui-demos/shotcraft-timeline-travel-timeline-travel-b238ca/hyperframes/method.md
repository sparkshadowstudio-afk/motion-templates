# 时间线穿行（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-timeline-travel-timeline-travel-b238ca`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.33s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-timeline-travel-timeline-travel-b238ca/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · v1.0）：默认 `v1.0`
- `copy2`（文案 2 · Public launch）：默认 `Public launch`
- `copy3`（文案 3 · Shot recipe cards, a templ）：默认 `Shot recipe cards, a template and a gallery.`
- `copy4`（文案 4 · v2.0）：默认 `v2.0`
- `copy5`（文案 5 · Camera & sound）：默认 `Camera & sound`
- `copy6`（文案 6 · 2.5D camera moves with bea）：默认 `2.5D camera moves with beat-synced SFX.`
- `copy7`（文案 7 · v3.0）：默认 `v3.0`
- `copy8`（文案 8 · Motion workbench）：默认 `Motion workbench`
- `copy9`（文案 9 · Every shot, tuned in one p）：默认 `Every shot, tuned in one place.`
- `copy10`（文案 10 · Today）：默认 `Today`

## 编辑边界与注意事项
- 编辑范围：文案 1 · v1.0；文案 2 · Public launch；文案 3 · Shot recipe cards, a templ；文案 4 · v2.0；文案 5 · Camera & sound；文案 6 · 2.5D camera moves with bea；文案 7 · v3.0；文案 8 · Motion workbench；文案 9 · Every shot, tuned in one p；文案 10 · Today
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

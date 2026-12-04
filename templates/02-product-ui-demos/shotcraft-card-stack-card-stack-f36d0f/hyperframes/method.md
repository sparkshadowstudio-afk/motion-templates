# 牌堆扇展（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-card-stack-card-stack-f36d0f`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-card-stack-card-stack-f36d0f/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Beat-synced cuts）：默认 `Beat-synced cuts`
- `copy2`（文案 2 · Bar chart rise）：默认 `Bar chart rise`
- `copy3`（文案 3 · Growth line draw）：默认 `Growth line draw`
- `copy4`（文案 4 · Gauge readout）：默认 `Gauge readout`
- `copy5`（文案 5 · Launch film）：默认 `Launch film`
- `copy6`（文案 6 · Render queue）：默认 `Render queue`
- `copy7`（文案 7 · Storyboard grid）：默认 `Storyboard grid`
- `copy8`（文案 8 · Shot list）：默认 `Shot list`
- `copy9`（文案 9 · Stat count-up）：默认 `Stat count-up`
- `copy10`（文案 10 · Start from a shot recipe.）：默认 `Start from a shot recipe.`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Beat-synced cuts；文案 2 · Bar chart rise；文案 3 · Growth line draw；文案 4 · Gauge readout；文案 5 · Launch film；文案 6 · Render queue；文案 7 · Storyboard grid；文案 8 · Shot list；文案 9 · Stat count-up；文案 10 · Start from a shot recipe.
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

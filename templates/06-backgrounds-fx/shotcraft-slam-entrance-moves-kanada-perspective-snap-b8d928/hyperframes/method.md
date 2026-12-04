# 砸入式登场 · kanada-perspective-snap（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-slam-entrance-moves-kanada-perspective-snap-b8d928`
- **分类**：06-背景与特效
- **标准画幅与时长**：`1920×1080` · `30 fps` · `4.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-slam-entrance-moves-kanada-perspective-snap-b8d928/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · FRAME MOTION）：默认 `FRAME MOTION`
- `copy2`（文案 2 · CRAFT THE SHOT）：默认 `CRAFT THE SHOT`
- `copy3`（文案 3 · FRAME MOTION）：默认 `FRAME MOTION`
- `copy4`（文案 4 · PREMIERE）：默认 `PREMIERE`
- `copy5`（文案 5 · Launch）：默认 `Launch`
- `copy6`（文案 6 · Film）：默认 `Film`
- `copy7`（文案 7 · Your product, in motion.）：默认 `Your product, in motion.`
- `copy8`（文案 8 · 60 SEC · 16:9 · 1080P）：默认 `60 SEC · 16:9 · 1080P`
- `copy9`（文案 9 · Watch now）：默认 `Watch now`
- `copy10`（文案 10 · Premieres Friday）：默认 `Premieres Friday`

## 编辑边界与注意事项
- 编辑范围：文案 1 · FRAME MOTION；文案 2 · CRAFT THE SHOT；文案 3 · FRAME MOTION；文案 4 · PREMIERE；文案 5 · Launch；文案 6 · Film；文案 7 · Your product, in motion.；文案 8 · 60 SEC · 16:9 · 1080P；文案 9 · Watch now；文案 10 · Premieres Friday
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

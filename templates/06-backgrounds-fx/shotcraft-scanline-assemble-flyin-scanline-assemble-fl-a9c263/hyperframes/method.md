# 扫描装配飞入（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-scanline-assemble-flyin-scanline-assemble-fl-a9c263`
- **分类**：06-背景与特效
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.20s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-scanline-assemble-flyin-scanline-assemble-fl-a9c263/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Recipes）：默认 `Recipes`
- `copy2`（文案 2 · Gallery）：默认 `Gallery`
- `copy3`（文案 3 · Docs）：默认 `Docs`
- `copy4`（文案 4 · Get the skill）：默认 `Get the skill`
- `copy5`（文案 5 · NEW）：默认 `NEW`
- `copy6`（文案 6 · Motion workbench）：默认 `Motion workbench`
- `copy7`（文案 7 · Shoot the）：默认 `Shoot the`
- `copy8`（文案 8 · launch film.）：默认 `launch film.`
- `copy9`（文案 9 · One prompt to a finished p）：默认 `One prompt to a finished promo. Your agent lines up every cu`
- `copy10`（文案 10 · Start shooting）：默认 `Start shooting`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Recipes；文案 2 · Gallery；文案 3 · Docs；文案 4 · Get the skill；文案 5 · NEW；文案 6 · Motion workbench；文案 7 · Shoot the；文案 8 · launch film.；文案 9 · One prompt to a finished p；文案 10 · Start shooting
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

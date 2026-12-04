# 四角巡览指点（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-cursor-flyover-cursor-flyover-74b1d1`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `8.00s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-cursor-flyover-cursor-flyover-74b1d1/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Frames rendered）：默认 `Frames rendered`
- `copy2`（文案 2 · Shot previews）：默认 `Shot previews`
- `copy3`（文案 3 · 48.2k）：默认 `48.2k`
- `copy4`（文案 4 · Sep 22）：默认 `Sep 22`
- `copy5`（文案 5 · Release · v4.2）：默认 `Release · v4.2`
- `copy6`（文案 6 · Rolling out ·）：默认 `Rolling out ·`
- `copy7`（文案 7 · Top shots）：默认 `Top shots`
- `copy8`（文案 8 · Search shots ⌘K）：默认 `Search shots ⌘K`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Frames rendered；文案 2 · Shot previews；文案 3 · 48.2k；文案 4 · Sep 22；文案 5 · Release · v4.2；文案 6 · Rolling out ·；文案 7 · Top shots；文案 8 · Search shots ⌘K
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

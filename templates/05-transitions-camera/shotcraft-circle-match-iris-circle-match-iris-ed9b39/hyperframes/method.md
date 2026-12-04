# 圆心匹配光圈切（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-circle-match-iris-circle-match-iris-ed9b39`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.50s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-circle-match-iris-circle-match-iris-ed9b39/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · · Berlin Studio）：默认 `· Berlin Studio`
- `copy2`（文案 2 · Week 41）：默认 `Week 41`
- `copy3`（文案 3 · Shots rendered）：默认 `Shots rendered`
- `copy4`（文案 4 · MK）：默认 `MK`
- `copy5`（文案 5 · of 54-shot goal）：默认 `of 54-shot goal`
- `copy6`（文案 6 · Your week · Mara K.）：默认 `Your week · Mara K.`
- `copy7`（文案 7 · Almost there.）：默认 `Almost there.`
- `copy8`（文案 8 · 7 shots left — one more re）：默认 `7 shots left — one more render.`
- `copy9`（文案 9 · 6 shots to pass Aiko for）：默认 `6 shots to pass Aiko for`

## 编辑边界与注意事项
- 编辑范围：文案 1 · · Berlin Studio；文案 2 · Week 41；文案 3 · Shots rendered；文案 4 · MK；文案 5 · of 54-shot goal；文案 6 · Your week · Mara K.；文案 7 · Almost there.；文案 8 · 7 shots left — one more re；文案 9 · 6 shots to pass Aiko for
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

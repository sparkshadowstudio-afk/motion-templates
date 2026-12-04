# 溶解淡化转场集（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-transitions-dissolve-e3e374`
- **分类**：05-转场与镜头
- **标准画幅与时长**：`1920×1080` · `30 fps` · `24.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-transitions-dissolve-e3e374/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · TRANSITION CATALOG）：默认 `TRANSITION CATALOG`
- `copy2`（文案 2 · Dissolve Transitions）：默认 `Dissolve Transitions`
- `copy3`（文案 3 · 4 transitions）：默认 `4 transitions`
- `copy4`（文案 4 · ONE）：默认 `ONE`
- `copy5`（文案 5 · SCENE A）：默认 `SCENE A`
- `copy6`（文案 6 · TWO）：默认 `TWO`
- `copy7`（文案 7 · SCENE B）：默认 `SCENE B`
- `copy8`（文案 8 · Crossfade）：默认 `Crossfade`
- `copy9`（文案 9 · Use a crossfade transitio）：默认 `Use a crossfade transition`
- `copy10`（文案 10 · Blur Crossfade）：默认 `Blur Crossfade`
- `copy11`（文案 11 · Use a blur crossfade tran）：默认 `Use a blur crossfade transition`
- `copy12`（文案 12 · Focus Pull）：默认 `Focus Pull`
- `copy13`（文案 13 · Use a focus pull transiti）：默认 `Use a focus pull transition`
- `copy14`（文案 14 · Color Dip）：默认 `Color Dip`
- `copy15`（文案 15 · Use a color dip to black ）：默认 `Use a color dip to black transition`
- `copy16`（文案 16 · DISSOLVE TRANSITIONS）：默认 `DISSOLVE TRANSITIONS`

## 编辑边界与注意事项
- 编辑范围：文案 1 · TRANSITION CATALOG；文案 2 · Dissolve Transitions；文案 3 · 4 transitions；文案 4 · ONE；文案 5 · SCENE A；文案 6 · TWO；文案 7 · SCENE B；文案 8 · Crossfade；文案 9 · Use a crossfade transitio；文案 10 · Blur Crossfade；文案 11 · Use a blur crossfade tran；文案 12 · Focus Pull；文案 13 · Use a focus pull transiti；文案 14 · Color Dip；文案 15 · Use a color dip to black ；文案 16 · DISSOLVE TRANSITIONS
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

# 手机通知连发（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-notification-cascade-ebe725`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1080×1920` · `30 fps` · `14.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-notification-cascade-ebe725/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Show less）：默认 `Show less`
- `copy2`（文案 2 · New render）：默认 `New render`
- `copy3`（文案 3 · Launch video is ready.）：默认 `Launch video is ready.`
- `copy4`（文案 4 · NOW）：默认 `NOW`
- `copy5`（文案 5 · HyperFrames）：默认 `HyperFrames`
- `copy6`（文案 6 · New render）：默认 `New render`
- `copy7`（文案 7 · All checks passed.）：默认 `All checks passed.`
- `copy8`（文案 8 · NOW）：默认 `NOW`
- `copy9`（文案 9 · HyperFrames）：默认 `HyperFrames`
- `copy10`（文案 10 · New render）：默认 `New render`
- `copy11`（文案 11 · 4K render done in 92s.）：默认 `4K render done in 92s.`
- `copy12`（文案 12 · NOW）：默认 `NOW`
- `copy13`（文案 13 · HyperFrames）：默认 `HyperFrames`
- `copy14`（文案 14 · New render）：默认 `New render`
- `copy15`（文案 15 · Published to the catalog.）：默认 `Published to the catalog.`
- `copy16`（文案 16 · NOW）：默认 `NOW`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Show less；文案 2 · New render；文案 3 · Launch video is ready.；文案 4 · NOW；文案 5 · HyperFrames；文案 6 · New render；文案 7 · All checks passed.；文案 8 · NOW；文案 9 · HyperFrames；文案 10 · New render；文案 11 · 4K render done in 92s.；文案 12 · NOW；文案 13 · HyperFrames；文案 14 · New render；文案 15 · Published to the catalog.；文案 16 · NOW
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

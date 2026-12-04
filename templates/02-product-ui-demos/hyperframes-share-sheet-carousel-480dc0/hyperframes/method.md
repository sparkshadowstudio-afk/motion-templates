# 手机分享面板轮播（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-share-sheet-carousel-480dc0`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1080×1920` · `30 fps` · `7.23s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-share-sheet-carousel-480dc0/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Share）：默认 `Share`
- `copy2`（文案 2 · HyperFrames）：默认 `HyperFrames`
- `copy3`（文案 3 · OPEN-SOURCE VIDEO ENGINE ）：默认 `OPEN-SOURCE VIDEO ENGINE · SHIP FROM HTML`
- `copy4`（文案 4 · Decline）：默认 `Decline`
- `copy5`（文案 5 · Accept）：默认 `Accept`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Share；文案 2 · HyperFrames；文案 3 · OPEN-SOURCE VIDEO ENGINE ；文案 4 · Decline；文案 5 · Accept
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

# VPN手机插播广告（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-vpn-youtube-spot-cdfe0d`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `7.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-vpn-youtube-spot-cdfe0d/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · PRIVATE）：默认 `PRIVATE`
- `copy2`（文案 2 · SIMPLY）：默认 `SIMPLY`
- `copy3`（文案 3 · A calmer way to browse.）：默认 `A calmer way to browse.`
- `copy4`（文案 4 · SAFE）：默认 `SAFE`
- `copy5`（文案 5 · Search）：默认 `Search`
- `copy6`（文案 6 · privacy apps）：默认 `privacy apps`
- `copy7`（文案 7 · CloudPocket）：默认 `CloudPocket`
- `copy8`（文案 8 · Files and backups）：默认 `Files and backups`
- `copy9`（文案 9 · GET）：默认 `GET`
- `copy10`（文案 10 · LensLab）：默认 `LensLab`
- `copy11`（文案 11 · Photo editor）：默认 `Photo editor`
- `copy12`（文案 12 · GET）：默认 `GET`
- `copy13`（文案 13 · BeatShelf）：默认 `BeatShelf`
- `copy14`（文案 14 · Music discovery）：默认 `Music discovery`
- `copy15`（文案 15 · GET）：默认 `GET`
- `copy16`（文案 16 · VaultPay）：默认 `VaultPay`

## 编辑边界与注意事项
- 编辑范围：文案 1 · PRIVATE；文案 2 · SIMPLY；文案 3 · A calmer way to browse.；文案 4 · SAFE；文案 5 · Search；文案 6 · privacy apps；文案 7 · CloudPocket；文案 8 · Files and backups；文案 9 · GET；文案 10 · LensLab；文案 11 · Photo editor；文案 12 · GET；文案 13 · BeatShelf；文案 14 · Music discovery；文案 15 · GET；文案 16 · VaultPay
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

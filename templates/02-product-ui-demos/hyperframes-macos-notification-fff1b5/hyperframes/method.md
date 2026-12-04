# macOS通知横幅（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-macos-notification-fff1b5`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-macos-notification-fff1b5/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `app`（应用名称）：默认 `HyperFrames`
- `time`（时间提示）：默认 `now`
- `title`（通知标题）：默认 `Prompt to replace this title`
- `body`（通知正文）：默认 `Prompt to change this body text, the app icon, and the app n`
- `enterDuration`（滑入时长（秒））：默认 `0.5`

## 编辑边界与注意事项
- 编辑范围：应用名称；时间提示；通知标题；通知正文；滑入时长（秒）
- 边界说明：应用标记图形和右上角布局保留；四处文字、滑入时长可改。

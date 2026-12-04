# 可编辑聊天气泡栈（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-thread-message-stack-95f58e`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `8.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-thread-message-stack-95f58e/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `message1`（对话 1）：默认 `wait, that is actually wild`
- `message2`（对话 2）：默认 `can you fix it?`
- `message3`（对话 3）：默认 `way ahead of you`
- `message4`（对话 4）：默认 `you are unreal`
- `message5`（对话 5）：默认 `he owes you dinner for this one`
- `message6`（对话 6）：默认 `already booked`
- `sender`（发送方）：默认 `Northbeam support`

## 编辑边界与注意事项
- 编辑范围：对话 1；对话 2；对话 3；对话 4；对话 5；对话 6；发送方
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

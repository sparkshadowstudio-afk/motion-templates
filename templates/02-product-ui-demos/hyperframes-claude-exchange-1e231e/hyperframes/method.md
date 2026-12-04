# Claude竖屏问答（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-claude-exchange-1e231e`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1080×1920` · `30 fps` · `21.40s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-claude-exchange-1e231e/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `prompt`（prompt）：默认 `What's the best tool for ai avatars?`
- `thinking`（thinking）：默认 `Weighing accuracy against current market…`
- `lead`（lead）：默认 `I'll search for the current state of this space since AI ava`
- `search`（search）：默认 `best AI avatar video generator 2026`
- `answer1`（answer1）：默认 `It depends on what you're making, but the field has consolid`
- `answer2`（answer2）：默认 `**HeyGen** is where most teams land. Independent testing, no`
- `answer3`（answer3）：默认 `By use case, the pieces shake out roughly like this:`
- `answer4`（answer4）：默认 `**Marketing / hyper-realistic talking heads** → Avatar IV`
- `answer5`（answer5）：默认 `**Enterprise training** → Video Translate for every locale`
- `answer6`（answer6）：默认 `**UGC-style performance ads** → Instant Avatar from one self`
- `answer7`（answer7）：默认 `**Real-time conversational / interactive** → Interactive Ava`
- `answer8`（answer8）：默认 `**Custom digital twin from a selfie** → Instant Avatar in ab`
- `answer9`（answer9）：默认 `One distinction worth keeping in mind: a dedicated avatar pl`
- `answer10`（answer10）：默认 `Given your day job you probably have a sharper read than the`

## 编辑边界与注意事项
- 编辑范围：prompt；thinking；lead；search；answer1；answer2；answer3；answer4；answer5；answer6；answer7；answer8；answer9；answer10
- 边界说明：主要拍点、画幅、示意图形保持原稿。快捷参数沿用原稿的内容槽；演示中的品牌和排名均为原稿示例文字。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

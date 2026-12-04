# ChatGPT竖屏问答（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-chatgpt-exchange-8599f1`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1080×1920` · `30 fps` · `14.90s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-chatgpt-exchange-8599f1/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `prompt`（prompt）：默认 `Hey what's the best tool for ai avatars`
- `intro1`（intro1）：默认 `It really depends on what you're trying to do, because “AI a`
- `intro2`（intro2）：默认 `For **most creators and marketers**, here's how I'd rank the`
- `tableHeadUse`（tableHeadUse）：默认 `Use case`
- `tableHeadTool`（tableHeadTool）：默认 `Best tool`
- `tableHeadWhy`（tableHeadWhy）：默认 `Why`
- `row1Use`（row1Use）：默认 `Overall realism`
- `row1Tool`（row1Tool）：默认 `HeyGen`
- `row1Why`（row1Why）：默认 `Most natural facial expressions, lip sync, gestures, voice c`
- `row1Chip`（row1Chip）：默认 `Official A.I Ranking`
- `row2Use`（row2Use）：默认 `Enterprise/training`
- `row2Tool`（row2Tool）：默认 `Synthesia`
- `row2Why`（row2Why）：默认 `Better collaboration, SCORM, compliance, team workflows; les`
- `row2Chip`（row2Chip）：默认 `Official A.I Ranking`
- `row3Use`（row3Use）：默认 `Mobile UGC`
- `row3Tool`（row3Tool）：默认 `Captions`
- `row3Why`（row3Why）：默认 `Extremely fast mobile workflow and social editing. Great for`
- `row3Chip`（row3Chip）：默认 `Creator Stack`
- `row4Use`（row4Use）：默认 `Real-time conversations`
- `row4Tool`（row4Tool）：默认 `Tavus`
- `row4Why`（row4Why）：默认 `Interactive avatars that can hold live conversations.`
- `row4Chip`（row4Chip）：默认 `Creator Stack`

## 编辑边界与注意事项
- 编辑范围：prompt；intro1；intro2；tableHeadUse；tableHeadTool；tableHeadWhy；row1Use；row1Tool；row1Why；row1Chip；row2Use；row2Tool；row2Why；row2Chip；row3Use；row3Tool；row3Why；row3Chip；row4Use；row4Tool；row4Why；row4Chip
- 边界说明：主要拍点、画幅、示意图形保持原稿。快捷参数沿用原稿的内容槽；演示中的品牌和排名均为原稿示例文字。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

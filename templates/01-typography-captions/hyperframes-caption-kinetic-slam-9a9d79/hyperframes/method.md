# 满屏重击单词（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-caption-kinetic-slam-9a9d79`
- **分类**：01-文字与字幕
- **标准画幅与时长**：`1920×1080` · `30 fps` · `8.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-caption-kinetic-slam-9a9d79/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `line1`（第1句（空格分词））：默认 `Every great video starts with a single frame.`
- `line2`（第2句（空格分词））：默认 `HyperFrames lets you write HTML and render professional vide`
- `line3`（第3句（空格分词））：默认 `No timeline. No drag and drop.`
- `line4`（第4句（空格分词））：默认 `Just code that becomes cinema.`
- `accent`（强调色）：默认 `#FFD700`

## 编辑边界与注意事项
- 编辑范围：第1句（空格分词）；第2句（空格分词）；第3句（空格分词）；第4句（空格分词）；强调色
- 边界说明：# 来源  固定视频工坊 0.3.8 归档中的 `caption-kinetic-slam`，原源码和作者信息见随批 source/caption-kinetic-slam。 HyperFrames 源修订：b687d062353f2dd43a9a4b8b77aafeb1077b3875；部分保留目录来自 5ca2e78383a1db3ed632a2eb5db9233db125afb3。 本工程保留原视觉和时间计算，通过 MotionHarness SDK 0.1.7 的 Pro 参数和绝对时间驱动。

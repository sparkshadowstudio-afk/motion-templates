# 渐变弹跳字幕（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-caption-gradient-fill-aa970f`
- **分类**：01-文字与字幕
- **标准画幅与时长**：`1920×1080` · `30 fps` · `8.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-caption-gradient-fill-aa970f/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `line1`（第1组文字（空格分词；原组拍点固定））：默认 `Every great video starts`
- `line2`（第2组文字（空格分词；原组拍点固定））：默认 `with a single frame.`
- `line3`（第3组文字（空格分词；原组拍点固定））：默认 `HyperFrames`
- `line4`（第4组文字（空格分词；原组拍点固定））：默认 `lets you write HTML`
- `line5`（第5组文字（空格分词；原组拍点固定））：默认 `and render`
- `line6`（第6组文字（空格分词；原组拍点固定））：默认 `professional video.`
- `line7`（第7组文字（空格分词；原组拍点固定））：默认 `No timeline.`
- `line8`（第8组文字（空格分词；原组拍点固定））：默认 `No drag and drop.`
- `line9`（第9组文字（空格分词；原组拍点固定））：默认 `Just code`
- `line10`（第10组文字（空格分词；原组拍点固定））：默认 `that becomes cinema.`

## 编辑边界与注意事项
- 编辑范围：第1组文字（空格分词；原组拍点固定）；第2组文字（空格分词；原组拍点固定）；第3组文字（空格分词；原组拍点固定）；第4组文字（空格分词；原组拍点固定）；第5组文字（空格分词；原组拍点固定）；第6组文字（空格分词；原组拍点固定）；第7组文字（空格分词；原组拍点固定）；第8组文字（空格分词；原组拍点固定）；第9组文字（空格分词；原组拍点固定）；第10组文字（空格分词；原组拍点固定）
- 边界说明：可改分组文案，空格分词；组的出现与消失拍点沿用原稿。保留原字体与强调色。

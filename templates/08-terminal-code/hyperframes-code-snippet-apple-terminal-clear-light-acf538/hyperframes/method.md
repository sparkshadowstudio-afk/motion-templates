# 终端打字·半透明浅色（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-code-snippet-apple-terminal-clear-light-acf538`
- **分类**：08-终端与代码
- **标准画幅与时长**：`1920×1080` · `30 fps` · `12.00s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-code-snippet-apple-terminal-clear-light-acf538/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `title`（窗口标题）：默认 `bash — 80×24`
- `command`（演示命令（仅显示文字））：默认 `git log --oneline -8`
- `prompt`（命令提示符）：默认 `user@Mac myproject % `
- `typeDuration`（打字时长（秒；输出拍点固定））：默认 `1.5`
- `output1`（输出第1行）：默认 `Last login: Mon Jun 2 09:14:22 on ttys003`
- `output2`（输出第2行）：默认 `git log --oneline -8`
- `output3`（输出第3行）：默认 `a3f2c19 fix: correct off-by-one in pagination`
- `output4`（输出第4行）：默认 `b7e8d04 feat: add dark mode toggle`
- `output5`（输出第5行）：默认 `c1a9f55 refactor: extract auth helpers`
- `output6`（输出第6行）：默认 `d4e2b31 test: add unit tests for parser`
- `output7`（输出第7行）：默认 `e6c8a72 docs: update API reference`
- `output8`（输出第8行）：默认 `f9b1d44 chore: bump dependencies`
- `output9`（输出第9行）：默认 `2a7e890 feat: implement search endpoint`
- `output10`（输出第10行）：默认 `3c5f012 init: project bootstrap`

## 编辑边界与注意事项
- 编辑范围：窗口标题；演示命令（仅显示文字）；命令提示符；打字时长（秒；输出拍点固定）；输出第1行；输出第2行；输出第3行；输出第4行；输出第5行；输出第6行；输出第7行；输出第8行；输出第9行；输出第10行
- 边界说明：保留原配色、输出节拍和闪烁时间；命令只是画面文字，不执行命令。中文字体已随包嵌入。 此款随包源码和原目录旧样片不是同一版本；对照采用独立浏览器渲染的完整原 HTML 源码，目录旧样片另外保留。

# 终端命令演示（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-terminal-simulator-266c04`
- **分类**：08-终端与代码
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-terminal-simulator-266c04/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `title`（窗口标题）：默认 `Terminal Simulator`
- `files`（文件列表（每行一个））：默认 `index.html style.css timeline.js`
- `command`（底部命令文字）：默认 `$ hyperframes render --skill=terminal-simulator`
- `lineDuration`（代码线展开时长（秒））：默认 `0.24`

## 编辑边界与注意事项
- 编辑范围：窗口标题；文件列表（每行一个）；底部命令文字；代码线展开时长（秒）
- 边界说明：代码线为原稿中的示意图形；标题、文件列表、命令文字和线条展开时长可改。

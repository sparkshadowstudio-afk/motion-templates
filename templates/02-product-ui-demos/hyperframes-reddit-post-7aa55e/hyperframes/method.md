# Reddit帖子卡（呈影 / 通用 HTML 动效版）

- **模板标识**：`hyperframes-reddit-post-7aa55e`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.00s`
- **底层血统**：`hyperframes-native-gsap`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/hyperframes-reddit-post-7aa55e/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · r/）：默认 `r/`
- `copy2`（文案 2 · r/hyperframes）：默认 `r/hyperframes`
- `copy3`（文案 3 · u/placeholder_user · 3h）：默认 `u/placeholder_user · 3h`
- `copy4`（文案 4 · Prompt to change this tit）：默认 `Prompt to change this title to whatever you want`
- `copy5`（文案 5 · Prompt to change this bod）：默认 `Prompt to change this body text, the subreddit, username, an`
- `copy6`（文案 6 · 4.2k）：默认 `4.2k`
- `copy7`（文案 7 · Share）：默认 `Share`

## 编辑边界与注意事项
- 编辑范围：文案 1 · r/；文案 2 · r/hyperframes；文案 3 · u/placeholder_user · 3h；文案 4 · Prompt to change this tit；文案 5 · Prompt to change this bod；文案 6 · 4.2k；文案 7 · Share
- 边界说明：主要拍点、画幅、示意图形保持原稿。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。透明原件的预览底色补为原样片底色。

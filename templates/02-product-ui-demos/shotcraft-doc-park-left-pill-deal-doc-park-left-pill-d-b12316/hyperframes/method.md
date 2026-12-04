# 文档驻留发牌（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-doc-park-left-pill-deal-doc-park-left-pill-d-b12316`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.80s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-doc-park-left-pill-deal-doc-park-left-pill-d-b12316/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Launch film brief · video-）：默认 `Launch film brief · video-shotcraft`
- `copy2`（文案 2 · Prepared by the Shotcraft ）：默认 `Prepared by the Shotcraft agent  ·  Oct 2  ·  12 captures`
- `copy3`（文案 3 · PRODUCT）：默认 `PRODUCT`
- `copy4`（文案 4 · Agent skill for Claude Cod）：默认 `Agent skill for Claude Code and Codex, rendered with Remotio`
- `copy5`（文案 5 · Takes a frontend repo, rea）：默认 `Takes a frontend repo, real page captures and a one-line pro`
- `copy6`（文案 6 · Ships a 1080p promo with b）：默认 `Ships a 1080p promo with beat-synced cuts and film-grade SFX`
- `copy7`（文案 7 · OPENER）：默认 `OPENER`
- `copy8`（文案 8 · Wants a bold opener that h）：默认 `Wants a bold opener that hits the hero number on the first b`
- `copy9`（文案 9 · Asked twice for camera mov）：默认 `Asked twice for camera moves instead of static slide transit`
- `copy10`（文案 10 · The hook has to read in tw）：默认 `The hook has to read in two seconds on a muted autoplay feed`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Launch film brief · video-；文案 2 · Prepared by the Shotcraft ；文案 3 · PRODUCT；文案 4 · Agent skill for Claude Cod；文案 5 · Takes a frontend repo, rea；文案 6 · Ships a 1080p promo with b；文案 7 · OPENER；文案 8 · Wants a bold opener that h；文案 9 · Asked twice for camera mov；文案 10 · The hook has to read in tw
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图及动作接近，字体、采样与局部间距有差异。

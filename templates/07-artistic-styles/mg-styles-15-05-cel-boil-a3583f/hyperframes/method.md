# 逐帧手绘（呈影 / 通用 HTML 动效版）

- **模板标识**：`mg-styles-15-05-cel-boil-a3583f`
- **分类**：07-艺术风格
- **标准画幅与时长**：`1920×1080` · `24 fps` · `10.00s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`MIT`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/mg-styles-15-05-cel-boil-a3583f/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `boxBrand`（boxBrand）：默认 `星火牌`
- `boxDetail`（boxDetail）：默认 `安全火柴`
- `taglineLeft`（taglineLeft）：默认 `一帧一帧`
- `taglineRight`（taglineRight）：默认 `亲手点亮`
- `taglineDuration`（taglineDuration）：默认 `8`

## 编辑边界与注意事项
- 编辑范围：四处文案与标语刷显帧数可改；手作 / HAND MADE、主要拍点固定。另保留用户确认的慢慢来／6 帧版本。
- 边界说明：四处文案与标语刷显帧数可改；手作 / HAND MADE、主要拍点固定。另保留用户确认的慢慢来／6 帧版本。

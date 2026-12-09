# 午夜蓝星芒魔术甩牌首映函（呈影 / HyperFrames 通用 HTML 动效版）

- **模板标识**：`sc-magician-card-flourish`
- **分类**：04-片头片尾与品牌
- **标准画幅与时长**：`1920×1080` · `30 fps` · `4.95s`
- **开源协议**：`Apache-2.0`（允许商业成片使用）

## 在呈影（Visual Echo）与 HyperFrames 中使用
1. 将本目录（`theme.css`、`method.md`、`params.json`、`scene/`）放入当前工作区的 `workshops/templates/video/sc-magician-card-flourish/`。
2. 按需修改 `scene/index.html` 中的文字内容、配色变量或数据指标，以及 `theme.css` 主题变量。
3. 浏览器打开 `scene/index.html` 即可实时预览；确定性逐帧渲染通过调用 `window.renderAt(t)` 或 `window.__hfSeek(t)` 驱动，导出 `1920×1080 H.264 / yuv420p` MP4。


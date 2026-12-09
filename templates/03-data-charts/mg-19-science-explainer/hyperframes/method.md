# 硬核百科科普周期表地图MG（呈影 / HyperFrames 通用 HTML 动效版）

- **模板标识**：`mg-19-science-explainer`
- **分类**：03-数据与图表
- **标准画幅与时长**：`1920×1080` · `30 fps` · `10.0s`
- **开源协议**：`MIT`（允许商业成片使用）

## 在呈影（Visual Echo）与 HyperFrames 中使用
1. 将本目录（`theme.css`、`method.md`、`params.json`、`STYLE_BIBLE.md`、`scene/`）放入当前工作区的 `workshops/templates/video/mg-19-science-explainer/`。
2. 按需修改 `scene/index.html` 中的文字内容、配色变量或数据指标，以及 `theme.css` 主题变量。
3. 浏览器打开 `scene/index.html` 即可实时预览；确定性逐帧渲染通过调用 `window.renderAt(t)` 或 `window.__hfSeek(t)` 驱动，导出 `1920×1080 H.264 / yuv420p` MP4。
4. 若需基于同一视觉体系创作全新分镜或延展镜头，请务必先通读同目录 `STYLE_BIBLE.md` 美术风格圣经。

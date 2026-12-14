# 彩绘玻璃教堂花窗光学折射片头（呈影 / HyperFrames 通用 HTML 动效版）

- **模板标识**：`b5-29-stained-glass-cathedral-light`
- **分类**：07-艺术风格（Batch 5 高辨识度独立美术参考）
- **标准画幅与时长**：`1920×1080` · `30 fps` · `5.5s`
- **开源协议**：`MIT`（允许商业成片使用）

## 在呈影（Visual Echo）与 HyperFrames 中使用
1. 将本目录（`theme.css`、`method.md`、`params.json`、`STYLE_BIBLE.md`、`scene/`）拉取到当前工作区的 `workshops/templates/video/b5-29-stained-glass-cathedral-light/`。
2. 优先修改 `scene/params.json` 中的文案、配色与参数字段；如需深度二创分镜，务必先通读同目录 `STYLE_BIBLE.md` 美术风格圣经。
3. 浏览器打开 `scene/index.html` 可直接实时预览；确定性逐帧渲染通过调用 `window.__timelines.main.seek(t)`、`window.renderAt(t)` 或 `window.__hfSeek(t)` 驱动，导出 `1920×1080 H.264 / yuv420p` MP4。

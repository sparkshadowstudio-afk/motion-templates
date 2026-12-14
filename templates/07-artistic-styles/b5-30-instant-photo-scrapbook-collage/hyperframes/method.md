# 手账拍立得胶带贴纸拼贴回忆板 · HyperFrames 便携改字与离线导出指南

## 1. 获取方式（整仓或独立导出）
- **方式 A（推荐 · 仓库根目录一键导出 100% 独立离线目录）**：
  ```bash
  node scripts/export-standalone.mjs b5-30-instant-photo-scrapbook-collage ./workshops/templates/video/b5-30-instant-photo-scrapbook-collage
  ```
  导出目录会自动补齐开源思源黑体（`NotoSansSC.ttf`）与本地 `three.min.js`（若使用 Three.js），零外链可直接放进呈影或任意静态服务器运行。
- **方式 B（在完整仓库内直接运行）**：
  直接通过本地静态服务器打开 `templates/07-artistic-styles/b5-30-instant-photo-scrapbook-collage/hyperframes/scene/index.html`，仓库根 `shared/fonts/NotoSansSC.ttf` 会自动命中；若需在单模板目录内补齐字体副本，可执行 `node scripts/restore-fonts.mjs --slug b5-30-instant-photo-scrapbook-collage`。

## 2. 改字与调参（真实生效路径）
- 场景运行时实际读取：`hyperframes/scene/params.json`（建议修改后与外层 `hyperframes/params.json` 保持同步）。
- 外部渲染器或预览器可通过 `window.__hfSeek(seconds)` 或派发 `new CustomEvent('hf-seek', { detail: { time: seconds } })` 逐帧确定性渲染，也可通过 `window.__applyParams(newParams)` 实时热更新参数。
- 浏览器直接打开（不带 `?render=1`）支持实时预览；渲染成片时建议加 `?render=1` 关闭自动循环并由 `__hfSeek(t)` 精确驱动。

# 手账拍立得胶带贴纸拼贴回忆板（`b5-30-instant-photo-scrapbook-collage`）

- **编号**：`#150` · **画幅规格**：`1920×1080 · 30fps · 5.5s` · **协议**：`MIT`
- **双轨结构**：
  - `hyperframes/`：呈影 / HyperFrames 通用 HTML 动效版（运行参数：`hyperframes/scene/params.json`，入口：`hyperframes/scene/index.html`）
  - `motion-harness/`：Motion Harness 专业版（基于 `@motionharness/sdk` `defineComponent` + `defineComposition` + `useTime`，Studio 改参实时同步至场景）
  - `SOURCE.md`：完整来源与开源授权说明

## 快速独立导出（推荐）
在仓库根目录执行：
```bash
node scripts/export-standalone.mjs b5-30-instant-photo-scrapbook-collage ./out/b5-30-instant-photo-scrapbook-collage
```

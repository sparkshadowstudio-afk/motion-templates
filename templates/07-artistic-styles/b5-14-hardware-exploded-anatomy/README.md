# 精密硬件逐层悬空解剖标注（`b5-14-hardware-exploded-anatomy`）

- **编号**：`#134` · **画幅规格**：`1920×1080 · 30fps · 5.5s` · **协议**：`MIT`
- **双轨结构**：
  - `hyperframes/`：呈影 / HyperFrames 通用 HTML 动效版（运行参数：`hyperframes/scene/params.json`，入口：`hyperframes/scene/index.html`）
  - `motion-harness/`：Motion Harness 专业版（基于 `@motionharness/sdk` `defineComponent` + `defineComposition` + `useTime`，Studio 改参实时同步至场景）
  - `SOURCE.md`：完整来源与开源授权说明

## 快速独立导出（推荐）
在仓库根目录执行：
```bash
node scripts/export-standalone.mjs b5-14-hardware-exploded-anatomy ./out/b5-14-hardware-exploded-anatomy
```

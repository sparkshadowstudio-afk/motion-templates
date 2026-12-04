# 财经图表（呈影 / 通用 HTML 动效版）

- **模板标识**：`huashu-art-motion-t3-finance-chart-4be1cd`
- **分类**：03-数据与图表
- **标准画幅与时长**：`1920×1080` · `24 fps` · `8.00s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`OFL-1.1(fonts-only/code-review)`（`review_required`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/huashu-art-motion-t3-finance-chart-4be1cd/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `company`（company）：默认 `深算科技`
- `unit`（unit）：默认 `亿元`
- `r2021`（r2021）：默认 `12.4`
- `r2022`（r2022）：默认 `19.8`
- `r2023`（r2023）：默认 `34.6`
- `r2024`（r2024）：默认 `61.2`
- `r2025`（r2025）：默认 `107.9`

## 编辑边界与注意事项
- 编辑范围：公司名、营收单位、2021–2025 年营收；股价与日 K 线为固定示意。
- 边界说明：# 财经图表 · MotionHarness Pro  原稿为花叔动效库的 `demos/t3_finance_chart` 示范片。成片为 1920×1080、24 fps、8 秒。柱状图、股价折线、日 K 线与两段转场按原镜头顺序绘制。  在 MotionHarness 打开后，从“公司与营收”修改公司名、营收单位与 2021–2025 年的五个值。柱高、坐标刻度及首尾比较会随营收更新。股价与 K 线继续使用原片示意数据。片中保留示意数据标记。  `assets/` 包含原动效库的 Roboto Condensed 和素材档案内的 Noto Sans SC。其许可见 `licenses/`。

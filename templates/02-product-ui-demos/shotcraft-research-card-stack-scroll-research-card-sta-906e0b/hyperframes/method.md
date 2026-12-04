# 论文卡叠压（呈影 / 通用 HTML 动效版）

- **模板标识**：`shotcraft-research-card-stack-scroll-research-card-sta-906e0b`
- **分类**：02-产品界面与演示
- **标准画幅与时长**：`1920×1080` · `30 fps` · `4.80s`
- **底层血统**：`shotcraft-react-math`
- **开源协议**：`Apache-2.0`（`commercial`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/shotcraft-research-card-stack-scroll-research-card-sta-906e0b/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `copy1`（文案 1 · Sparse Attention Mechanism）：默认 `Sparse Attention Mechanisms for Long-Context Reasoning`
- `copy2`（文案 2 · Retrieval Drift in Multi-H）：默认 `Retrieval Drift in Multi-Hop Agent Pipelines`
- `copy3`（文案 3 · Latent Caching Reduces Too）：默认 `Latent Caching Reduces Tool-Call Latency by 41%`
- `copy4`（文案 4 · On the Calibration of Pref）：默认 `On the Calibration of Preference Reward Models`
- `copy5`（文案 5 · Grid-Aligned Motion Priors）：默认 `Grid-Aligned Motion Priors for UI Animation`
- `copy6`（文案 6 · Cheap Verifiers Beat Expen）：默认 `Cheap Verifiers Beat Expensive Samplers`
- `copy7`（文案 7 · Structured Decoding Withou）：默认 `Structured Decoding Without Grammar Loss`
- `copy8`（文案 8 · Depth-Ordered Compositing ）：默认 `Depth-Ordered Compositing for Live Interfaces`
- `copy9`（文案 9 · Token-Budget Routing in Ag）：默认 `Token-Budget Routing in Agent Fleets`
- `copy10`（文案 10 · Contrastive Layouts for Do）：默认 `Contrastive Layouts for Document Understanding`

## 编辑边界与注意事项
- 编辑范围：文案 1 · Sparse Attention Mechanism；文案 2 · Retrieval Drift in Multi-H；文案 3 · Latent Caching Reduces Too；文案 4 · On the Calibration of Pref；文案 5 · Grid-Aligned Motion Priors；文案 6 · Cheap Verifiers Beat Expen；文案 7 · Structured Decoding Withou；文案 8 · Depth-Ordered Compositing ；文案 9 · Token-Budget Routing in Ag；文案 10 · Contrastive Layouts for Do
- 边界说明：快捷参数只开放所列文案或配色；主要拍点、示意 UI 和图形固定。 已观察三个时刻的原稿与 Pro 并列；主要构图和动作接近，字体、采样与局部间距有差异。

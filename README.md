# Spark Shadow Motion Templates（焕影工作室官方双轨视频动效模板库）

> 面向 **焕影 Club 知识工坊** 会员与创作者的标准化双轨可编辑动效模板仓库：全仓累计收录 **255 款** 动效模板，每款均原生提供 **Motion Harness 专业版** 与 **HyperFrames（呈影 / 通用 HTML）便携版** 两套实测通过格式。

## 一、仓库架构（去重瘦身 + 独立离线导出）

为避免 255 套工程重复打包 17.7 MB 中文字体导致 Git 仓库膨胀，全库统一在根目录共享一份开源思源黑体（`NotoSansSC.ttf`），并提供单模板一键离线导出脚本：

```text
motion-templates/
├── shared/
│   ├── fonts/
│   │   └── NotoSansSC.ttf               # 全库共享思源黑体（SIL OFL 1.1）
│   └── lib/                             # 通用前端渲染库（如 three.min.js / gsap.min.js）
├── scripts/
│   ├── restore-fonts.mjs                # 一键将共享字体补齐到指定或全部模板目录
│   └── export-standalone.mjs            # 一键导出单个 100% 自包含离线模板目录（自动补齐字体与本地路径）
├── templates/
│   ├── 01-typography-captions/          # 文字与字幕（38 款）
│   ├── 02-product-ui-demos/             # 产品界面与演示（59 款）
│   ├── 03-data-charts/                  # 数据与图表（22 款）
│   ├── 04-intro-outro-brand/            # 片头片尾与品牌（17 款）
│   ├── 05-transitions-camera/           # 转场与镜头（38 款）
│   ├── 06-backgrounds-fx/               # 背景与特效（22 款）
│   ├── 07-artistic-styles/              # 艺术风格（45 款，含 Batch 5 独立美术 30 款）
│   └── 08-terminal-code/                # 终端与代码（14 款）
│       └── <template-slug>/
│           ├── meta.json                # 模板元数据、画幅、时长、协议与检测状态
│           ├── SOURCE.md                # 来源、原创/重构说明与上游开源版权声明
│           ├── motion-harness/          # 版本 A：Motion Harness Pro 源码与 Studio 实时调参工程
│           └── hyperframes/             # 版本 B：呈影 / 通用 HTML 动效版（theme.css + method.md + params.json + scene/）
├── DUAL_FORMAT_AUDIT.json               # 全库 255 款双格式自动化检测总报告
└── DUAL_FORMAT_AUDIT.csv                # 全库 255 款双格式检测汇总表（Excel 可直接打开）
```

## 二、快速上手指南

### 方式 1：单模板一键离线导出（推荐 · 零外链直接放进呈影或任意空目录）
```bash
node scripts/export-standalone.mjs <template-slug> ./workshops/templates/video/<template-slug>
```
脚本会自动复制模板完整双轨源码、补齐 `NotoSansSC.ttf` 字体并重写为本地相对路径，导出目录不依赖仓库外层文件即可直接运行与渲染。

### 方式 2：在完整仓库内使用呈影 / HyperFrames 便携版
1. 修改目标模板 `hyperframes/scene/params.json` 中的文案、数据或配色参数（建议与外层 `hyperframes/params.json` 保持同步）；若模板支持主题变量，也可调整 `hyperframes/theme.css`。
2. 通过本地静态服务器打开 `templates/<category>/<template-slug>/hyperframes/scene/index.html`：
   - 直接打开（不带 `?render=1`）支持实时预览；
   - 渲染成片时加 `?render=1`，通过 `window.__hfSeek(t)` 或派发 `hf-seek` 事件逐帧确定性渲染，也可通过 `window.__applyParams(next)` 热更新参数。

### 方式 3：Motion Harness 专业版（本地 Studio 调参、调曲线与达芬奇桥接）
1. 在仓库根目录执行共享字体补齐（仅需执行一次）：
   ```bash
   node scripts/restore-fonts.mjs --slug <template-slug>
   ```
   （不加 `--slug` 改为 `--all` 则为全部需要字体的模板补齐 `NotoSansSC.ttf`。）
2. 使用 Motion Harness CLI 或 Studio 打开 `templates/<category>/<template-slug>/motion-harness` 即可可视化调参（实时同步至场景）、编辑关键帧并导出成片或达芬奇工程。

## 三、开源协议与版权声明

- 本仓库收录模板绝大多数源自开源允许商用的 **Apache-2.0**（HyperFrames / Video-Shotcraft）与 **MIT** 项目，以及 **焕影工作室原创自研（MIT）**；每一款模板目录内的 `licenses/` 与 `SOURCE.md` 均如实记录原创自研或上游灵感/开源版权信息。
- 另有极少数标为 `review_required` 的历史条目已在 `DUAL_FORMAT_AUDIT.csv` 中明确标注，请勿在未补齐代码许可前用于商业分发。
- 焕影 Club 知识工坊中展示的所有预览视频均为焕影工作室基于模板代码原创重渲染作品，不包含上游原演示片或受保护第三方商标。

# Spark Shadow Motion Templates（焕影工作室官方双轨视频动效模板库）

> 面向 **焕影 Club 知识工坊** 会员与创作者的标准化双轨可编辑动效模板仓库：每一款模板均原生提供 **Motion Harness 专业版** 与 **HyperFrames（呈影 / 通用 HTML）便携版** 两套实测通过格式。

## 一、仓库架构（去重瘦身版）

为避免 190+ 套工程重复打包 17.7 MB 中文字体导致 Git 仓库膨胀（原体积 3.29 GB → 瘦身后约 127 MB），全库统一在根目录共享一份开源字体：

```text
motion-templates/
├── shared/
│   └── fonts/
│       └── NotoSansSC.ttf               # 全库共享思源黑体（SIL OFL 1.1）
├── scripts/
│   └── restore-fonts.mjs                # 一键将共享字体补齐到指定或全部 Motion Harness 模板目录
├── templates/
│   ├── 01-typography-captions/          # 文字与字幕（37 款）
│   ├── 02-product-ui-demos/             # 产品界面与演示（56 款）
│   ├── 03-data-charts/                  # 数据与图表（16 款）
│   ├── 04-intro-outro-brand/            # 片头片尾与品牌（10 款）
│   ├── 05-transitions-camera/           # 转场与镜头（38 款）
│   ├── 06-backgrounds-fx/               # 背景与特效（22 款）
│   ├── 07-artistic-styles/              # 艺术风格（2 款）
│   └── 08-terminal-code/                # 终端与代码（14 款）
│       └── <template-slug>/
│           ├── meta.json                # 模板元数据、画幅、时长、协议与检测状态
│           ├── motion-harness/          # 版本 A：Motion Harness Pro 源码与快捷参数工程
│           └── hyperframes/             # 版本 B：呈影 / 通用 HTML 动效版（theme.css + method.md + params.json + scene/）
├── DUAL_FORMAT_AUDIT.json               # 全库 195 款双格式自动化检测总报告
└── DUAL_FORMAT_AUDIT.csv                # 全库 195 款双格式检测汇总表（Excel 可直接打开）
```

## 二、快速上手指南

### 方式 1：呈影（Visual Echo）/ HyperFrames 通用版（推荐小白与日常直出）
1. 进入目标模板的 `hyperframes/` 目录，修改 `params.json` 中的文案/配色参数（或调整 `theme.css` 中的 9 个主题变量）。
2. 在 **呈影桌面客户端** 中直接把目录放入 `workshops/templates/video/<template-slug>/`，即可通过内置视频工坊一键渲染 `1080p / 720p H.264 MP4`，无需安装任何外部环境。
3. 在其他支持 **HyperFrames** 或浏览器脚本的 Agent 中，直接打开 `scene/index.html` 并通过 `window.__hfSeek(t)`（或派发 `hf-seek` 事件）逐帧确定性渲染。

### 方式 2：Motion Harness 专业版（本地 Studio 调曲线与达芬奇桥接）
1. 在仓库根目录执行共享字体补齐（仅需执行一次）：
   ```bash
   node scripts/restore-fonts.mjs --slug <template-slug>
   ```
   （不加 `--slug` 则为全部需要字体的模板建立符号链接或复制 `NotoSansSC.ttf`。）
2. 使用 Motion Harness CLI 或 Studio 打开 `templates/<category>/<template-slug>/motion-harness` 即可可视化调参、编辑关键帧并导出成片或达芬奇工程。

## 三、开源协议与版权声明

- 本仓库收录模板绝大多数源自开源允许商用的 **Apache-2.0**（HyperFrames / Video-Shotcraft）与 **MIT** 项目，每一款模板目录内的 `licenses/` 与 `SOURCE.md` 均完整保留原作者版权声明与许可证原文。
- 另有极少数标为 `review_required` 的条目已在 `DUAL_FORMAT_AUDIT.csv` 中明确标注，请勿在未补齐代码许可前用于商业分发。
- 焕影 Club 知识工坊中展示的所有预览视频均为焕影工作室基于模板代码原创重渲染作品，不包含上游原演示片。

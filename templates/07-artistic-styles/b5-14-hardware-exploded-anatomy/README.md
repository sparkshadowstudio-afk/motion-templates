# 精密硬件逐层悬空解剖标注 (`b5-14-hardware-exploded-anatomy`) — 焕影双轨动效模板

> **Agent 自动路由说明（Universal Dual-Track Template）**  
> 本目录同时提供 **两套完整可运行源码**，请根据当前用户的本地运行环境自动选择其一，无需让用户手动切换：
>
> 1. **如果当前环境已安装 Motion Harness（`mh` / `@motionharness/sdk`）** → 请直接使用 **`./motion-harness/`** 目录（完整 Motion Harness 工程，支持本地 Studio 参数调优与时间轴导出）。
> 2. **如果当前环境为 呈影（Visual Echo）、已安装 HyperFrames（`npx hyperframes`）或通用 HTML/CSS/GSAP/Three.js 渲染环境** → 请直接使用 **`./hyperframes/`** 目录（优先阅读 `method.md`、`params.json` 与 `STYLE_BIBLE.md` 美术风格圣经，修改文案/配色后确定性渲染为 16:9 H.264 MP4）。

## 目录结构

```text
b5-14-hardware-exploded-anatomy/
├── README.md          # 本文件：双轨自动路由协议
├── meta.json          # 标准规格与版权元数据
├── motion-harness/    # Motion Harness v3 专业工程桥接版
└── hyperframes/       # 呈影 / HyperFrames 通用 HTML/WebGL 动效版（含 STYLE_BIBLE.md 与 params.json）
```

## 核心美术定位

Three.js 精密旗舰便携影像设备(原创无标工业设计)逐层垂直悬空解剖：光学镜组/金属中框/主板芯片/散热均热板/高密度电池/磨砂背板6层丝滑展开+细密工程引线与中文参数标牌，棚拍深灰渐变背景+锐利金属高光。

## 授权与署名

- **来源与属性**：claude-animation-skills 焕影脱敏重构 (MIT)
- **开源协议**：`MIT`（允许用于个人与商业成片制作；二次分发源码请保留 `licenses/LICENSE.txt`）

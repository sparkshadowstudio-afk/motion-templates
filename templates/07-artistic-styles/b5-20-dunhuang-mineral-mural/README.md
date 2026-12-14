# 敦煌矿物颜料鎏金壁画卷轴 (`b5-20-dunhuang-mineral-mural`) — 焕影双轨动效模板

> **Agent 自动路由说明（Universal Dual-Track Template）**  
> 本目录同时提供 **两套完整可运行源码**，请根据当前用户的本地运行环境自动选择其一，无需让用户手动切换：
>
> 1. **如果当前环境已安装 Motion Harness（`mh` / `@motionharness/sdk`）** → 请直接使用 **`./motion-harness/`** 目录（完整 Motion Harness 工程，支持本地 Studio 参数调优与时间轴导出）。
> 2. **如果当前环境为 呈影（Visual Echo）、已安装 HyperFrames（`npx hyperframes`）或通用 HTML/CSS/GSAP/Three.js 渲染环境** → 请直接使用 **`./hyperframes/`** 目录（优先阅读 `method.md`、`params.json` 与 `STYLE_BIBLE.md` 美术风格圣经，修改文案/配色后确定性渲染为 16:9 H.264 MP4）。

## 目录结构

```text
b5-20-dunhuang-mineral-mural/
├── README.md          # 本文件：双轨自动路由协议
├── meta.json          # 标准规格与版权元数据
├── motion-harness/    # Motion Harness v3 专业工程桥接版
└── hyperframes/       # 呈影 / HyperFrames 通用 HTML/WebGL 动效版（含 STYLE_BIBLE.md 与 params.json）
```

## 核心美术定位

敦煌石窟矿物颜料泥金壁画质感：斑驳暖赭壁画底纹+石青/石绿/朱砂/泥金经典敦煌色板+藻井莲花几何纹样旋转绽放+流动金箔飘带贝塞尔穿梭+斑驳金字主标「大漠流金 · 丝路华彩」。

## 授权与署名

- **来源与属性**：焕影工作室原创自研 (STYLE_BIBLE 双轨)
- **开源协议**：`MIT`（允许用于个人与商业成片制作；二次分发源码请保留 `licenses/LICENSE.txt`）

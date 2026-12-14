# 赛璐璐手绘沸腾线逐帧动画 (`b5-07-cel-boil-handdrawn`) — 焕影双轨动效模板

> **Agent 自动路由说明（Universal Dual-Track Template）**  
> 本目录同时提供 **两套完整可运行源码**，请根据当前用户的本地运行环境自动选择其一，无需让用户手动切换：
>
> 1. **如果当前环境已安装 Motion Harness（`mh` / `@motionharness/sdk`）** → 请直接使用 **`./motion-harness/`** 目录（完整 Motion Harness 工程，支持本地 Studio 参数调优与时间轴导出）。
> 2. **如果当前环境为 呈影（Visual Echo）、已安装 HyperFrames（`npx hyperframes`）或通用 HTML/CSS/GSAP/Three.js 渲染环境** → 请直接使用 **`./hyperframes/`** 目录（优先阅读 `method.md`、`params.json` 与 `STYLE_BIBLE.md` 美术风格圣经，修改文案/配色后确定性渲染为 16:9 H.264 MP4）。

## 目录结构

```text
b5-07-cel-boil-handdrawn/
├── README.md          # 本文件：双轨自动路由协议
├── meta.json          # 标准规格与版权元数据
├── motion-harness/    # Motion Harness v3 专业工程桥接版
└── hyperframes/       # 呈影 / HyperFrames 通用 HTML/WebGL 动效版（含 STYLE_BIBLE.md 与 params.json）
```

## 核心美术定位

经典12fps赛璐璐沸腾手绘线稿(Cel-Boil)动画：米白素描纸纹底+SVG feTurbulence分步随机seed实现每秒12帧真实手绘铅笔线抖动+马克笔套色块(珊瑚红/钴蓝/明黄)+手绘灯泡/火箭/咖啡杯创意爆发与粗体手绘中文主标「手绘灵动 · 逐帧沸腾」。

## 授权与署名

- **来源与属性**：mg-styles-15 焕影中文化定制 (MIT)
- **开源协议**：`MIT`（允许用于个人与商业成片制作；二次分发源码请保留 `licenses/LICENSE.txt`）

# 装饰艺术片头（原片0–5秒）（呈影 / 通用 HTML 动效版）

- **模板标识**：`lemo-opuscar-art-deco-87c8e3`
- **分类**：07-艺术风格
- **标准画幅与时长**：`1920×1080` · `24 fps` · `5.00s`
- **底层血统**：`custom-pro-tsx`
- **开源协议**：`OFL-1.1(fonts-only/code-review)`（`review_required`）

## 在呈影（Visual Echo）中使用
1. 将本目录（`theme.css`、`method.md`、`params.json` 与 `scene/`）放入当前任务工作目录的 `workshops/templates/video/lemo-opuscar-art-deco-87c8e3/`。
2. 修改 `params.json` 中的文案、数值或颜色参数，以及 `theme.css` 的 9 个主题变量。
3. 直接让呈影调用内置 `render_workshop_video`（HyperFrames 运行时）渲染出标准 `H.264 / yuv420p` MP4。

## 在任意 HyperFrames / 浏览器 Agent 中使用
- 打开 `scene/index.html` 即可在浏览器中实时预览；
- 渲染引擎通过调用 `window.__hfSeek(t)`（或驱动 `window.__timelines.main.time(t)`）实现逐帧确定性渲染。

## 可编辑参数清单
- `title`（title）：默认 `MIDNIGHT`
- `subtitle`（subtitle）：默认 `AT THE STARLIGHT HOTEL`
- `year`（year）：默认 `1930`
- `event`（event）：默认 `NEW YEAR’S EVE`
- `unfold`（unfold）：默认 `1.05`

## 编辑边界与注意事项
- 编辑范围：主标题、副标题、徽章年份、活动名与标题展开时长；仅原片 0–5 秒片头。
- 边界说明：# 装饰艺术片头 · MotionHarness Pro  原稿为 Lemo 动画库 Art Deco 示例 `MIDNIGHT AT THE STARLIGHT HOTEL`。工程取故事开场的 0–5 秒金色拱门和标题镜头，1920×1080、24 fps、无声。长片的街景转场、剧情和配乐在此模板范围之外。  从“片头文字和时长”修改主标题、副标题、徽章年份、活动名和标题展开时长。内置字形按原英文字体设计。金色放射线、拱门、年份徽章与活动名保留原出场拍点。  字体来自固定 Google Fonts 修订 `24ddc1f324cac5d9f5aedca126d298f56e3f1640`，许可见 `licenses/`。

<a href="https://beatapi.io/zh/magi-2-5-prompts"><img src="./assets/cover.webp" width="100%" alt="MAGI-2.5 1080p 视频案例与可复制提示词"></a>

# MAGI-2.5 视频案例与提示词

MAGI-2.5 是 Sand.ai 于 2026 年 12 月 28 日发布的 1080p 同步音画视频生成模型，支持 4–30 秒有声视频生成、`@video1` 改绘与镜头续写。
本仓库收录三个 [MAGI-2.5 API](https://beatapi.io/zh/magi-2-5-api) 视频案例，附完整提示词与[MAGI-2.5 接口文档](https://beatapi.io/docs/api-reference/video-api/magi-2-5)中的参考素材规则。
BeatAPI 对 `magi-2.5-beta` 的 4–30 秒成片统一收取每条 1.20 美元，任务失败或审核拦截时自动全额退款。

[MAGI-2.5 视频案例与提示词画廊](https://beatapi.io/zh/magi-2-5-prompts) · [MAGI-2.5 API](https://beatapi.io/zh/magi-2-5-api) · [MAGI-2.5 接口文档](https://beatapi.io/docs/api-reference/video-api/magi-2-5) · [API 价格表](https://beatapi.io/zh/pricing) · [视频教程](#视频教程) · [English](./README.md)

## MAGI-2.5 API 规格与计费

| 参数 | 取值 |
| --- | --- |
| 模型 ID | `magi-2.5-beta` |
| 时长 | 4–30 秒，取整数，默认 5 秒 |
| 分辨率 | 1080p |
| 画幅 | 16:9（默认）、9:16、1:1、4:3、3:4、21:9 |
| 同步音频 | 始终生成，不另收费 |
| 多模态参考 | 最多 10 张图片、5 段视频和 5 段音频，不另收费 |
| 价格 | 每条 1.20 美元，与时长无关（2026 年 12 月） |
| 失败退款 | 任务失败或审核拦截时自动全额退款 |

## 1080p 视频案例与可复制提示词

### 京都雨夜手冲咖啡馆：近景演技与自然口型对白

10s · 1080p · 16:9

[![MAGI-2.5 生成的 10 秒 1080p 原创视频：京都咖啡馆手冲切至吧台女性说台词](https://cdn.beatapi.io/model-pages/27430d5cf3e3dc690f318c27fa165d428db03197718b12cb63e0c6ad4e08b213.webp)](https://cdn.beatapi.io/model-pages/af07f3496ae2d840ced4f6adcf30be0e0a5ff0d25d30d6c93fef827519e644b3.webm)

**观察重点**：按三段节奏细看 10 秒成片：0–4 秒铜壶注水蒸汽与水流声稳定输出，4–7 秒镜头慢推到客人端杯轻笑，7–10 秒特写说英语台词时口型贴合，窗外细雨与杯盘轻碰声始终连贯。

**适用场景**：适合短剧对白特写、饮品或生活方式广告，以及需要验证人声口型与环境音效同步精度的镜头。

```text
电影感 35mm 胶片，16:9，深夜安静的京都咖啡馆温暖钨丝灯室内，细雨沿着吧台后的深色木窗滑落。0-4秒：中近景，穿着深色亚麻围裙的日本咖啡师神态平静，用细嘴铜壶向陶瓷手冲滤杯注入细长稳定的热水，白色蒸汽在琥珀色吊灯下清晰升腾。4-7秒：镜头轻缓推进至坐在深色核桃木吧台前的年轻女性，她身穿驼色羊毛大衣，端起温热的粗陶杯轻嗅香气，目光微偏出画外并露出克制的微笑。7-10秒：近距离特写，她用清晰自然的英语轻声说道：“Every time it rains in this city, time slows down.” 音频：窗玻璃上的轻柔雨滴声、清脆的手冲水流声、瓷杯轻放木台的微响、远处柔和的黑胶爵士底噪，以及贴近麦克风的自然人声与准确口型。自然肤质、细腻胶片颗粒、浅景深，无任何文字或水印。
```

### 阿尔卑斯清晨列车：车厢内至航拍石拱桥切镜与音场切换

10s · 1080p · 16:9

[![MAGI-2.5 生成的 10 秒 1080p 原创视频：复古列车晨光车厢切至航拍红车过石拱桥](https://cdn.beatapi.io/model-pages/1acf5c6b0dded8c901d8ffdaa2f56b619b1123d3fe9452f98015a12c4349b94e.webp)](https://cdn.beatapi.io/model-pages/d4c7d5df761ae266a33e4801eee87386798a58c5e24ecde94f0374b4eaccfec7.webm)

**观察重点**：重点看第 5 秒的切镜点。前半段沿黄铜行李架与冒热气的瓷茶杯平稳推进，车厢内铁轨节奏和汤匙轻颤清晰。第 5 秒干脆切到车外航拍跟拍红车驶过石拱桥，音场同步切换为开阔山风与河谷水声。

**适用场景**：适合文旅宣传片、内景切外景双镜头分镜，以及检验单次生成中画面硬切与声场切换是否对齐。

```text
电影感宽银幕 16:9，金色破晓时分，一列复古木饰面瑞士阿尔卑斯列车平稳驶过积雪松林山谷。0-5秒：镜头沿抛光黄铜行李架与宽大微霜车窗平稳跟移，温暖的晨光斜切过红色丝绒座椅和亚麻桌布上冒着热气的瓷茶杯，茶杯随列车节奏微微震动，窗外阳光照耀的雪峰缓缓掠过。5-10秒：干脆切至车外宽景航拍侧跟镜头，与深红色列车并速掠过雾气缭绕的碧绿河谷石拱桥，淡金色晨雾在高大常青树间浮动，朝阳在车窗上拉出自然光晕。音频：有节奏的车轮撞轨声、柔和车厢低鸣、汤匙轻碰瓷杯的细微震颤，切镜后立刻转为清冽的高山风声与远处奔流河水声。自然色彩、清晰 1080p 胶片质感，无文字或贴片。
```

### 30 秒动漫片段改绘为实拍质感镜头

30s · 1080p · @video1

| 动漫原片 | 实拍改绘 |
| --- | --- |
| [![作为 @Video 1 传入 MAGI-2.5 的 30 秒原始动漫片段](https://cdn.beatapi.io/blog/what-is-magi-2-5/demo-archer-anime-poster.webp)](https://cdn.beatapi.io/blog/what-is-magi-2-5/demo-archer-anime.webm) | [![MAGI-2.5 输出的 30 秒实拍改绘版本，保留原镜头顺序、走位与剪辑点](https://cdn.beatapi.io/blog/what-is-magi-2-5/demo-archer-magi-poster.webp)](https://cdn.beatapi.io/blog/what-is-magi-2-5/demo-archer-magi.webm) |

**观察重点**：把左右两段视频并排播放，对照观察 @Video 1 如何把二维动画里的镜头顺序、弓箭手站姿、红围巾动态和分屏节奏直接迁移到湿润混凝土码头、阴天自然光和真实布料质感中，不用重新剪辑。

**适用场景**：适合通过 reference_videos 把动漫动态分镜、3D 灰模预演或现有广告素材直接改绘为实拍样片，或做换季换景改版。

```text
将 @Video 1 重制为实拍镜头。完整保留原有镜头顺序、景别构图、人物走位与每个动作的时间点。弓箭手是一位留着银色短波波头的真实年轻女性，身穿黑色无袖上衣与浅色外套。怪物是一名围着红围巾、四肢着地狂奔且牙齿密集的真实男子。场景为厚重阴云下被海风打湿的真实混凝土码头。阴天自然光、真实皮肤质感、真实织物与真实海水。不要线条描边、不要赛璐珞着色、不要速度线、不要任何文字。
```

## 视频教程

[![MAGI-2.5 API Beta | $1.20 per 1080p Video with Sound, Pricing & Python Guide](https://i.ytimg.com/vi/uOxIEkwsLIw/maxresdefault.jpg)](https://www.youtube.com/watch?v=uOxIEkwsLIw)

YouTube 英文主教程（3 分 25 秒）：[MAGI-2.5 API Beta | $1.20 per 1080p Video with Sound, Pricing & Python Guide](https://www.youtube.com/watch?v=uOxIEkwsLIw)

- `00:00` MAGI-2.5 API Live Overview
- `00:35` MAGI-2.5 vs MAGI-2 (482B Open Weights)
- `01:20` Real Pricing & Multi-Model Routing Math
- `02:10` MAGI-2.5 Beta API Request & Limits
- `02:50` Quick Start & Migration Links

YouTube 俄语版本（3 分 24 秒）：[MAGI-2.5 API Beta | 120 ₽/видео в 1080p со звуком, цены и пример на Python](https://www.youtube.com/watch?v=UN4KIm1tjnQ)

## 提示词结构与多模态参考规则

按时间段写出运镜和声音。咖啡馆的雨声贯穿三个镜头，人物在第 7–10 秒说出指定台词。列车在第 5 秒切到航拍，铁轨声随之换成风声。

提示词长度为 1–15,000 个字符。`@image1`、`@video1`、`@audio1` 分别对应 `reference_images`、`reference_videos`、`reference_audios` 数组中的第一个公开 HTTPS 地址。改绘原文保留了 `@Video 1` 的写法，调用接口时请用 `@video1`。单段视频或音频长 2–30 秒，视频和音频各自累计不超过 30 秒。

提交前请核对[API 价格表](https://beatapi.io/zh/pricing)。经确认后调用一次 `POST /v1/videos/tasks`，每条 1.20 美元。成片链接至少保留 72 小时，请及时下载 MP4。

## X 创作者案例观察

以下链接均为外部创作者原帖。模型版本由作者标注，观察问题不代表独立复测结果。

**[音乐短片](https://x.com/poruru_ai/status/2137657855000125764) · @poruru_ai**

第一段视频的第 1.92 秒，面部特写切到双人画面。你还能凭眼神和笑容认出刚才的歌手吗？

**[虚构访谈](https://x.com/ertanlabs/status/2137651163369803967) · @ertanlabs**

留意受访者听问题时的嘴唇。她是在开口回答时才开始动嘴吗？

**[剑斗片段](https://x.com/YaoXiao38111/status/2137836474074804336) · @YaoXiao38111**

盯住持剑的手。换方向时，是手肘先带动手腕，还是两处同时转动？

## MAGI-2.5 配套仓库

| 仓库 | 用途 |
| --- | --- |
| [magi-2-5-api](https://github.com/BeatAPI/magi-2-5-api) | Python 和 TypeScript SDK |
| [magi-2-5-mcp](https://github.com/BeatAPI/magi-2-5-mcp) | 基于标准输入输出的 MCP 工具 |
| [n8n-nodes-magi-2-5](https://github.com/BeatAPI/n8n-nodes-magi-2-5) | n8n 手动工作流 |
| [comfyui-magi-2-5](https://github.com/BeatAPI/comfyui-magi-2-5) | ComfyUI 工作流节点 |
| [awesome-magi-2-5-prompts](https://github.com/BeatAPI/awesome-magi-2-5-prompts) | 1080p 案例与双语提示词 |
| [open-weight video API economics benchmark](https://github.com/BeatAPI/open-weight-video-api-economics-benchmark) | 自托管成本对比 |

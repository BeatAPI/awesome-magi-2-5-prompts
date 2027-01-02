/**
 * [INPUT]: showcases.json 提供双语案例，sources.json 提供原帖归属。
 * [OUTPUT]: 生成双语 README，--check 仅核对内容与链接。
 * [POS]: 离线校验素材边界，区分可复制提示词和外部观察。
 * [PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md
 */
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const sources = JSON.parse(readFileSync(new URL('sources.json', root)));
assert.equal(sources.length, 3);
assert.equal(new Set(sources.map(s => s.post.split('/').at(-1))).size, 3);
for (const source of sources) {
  const match = /^https:\/\/x\.com\/([a-zA-Z0-9_]{1,15})\/status\/(\d{15,21})$/.exec(source.post);
  assert(match && '@' + match[1] === source.author);
  assert.deepEqual(Object.keys(source).sort(), ['author', 'en', 'post', 'zh']);
  for (const lang of ['en','zh']) {
    assert.equal(source[lang].length, 2);
    for (const text of source[lang]) assert(text.trim() && !/[<>|\[\]\n]|https?:/i.test(text));
  }
}

const showcases = JSON.parse(readFileSync(new URL('showcases.json', root)));
assert.deepEqual(showcases.map(s => s.specs), ['10s · 1080p · 16:9', '10s · 1080p · 16:9', '30s · 1080p · @video1']);
const media = new Set();
for (const [index, item] of showcases.entries()) {
  assert.equal(item.clips.length, index === 2 ? 2 : 1);
  for (const {src, poster} of item.clips) {
    assert(/^https:\/\/cdn\.beatapi\.io\/(?:[\w-]+\/)+[\w-]+\.webm$/.test(src));
    assert(/^https:\/\/cdn\.beatapi\.io\/(?:[\w-]+\/)+[\w-]+\.webp$/.test(poster));
    media.add(src);
    media.add(poster);
  }
  for (const lang of ['en', 'zh']) {
    const alt = index === 2 ? ['input_alt', 'output_alt'] : ['alt'];
    for (const key of ['title', 'notes', 'use_case', 'prompt', ...alt]) {
      const value = item[lang][key];
      assert(typeof value === 'string' && value.trim() && !/\x60{3}|https?:|[<>]/i.test(value));
    }
  }
}
assert.equal(media.size, 8);

const en = {
  intro: `<a href="https://beatapi.io/magi-2-5-prompts"><img src="./assets/cover.webp" width="100%" alt="MAGI-2.5 1080p video examples and copyable prompts"></a>

# MAGI-2.5 Video Examples and Prompts

MAGI-2.5 is Sand.ai's 1080p synced-audio video generation model (released December 28, 2026) for 4–30 second clips, \`@video1\` remakes, and shot extensions.
The collection pairs three 1080p clips with complete prompts for the [MAGI-2.5 API](https://beatapi.io/magi-2-5-api) and reference settings from the [MAGI-2.5 API documentation](https://beatapi.io/docs/api-reference/video-api/magi-2-5).
BeatAPI charges $1.20 per 4–30 second clip on \`magi-2.5-beta\` and automatically refunds failed or moderation-blocked jobs.

[MAGI-2.5 video examples and prompts](https://beatapi.io/magi-2-5-prompts) · [MAGI-2.5 API](https://beatapi.io/magi-2-5-api) · [MAGI-2.5 API documentation](https://beatapi.io/docs/api-reference/video-api/magi-2-5) · [API pricing](https://beatapi.io/pricing) · [Video walkthrough](#video-walkthrough) · [简体中文](./README.zh-CN.md)

## MAGI-2.5 API specs

| Setting | Value |
| --- | --- |
| Model ID | \`magi-2.5-beta\` |
| Duration | 4–30 whole seconds (default 5) |
| Resolution | 1080p |
| Aspect ratios | 16:9 (default), 9:16, 1:1, 4:3, 3:4, 21:9 |
| Synced audio | Always on, included at no extra cost |
| Multimodal references | Up to 10 images, 5 videos and 5 audio clips at no extra cost |
| Pricing | $1.20 per clip for any supported duration (December 2026) |
| Failed-job refund | Automatic 100% refund for failed or moderation-blocked jobs |

## 1080p Video Examples with Copyable Prompts`,
  walkthrough: `## Video walkthrough

[![MAGI-2.5 API Beta | $1.20 per 1080p Video with Sound, Pricing & Python Guide](https://i.ytimg.com/vi/uOxIEkwsLIw/maxresdefault.jpg)](https://www.youtube.com/watch?v=uOxIEkwsLIw)

Watch the 3m25s English walkthrough on YouTube: [MAGI-2.5 API Beta | $1.20 per 1080p Video with Sound, Pricing & Python Guide](https://www.youtube.com/watch?v=uOxIEkwsLIw)

- \`00:00\` MAGI-2.5 API Live Overview
- \`00:35\` MAGI-2.5 vs MAGI-2 (482B Open Weights)
- \`01:20\` Real Pricing & Multi-Model Routing Math
- \`02:10\` MAGI-2.5 Beta API Request & Limits
- \`02:50\` Quick Start & Migration Links

Russian version (3m24s): [MAGI-2.5 API Beta | 120 ₽/видео в 1080p со звуком, цены и пример на Python](https://www.youtube.com/watch?v=UN4KIm1tjnQ)`,
  guide: `## Prompt Structure and Multimodal Reference Rules

Give each camera move a time range. In the coffee bar scene, keep rain audible through all three shots, then specify the exact line at 7–10 seconds. In the train scene, switch from rail noise to wind at the five-second cut.

Use 1–15,000 prompt characters. Map \`@image1\`, \`@video1\` and \`@audio1\` to the first public HTTPS URL in \`reference_images\`, \`reference_videos\` and \`reference_audios\` respectively. The remake prompt preserves the original spelling \`@Video 1\`. Use \`@video1\` in API requests. Each video or audio file must last 2–30 seconds, with separate 30-second totals for video and audio.

Review [API pricing](https://beatapi.io/pricing) before approving one $1.20 \`POST /v1/videos/tasks\` request. Save the MP4 within the 72-hour minimum retention window.

## Creator Studies on X

The following external posts link to the original creators. Model attribution comes from each creator. The viewing questions are not independent test results.`,
  companions: `## Companion MAGI-2.5 repositories

| Repository | Use |
| --- | --- |
| [magi-2-5-api](https://github.com/BeatAPI/magi-2-5-api) | Python and TypeScript SDK |
| [magi-2-5-mcp](https://github.com/BeatAPI/magi-2-5-mcp) | MCP tools over stdio |
| [n8n-nodes-magi-2-5](https://github.com/BeatAPI/n8n-nodes-magi-2-5) | Manual n8n workflow |
| [comfyui-magi-2-5](https://github.com/BeatAPI/comfyui-magi-2-5) | ComfyUI workflow node |
| [awesome-magi-2-5-prompts](https://github.com/BeatAPI/awesome-magi-2-5-prompts) | 1080p examples and bilingual prompts |
| [open-weight video API economics benchmark](https://github.com/BeatAPI/open-weight-video-api-economics-benchmark) | Self-hosting cost comparisons |`
};
const zh = {
  intro: `<a href="https://beatapi.io/zh/magi-2-5-prompts"><img src="./assets/cover.webp" width="100%" alt="MAGI-2.5 1080p 视频案例与可复制提示词"></a>

# MAGI-2.5 视频案例与提示词

MAGI-2.5 是 Sand.ai 于 2026 年 12 月 28 日发布的 1080p 同步音画视频生成模型，支持 4–30 秒有声视频生成、\`@video1\` 改绘与镜头续写。
本仓库收录三个 [MAGI-2.5 API](https://beatapi.io/zh/magi-2-5-api) 视频案例，附完整提示词与[MAGI-2.5 接口文档](https://beatapi.io/docs/api-reference/video-api/magi-2-5)中的参考素材规则。
BeatAPI 对 \`magi-2.5-beta\` 的 4–30 秒成片统一收取每条 1.20 美元，任务失败或审核拦截时自动全额退款。

[MAGI-2.5 视频案例与提示词画廊](https://beatapi.io/zh/magi-2-5-prompts) · [MAGI-2.5 API](https://beatapi.io/zh/magi-2-5-api) · [MAGI-2.5 接口文档](https://beatapi.io/docs/api-reference/video-api/magi-2-5) · [API 价格表](https://beatapi.io/zh/pricing) · [视频教程](#视频教程) · [English](./README.md)

## MAGI-2.5 API 规格与计费

| 参数 | 取值 |
| --- | --- |
| 模型 ID | \`magi-2.5-beta\` |
| 时长 | 4–30 秒，取整数，默认 5 秒 |
| 分辨率 | 1080p |
| 画幅 | 16:9（默认）、9:16、1:1、4:3、3:4、21:9 |
| 同步音频 | 始终生成，不另收费 |
| 多模态参考 | 最多 10 张图片、5 段视频和 5 段音频，不另收费 |
| 价格 | 每条 1.20 美元，与时长无关（2026 年 12 月） |
| 失败退款 | 任务失败或审核拦截时自动全额退款 |

## 1080p 视频案例与可复制提示词`,
  walkthrough: `## 视频教程

[![MAGI-2.5 API Beta | $1.20 per 1080p Video with Sound, Pricing & Python Guide](https://i.ytimg.com/vi/uOxIEkwsLIw/maxresdefault.jpg)](https://www.youtube.com/watch?v=uOxIEkwsLIw)

YouTube 英文主教程（3 分 25 秒）：[MAGI-2.5 API Beta | $1.20 per 1080p Video with Sound, Pricing & Python Guide](https://www.youtube.com/watch?v=uOxIEkwsLIw)

- \`00:00\` MAGI-2.5 API Live Overview
- \`00:35\` MAGI-2.5 vs MAGI-2 (482B Open Weights)
- \`01:20\` Real Pricing & Multi-Model Routing Math
- \`02:10\` MAGI-2.5 Beta API Request & Limits
- \`02:50\` Quick Start & Migration Links

YouTube 俄语版本（3 分 24 秒）：[MAGI-2.5 API Beta | 120 ₽/видео в 1080p со звуком, цены и пример на Python](https://www.youtube.com/watch?v=UN4KIm1tjnQ)`,
  guide: `## 提示词结构与多模态参考规则

按时间段写出运镜和声音。咖啡馆的雨声贯穿三个镜头，人物在第 7–10 秒说出指定台词。列车在第 5 秒切到航拍，铁轨声随之换成风声。

提示词长度为 1–15,000 个字符。\`@image1\`、\`@video1\`、\`@audio1\` 分别对应 \`reference_images\`、\`reference_videos\`、\`reference_audios\` 数组中的第一个公开 HTTPS 地址。改绘原文保留了 \`@Video 1\` 的写法，调用接口时请用 \`@video1\`。单段视频或音频长 2–30 秒，视频和音频各自累计不超过 30 秒。

提交前请核对[API 价格表](https://beatapi.io/zh/pricing)。经确认后调用一次 \`POST /v1/videos/tasks\`，每条 1.20 美元。成片链接至少保留 72 小时，请及时下载 MP4。

## X 创作者案例观察

以下链接均为外部创作者原帖。模型版本由作者标注，观察问题不代表独立复测结果。`,
  companions: `## MAGI-2.5 配套仓库

| 仓库 | 用途 |
| --- | --- |
| [magi-2-5-api](https://github.com/BeatAPI/magi-2-5-api) | Python 和 TypeScript SDK |
| [magi-2-5-mcp](https://github.com/BeatAPI/magi-2-5-mcp) | 基于标准输入输出的 MCP 工具 |
| [n8n-nodes-magi-2-5](https://github.com/BeatAPI/n8n-nodes-magi-2-5) | n8n 手动工作流 |
| [comfyui-magi-2-5](https://github.com/BeatAPI/comfyui-magi-2-5) | ComfyUI 工作流节点 |
| [awesome-magi-2-5-prompts](https://github.com/BeatAPI/awesome-magi-2-5-prompts) | 1080p 案例与双语提示词 |
| [open-weight video API economics benchmark](https://github.com/BeatAPI/open-weight-video-api-economics-benchmark) | 自托管成本对比 |`
};

function example(item, lang) {
  const cn = lang === 'zh';
  const copy = item[lang];
  const poster = (i, alt) => `[![${alt}](${item.clips[i].poster})](${item.clips[i].src})`;
  const preview = item.clips.length === 1 ? poster(0, copy.alt) : [
    cn ? '| 动漫原片 | 实拍改绘 |' : '| Anime input | Live-action output |',
    '| --- | --- |',
    `| ${poster(0, copy.input_alt)} | ${poster(1, copy.output_alt)} |`
  ].join('\n');
  return [
    '### ' + copy.title,
    item.specs,
    preview,
    (cn ? '**观察重点**：' : '**What to watch:** ') + copy.notes,
    (cn ? '**适用场景**：' : '**Best fit:** ') + copy.use_case,
    '```text\n' + copy.prompt + '\n```'
  ].join('\n\n');
}

for (const [lang, copy] of Object.entries({en, zh})) {
  const file = new URL(lang === 'zh' ? 'README.zh-CN.md' : 'README.md', root);
  const content = [
    copy.intro,
    ...showcases.map(item => example(item, lang)),
    copy.walkthrough,
    copy.guide,
    ...sources.map(s => `**[${s[lang][0]}](${s.post}) · ${s.author}**\n\n${s[lang][1]}`),
    copy.companions
  ].join('\n\n') + '\n';
  assert(content.includes('https://www.youtube.com/watch?v=uOxIEkwsLIw'));
  assert(content.includes('https://www.youtube.com/watch?v=UN4KIm1tjnQ'));
  const urls = content.match(/https?:\/\/[^\s)"'>]+/g) || [];
  for (const u of urls) {
    assert(
      /^https:\/\/(?:beatapi\.io\/(?:(?:zh\/)?(?:magi-2-5-prompts|magi-2-5-api|pricing)|docs\/api-reference\/video-api\/magi-2-5)|cdn\.beatapi\.io\/[\w./-]+|github\.com\/BeatAPI\/[\w.-]+|x\.com\/[a-zA-Z0-9_]{1,15}\/status\/\d+|www\.youtube\.com\/watch\?v=(?:uOxIEkwsLIw|UN4KIm1tjnQ)|i\.ytimg\.com\/vi\/uOxIEkwsLIw\/maxresdefault\.jpg)$/.test(u),
      `Unexpected URL: ${u}`
    );
  }
  assert(!/[\u2014\uff1b]|[?&](?:utm_|ch=)|\bbeta\b/i.test(
    content
      .replaceAll('magi-2.5-beta', '')
      .replaceAll('MAGI-2.5 API Beta', '')
      .replaceAll('MAGI-2.5 Beta API', '')
  ));
  if (process.argv.includes('--check')) assert.equal(readFileSync(file, 'utf8'), content);
  else writeFileSync(file, content);
}

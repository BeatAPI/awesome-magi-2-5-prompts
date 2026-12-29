// [INPUT] Three attributed X links and original viewing questions.
// [OUTPUT] English and Chinese README files. [POS] Offline generator.
// [PROTOCOL] See AGENTS.md before updating sources or release status.
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const preview = 'https://beatapi.io/magi-2-5-api';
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
function render(lang) {
  const zh = lang === 'zh';
  return [
    '<a href="' + preview + '"><img src="./assets/cover.webp" width="100%" alt="MAGI-2.5 · BeatAPI · API overview"></a>',
    zh ? '# MAGI-2.5 单模型演示索引' : '# MAGI-2.5 Creator Examples',
    zh ? '[BeatAPI 概览](' + preview + ') · **[Beta 接口文档](https://beatapi.io/docs/api-reference/video-api/magi-2-5-beta)** ｜ 预告期资料 · [GitBook](https://beatapi.gitbook.io/beatapi/model-guides/magi-2-5-api-guide) · [Spotify EP18](https://open.spotify.com/episode/4Ocvc2pnZ9D3D5NZxC58st) · [Zenodo 预印本](https://zenodo.org/records/25748790) · [English](./README.md)' :
         '[BeatAPI overview](' + preview + ') · **[Beta API docs](https://beatapi.io/docs/api-reference/video-api/magi-2-5-beta)** | Earlier coverage · [GitBook](https://beatapi.gitbook.io/beatapi/model-guides/magi-2-5-api-guide) · [Spotify EP18](https://open.spotify.com/episode/4Ocvc2pnZ9D3D5NZxC58st) · [Zenodo preprint](https://zenodo.org/records/25748790) · [简体中文](./README.zh-CN.md)',
    zh ? '点击片名查看作者在 X 发布的原帖。模型版本由作者标明，BeatAPI 尚未独立复现。' :
         'Open each title to watch the original post on X. The creators identify the model used. BeatAPI has not independently reproduced these clips.',
    ...sources.map(s => '**[' + s[lang][0] + '](' + s.post + ')** · ' + s.author + '\n\n' + s[lang][1]),
    zh ? '[自托管成本研究 · 复现资料（v2026.12.1）](https://github.com/BeatAPI/open-weight-video-api-economics-benchmark/releases/tag/v2026.12.1) · [BeatAPI 画廊](https://beatapi.io/zh/magi-2-5-prompts)' :
         '[Self-hosting cost study · replication files (v2026.12.1)](https://github.com/BeatAPI/open-weight-video-api-economics-benchmark/releases/tag/v2026.12.1) · [BeatAPI gallery](https://beatapi.io/magi-2-5-prompts)'
  ].join('\n\n') + '\n';
}
for (const lang of ['en','zh']) {
  const file = new URL(lang === 'zh' ? 'README.zh-CN.md' : 'README.md', root);
  const content = render(lang);
  if (process.argv.includes('--check')) assert.equal(readFileSync(file,'utf8'), content);
  else writeFileSync(file,content);
}

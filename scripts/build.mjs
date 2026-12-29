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
  const row = values => '| ' + values.join(' | ') + ' |';
  return [
    '<a href="' + preview + '"><img src="./assets/cover.webp" width="100%" alt="MAGI-2.5 · BeatAPI · API preview"></a>',
    zh ? '# MAGI-2.5 单模型演示索引' : '# MAGI-2.5 Creator Examples',
    zh ? '**[MAGI-2.5 API 预告](' + preview + ')** · [English](./README.md)' :
         '**[MAGI-2.5 API preview](' + preview + ')** · [简体中文](./README.zh-CN.md)',
    zh ? '截至 2026 年 12 月 29 日，BeatAPI 尚未开放 MAGI-2.5 API。点击片名查看作者在 X 发布的原帖。模型版本由作者标明，BeatAPI 尚未独立复现。' :
         'As of December 29, 2026, the MAGI-2.5 API is coming soon on BeatAPI. Open each title to watch the original post on X. The creators identify the model used. BeatAPI has not independently reproduced these clips.',
    [
      row(sources.map(s => '[' + s[lang][0] + '](' + s.post + ')')),
      '| --- | --- | --- |',
      row(sources.map(s => s.author)),
      row(sources.map(s => s[lang][1]))
    ].join('\n')
  ].join('\n\n') + '\n';
}
for (const lang of ['en','zh']) {
  const file = new URL(lang === 'zh' ? 'README.zh-CN.md' : 'README.md', root);
  const content = render(lang);
  if (process.argv.includes('--check')) assert.equal(readFileSync(file,'utf8'), content);
  else writeFileSync(file,content);
}

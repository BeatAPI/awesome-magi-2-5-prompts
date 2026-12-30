# MAGI-2.5 视频案例与提示词
Node.js 22 + JSON + Markdown

showcases.json - 三组双语提示词、观察重点与 CDN 链接
sources.json - 三位创作者的 X 原帖与原创观察问题
assets/ - 保留现有封面，不复制外部创作者的媒体
scripts/ - 离线生成并验证中英文文档
README.md - 英文生成结果
README.zh-CN.md - 中文生成结果
.github/workflows/ - 在提交和拉取请求中验证双语文档

只在自有案例中提供完整提示词。外部案例保留原帖归属。
运行 node scripts/build.mjs 后运行 node scripts/build.mjs --check。
[PROTOCOL]: 变更时更新此头部，然后检查 AGENTS.md

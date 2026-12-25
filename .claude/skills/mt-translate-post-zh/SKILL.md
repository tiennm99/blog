---
name: mt-translate-post-zh
description: 'Translate Hugo blog posts and newsletters from Vietnamese (index.vi.md) into Simplified Chinese (index.zh.md, served under /zh/), or sync an existing Chinese translation. Adds the Chinese fixed forms and style to the mt-translate-post workflow. Use when the user asks to translate a post into Chinese, CN, zh or 中文, or to translate into all or other languages.'
---

## Overview

Chinese is the site language `zh` (Simplified, `zh-CN`) in `config/_default/languages.yml`. Run the whole [mt-translate-post](../mt-translate-post/SKILL.md) workflow with `--lang zh`: it owns the steps, the verbatim rules, the checks and the report. This file adds only what is specific to Chinese. Translate from the Vietnamese source, never from the English file.

Released newsletters always have a Chinese version, which `mt-finalize` creates. Any other post is translated only on request: `pending` means `stale` entries, and a missing post is translated only when the user names it.

## Fixed forms

| Vietnamese | Chinese |
|-----------|---------|
| `*Mời bạn thưởng thức Newsletter #N.*` | `*欢迎阅读 Newsletter #N。*` |
| `**Hình ảnh:**` | `**图片：**` (`**视频：**`, `**文档：**`, `**文章：**` likewise) |
| `**Đánh giá:** *…*` | `**评价：** *…*` |
| `-- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --` | `-- *由 <Tool> (<Model>) 于 YYYY 年 M 月 D 日创建* --` |
| `; Chỉnh sửa bởi <Tool> (<Model>) vào DD/MM/YYYY` (same line) | `；由 <Tool> (<Model>) 于 YYYY 年 M 月 D 日编辑` |
| `; Viết lại bởi <Tool> (<Model>) vào DD/MM/YYYY` (same line) | `；由 <Tool> (<Model>) 于 YYYY 年 M 月 D 日重写` |
| `*Bài viết đã được viết lại bởi <Tool> với <Model> vào ngày DD/MM/YYYY.*` | `*本文由 <Tool> 使用 <Model> 于 YYYY 年 M 月 D 日重写。*` |
| `*Bài viết đã được review và cập nhật bởi <Tool> với <Model> …*` | `*本文由 <Tool> 使用 <Model> 审阅并更新……*` |
| `## Bonus: Vài ảnh hay ho từ [ByteByteGo](…)` | `## Bonus：来自 [ByteByteGo](…) 的一些有趣图片` |

`Newsletter #N` and `Bonus` stay in English, as in the titles.

## Style

- Simplified characters only, never Traditional.
- Plain written Mandarin for developers. "mình" is 我, the reader is 你 (not 您).
- Full-width punctuation in Chinese prose (，。：；！？（）「」 are fine; prefer “ ” for quotes). Keep half-width punctuation inside code, URLs, Markdown syntax and English titles.
- One space between Chinese text and a Latin word or number (`使用 Go 编写`, `共 3 篇`), but none next to full-width punctuation.
- Keep product names, libraries and common English tech terms in English (Docker, Kubernetes, LLM, API, commit); translate only words with an established Chinese term (数据库, 服务器, 容器).
- Emphasis that ends in full-width punctuation (`**图片：**`, `*…。*`) renders only when a space or the line end follows the closing `*`; `**评价：**很好` stays literal. Keep the space the fixed forms have.

## Language-specific rules

- **Links inside the site:** `/vi/…` becomes `/zh/…` when that page has a Chinese translation, otherwise the English page (no prefix).
- **In-page anchors:** rewrite `#…` to Hugo's slug of the translated Chinese heading (the Chinese text kept, spaces as `-`).
- **Video titles:** the video's original title, as in English.
- **Dates in prose:** `DD/MM/YYYY` becomes `YYYY 年 M 月 D 日`.

## Verify

```bash
node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md --lang zh
```

`ok: true` is required, as in the main skill.

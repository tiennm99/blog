---
name: mt-translate-post-ja
description: 'Translate Hugo blog posts and newsletters from Vietnamese (index.vi.md) into Japanese (index.ja.md, served under /ja/), or sync an existing Japanese translation. Adds the Japanese fixed forms and style to the mt-translate-post workflow. Use when the user asks to translate a post into Japanese, JP, ja or 日本語, or to translate into all or other languages.'
---

## Overview

Japanese is the site language `ja` in `config/_default/languages.yml`. Run the whole [mt-translate-post](../mt-translate-post/SKILL.md) workflow with `--lang ja`: it owns the steps, the verbatim rules, the checks and the report. This file adds only what is specific to Japanese. Translate from the Vietnamese source, never from the English file.

Released newsletters always have a Japanese version, which `mt-finalize` creates. Any other post is translated only on request: `pending` means `stale` entries, and a missing post is translated only when the user names it.

## Fixed forms

| Vietnamese | Japanese |
|-----------|---------|
| `*Mời bạn thưởng thức Newsletter #N.*` | `*Newsletter #N をお楽しみください。*` |
| `**Hình ảnh:**` | `**画像：**` (`**動画：**`, `**ドキュメント：**`, `**記事：**` likewise) |
| `**Đánh giá:** *…*` | `**評価：** *…*` |
| `-- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --` | `-- *YYYY 年 M 月 D 日に <Tool> (<Model>) で作成* --` |
| `; Chỉnh sửa bởi <Tool> (<Model>) vào DD/MM/YYYY` (same line) | `；YYYY 年 M 月 D 日に <Tool> (<Model>) で編集` |
| `; Viết lại bởi <Tool> (<Model>) vào DD/MM/YYYY` (same line) | `；YYYY 年 M 月 D 日に <Tool> (<Model>) で書き直し` |
| `*Bài viết đã được viết lại bởi <Tool> với <Model> vào ngày DD/MM/YYYY.*` | `*この記事は YYYY 年 M 月 D 日に <Tool> と <Model> で書き直されました。*` |
| `*Bài viết đã được review và cập nhật bởi <Tool> với <Model> …*` | `*この記事は <Tool> と <Model> でレビュー・更新されました……*` |
| `## Bonus: Vài ảnh hay ho từ [ByteByteGo](…)` | `## Bonus：[ByteByteGo](…) の面白い画像` |

`Newsletter #N` and `Bonus` stay in English, as in the titles.

## Style

- Polite です／ます form throughout, plain and friendly, written for developers. "mình" is 私 (or leave the subject out, as Japanese usually does); address the reader without あなた where natural.
- Full-width punctuation in Japanese prose (、。：！？（）「」). Keep half-width punctuation inside code, URLs, Markdown syntax and English titles.
- One space between Japanese text and a Latin word or number (`Go で書かれた`, `3 件`), none next to full-width punctuation.
- Keep product names, libraries and common English tech terms in Latin script (Docker, LLM, API, commit); use katakana only for loanwords Japanese developers normally write that way (サーバー, コンテナ, データベース).
- Emphasis that ends in full-width punctuation (`**画像：**`, `*…。*`) renders only when a space or the line end follows the closing `*`; `**評価：**良い` stays literal. Keep the space the fixed forms have.

## Language-specific rules

- **Links inside the site:** `/vi/…` becomes `/ja/…` when that page has a Japanese translation, otherwise the English page (no prefix).
- **In-page anchors:** rewrite `#…` to Hugo's slug of the translated Japanese heading (the Japanese text kept, spaces as `-`).
- **Video titles:** the video's original title, as in English.
- **Dates in prose:** `DD/MM/YYYY` becomes `YYYY 年 M 月 D 日`.

## Verify

```bash
node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md --lang ja
```

`ok: true` is required, as in the main skill.

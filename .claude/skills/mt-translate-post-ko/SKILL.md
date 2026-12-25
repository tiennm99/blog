---
name: mt-translate-post-ko
description: 'Translate Hugo blog posts and newsletters from Vietnamese (index.vi.md) into Korean (index.ko.md, served under /ko/), or sync an existing Korean translation. Adds the Korean fixed forms and style to the mt-translate-post workflow. Use when the user asks to translate a post into Korean, KR, ko or 한국어, or to translate into all or other languages.'
---

## Overview

Korean is the site language `ko` in `config/_default/languages.yml`. Run the whole [mt-translate-post](../mt-translate-post/SKILL.md) workflow with `--lang ko`: it owns the steps, the verbatim rules, the checks and the report. This file adds only what is specific to Korean. Translate from the Vietnamese source, never from the English file.

Released newsletters always have a Korean version, which `mt-finalize` creates. Any other post is translated only on request: `pending` means `stale` entries, and a missing post is translated only when the user names it.

## Fixed forms

| Vietnamese | Korean |
|-----------|---------|
| `*Mời bạn thưởng thức Newsletter #N.*` | `*Newsletter #N을 즐겨 주세요.*` |
| `**Hình ảnh:**` | `**이미지:**` (`**동영상:**`, `**문서:**`, `**글:**` likewise) |
| `**Đánh giá:** *…*` | `**평가:** *…*` |
| `-- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --` | `-- *YYYY년 M월 D일에 <Tool> (<Model>)로 작성* --` |
| `; Chỉnh sửa bởi <Tool> (<Model>) vào DD/MM/YYYY` (same line) | `; YYYY년 M월 D일에 <Tool> (<Model>)로 편집` |
| `; Viết lại bởi <Tool> (<Model>) vào DD/MM/YYYY` (same line) | `; YYYY년 M월 D일에 <Tool> (<Model>)로 다시 작성` |
| `*Bài viết đã được viết lại bởi <Tool> với <Model> vào ngày DD/MM/YYYY.*` | `*이 글은 YYYY년 M월 D일에 <Tool>과 <Model>로 다시 작성되었습니다.*` |
| `*Bài viết đã được review và cập nhật bởi <Tool> với <Model> …*` | `*이 글은 <Tool>과 <Model>로 검토하고 업데이트했습니다…*` |
| `## Bonus: Vài ảnh hay ho từ [ByteByteGo](…)` | `## Bonus: [ByteByteGo](…)의 흥미로운 이미지` |

`Newsletter #N` and `Bonus` stay in English, as in the titles. Pick the particle that fits the preceding word (`을`/`를`, `과`/`와`, `으로`/`로`).

## Style

- Polite 합니다／해요 register, consistent within a post: 합니다 for summaries and notes, 해요 allowed in the author's casual intros. "mình" is 저 (or leave the subject out); avoid 당신 for the reader.
- Korean uses half-width punctuation (. , : ! ?) and spaces between words as usual.
- Keep product names, libraries and common English tech terms in Latin script (Docker, LLM, API, commit); use Hangul only for terms Korean developers normally write that way (서버, 컨테이너, 데이터베이스).
- Attach particles directly to a Latin word or number (`Go로 작성한`, `3개`).

## Language-specific rules

- **Links inside the site:** `/vi/…` becomes `/ko/…` when that page has a Korean translation, otherwise the English page (no prefix).
- **In-page anchors:** rewrite `#…` to Hugo's slug of the translated Korean heading (the Korean text kept, spaces as `-`).
- **Video titles:** the video's original title, as in English.
- **Dates in prose:** `DD/MM/YYYY` becomes `YYYY년 M월 D일`.

## Verify

```bash
node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md --lang ko
```

`ok: true` is required, as in the main skill.

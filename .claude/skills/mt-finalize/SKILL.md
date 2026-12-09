---
name: mt-finalize
description: 'Finalize a Hugo blog post before commit: run mt-add-tags to give it proper tags, then stamp a short provenance note at the end of the post naming the tool and model (for example "-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 09/12/2026* --"), and sync the English version. Use when the user says finalize, finish or wrap up a post or newsletter, is done adding URLs to today''s newsletter, or is about to commit an AI-assisted post.'
---

## Overview

`mt-finalize` is the last step before a post is committed. It does three things, in order: tags, provenance note, English sync. It adds no content and changes no summaries.

## Input

- **Post** — a date or path; otherwise the post pinned this session; otherwise today's post (`content/posts/YYYY/MM/DD/index.vi.md`, Asia/Ho_Chi_Minh). No post for the date → tell the user and stop.
- **Model** — the model to credit. Default: the model running this session, by its marketing name (`Opus 5.5`), never the API id. If the user says the post was made with other models too (for example entries added in an earlier session), credit those as well. Never credit a model that did not work on the post.

## Workflow

1. **Tags** — invoke the `mt-add-tags` skill on the post. It confirms the tags with the user before writing and copies them into every translation. Continue once it finishes or the user declines.

2. **Provenance note** — only for posts whose `tags` include `AI-Assisted`; a post without it was written by hand, so skip this step and say so in the report.

   The last lines of `index.vi.md` must be:
   ```markdown
   ---

   -- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --
   ```
   `<Tool>` is the running tool's product name (`Antigravity`, `Claude Code`, `Codex`); `<Model>` is the model's marketing name (`Gemini 4 Neon`, `Opus 5.5`); the date is today in Asia/Ho_Chi_Minh. Example: `-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 09/12/2026* --`

   - No note yet → append the `---` rule and `-- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --` at the end of the file.
   - A `Tạo bởi` (or legacy `Bài viết đã được tạo bởi`) note exists → keep the existing `Tạo bởi …` entry intact and append `; Chỉnh sửa bởi <Tool> (<Model>) vào DD/MM/YYYY` inside the same `-- *…* --` line (for example: `-- *Tạo bởi Antigravity (Gemini 4 Neon) vào 09/12/2026; Chỉnh sửa bởi Claude Code (Opus 5.5) vào 10/12/2026* --`).
   - A `viết lại` or `review và cập nhật` note exists → the post was rewritten, not created now: leave it and tell the user.

   Edit with an anchored `Edit`; never rewrite the whole file. Keep one note per post.

3. **English sync** — invoke `mt-translate-post` in sync mode on the post. It translates the note with the fixed form `-- *Created by <Tool> (<Model>) on DD/MM/YYYY* --` (and `; Edited by <Tool> (<Model>) on DD/MM/YYYY` for any edit entries) and must end with `translation-check` ok. Other languages (`index.zh.md`, `index.ja.md`, `index.ko.md`) are synced only if the post already has them.

4. **Report** (English):
   ```
   ✅ Finalized Newsletter #[number]
   🏷️ Tags: ["…", "…"]
   ✍️ Note: -- *Tạo bởi Antigravity (Gemini 4 Neon) vào 09/12/2026* --
   📄 content/posts/YYYY/MM/DD/index.vi.md (+ index.md)
   ```
   Do not commit unless the user asks; the commit follows the Git Workflow rules in `CLAUDE.md`.

## Checklist

- [ ] `mt-add-tags` ran; tags confirmed by the user and equal in every language file
- [ ] Exactly one provenance note, the last line after a `---` rule, in `-- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --` form (with `; Chỉnh sửa bởi … vào …` for later edits)
- [ ] No note written on a post without `AI-Assisted`
- [ ] English note translated, `translation-check` ok

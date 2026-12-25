# Newsletter Post Mechanics (shared)

Shared procedure used by the newsletter handler skills (`mt-add-article`, `mt-add-video`, `mt-add-image`).
The shared engine lives in `scripts/newsletter/` — see [engine-commands.md](engine-commands.md) for every command and the `npm ci` prerequisite.

**Project Context:**
- Hugo static site, theme nocturne (Hugo Module `github.com/tiennm99/nocturne`)
- Language: Vietnamese (99%) + minimal English tech terms (1%)
- Timezone: Asia/Ho_Chi_Minh (UTC+7)
- Content path: `content/posts/YYYY/MM/DD/index.vi.md`

## 1. Find / create the target post

Every newsletter skill resolves the target post the same way. Use the first that applies:

1. **Named or pinned:** the post or date the user named (below).
2. **Open draft newsletter:** the newest newsletter with `draft: true`. Finish it before starting a new post, and tell the user which post is being filled:
   ```bash
   grep -rl --include=index.vi.md '^draft: true' content/posts | xargs -r grep -lE '^categories:.*Newsletter' | sort | tail -n 1
   ```
3. **Today:** the current date in `YYYY-MM-DD` (UTC+7).

- **Pinned target:** when the user names a post or date to keep working on — typically an unpublished draft started on an earlier day ("keep adding to the 7/9 post") — that post is the target for the rest of the session, including across a date rollover mid-session. Do not silently start a new post for the new day; if a pin might have lapsed, ask before creating one.
- **Backfill:** when the user names a past date for a **new** newsletter ("the day after #134"), that date is the target. Create `content/posts/<YYYY>/<MM>/<DD>/index.vi.md` with `date: <that date>` — never today's date — and treat it as pinned for the rest of the session, exactly like a pinned draft. Commits still happen at real time.

Check `content/posts/YYYY/MM/DD/index.vi.md` for the resolved target date:
- **Exists and is a newsletter** (`post-stats` reports `newsletter` above 0) → update this file.
- **Exists but is not a newsletter** → a handwritten post owns that date. Never add entries to it; stop and ask the user which date to use.
- **Missing** → create it (new newsletter number; template below). Create directories as needed.

The newsletter number always comes from the target post, not from today's date. A draft keeps its original date and folder when it is released.

## 1a. At most 10 articles

A newsletter holds at most 10 articles; Bonus items do not count. When the user pastes a URL and the target already has 10, say so and ask whether to add it anyway or start the next post. `mt-gmail-newsletter` never goes over 10.

## 2. Newsletter number

```bash
node scripts/newsletter find-newsletter-number
```
Returns 1 + the highest `Newsletter #N` title in the newest year directory that has one. It ignores today's date and the target date, and future-dated posts count (details: [engine-commands.md](engine-commands.md)). When backfilling a date earlier than an existing newsletter, check that the number fits between the neighbouring posts, and ask the user if it does not. Create backfilled posts in date order so numbers stay chronological. Only needed when **creating** a new post — when the target post already exists, read its number from its own `title`.

## 2a. Terminology

Refer to each numbered publication as a **newsletter**, not an issue. Use wording like `Newsletter #120`, `add newsletter 120`, or `add Newsletter #120` in reports and commit messages.

## 3. New post template

```markdown
---
title: "Newsletter #[number]"
date: YYYY-MM-DD
tags: ["AI-Assisted"]
categories: ["Newsletter"]
---

*Mời bạn thưởng thức Newsletter #[number].*
```
A post that is not ready to publish also carries `draft: true`; releasing it means deleting that line in every language file.

(Handlers then append their own content block — article body, or Bonus entry.)

## 4. Section insertion (no clobbering)

**Never rewrite the whole `index.vi.md`.** Always insert by anchoring an Edit on an existing string (e.g. `### Bonus`, `**Videos:**`) and prepending/appending around it. Multiple URLs targeting the same day's post must be applied **sequentially** so one edit doesn't clobber another.

**Articles go before the `### Bonus` section; Bonus assets go inside it.**
Article headings must use the original source title. Do not translate/localize article titles; keep the source-language wording, capitalization, punctuation, and proper nouns from metadata.

**Title source:**
1. Use the first that exists: `og:title`, then fetcher frontmatter `title`, then `<title>`.
2. Strip a leading `GitHub - `, so github.com repos become `<owner>/<repo>: <description>`, which matches existing posts.
3. Strip a trailing site/brand suffix after ` | `, ` – `, ` — ` or ` - ` when it names the site or publication rather than the article (e.g. ` | Crunchy Data Blog`, ` – site.com`).
4. Strip GitHub's page tail (` · Issue #N · owner/repo · GitHub`, ` · owner/repo · GitHub`).
5. When what is left does not name the article (`Home Page`, `Release v1.0.0`, broken markup), use the page's H1, then the newsletter's link text; for a release, put the project name first (`Crush v1.0.0`).
6. Otherwise keep the wording, capitalization and punctuation verbatim; never translate.

Summaries stay Vietnamese and are prose paragraphs only — no key-points bullet list.

To insert an article safely, anchor the Edit on `### Bonus` and prepend:
```
old_string: "### Bonus"
new_string: "## [Original Article Title](clean_url)\n\n[Summary]\n\n### Bonus"
```

If the post has **no `### Bonus`** yet:
- Article → append at end of file. Do NOT create an empty Bonus section.
- Bonus asset (video/image/doc) → create the `### Bonus` section now (only because there's an asset to put in it).

**Bonus section format:**
```markdown
### Bonus

**Images:**
![title](url)

**Videos:**
[Tiêu đề video tiếng Việt](https://www.youtube.com/watch?v=ID)
> Tóm tắt 1-2 câu về nội dung video.

[Video: title](url)        <!-- direct video file -->

**Documents:**
[PDF: title](url)
```
When a subsection (e.g. `**Videos:**`) already exists, append under it; otherwise create it. Keep subsections in this order: **Images** → **Videos** → **Documents**.

## 4a. Post tally (report line)

After every successful insertion, report the target post's running totals so the user can see what the post now holds:

```bash
node scripts/newsletter post-stats content/posts/YYYY/MM/DD/index.vi.md
```
Output (JSON): `{ post, newsletter, articles, images, videos, documents, total }`.

Render it as a single TL;DR line in the handler's report, omitting zero counts, with `N` from the `newsletter` field. This is the canonical format: the handlers and `mt-add-url` use it and do not restate it.

```
📊 Newsletter #N: 4 articles · 2 videos · 1 image
```

Use the counts the command returns — do not tally by hand. This is a **report-only** line: never write it into `index.vi.md`.

## 5. Post content language guidelines

These rules apply only to text written into `content/posts/**/index.vi.md`. Keep user-facing questions, status updates, reports, and final responses in English unless the user explicitly requests another language.

**Primary**: Vietnamese (99%) | **Secondary**: English (1% — unavoidable technical terms only)

**Allow English when no Vietnamese equivalent exists:**
- Technology: AI, API, GitHub, Rust, Go, Docker, Kubernetes
- Databases: PostgreSQL, MongoDB, Redis
- Companies: Google, Microsoft, Databricks
- Acronyms: MCP, CI/CD, JSON, SQL, HTTP

**Always translate to Vietnamese:**
- Common terms: code → mã nguồn, software → phần mềm, deployment → triển khai, performance → hiệu năng
- Action verbs: use → sử dụng, check → kiểm tra, build → xây dựng, test → kiểm thử
- Any other term: translate if a common Vietnamese equivalent exists

**Preserve original source language:**
- Article headings and image labels must retain the source wording, capitalization, and punctuation.
- Do not translate or localize article headings or image labels unless the user explicitly asks.
- Video titles follow the `mt-add-video` handler's localization rules.

**Summary length:** article summaries are 1–2 prose paragraphs of at most 300 words, aiming for 280–298. A word is a whitespace-separated token, so each Vietnamese syllable counts as one. Check after inserting with an exact heading match:
```bash
awk -v h='## [Title](url)' '$0==h{f=1;next} /^(##|---$)/{f=0} f{n+=NF} END{print n}' content/posts/YYYY/MM/DD/index.vi.md
```
or before inserting with `printf '%s\n' "$SUMMARY" | awk '{n+=NF} END{print n}'`. Over 300 → trim and recount. When the source has fewer than about 600 words, write a shorter summary: never pad, and never write more than the source says. Video blockquote summaries are 1–2 sentences.

**Markdown only:** write emphasis and code with Markdown (`*…*`, backticks), never raw HTML such as `<i>` or `<code>`: the renderer drops raw HTML. Put a literal tag name like `<div>` in a code span. A multi-line italic intro wraps every line in its own `*…*`, so `protected-lines` keeps each line.

**Content requirements:** audience = junior developers; tone = professional, clear, accessible; verify content is ≥99% Vietnamese before saving.

## 6. Error handling

This table owns the skip rules; handlers defer to it.

| Problem | Action |
|-------|--------|
| Duplicate URL | Skip and name where it already is: `grep -rlF '<scheme://host/path>' content/posts` (for Substack images, grep the image UUID instead), read that post's `title`, and report `duplicate (Newsletter #N, content/posts/YYYY/MM/DD/index.vi.md)` |
| Dead URL (404/410) | Skip immediately, note in report |
| `accessible: false` (403, 429, challenge, HEAD rejected, 000) | Not a skip — continue; for articles try WebFetch, then the `mt-fetch-url` chain |
| Extraction fails | Skip and report only after WebFetch and every `mt-fetch-url` tier fail |
| Directory missing | Create directories |

## 7. Translations

The site's default language is English (at `/`), and every newsletter keeps an English sibling `index.md` next to the Vietnamese source (under `/vi/`). The handlers mirror entries into English alone; `mt-finalize` creates and syncs Chinese, Japanese and Korean when the newsletter is released. After each successful insertion into `index.vi.md`, mirror that one entry into English by invoking the **`mt-translate-post`** skill in `entry` mode with the post path and the new entry's heading or URL. It creates `index.md` when the post has none yet and verifies the pair with `translation-check`. Report the English file next to the Vietnamese one.

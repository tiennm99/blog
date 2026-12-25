---
name: mt-gmail-newsletter
description: 'End-to-end Gmail-to-blog newsletter pipeline: reads unread newsletter emails from Gmail (oldest first) via gwscli, curates and deduplicates up to 10 articles + Bonus assets per post, writes Vietnamese summaries, finalizes with tags and provenance note, translates into all site languages (en, zh, ja, ko), marks processed newsletter emails as read (leaving non-newsletter emails untouched), and commits/pushes. Supports resuming the latest draft or today by default, saving <5-article posts as drafts, or backfilling day-by-day from a specified start date up to today.'
---

## Overview

`mt-gmail-newsletter` orchestrates the full newsletter publishing pipeline from Gmail (`gwscli gmail`) to a finalized, multilingual Hugo post bundle. It composes the existing skills (`mt-add-article`, `mt-add-image`, `mt-add-video`, `mt-add-tags`, `mt-finalize`, `mt-translate-post` + `-zh`/`-ja`/`-ko`) and shared engine (`scripts/newsletter/`) rather than duplicating their rules.

Shared post mechanics live in [docs/newsletter/post-mechanics.md](../../../docs/newsletter/post-mechanics.md) and engine commands in [docs/newsletter/engine-commands.md](../../../docs/newsletter/engine-commands.md).

## Inputs & Modes

- **Default mode** (no date specified):
  1. Look for the newest unpublished draft newsletter (`draft: true` with `categories: ["Newsletter"]` in `content/posts/`). If one exists and has `< 10` articles, resume filling it.
  2. Otherwise, target **today's date** (`YYYY-MM-DD` in `Asia/Ho_Chi_Minh`, UTC+7). If today's post already exists with `< 10` articles, continue filling it.
  - Process unread newsletter emails from **oldest to newest** until the target post reaches **10 articles** (or unread newsletter emails run out).
- **From-date / backfill mode** (user specifies a start date, e.g. `from 2026-12-10`, or `from the day after last post`):
  - Resolve the starting date `D` (either the given `YYYY-MM-DD`, or `last_post_date + 1 day`).
  - Walk unread newsletter emails **strictly 1-by-1 from oldest to newest** — **never** divide or compress the whole unread backlog across the available days to force everything to fit.
  - Fill one newsletter post per day (`D`, `D+1`, …), capping each at **10 articles**, incrementing the date by 1 day for each new post until **either** `D` reaches **today** (do not create future-dated posts unless explicitly requested) **or** unread newsletter emails are exhausted.
  - Once today's post reaches 10 articles, **stop immediately** and keep all remaining unread newsletter emails (including any partially consumed email whose good articles exceeded the 10-article cap) **UNREAD** in Gmail.
- **Optional email date filter** (e.g. `before 2026-10-01` or `after 2026-10-01`): pass directly to the Gmail query (`before:YYYY/MM/DD`, `after:YYYY/MM/DD`).

## Workflow

### 1. Resolve target post(s)

1. Check for an existing draft newsletter (default mode only):
   ```bash
   grep -rl "^draft: true" content/posts/ | sort | tail -n 1
   ```
   Verify its frontmatter has `categories: ["Newsletter"]` and count existing articles with `node scripts/newsletter post-stats <path>`.
2. Otherwise resolve the target date (`today` in UTC+7 for default mode, or the user's start date for backfill mode).
3. When creating a new post, get the next number with:
   ```bash
   node scripts/newsletter find-newsletter-number
   ```
   Check that the number stays chronological with neighboring posts.

### 2. Fetch unread emails from Gmail (oldest first)

Search unread threads via `gwscli gmail` (requires network access):
```bash
gwscli gmail search_threads --query "is:unread [optional before:/after: filter]" --pageSize 50 --view THREAD_VIEW_SUMMARY
```
Paginate with `--pageToken` if needed so you reach the **oldest** unread emails.

Sort matching threads by `date` **ascending (oldest first)**.

### 3. Filter strictly to newsletter emails

Classify each thread by sender/subject/content before touching it:
- **Include (newsletter mails):** recurring tech digests and tech Substacks matching the blog's sources (e.g. `community@faun.dev`, `dan@tldrnewsletter.com`, `bytebytego@substack.com`, `suraj@pointer.io`, `mail@news.appliedgo.net`, `peter@golangweekly.com`, `jakub@programmingdigest.net`, `grokkingnewsletter@substack.com`, `goonnguyen@substack.com`, `vnhacker@substack.com`, and similar tech newsletters).
- **Exclude (leave completely untouched and UNREAD):** personal emails, work/team emails, receipts, banking/billing, security alerts, GitHub/CI notifications, calendar invites, and any non-newsletter mail.

Fetch full HTML bodies only for the newsletter threads you are about to process:
```bash
gwscli gmail get_message --messageId <id> --messageFormat FULL_CONTENT
```

### 4. Curate, unwrap, and deduplicate links (strictly greedy, 1 email at a time)

Walk newsletter threads **strictly 1-by-1 from oldest to newest** — **never** batch-compress all unread emails across days or drop valid articles just to fit a date window:
1. For the current oldest newsletter email, extract candidate article links, YouTube links, and Substack/ByteByteGo diagram images (`substack-post-media.s3.amazonaws.com`). Skip sponsor links, ads, job listings, and off-topic consumer/finance news.
2. Curate high-signal software engineering topics matching the blog's focus: Go, databases/PostgreSQL, distributed systems, software architecture/design, AI/agentic engineering, security, performance, systems/storage, and ByteByteGo diagrams (up to ~3 Bonus images per post).
3. Unwrap newsletter tracking redirects (`click.mlsend2.com`, `tracking.tldrnewsletter.com/CL0/...`, `link.mail.beehiiv.com`, `buttondown-*`, `programmingdigest.net/links/*`, `golangweekly.com/link/*`) to their canonical destination URLs.
4. Run `node scripts/newsletter add-url "<url>"` on each candidate:
   - Skip `duplicate: true` (already in `content/posts/`).
   - Keep `route: article` (up to 10 total per post), `route: image` (Bonus → Images), `route: youtube` (Bonus → Videos).
5. **10-article cap & UNREAD preservation:**
   - As soon as the current day's post reaches **10 articles**:
     - If in backfill mode and `D < today`, carry any remaining good articles from the current email into day `D+1`, and mark that email read only once all its good articles are placed.
     - If `D == today` (or in default mode), **stop immediately**. If the current email still has unused good articles that exceeded the 10-article cap, **keep that email UNREAD** (do not mark it read), and leave every newer unread newsletter thread **UNREAD** for future runs.
   - Only add a thread ID to the "mark as read" list once every good non-duplicate article from that email has been written (or the email was promo-only / 100% duplicates encountered before stopping).

### 5. Fetch content and write `index.vi.md`

For each selected entry, follow `mt-add-article`, `mt-add-image`, `mt-add-video`, and `docs/newsletter/post-mechanics.md`:
- Fetch article text (use `node scripts/newsletter fetch-via-defuddle "<url>"` or `mt-fetch-url` fallback if blocked; skip dead/paywalled pages and pull the next candidate).
- Preserve original source article titles (strip trailing site/brand suffix per post-mechanics §4) and original image labels.
- Write 1–2 Vietnamese prose paragraphs per article, **≤300 words** by `awk` NF count (target 280–298), ≥99% Vietnamese, no bullet lists, no raw HTML.
- Verify every summary word count with `awk` and check totals with `node scripts/newsletter post-stats <path>`.

### 6. Draft vs. Release decision

Count total articles in the post (`articles` from `post-stats`):

| Article count | Status | Action |
|---|---|---|
| `< 5` articles | **Draft** | Keep `draft: true` in frontmatter of `index.vi.md` and `index.md`. Do **not** publish or run `mt-finalize` yet. Sync English `index.md` so the draft stays bilingual (`translation-check` ok). Commit as `docs(newsletter): add draft newsletter N` (or `update draft newsletter N`). Next run resumes this draft. |
| `5–10` articles | **Release** | If resuming a draft, **delete** the `draft: true` line (never write `draft: false`). Proceed to step 7 (finalize + all languages). |

### 7. Finalize & translate to all site languages (Release posts only)

1. **Tags (`mt-add-tags`):** propose 6–7 tags (keeping `"AI-Assisted"` + 5–6 topic tags) and confirm with the user before writing (unless the user explicitly pre-approved autonomous execution for the run).
2. **Provenance note (`mt-finalize`):** append to `index.vi.md`:
   ```markdown
   ---

   -- *Tạo bởi <Tool> (<Model>) vào DD/MM/YYYY* --
   ```
   (Use today's date in `Asia/Ho_Chi_Minh` and the running tool/model marketing name.)
3. **All site languages (`mt-translate-post`):** read `config/_default/languages.yml` and translate `index.vi.md` into every non-`vi` site language (`en` → `index.md`, `zh` → `index.zh.md`, `ja` → `index.ja.md`, `ko` → `index.ko.md`) following `mt-translate-post`, `mt-translate-post-zh`, `mt-translate-post-ja`, and `mt-translate-post-ko`.
4. **Verify every translation:**
   ```bash
   node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md
   node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md --lang zh
   node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md --lang ja
   node scripts/newsletter translation-check content/posts/YYYY/MM/DD/index.vi.md --lang ko
   ```
   All four must return `ok: true, problems: []`.

### 8. Mark processed newsletter emails as read

Only for the **processed newsletter thread IDs** from step 4 (including promo-only emails from known newsletter senders that fell within the processed date window):
```bash
gwscli gmail unlabel_thread --threadId <threadId> --labelIds UNREAD
```
Never remove `UNREAD` from non-newsletter emails or from unprocessed newer newsletter emails.

### 9. Commit & push

Follow the Git Workflow Rules in `CLAUDE.md`:
- Stage **only** the post files you created or modified (`git add content/posts/YYYY/MM/DD/`); never `git add -A`.
- Commit message:
  - Release: `docs(newsletter): add newsletter N`
  - Draft (`< 5` articles): `docs(newsletter): add draft newsletter N`
- Push with:
  ```bash
  git pull --rebase --autostash && git push
  ```

### 10. Report (English)

Report per post created/updated:
- `📊` tally line from `post-stats` + Draft or Released status
- Links to `index.vi.md` and all generated translations (`index.md`, `index.zh.md`, `index.ja.md`, `index.ko.md`)
- List of articles & Bonus assets added
- Gmail summary: how many newsletter threads were marked as read, how many unread newsletter threads remain, and confirmation that non-newsletter emails were left untouched.

## Checklist

- [ ] Target date resolved (latest draft or today by default; day-by-day from start date up to today in backfill mode)
- [ ] Unread emails read oldest-first; only newsletter threads processed and marked as read
- [ ] At most 10 articles per post; `< 5` articles saved with `draft: true` and not released
- [ ] Every Vietnamese summary ≤300 words (`awk` NF) and ≥99% Vietnamese
- [ ] Release posts have confirmed 6–7 tags, provenance note, and `en`/`zh`/`ja`/`ko` translations all passing `translation-check`
- [ ] Only post files staged, committed, and pushed with `git pull --rebase --autostash && git push`

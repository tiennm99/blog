---
name: mt-add-image
description: 'Image handler for the Hugo blog newsletter. Adds an image URL to the target newsletter post''s Bonus → Images with a detected label. For Substack-hosted images it finds the source post (ByteByteGo and other configured publications) via RSS then sitemap, using the figure caption or post title as the label; for other sites it is best-effort; if no label is found it asks you to type one. Normally invoked by the mt-add-url meta skill after classification, but can be used directly for a known image URL.'
---

## Overview

`mt-add-image` is the **image handler**: given an image URL, it resolves a human-readable **label** and inserts `![label](image_url)` into the target newsletter post's **Bonus → Images** (today's post unless the user pinned another one). It does not classify/route — that is `mt-add-url`'s job.

Shared scripts: `scripts/newsletter/`. Shared procedure: `docs/newsletter/post-mechanics.md` — **follow it** for post find/create, Bonus insertion, and language rules.

**Label priority:** figure caption → nearest heading above the image UUID → candidate pick (only if undetected) → your typed input.

**Label language:** keep the source language per `CLAUDE.md` / post-mechanics §5; preserve user-typed labels exactly as entered.

**Auto-use detected labels:** whenever a label is detected (figure caption, nearest heading above the image UUID, or non-Substack page caption/title), use it directly without asking the user to confirm. Only ask when no label can be detected or it is ambiguous.

## Input

A clean image URL (passed by `mt-add-url`, or given directly).

## Workflow

### 1. Detect source
```bash
node scripts/newsletter detect-image-source "<url>"
```
→ `{ original_url, clean_url, isSubstack, uuid?, innerUrl? }`.

When invoked **directly** (not via `mt-add-url`), first run the router to get accessibility + duplicate status and skip accordingly:
```bash
node scripts/newsletter add-url "<url>"   # expect route:image; skip if duplicate (report where, per post-mechanics §6); for `accessible: false` follow post-mechanics §6
```
(When dispatched by `mt-add-url`, that check already ran — don't repeat it.)

### 2a. Substack image (`isSubstack: true` with `uuid`)

**First check this session.** If an earlier image in this session already resolved to a source post, check whether this image belongs to the same post before crawling again — a batch of images pasted together usually comes from one post. Reuse that post's heading/UUID ordering and `candidates` list directly; the deep crawl is slow and re-running it per image wastes minutes.

Otherwise, find the source post:
```bash
node scripts/newsletter find-substack-post --uuid <uuid>
```
- `found: false` → retry with the deeper sitemap crawl. The quick RSS pass only covers the newest posts, so a miss is the normal result for anything older than the current feed window — go straight to `--deep` rather than treating the miss as a dead end. It is slower (fetches posts ~3 months back, capped at 40 fetches total across all publications), so warn the user it may take a while:
  ```bash
  node scripts/newsletter find-substack-post --uuid <uuid> --deep
  ```
  On a miss the result reports `scanned` (posts fetched), `budget` (the 40-fetch cap), and `cutoff`. `cutoff` is the fixed 3-month boundary (`null` means no sitemap could be fetched). If `scanned` equals `budget`, the budget ran out before the cutoff, so say older posts were not checked.
- `found: false` after `--deep` → no source post; go to step 3 (ask) and/or step 4 (add publication).

**When `found: true` — resolve the label:**
ByteByteGo doesn't attach captions to images (verified: empty `alt`, no `<figcaption>`), and image order can't be mapped to TOC titles by index because sponsor/video items interleave. Resolve the label in this order:
1. If `caption` is non-empty (some publications do caption images) → **use it directly without asking.**
2. Otherwise, fetch `<origin>/api/v1/posts/<slug>` (slug from `postUrl`) and walk `body_html` in document order, printing each `<h1>`–`<h4>` text and each deduped `images/<uuid>`. Reuse the same ordering for later images from the same post.
   - If there is a clear heading directly above this image's UUID → **use it directly without asking**, in its source language (see **Label language** above).
3. **Only when no label was detected** (no `caption` and no clear heading above the UUID), present `candidates` via `AskUserQuestion`. Candidates = `<li>` texts of 6–70 chars from the post (usually its TOC):
   - "Image is from **[postTitle]** (`postUrl`). Which title matches it?"
   - Offer the candidates. If there are more than 4, show them as a numbered list in text and ask the user to pick a number (AskUserQuestion allows max 4 options).
   - Always include a "Type my own" escape.
   - Label = the user's pick (or the typed value), in its source language.

**Presenting candidates (when fallback asking is needed) — rules that prevent mis-labelling:**
- **Dedupe first.** The list can contain the same title twice, once with literal escape sequences (e.g. `\u2019` instead of `'`). Show each title once, in its readable form.
- **Number once, never renumber.** Assign numbers on the first image from a post and keep those exact numbers for every later image from that same post. Mark already-used titles as used instead of dropping them and shifting the rest — a renumbered list makes the user's "2" ambiguous.
- **Confirm an ambiguous reply.** If a bare number could refer to two different titles (e.g. because a list was filtered), ask which one before writing. Do not guess.

### 2b. Non-Substack image (`isSubstack: false`)
Best-effort only (no reverse-image-search): if you happen to know the page that contains the image, WebFetch it and read the OpenGraph title / nearby caption — if detected, use it directly without asking. Usually there's no containing page from just an image URL → go to step 3.

### 3. Ask for a label (fallback)
If no label was detected, use `AskUserQuestion`:
- "Couldn't detect a name for this image (`<clean_url>`). What label should I use?" (free-text).

### 4. Add-publication offer (Substack miss only)
If a Substack image wasn't found and the user tells you which publication it's from, offer to append that host to `scripts/newsletter/config/substack-publications.json`, then retry step 2a. This grows coverage for next time.

### 5. Insert into Bonus → Images
Follow `docs/newsletter/post-mechanics.md` to resolve/create the target post, then add under **Images**:
```markdown
**Images:**
![label](clean_image_url)
```
Create `### Bonus` / `**Images:**` if missing.

### 6. Translate
Mirror the new entry into `index.md` per post-mechanics §7 (the label stays verbatim).

### 7. Report
```
✅ Image added to Newsletter #[number] (Bonus → Images)
📄 content/posts/YYYY/MM/DD/index.vi.md (+ index.md)
🏷️  label: "[label]"  (source: caption | heading | candidate-pick | user-input; post: [postTitle])
🖼️  [clean_image_url]
📊 [tally]
```
The tally comes from `post-stats` — see *Post tally* in the shared post mechanics.

## Checklist

- [ ] Source detected (substack + uuid, or non-substack)
- [ ] Label resolved (used detected caption/heading directly without asking; asked user only when no label was detected)
- [ ] If candidates were shown, they were deduped with stable numbering across images from the same post
- [ ] Entry under Bonus → **Images** (section/subsection created if missing)
- [ ] English entry mirrored, `translation-check` ok (post-mechanics §7)
- [ ] Label preserves original source language, wording, capitalization, and punctuation unless the user requested translation

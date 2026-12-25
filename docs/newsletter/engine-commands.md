# Newsletter engine commands

The portable newsletter engine lives in `scripts/newsletter/` — Node ESM, one
module per subcommand. **This file is the only place the commands are
enumerated**; skills and docs link here rather than restating the list.

## Prerequisite

The engine has three runtime dependencies (`cheerio`, `defuddle`, `linkedom`), so
a fresh clone needs one setup step:

```bash
npm ci
```

Skip it and `find-substack-post` prints
`newsletter engine: dependencies missing — run 'npm ci' from the repo root`
and exits 1 rather than a module-resolution stack trace. `fetch-via-defuddle`
loses only its local stage, so it falls through to the `defuddle.md` proxy and
can still succeed. The other subcommands need no dependencies.

## Invocation

Always from the repo root — repo-relative paths (`content/posts`) resolve from the
process working directory:

```bash
node scripts/newsletter <command> [args]
```

JSON output is 2-space indented with a trailing newline, and is not HTML-escaped
(URLs keep their `&` readable). Optional fields are **omitted** when empty rather
than emitted as `""`.

Exit codes: 0 is success; 1 is a usage error, unknown command, missing
dependencies or uncaught error. `find-substack-post` exits 2 on a bad flag;
`fetch-via-defuddle` and `protected-lines --against` use the codes in their own
sections.

## Commands

### `add-url <url>`

Classifies and deduplicates one URL — the single entry point per URL.

```json
{
  "original_url": "…",
  "clean_url": "…",
  "http_status": "200",
  "accessible": true,
  "duplicate": false,
  "route": "article",
  "title": "…",
  "author": "…"
}
```

- `route` ∈ `youtube | image | video | document | article`
- `clean_url` has tracking parameters stripped (`utm_*`, `fbclid`, `gclid`,
  `ref`, …); surviving parameters keep their original order and encoding
- For `youtube`, `clean_url` is the canonical `https://www.youtube.com/watch?v=ID`
  and `title` / `author` come from oEmbed. Both keys are absent for every other
  route, and absent when oEmbed fails.
- Newsletter click-tracking links (TLDR, beehiiv, MailerLite, Buttondown, Amazon
  SES, FAUN, LibHunt, Golang Weekly, Programming Digest, Substack and others; the
  list is `TRACKING_LINK_RES` in `url-utils.js`) are resolved first, so
  `clean_url`, `duplicate` and `route` describe the real page. When a tracker
  refuses the request (beehiiv often answers 403), the output has
  `"unresolved_tracking": true` and `clean_url` is still the tracking link: find
  the page another way and never store that link.
- `"action_link": true` marks an unsubscribe or subscription-settings link.
  Opening one can change the subscription, so the engine does not request it and
  callers must skip it.
- `duplicate` is boundary-aware: a URL that is merely a *prefix* of one already
  stored is not a duplicate. Substack images dedupe on their image uuid, so
  transform and size variants collapse onto one identity. It is a boolean and
  does not name the post holding the URL; see
  [post-mechanics §6](post-mechanics.md#6-error-handling) for finding and
  reporting it.
- `http_status` is the final status (after redirects) of a HEAD request sent
  with Node's default User-Agent, not a browser one — `"000"` on network error
  or 10 s timeout. `accessible` is `http_status == "200"`, so a bot-blocking or
  HEAD-rejecting host reads `false` (see
  [post-mechanics §6](post-mechanics.md#6-error-handling)).

### `find-newsletter-number`

Prints the next newsletter number (plain text). Scans `content/posts/YYYY/MM/DD/`
newest-year-first, reads the number from each post's `title` only, and stops at
the first year that holds a `Newsletter #N` title, so a stale higher number in an older year does not win. An empty tree
yields `1`.

### `list-existing-tags`

Prints tag frequencies, most-used first, top 40, as `%6d %s` — the count
right-aligned in six columns. Ties keep first-seen (lexical walk) order.

### `detect-image-source <url>`

Detects a Substack-hosted image and extracts its S3 image uuid.

```json
{
  "original_url": "…",
  "clean_url": "…",
  "isSubstack": true,
  "uuid": "…",
  "innerUrl": "…"
}
```

`uuid` and `innerUrl` are present only when the URL is a Substack image and the
value is non-empty. A malformed percent sequence in the CDN wrapper falls back to
the raw substring rather than failing.

### `find-substack-post --uuid <uuid> [--deep]`

Finds which Substack post embeds an image uuid, and extracts a label. Only the
double-dash flag form is accepted.

Searches each publication in `scripts/newsletter/config/substack-publications.json`
(editable, read at runtime) — the RSS feed first, then, with `--deep`, a sitemap
crawl back ~3 months sharing a 40-fetch budget across all publications.

On a hit:

```json
{
  "found": true,
  "source": "rss",
  "publication": "…",
  "postTitle": "…",
  "postUrl": "…",
  "caption": "…",
  "candidates": ["…"]
}
```

On a miss: `{"found": false}`, or with `--deep`
`{"found": false, "source": "sitemap", "scanned": 0, "budget": 40, "cutoff": null}`
where `cutoff` is the crawl boundary date, or `null` when no sitemap could be
fetched at all.

### `fetch-via-defuddle <url>`

Fallback fetcher for pages that blocked the built-in fetch. Two stages, in order:
local defuddle extraction, then the `defuddle.md` proxy (which fetches from its
own IP — the stage that matters when this machine's IP is the blocked one).

Both stages write YAML frontmatter followed by the markdown body, so the caller
parses one shape either way; stderr names which stage failed and why. An
extraction that looks like a bot challenge rather than the requested page counts
as a local-stage failure, so the proxy still gets its turn.

| Exit | Meaning |
|---|---|
| 0 | content returned |
| 1 | both stages failed |
| 2 | bad arguments |

### `post-stats <path/to/index.vi.md>`

Counts what a post already holds, so a handler can report a running tally.

```json
{
  "post": "content/posts/2026/09/10/index.vi.md",
  "newsletter": 132,
  "articles": 8,
  "images": 3,
  "videos": 1,
  "documents": 0,
  "total": 12
}
```

`newsletter` is `0` when the post's `title` is not `Newsletter #N`.

### `protected-lines <path/to/index.vi.md> [--against <snapshot.json>]`

Lists the lines a rewrite (`mt-rewrite-newsletter`) must keep byte-for-byte:
frontmatter, headings (except `###` sub-headings inside a summary), HTML blocks
opened by `<i>`/`<em>`/`<div>`/`<p>`/`<blockquote>`, `**Đánh giá:** *…*` author
notes (kind `author-note`), whole-line italic notes, `~~struck~~` lines, fenced code blocks, and
asset links / Bonus subsection labels. Paragraphs mentioning `mình`
or `MiTi` come back as `candidates` for a human-style judgement; the machine
provenance note (`-- *Tạo bởi …* --`, or the older `*Bài viết đã được … bởi …*`) comes back as `note` and is not
protected.

```json
{
  "post": "content/posts/2025/03/16/index.vi.md",
  "newsletter": 7,
  "newsletter_post": true,
  "note": "*Bài viết đã được review và cập nhật bởi Claude Code với Opus 4.7 (1M context).*",
  "lines": [{ "line": 8, "kind": "html-block", "text": "<i>" }],
  "candidates": [{ "line": 20, "kind": "first-person", "text": "…" }]
}
```

`newsletter_post` is `true` only when the frontmatter `categories` names
`Newsletter`. With `--against` (a snapshot saved from the first form), it checks
the post still contains every snapshot line, in order, and prints
`{ post, ok, missing, notes }`; exit 1 when anything is missing or when `notes`,
the number of provenance notes in the post, is above 1.

### `translation-status [--lang en] [--category <name>] [path...]`

Lists Vietnamese sources (`index.vi.md`, `_index.vi.md`) under `content/` (or the
given paths) whose translation (`index.md` for English, `index.<lang>.md` otherwise) is missing or stale. `--category`
keeps only posts whose frontmatter `categories` names it.

```json
{
  "lang": "en",
  "total": 205,
  "translated": 203,
  "missing": ["content/posts/2026/11/16/index.vi.md"],
  "stale": [
    {
      "source": "content/posts/2026/10/07/index.vi.md",
      "translation": "content/posts/2026/10/07/index.md",
      "since": "f94bac3…"
    }
  ]
}
```

A translation is **stale** when its source's last commit is newer than its own,
or the source has uncommitted changes while the translation does not. `since` is
the translation's last commit, so `git diff <since> -- <source>` shows what to
mirror.

### `translation-check <index.vi.md> [--lang en]`

Checks that the translation keeps the source's structure and prints
`{ source, translation, newsletter, ok, problems }`; exit 2 when `problems` is
not empty. It requires:

- the same frontmatter keys, with identical values except `title`,
  `description` and `summary`;
- the same link and image targets, ignoring in-page anchors, treating `/<lang>/…`
  as `/…` and bundle-relative paths as `/<bundle path>/…`;
- the same number of fenced code blocks;
- for newsletters, every `## [Title](url)` heading and `![label](url)` line
  byte-identical and in the same order (struck entries are covered by the link
  check).

## Tests

```bash
npm test                    # deterministic tier, offline, ~2s
NEWSLETTER_NET=1 npm test   # adds the live-upstream tier
```

Golden outputs under `scripts/newsletter/__fixtures__/golden/` were captured from
the previous Go implementation, so they pin the engine's original behavior.

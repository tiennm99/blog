# Project instructions

Instructions for AI coding agents working with this Hugo blog. This file is `CLAUDE.md`, and `AGENTS.md` is a symlink to it, so Claude Code and any agent that reads `AGENTS.md` load the same text. Edit `CLAUDE.md` only.

## Project Info

- **Type**: Hugo static site with Vietnamese tech content
- **Theme**: nocturne, its own repo [`tiennm99/nocturne`](https://github.com/tiennm99/nocturne), imported as a Hugo Module pinned in `go.mod` (needs Go). Make theme changes and CHANGELOG entries in that repo, then bump the blog with `hugo mod get -u github.com/tiennm99/nocturne`; preview unpushed theme edits with `HUGO_MODULE_REPLACEMENTS="github.com/tiennm99/nocturne -> ../../nocturne" hugo server` (the path resolves from `themes/`, so `../../nocturne` is the clone next to this repo)
- **Post content language**: Vietnamese (with common English tech words)
- **Site languages**: English (default, at `/`), Vietnamese (`/vi/`), Simplified Chinese (`/zh/`), Japanese (`/ja/`) and Korean (`/ko/`), set in `config/_default/languages.yml`; the theme ships English and Vietnamese UI strings, and `i18n/` adds the other three. Posts are still written in Vietnamese first: the source is `index.vi.md`, its English translation is the sibling `index.md` (the default language, no suffix), and the others are `index.zh.md`, `index.ja.md` and `index.ko.md`. English is kept in sync with every post change. Released newsletters have every site language; other posts are translated into Chinese, Japanese and Korean only on request, and any translation that exists is kept in sync. "Translate to other languages" means every language in `languages.yml` except Vietnamese
- **Author names**: Use `miti99` in site copy and `MiTi` when referring to the author in posts. The author's real name belongs on the About page only.
- **User communication**: English by default; use another language only when the user explicitly requests it
- **Timezone**: Asia/Ho_Chi_Minh (UTC+7)

Vietnamese language requirements apply only to prose written into Hugo posts, including summaries. Preserve article titles and image labels in their original source language, wording, capitalization, and punctuation; translate them only when the user explicitly asks. Keep questions, status updates, reports, and final responses in English unless the user asks for another language. YouTube video titles in Bonus → Videos are the deliberate exception: they are localized into Vietnamese, keeping proper nouns and product names (see `mt-add-video`).

## Directory Structure

```
content/posts/
└── YYYY/
    └── MM/
        └── DD/
            ├── index.vi.md   ← Vietnamese source, served under /vi/
            ├── index.md      ← English translation (default language, served at /)
            └── index.<lang>.md ← zh, ja, ko translations, when the post has them
```

Start a regular post with `hugo new content posts/YYYY/MM/DD`, which copies `archetypes/posts/` into a new bundle with `index.vi.md` only; write `index.md` with `mt-translate-post`. The archetype sets `draft: true`: publish by deleting the `draft` line, not by writing `draft: false`. Its `date` is today's, so a backfilled post sets `date` by hand. Newsletters keep their own template (`docs/newsletter/post-mechanics.md` §3).

## Starting Local Development Server

```bash
hugo server -D
```

The site will be available at `http://localhost:1313`

Search uses a Pagefind index that `hugo server` does not build. To test search, run `hugo && npx pagefind --site public --serve` (CI runs `npx pagefind --site public` after `hugo`).

**Options:**
- `-D` or `--buildDrafts`: Include draft content
- `-F` or `--buildFuture`: Include future-dated content
- `--disableFastRender`: Full re-render on all changes

---

## Shared Engine

The portable newsletter engine lives in **`scripts/newsletter/`** (Node ESM, one
module per subcommand) and is invoked from the repo root:

```bash
node scripts/newsletter <command> [args]
```

The ten subcommands, their arguments, output shapes and exit codes are
documented once in **[docs/newsletter/engine-commands.md](docs/newsletter/engine-commands.md)**.

The engine has npm dependencies, so a fresh clone needs `npm ci` from the repo
root once; Substack image lookup and local defuddle extraction depend on it
(details in engine-commands.md).

The engine is shared by every tool — no tool-specific copies.

---

## Newsletter Workflow Routing

The newsletter workflow adds URLs (articles, YouTube videos, images) to the target newsletter post — the post the user names, else the open draft newsletter, else today's post (post-mechanics §1) — and manages tags. It runs through these skills:

- `mt-add-url` — meta dispatcher: classifies each URL, auto-invokes the right handler. **Default entry for adding URLs.**
- `mt-gmail-newsletter` — builds newsletters from unread emails of whitelisted senders (`sender-whitelist.md` in the skill), oldest first: every good engineering article, at most 10 per post, fewer than 5 kept as a draft. Continues the open draft or today's post by default, or fills day by day from a start date. Stops for the user's yes before commit and push, marks finished emails read only after the push, and suggests new senders for the whitelist, except those in `sender-blacklist.md`
- `mt-add-article` — article/blog URL → newsletter main content
- `mt-add-video` — YouTube link → Bonus → Videos
- `mt-add-image` — image → Bonus → Images (labels Substack images via source-post lookup)
- `mt-add-tags` — add/update tags in post frontmatter
- `mt-finalize` — finish a post before commit: runs `mt-add-tags`, then stamps a provenance note naming the tool and model that created the post, and creates or syncs the translations (every site language for newsletters)
- `mt-rewrite-newsletter` — rewrite existing newsletter summaries with a newer model, keeping handwritten lines and stamping a rewrite note
- `mt-translate-post` — create or sync a post's English `index.md` from its Vietnamese `index.vi.md`; also lists untranslated and stale posts. The `mt-add-*` handlers and `mt-rewrite-newsletter` call it, so newsletters stay bilingual as they grow. With `--lang zh|ja|ko` it translates into the other site languages
- `mt-translate-post-zh`, `mt-translate-post-ja`, `mt-translate-post-ko` — the Chinese, Japanese and Korean fixed forms and style that `mt-translate-post` follows for those languages
- `mt-fetch-url` — fallback web fetch chain (local defuddle, the defuddle.md proxy, a reader proxy, then a local headless browser via agent-browser); use only when built-in WebFetch is blocked

`mt-add-url` dispatches `article` / `youtube` / `image`; other types (direct video files, documents, unknown) prompt the user to add or extend a handler.

Skills live in `.claude/skills/<name>/SKILL.md`, and `.agents/skills` is a symlink to `.claude/skills`, so every skill exists once and needs no extra step to reach other agents. Agents pick a skill when the request matches its description, or the user invokes it by name. Layout: [docs/multi-tool-usage.md](docs/multi-tool-usage.md).

Skills name Claude Code tools; other tools map them as follows. `WebFetch` → the tool's web fetch, or `curl -sL`. `AskUserQuestion` → the tool's question prompt, or a numbered list in chat, then wait. Skill tool → open and follow `.agents/skills/<name>/SKILL.md`. `Edit` → an anchored edit, never a whole-file rewrite. `<scratchpad>` → `temp/`. Subagents → the tool's own subagents within the limits the skill gives, or process posts sequentially.

---

## Git Workflow Rules

**Before any git commit**, run the `mt-add-tags` pre-commit check on every staged or new `content/posts/YYYY/MM/DD/index.vi.md` (the skill defines what counts as minimal tags, and skips drafts), then run `node scripts/newsletter translation-status` for English and again with `--lang zh`, `--lang ja` and `--lang ko`, and use `mt-translate-post` to sync every translation the changed posts have. Commit each `index.vi.md` together with its translations.

Stage only the post files you changed, because unrelated local edits may be present; never `git add -A`. Commit as `docs(newsletter): add newsletter N`. A daily bot commit (`chore(projects): refresh projects list`, from `.github/workflows/update-projects.yml`) often lands on main first, so push with `git pull --rebase --autostash && git push`.

# blog

Source of [miti99.com](https://miti99.com) — personal blog (VN/EN) built with [Hugo](https://gohugo.io) and the [nocturne](https://github.com/tiennm99/nocturne) theme, imported as a Hugo Module.

## Quick start

Needs Hugo 0.158 or newer (extended), [Go](https://go.dev/doc/install) for the theme module, and Node.js 24.

```bash
npm ci
hugo server -D
```

Site available at `http://localhost:1313`. Search runs on a [Pagefind](https://pagefind.app) index, which `hugo server` does not build. To try search locally, build the site and index it:

```bash
hugo && npx pagefind --site public --serve
```

## Content structure

Posts live under `content/posts/YYYY/MM/DD/`. Each post is a Hugo leaf bundle: the Vietnamese source `index.vi.md`, its English translation `index.md` (English is the default language, served at `/`; Vietnamese is under `/vi/`), optional Chinese, Japanese and Korean translations `index.zh.md`, `index.ja.md` and `index.ko.md` (under `/zh/`, `/ja/`, `/ko/`), and images and assets in the same directory. A post's "Updated" date comes only from a `lastmod` field in its front matter; without one it equals the publish date. That holds because `enableGitInfo` is off: turning it on would let git commit dates drive "Updated".

```
content/
  posts/
    2024/
      03/
        15/
          index.vi.md  ← post content (Vietnamese source)
          index.md     ← English translation
          cover.jpg    ← optional cover image
  about/, projects/, … ← standalone pages, one bundle each at the content root
```

## Theme customization

Site config lives in `config/_default/` (Hugo config directory split):

- `params.yml` — nocturne options: footer, license, comments (Giscus), search, prev/next navigation
- `hugo.yml`, `markup.yml` — site and Markdown settings
- `data/profile.yaml`, `data/projects.yaml` — homepage profile and featured projects, with each language's copy (`vi:`, `zh:`, `ja:`, `ko:` blocks) selected by `layouts/_partials/compat/data.html`
- `i18n/` — UI strings for Chinese, Japanese and Korean; the theme ships English and Vietnamese.
- Markdown for agents — every post and standalone page is also published as `index.md` beside its HTML (`/posts/YYYY/MM/DD/index.md`), and `/llms.txt` and `/posts/<year>.md` index them, in each language. `outputs` in `hugo.yml` turns this on. Newsletter descriptions in those indexes come from the post's `## [title](url)` headings.
- `content/projects/` — project directory in all five site languages. The [refresh workflow](.github/workflows/update-projects.yml) updates the marked tables in each language using the descriptions supplied by GitHub.
- `layouts/` — template overrides; `layouts/_partials/head/custom.html` holds the analytics tags

The theme lives in its own repo, [`tiennm99/nocturne`](https://github.com/tiennm99/nocturne), with its docs and CHANGELOG; make theme changes there. The blog imports it as a Hugo Module (needs [Go](https://go.dev/doc/install)), pinned to a commit in `go.mod`. To pull the latest theme `main`, run `hugo mod get -u github.com/tiennm99/nocturne` and commit `go.mod` and `go.sum`. To try local theme edits against the blog, run `HUGO_MODULE_REPLACEMENTS="github.com/tiennm99/nocturne -> ../../nocturne" hugo server` with the theme cloned next to this repo; Hugo resolves the path from `themes/`, hence `../../`. Posts are served at their content-path URLs (`/posts/YYYY/MM/DD/`).

## Working with AI tools

Instructions live in `CLAUDE.md` and skills in `.claude/skills/`. `AGENTS.md` and `.agents/skills` are symlinks to them, so Claude Code and any agent that reads `AGENTS.md` and `.agents/` work out of the box. They share one engine (`scripts/newsletter/`, Node — run `npm ci` once, then `node scripts/newsletter <command>`; see [docs/newsletter/engine-commands.md](docs/newsletter/engine-commands.md)). Layout and adding a skill: [docs/multi-tool-usage.md](docs/multi-tool-usage.md).

## License

Apache-2.0 — see [LICENSE](LICENSE).

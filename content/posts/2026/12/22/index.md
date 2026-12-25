---
title: "Newsletter #161"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "JavaScript", "Git", "Security", "Software Engineering"]
categories: ["Newsletter"]
---

*Enjoy Newsletter #161.*

## [Zig 0.17.0 Release Notes](https://ziglang.org/download/0.17.0/release-notes.html)

Zig 0.17.0 is the result of five months of development with 925 commits from 206 contributors and 329 closed bug reports. The biggest highlight is a completely redesigned build system: the configuration process and the execution process have been split into two separate executables, speeding up `zig build` because the execution binary only needs to be compiled once after installing Zig. The cache system switches to a binary format, reducing file sizes by about 25% and speeding up cache hits by 5% to 10%, while introducing the concept of configure cache poisoning and a new Build Server Protocol via the `--listen=-` flag for IDEs and ZLS.

At the compiler and linker level, the new ELF linker has been significantly upgraded to support stable incremental compilation for most projects targeting `x86_64-linux` with `-fincremental --watch`. The WebAssembly backend now passes 100% of behavior tests compared to LLVM, while the bundled toolchain upgrades to LLVM 22.1.8, glibc 2.44, Linux 7.2 headers, and macOS 27.0 headers. On the language side, Zig moves closer to 1.0 as the formal grammar now matches the parser completely, `@bitCast` semantics change to become endian-independent, `@cImport` is removed, and C translation moves to an external package.

## [Gitea 28.0.0 is released](https://blog.gitea.com/release-of-28.0.0/)

Gitea officially released version 28.0.0, dropping the familiar `1.` prefix instead of numbering it 1.28.0. This is a particularly important security update that patches a series of CVEs, including a case-insensitive SSH public key lookup bug that allowed account impersonation, stored XSS in the container registry, bypassing workflow approval gates from external forks, and multiple SSRF vulnerabilities via DNS. To block unauthorized connections to internal networks, all Git network operations now pass through an internal proxy with stricter egress policies. This release also requires Git 2.25.0 or newer, disables self-registration by default, and deletes Actions run history after 400 days.

On the feature side, administrators gain audit logging with filtering and JSONL export, user impersonation to reproduce permission issues, dedicated bot accounts for automation, and shared Redis configuration. Real-time notifications move from server-sent events to WebSockets at `/-/ws`. For development workflows, Gitea 28.0.0 adds repository-scoped HTTPS deploy tokens, file search and extension filters in the diff view, branch protection rules requiring `CODEOWNERS` approval, an Actions build queue view, and in-browser previews for build artifacts.

## [Friendship ended with Deno, now Node is my best friend.](https://dbushell.com/2026/10/03/deno-to-node/)

Author David Bushell shares his journey returning to Node.js after years of using Deno. While working on a SvelteKit project for a client, he was surprised by how far modern Node.js has come: full support for new ECMAScript syntax, modernized APIs replacing older ones, and no longer having to deal with `require()`. To set up a safer environment, he chose Fast Node Manager over NVM for version management, paired with PNPM instead of NPM to block automatic post-install scripts. He also configured a one-day minimum release age and a no-downgrade trust policy in `pnpm-workspace.yaml` to reduce the risk of malware from newly published packages.

Node.js 26.10.0 now runs TypeScript directly without complex configuration, though it still refuses to strip types inside `node_modules` to discourage publishing raw TypeScript packages to NPM, requiring him to use a bundler like Tsdown. When migrating his personal static site generator from Deno to Node.js, the effort was smaller than expected: replacing the filesystem API with `node:fs`, swapping `@std/path` for `node:path`, and using Hono's adapter for `node:http` resulted in 15% faster builds. Finally, the author explains that leaving Deno stemmed from the parent company's declining direction alongside practical frustrations such as broken ZSH integration, aggressive JSR rate limits, and bugs handling concurrent HTTP requests.

## [Ørsted builds compliance into automation, speeds firewall changes](https://www.networkworld.com/article/4229048/orsted-builds-compliance-into-automation-speeds-firewall-changes.html)

Danish energy company Ørsted built its automated firewall management system not primarily to speed up deployment, but to ensure consistency and strict audit compliance. When IT security consultant João Soares took on the problem nearly five years ago, network data was scattered across multiple systems lacking APIs and even Excel spreadsheets, forcing engineers to copy data manually. The old ServiceNow firewall request workflow bounced across multiple teams and the change advisory board, frequently returning for data fixes and stretching across days or weeks.

Ørsted chose the open-source platform Nautobot as its central data foundation for its granular permissions and support for custom validators. The engineering team modeled network zones and their security policies inside Nautobot, while partnering with the security organization to classify low-risk traffic flows. Roughly 60% to 70% of requests fall into this low-risk category and only need peer review to deploy automatically in about 10 minutes, while complex requests still go through the change advisory board. Every firewall rule carries audit logs tracing back to the requester, freeing engineers from repetitive maintenance. Ørsted's biggest takeaway is that successful automation requires a solid data foundation, alignment across teams, and operating the platform like a real product.

## [Releasing AI-generated software](https://blog.ploeh.dk/2026/10/12/releasing-ai-generated-software/)

Sparked by Robert C. Martin's controversial tweet about no longer reading code written by AI agents and instead surrounding them with strict tests and constraints, Mark Seemann examines the implications for software engineering and legal liability. First, he acknowledges that humans reading and reviewing code has never guaranteed bug-free software; even test-driven development routinely misses cases programmers fail to think of. Viewed through the scientific lens of rapid feedback on falsifiable hypotheses, a fully LLM-driven software engineering process does not need to be perfect — it only needs to produce fewer defects than a human-centered one.

However, fewer defects does not mean zero defects. Minor bugs like misaligned UI elements or wrong text languages can be fixed with an apology, but serious failures costing hundreds of millions of dollars or endangering lives inevitably bring legal consequences. The author cites Dieselgate, where individual engineers were prosecuted, and draws a parallel with the Danish traffic authority's June 2026 approval of Tesla's self-driving system under the condition that the driver remains criminally liable for accidents. The better automated systems perform, the more complacent humans become. Because legislation always lags behind technology and courts cannot send an AI to prison, the person signing off on AI-generated software still bears legal responsibility.

## [When you just need to build a tiny desktop app: TinyJS](https://www.theregister.com/devops/2026/10/12/when-you-just-need-to-build-a-tiny-desktop-app-tinyjs/5302502)

Amid a wave of increasingly bloated, memory-hungry desktop applications, software engineer Tarwin Stroh-Spijer created TinyJS — a lightweight JavaScript runtime for building desktop apps of around 6 MB or less on macOS, Linux, and Windows. Rather than bundling an entire Chromium browser engine into every app like Electron, where even basic programs weigh 150 MB, TinyJS leverages each operating system's built-in webview: WebKit on macOS, WebView2 on Windows, and WebKitGTK on Linux. This approach trades minor visual differences across platforms for compact sizes, fast startup, and lower power consumption.

At the core of TinyJS is the ultra-compact txiki.js runtime with a 5.6 MB starter package and a ~1 MB launcher. For data transfer, TinyJS uses native OS interprocess communication instead of bundling an internal HTTP server, reducing security risks. Compared to Tauri, which also produces small ~10 MB apps but requires learning Rust and assembling separate plugins, TinyJS lets developers write purely in JavaScript, HTML, and CSS without compiling or installing Node.js, while still supporting React, Vue, and Svelte. The author also built a sample app shelf with 25 free tools, including a 3.8 MB world clock (using ~15.5 MB of RAM), a 3.7 MB clipboard history tool, a 4.1 MB SQLite browser, and a 7.4 MB Winamp clone.

## [A 402 is a bill: what an x402 gate owes a client when things fail](https://dev.to/polycratia/a-402-is-a-bill-what-an-x402-gate-owes-a-client-when-things-fail-58m)

While building an HTTP 402 payment gate for the x402 protocol in Go (`paygate402`), the author argues that the hardest part is not the happy path, but handling failures with financial clarity. On a paid request, a 402 status code acts as a bill demanding payment from the client. If the server mistakenly returns 402 when its payment verification service is unreachable, an automated client will misinterpret it and sign a second payment just because of the server's own outage. Therefore, network failures reaching the facilitator must return 502 to signal a server fault, reserving 402 strictly for payments that were actually checked and declined.

On the handler side, the core rule is never charging for work that was not successfully delivered. The author buffers the entire handler response in memory before settling payment: if the handler returns a non-2xx status such as 404, 500, or 503, the error is sent immediately with no charge; otherwise, the response is flushed only after settlement succeeds. While this trades away streaming for large downloads, it fits priced APIs well. To prevent double-charging if settlement times out, the replay key is recorded right after verification even though the client must sign a fresh payment after an outage; similarly, free-tier allowances are refunded when a handler fails.

## [Inside TypeScript 7: How the Compiler Finds Types You Never Wrote](https://dev.to/puffball1567/typescript-7-type-inference-how-the-compiler-finds-types-you-never-wrote-p3f)

This article walks through the Go source code of TypeScript 7's compiler to explain how the type checker infers a function's return type when no annotations are written. Using a simple `getUser()` function returning `{ name: "Alice", age: 20 }`, the author separates four core concepts: the AST describing syntax structure, the Symbol linking a name to its declaration in scope, the Type, and the Signature storing parameters alongside `resolvedReturnType`. This separation lets the compiler identify which function is being called before computing its return type, while allocating Signatures efficiently via `core.Arena`.

When the return type is needed, `getReturnTypeOfSignature` combines lazy computation with memoization: it checks the cache first, and if empty, looks for an explicit annotation or inspects the body to collect `return` expressions. For objects with mutable properties, the compiler applies literal widening so `"Alice"` becomes `string` and `20` becomes `number`, unless `as const` is used to preserve literal types and readonly status; multiple distinct return statements are combined into a union type. The article also distinguishes a variable's declared type from its type at a specific reference via control flow analysis across reassignments, and notes that detecting edited files belongs to the incremental builder rather than internal caches.

## [When copy-paste goes wrong: Bugs in structurally isomorphic Go code](https://pvs-studio.com/en/blog/posts/go/1419/)

Copy-pasting code and forgetting to rename a variable is one of the easiest bugs to miss in manual reviews because the blocks look nearly identical. This article introduces diagnostic rule V8033 in PVS-Studio 8.00's new Go static analyzer, which catches such errors without resource-heavy AI models. Instead, the tool uses a heuristic algorithm based on simplified ASTs: it splits statements or statement groups separated by blank lines within a function, strips variable names and semantic details to keep only the structural skeleton, and groups structurally identical fragments to compare them in pairs.

When comparing two adjacent fragments with matching structure, the analyzer separates shared variables from fragment-specific ones. If a shared variable appears less often in the second fragment yet remains in the same relative position as in the first, the tool searches for a suitable replacement candidate in the second fragment and runs multiple filtering checks to suppress false positives — work that PVS-Studio notes accounts for 95% of developing a diagnostic rule. To demonstrate its effectiveness, the article showcases seven real bugs recently found in major open-source Go projects including Yao Agents, CDS, BFE, ByteDance's Hertz, Nuclei, LakeFS, and HashiCorp Vault, ranging from assigning `option.Width` instead of `option.Height` and closing iterator `it` instead of `itr` to printing the wrong threshold variable in a healthcheck report.

## [How to Achieve Pruning When Querying by Non-Partitioned Columns in PostgreSQL](https://hakibenita.com/postgresql-partition-pruning)

Ordinarily, partition pruning in PostgreSQL only works when queries filter by the partition key, making the choice of key a difficult compromise. For example, in an `event` table partitioned annually by `timestamp`, queries filtering by `session_id` force the database to scan every partition even with local indexes, because PostgreSQL still lacks global indexes as of version 19. However, Haki Benita points out that when data follows predictable patterns — an append-only table, monotonically increasing `session_id` values over time, and short-lived sessions — `session_id` correlates strongly with `timestamp`, forming distinct value ranges per partition.

Because the query optimizer cannot blindly trust statistics that may be inaccurate, the way to give PostgreSQL a hard guarantee is adding `CHECK` constraints on each partition alongside `constraint_exclusion`, which is enabled by default for partitioned tables. Once valid `session_id` ranges are declared on the 2025 and 2026 partitions, PostgreSQL immediately skips irrelevant partitions even without filtering on `timestamp`. To handle real-world outliers that break a single range (such as a late-2025 session emitting events in early 2026), the author draws inspiration from `multi-minmax` BRIN indexes to split the `CHECK` constraint into multiple smaller ranges joined by `OR`, and shows a gaps-and-islands SQL query to auto-generate the constraint statements.

### Bonus

**Videos:**
[How Go Maps Work Internally: Swiss Tables](https://www.youtube.com/watch?v=TdtNViWk45I)
> A visual walkthrough of how Go 1.24 maps switched to Swiss Tables with a directory, table, and group layout, control bytes paired with SIMD instructions, and triangular probing. The author also benchmarks it against the old overflow-bucket design and previews the `mapsplitgroup` improvement coming in Go 1.27.

[Escape Analysis in Go: Stack or Heap?](https://www.youtube.com/watch?v=BanG_wLnSfE)
> This video explains how escape analysis helps the Go compiler decide whether to allocate variables on a goroutine's stack or on the heap, and how to inspect decisions with `-gcflags=-m`. It covers the safety rules, common limits such as interfaces, `fmt.Println`, dynamically sized slices, and Go 1.27 improvements.

[Panel with the Go Team | GopherCon EU 2026](https://www.youtube.com/watch?v=IUpMUXmF1ug)
> A live Q&A panel at GopherCon Europe 2026 in Berlin featuring Jonathan Amsterdam (Go Team at Google) and Roland Shoemaker (Go Security Team Lead), moderated by Bill Kennedy. The panelists answer community questions covering the standard library, developer tooling, security, and the future direction of Go.

---

-- *Created by Antigravity (Gemini 4 Neon) on 25/12/2026* --

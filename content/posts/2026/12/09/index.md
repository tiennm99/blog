---
title: "Newsletter #141"
date: 2026-12-09
tags: ["AI-Assisted", "Go", "Distributed Systems", "AI Agents", "Security", "CI/CD", "LLM"]
categories: ["Newsletter"]
---

*Enjoy Newsletter #141.*

## [Platform-independent SIMD in Go](https://go.dev/blog/simd-experiment)

Go 1.26 and 1.27 add experimental APIs for SIMD (Single Instruction Multiple Data) — a CPU feature that processes multiple data elements in a single instruction, speeding up cryptography, data processing, and AI. Previously, Go developers who wanted SIMD had to write assembly, leaving a lot of CPU capacity unused. Following the architecture-dependent `archsimd` package for amd64, arm64, and wasm, Go 1.27 introduces a fully portable `simd` package (enabled via `GOEXPERIMENT=simd`), inspired by C++'s Highway so code can be written once, achieve near-assembly performance on supported hardware, and fall back to emulation on other platforms.

The biggest challenge of cross-platform SIMD is the deep divergence across architectures: vector widths can be fixed (128–512 bits) or variable at runtime (SVE on arm64, RVV on riscv64), while masking mechanisms and supported instructions also differ. The `simd` package hides these differences by removing fixed sizes from the type system — using plural types like `simd.Float32s` or `simd.Uint8s` — and exposing the common intersection of operations with efficient emulation where needed. Some operations like `ReduceSum` will arrive in a later release. When CPU-specific instructions are truly needed, developers can transition to and from `archsimd` using `ToArch()` and `<Type>FromArch`, and the compiler specializes the code to eliminate type-conversion overhead.

## [Worker Backpressure (Part 1)](https://www.canva.dev/blog/engineering/worker-backpressure-part-1-how-we-taught-our-queue-workers-to-slow-down/)

At Canva, many heavy tasks such as image processing, sending emails, and exporting designs are pushed onto asynchronous queues for background workers to consume continuously. This greedy design minimizes latency when systems are healthy, but becomes a disaster when a downstream dependency or database degrades: workers keep pulling messages at full speed, piling more load onto the struggling dependency, wasting resources, and flooding the Dead Letter Queue (DLQ) with thousands of failed messages that on-call engineers must handle manually. Older mitigations like fixed rate limits, circuit breakers, or per-message retry backoff lack smooth regulation based on real-time health.

Canva solved this with **Worker Backpressure**, built directly into its shared queue library. It is a local feedback loop with three parts: recording success or failure signals after each message, a controller that maintains a backoff factor from `0.0` to `1.0` against an acceptable failure-rate set point (5% by default), and a permit mechanism limiting concurrent message processing before each poll. All computation runs locally with no external coordinator. Across two real production incidents — a 4-hour cloud outage and 32.5 hours of sustained quota overload — the mechanism automatically slowed down and sped back up, keeping DLQ growth to just 1 and 22 messages (instead of an estimated ~16,000) without paging on-call engineers.

## [How Notion handles concurrent editing with CRDTs](https://www.notion.com/blog/how-notion-handles-concurrent-editing-with-crdts)

Before 2025, even though Notion pages were split into independent blocks, concurrent edits to the same block still used "Last Write Wins," overwriting earlier changes — a risk that grew with Offline Mode. Notion redesigned its text editing model around a CRDT (Conflict-free Replicated Data Type) based on a Replicated Growable Array (RGA) tree. Each contiguous run of characters gets a unique ID combining a session ID and Lamport clock, deletions leave tombstones as anchors for concurrent edits, and rich-text formatting like bold or links uses the Peritext algorithm with start and end anchors distinguishing whether formatting extends as new text is typed.

The trickiest challenge was splitting blocks when one user presses Enter mid-paragraph at the same time another appends to the end of the original block. The team introduced text slices, text slice trees, and text instances to track text segments even after they split and move into new blocks. If a block is split dozens of times, the server would otherwise have to fetch all related blocks to locate the target segment. To avoid that, each text slice gets a binary prefix search label (`L`/`R`, stored with a fivefold more compact encoding) in the mapping table so queries fetch only the target blocks. The system launched in production in July 2025, processing millions of CRDT operations per minute to power Offline Mode and AI collaboration.

## [SAML: A fractal of bad design](https://blog.trailofbits.com/2026/09/21/saml-a-fractal-of-bad-design/)

Matt Schwager from Trail of Bits explains why the SAML authentication protocol — the foundation that birthed the single sign-on (SSO) industry over the past 25 years — should be retired in favor of OpenID Connect (OIDC). SAML emerged from merging four XML protocols in an up-front "kitchen-sink" design, leaving most real-world implementations using only about 10% of the specification while carrying the risk of the remaining 90%. XML itself brings classic vulnerability classes like XXE and entity expansion, and because many libraries wrap the complex `libxmlsec`, XML signature wrapping (XSW) attacks have persisted for more than a decade.

The article highlights five core flaws in SAML: its reliance on XML, which is far more complex than JSON; XML canonicalization (C14N), which breeds parser differentials behind many recent SSO authentication bypasses; enveloped signatures embedded inside the signed payload instead of detached like JWT; kitchen-sink design violating the principle of only building what is needed; and ossification that failed to adapt to HTTPS, mobile apps, SPAs, and zero-trust architectures. By contrast, OIDC evolved incrementally through focused standards like PKCE and DPoP and relies on direct backchannel communication between identity providers and services. The author recommends that new service providers support only OIDC, while legacy systems plan a gradual migration.

## [Agentic coding is straining CI. Here’s how we scaled test impact analysis at Anthropic](https://claude.com/resources/articles/agentic-coding-is-straining-ci-heres-how-we-scaled-test-impact-analysis-at-anthropic)

As Anthropic engineers shipped 8x as much code (80% written by Claude) and test counts grew 10x, total CI jobs surged 25x in six months. Once coding and PR review stopped being the bottleneck, CI infrastructure felt the strain — specifically the test impact analysis service that selects which tests to run on each PR. The service pairs a listener recording CI outcomes with a selector reading that history; because it originally ran as a single stateful in-memory process, just 20 minutes of listener lag left tens of thousands of results unapplied, causing regressions or flaky tests to create widespread bottlenecks.

The team tried three stopgap patches: doubling CPU cores (lasting 70 days), sharding state per package (lasting 29 days), and daily restarts when memory filled up (lasting less than a day). Ultimately, they redesigned the service in three weeks by moving state out of the process into an in-memory data store acting as an event journal. Listener workers became stateless and horizontally scalable, while a small consumer periodically rolls the journal up into per-test history for fast selector lookups. The takeaway for teams adopting AI is to design early for 10–25x load within two quarters, avoid stateful singletons, and instrument well so both humans and agents can optimize quickly.

## [The Code Nobody Reads](https://addyo.substack.com/p/the-code-nobody-reads)

Addy Osmani revisits his advice from two years ago — "carefully review every line of AI-generated code" — and argues it is no longer practical as code volume multiplies. However, stopping line-by-line reading does not mean abandoning review: every change still needs a human accountable for shipping it. The danger lies in organizations that drop code reading without building verification to replace it, pushing engineers into a "moral crumple zone" where they sign off on changes they had no time to understand and take the blame when incidents happen.

According to the author, the pace of this transition depends on two costs: the cost of verifying unread code and the cost of undoing failures that slip into production. Because AI output is non-deterministic, trust must come from independent checks such as human-written specs, test suites separate from the code-generating model, gradual rollouts, and fast rollbacks. The effective model uses AI agents for a first-pass bug review while humans focus on sensitive, high-blast-radius areas, approving only what they can explain and justify as safe. Managers should match authority to accountability, measure shipping quality instead of lines of code, deliberately mentor junior engineers, and keep changes human-sized to evaluate.

## [S3 Is the Future, S3 Is the Past](https://btrblocks.com/blog/s3_is_the_future_and_the_past/)

Amazon S3 and similar object stores have become the default foundation of cloud data architecture — from Iceberg/Parquet data lakes and WarpStream queues to Turbopuffer vector storage — thanks to near-infinite capacity, high durability, and low cost that let compute stay mostly stateless. Yet the article points out an irony: S3-centric architecture is becoming the industry standard just as the hardware assumptions from 20 years ago that shaped it are going obsolete. At its core, S3 is still a million mechanical hard disks behind an HTTP API, with tens of milliseconds of latency and low single-stream bandwidth.

Those physical disk limits impose a heavy "architectural tax" on every S3-based system: caching layers to hide latency, batching small writes into large objects to amortize request overhead, separate metadata stores like DynamoDB or FoundationDB for random lookups, and rewriting entire objects instead of updating in place. Meanwhile, the price gap between SSDs and disks has narrowed to roughly 3x; SSDs deliver around 100-microsecond latency with millions of IOPS alongside 100+ Gbit datacenter networks. Amazon's S3 Express One Zone remains limited to a single availability zone with multi-millisecond latency and high pricing, so it cannot replace standard S3. The author argues the barrier is now commercial inertia rather than technology, urging the engineering community to build disaggregated SSD-based storage primitives itself.

## [Data is the application](https://ma.ttias.be/data-is-the-application/)

Mattias Geniar shares a key realization from coding with AI agents: nearly every part of an application now has an ultra-cheap undo button. A clunky layout, wrong translation, awkward flow, or misguided feature can be fixed and redeployed in minutes — even from a phone. Using Jeff Bezos's framework, agentic coding has turned most development decisions into reversible "two-way doors." The biggest risk comes from that very speed: walking through a "one-way door" at two-way-door velocity.

The data layer is that one-way door. Anything touching table schemas, data migrations, or deciding what to store and in what format cannot be undone by simply pushing a new deploy. Soft deletes, a migration's `down()` method, or last night's backup only restore code or older snapshots rather than recovering lost user data; even Event Sourcing only moves the one-way door to the event log while complicating privacy deletions. If you lose your entire UI, servers, or infrastructure, AI can help rebuild them quickly, but lose user data and your app is just an empty shell. That is why the author iterates at full speed on UI, yet always sits down at a desk and thinks slowly whenever touching data.

## [Stop burning tokens on code review](https://swizec.com/blog/stop-burning-tokens-on-code-review)

With nearly 2,900 PRs per quarter, Swizec Teller's team quickly hit code-review overload and turned to AI tools for relief. They enabled Cursor's BugBot at around $1,000 per week, but it mostly flagged minor edge cases, missed the team's architectural conventions, and left reviewers having to review the bot's comments too. When the team built custom Claude code-review skills and ran them in GitHub Actions, it was even worse: the verbose noise was overwhelming and burned $1,000 in a single day before they pulled the plug.

The surprising sweet spot turned out to be an old technology: **custom linters**. Using AI to turn existing convention docs like `DESIGN.md` directly into lint rules, the team rapidly built checks tailored to their exact habits: banning hardcoded colors, enforcing structured logs, preventing swallowed errors, checking import direction between service and presentation layers, requiring clear test names, and even using Vale to strip AI-style fluff from comments and docs. Unlike AI bots that take 10–30 minutes and give inconsistent feedback, custom linters finish in tens of seconds, highlight issues right inside the editor, and block violations at pre-commit so both humans and agents fix them before pushing to GitHub.

## [Why your local LLM feels dumber than it is](https://forum.level1techs.com/t/why-your-local-llm-feels-dumber-than-it-is/253917)

Many people have downloaded an open-weight LLM to run locally only to find it feels noticeably "dumber" than the lab's hosted version despite using the same weights. The author ran rigorous benchmarks on Qwen3.6-27B over a ~100,000-token context from a real workstream full of tool calls — absent from any public benchmark — to trace the causes of top-1 token flips, where small shifts in next-token probabilities send the model down the wrong path.

Even with identical BF16 weights, GPU, and vLLM software, simply switching the attention backend between Triton, FlashAttention 2, and FlashInfer produced deterministic numerical differences large enough to make the model target the wrong Cisco router interface and cascade into bad tool calls. KV-cache quantization hurt even more at long contexts, with INT4 failing completely without recovery. Comparing five weight quantizations showed INT8 (W8A16) preserved the highest fidelity, beating even the official FP8 build, while NVFP4 and AWQ INT4 broke tool-call syntax — with NVFP4 hitting ~50% token flips by 88,000 tokens. Even tensor parallelism settings (TP1, TP2, TP4) diverged due to NCCL paths. Local LLM quality depends deeply on the full hardware, kernel, and quantization stack, so teams should test on real long-context workloads rather than trusting surface-level metrics.

### Bonus

**Images:**
![Top 9 Places to Use Jev](https://substackcdn.com/image/fetch/$s_!HL1C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9845db07-115f-4cd6-aaaa-76b90bc9ec7d_1280x1546.jpeg)
![LLM, RAG, AI Agent & Agentic AI](https://substackcdn.com/image/fetch/$s_!u_CK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fab087dc9-2995-4014-a440-7106dab4fa8b_2484x3002.png)
![MCP vs Function calling](https://substackcdn.com/image/fetch/$s_!v7j_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F56cc1c6a-9dfe-46c0-8cc3-7b5fd291b591_2484x3002.png)

---

-- *Created by Antigravity (Gemini 4 Neon) on 25/12/2026* --

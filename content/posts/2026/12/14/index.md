---
title: "Newsletter #146"
date: 2026-12-14
tags: ["AI-Assisted", "Go", "Kubernetes", "Performance", "Concurrency", "Security", "Testing"]
categories: ["Newsletter"]
---

*Enjoy Newsletter #146.*

## [Deploy & Scale Containerized Applications](https://master.dev/courses/kubernetes/)

This hands-on Kubernetes course on Master.dev, taught by instructor Erik, helps developers build a core mental model for deploying and operating containerized applications in real-world environments. The curriculum is divided into three phases: local experimentation, building stable declarative configurations for development teams, and moving to a production environment with autoscaling. In the foundational section, learners grasp the continuous reconciliation loop between desired and actual state, spin up a local cluster using Kind inside Docker, and get familiar with pods, deployments, self-healing, services, persistent storage for Postgres, and the Raft consensus algorithm inside etcd.

Moving from manual command-line operations, the course transitions to declarative infrastructure management using YAML files stored in Git, combining labels, selectors, application health checks, ConfigMaps, Secrets, and the Gateway API routing standard. To reach production readiness, the material dives into the CloudNativePG Operator for durable databases, organizing per-environment configurations with Kustomize, autoscaling with the Horizontal Pod Autoscaler, least-privilege RBAC, and GitOps workflows via Argo CD and Sealed Secrets. Finally, the cluster is migrated to Amazon EKS with dynamic EBS CSI storage, AWS ALB load balancing, platform observability, and guidance on cleaning up cloud resources to avoid unintended costs.

## [crypto/x509: mitigation for security concerns with a specific Certificate Authority · Issue #82345 · golang/go · GitHub](https://github.com/golang/go/issues/82345)

Issue #82345 in the official Go repository announces an urgent security mitigation related to a specific Certificate Authority in the standard `crypto/x509` package. The Go development team decided to block trust in a small set of intermediate certificates after discovering serious security concerns surrounding their operation. As a result, the `Verify` validation function automatically filters out any certificate chains containing the listed intermediates, preventing them from being returned to callers in applications.

The incident is tracked as CVE-2026-111943 and handled under the Go project's urgent security track, accompanied by a strong recommendation that teams upgrade immediately to the latest release to keep connections secure. Right after the patch landed on the main branch, automation opened backport requests for both the Go 1.26 and Go 1.27 release branches via corresponding patches. Alongside the technical change revoking trust in `crypto/x509`, the maintainers also added documentation clearly explaining the rationale for this custom distrust mechanism, helping developers understand the context and transparently follow security updates in the Go ecosystem.

## [runtime/pprof: add a process memory profile type (procmem) · Issue #79179 · golang/go · GitHub](https://github.com/golang/go/issues/79179)

Proposal #79179 introduces a new memory profile type in `runtime/pprof` to provide a holistic view of a Go process's memory consumption for incident response and cost optimization. Under the default `GOGC=100` setting, the in-use heap profile (`inuse_space`) typically accounts for less than half of actual memory usage because it omits the dead heap awaiting sweeping, goroutine stacks, runtime internal overhead, and non-Go memory such as the executable, shared libraries, `mmap` regions, and cgo allocations. Previously, engineers had to manually reconcile OS RSS metrics, runtime metrics, and heap profiles.

The new profile (initially named `memory` and under consideration to be renamed `procmem` for Go 1.28) takes a consistent snapshot at the end of the garbage collector's mark phase to break down all Go memory into live heap, dead heap with stack traces, free space, goroutine stacks, and metadata. On operating systems that support reading RSS—such as Linux via `/proc/self/statm` or macOS via `task_info`—the profile adds a non-Go memory branch, separating file-backed shared pages from anonymous memory on Linux. Despite some differences between virtual and physical memory, this approach helps pinpoint RAM growth causes from a single tool, minimizes stop-the-world latency, and can be disabled via an environment variable.

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

This article explains how to leverage SIMD (Single Instruction, Multiple Data) hardware in Go without writing hand-crafted assembly, using two experimental packages: `simd/archsimd` from Go 1.26 and the portable `simd` package from Go 1.27 enabled via `GOEXPERIMENT=simd`. Instead of adding `float32` pairs sequentially, wide 128-, 256-, or 512-bit vector registers split into parallel lanes to perform the same operation in a single CPU instruction following the load, vertical compute, and store cycle. The author illustrates common operations such as broadcasting constants, fused multiply-add (`MulAdd`), comparisons producing masks, conditional blending instead of `if/else`, lane permutes, pairwise horizontal adds, and partial loads for leftover tail elements.

At the compiler level, `simd/archsimd` methods are bodyless intrinsics lowered directly into SSA operations and machine instructions like `VADDPS` on amd64, leaving CPU feature checks to the user to avoid illegal instruction crashes. Conversely, the `simd` package uses a compiler rewrite pass called midway to compile functions into multiple variants for 128-, 256-, and 512-bit widths plus a pure-Go fallback, selecting the right one at startup. In a dot product example over 4096 floats, the SIMD version ran about nine times faster than a plain loop, though the code is harder to read and maintain and should be reserved for hot loops after careful measurement.

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

This post analyzes the nature of spinlocks in Go and why a handmade implementation of just eight lines of atomic code is missing the most essential part: a waiting policy. When a goroutine encounters a held lock, it faces two choices: spin while consuming an entire CPU core to react within nanoseconds, or park so the scheduler wakes it later at a context-switch cost measured in microseconds. Spinning is a bet that the lock hold time is shorter than the wake-up cost, but it carries a hidden precondition that the lock holder is actively running in parallel on another core.

Using Go's G-M-P scheduler model, the author demonstrates that when `GOMAXPROCS=1` or when all Ps are busy and the holder sits in the same P's run queue, spinning directly prevents the holder from unlocking. In a benchmark with a 50-microsecond critical section, the handmade spinlock had a median wait of 161 milliseconds and a maximum over one second—a thousand times slower than `sync.Mutex` because it had to wait for `sysmon` to force preemption after each 10-millisecond time slice. Furthermore, pause instructions like `PAUSE` on amd64 vary widely in latency across CPU generations, while arm64 uses a different mechanism. Because a single lock bit cannot see scheduler or hardware state, developers should rely on `sync.Mutex`, which already incorporates a bounded spinning strategy.

## [ConcurrentML: Improving on Go's concurrency model](https://nikhilism.com/post/2026/golang-racket-concurrency/)

This article compares Go's CSP-based concurrency model with Concurrent ML (CML) through the Racket language, showing how CML overcomes inherent limitations of Go's channels and `select` statement. In Go, channel send and receive operations execute immediately, while their deferred descriptive form exists only inside `select`, preventing developers from encapsulating or composing them into reusable functions. CML's core idea is to elevate a communication operation into a value called an event, decoupled from execution time, allowing it to be assigned to variables, returned from functions, combined into choices via `choice-evt`, and triggered only when passed to `sync`.

The author illustrates this with a print service example using combinators such as `handle-evt` for post-commitment actions, `guard-evt` for setup before waiting, and `nack-guard-evt` for cancellation. Rather than threading `context.Context` through every function layer as in Go, CML builds cancellation notifications into the runtime so the service automatically knows when the caller abandons a request without changing the API. Another major advantage of CML and Racket is that the garbage collector can reclaim permanently blocked threads when no live references remain to the thread or its events, solving goroutine leaks at the root rather than relying solely on leak detection tools as in Go.

## [Cutting objgit’s RAM usage](https://www.tigrisdata.com/blog/objgit-ram/)

As AI agents continuously push and pull code at unpredictable frequencies, Git servers face heavy load and RAM becomes the most expensive resource. The author shares the process of using `pprof` to measure and drastically cut RAM usage in `objgit`, an object-storage Git server written in Go, tested against large repositories like `golang/go` and the Linux kernel. By breaking pushes into distinct phases and capturing memory profiles whenever a new peak occurred, the author discovered that the indexing phase in v1.13.0 retained 279 MiB of live memory due to suboptimal temporary pack storage, causing unbounded RAM growth that even froze a 128 GiB development machine.

Implementing an equivalent of `git index-pack` reduced peak RSS on a test repository push from 617 MiB to 199 MiB and cut push time from 9.5 seconds to 1.2 seconds, bringing `objgit`'s RAM footprint close to roughly twice native `git` on `golang/go`. The author also fixed two other issues: a `>=` instead of `>` typo that broke the Linux kernel's 50-link delta chains, and compacting the in-memory pack index from roughly 390 bytes per object down to a fixed 60-byte sorted table combining a SHA-1 hash with a 40-byte record. This reduced index memory for the Linux kernel's 10 million objects from nearly 4 GB to about 600 MB, paving the way for disk memory-mapping or moving indexes into a database later.

## [Go CPU and Memory Requests and Limits in Kubernetes](https://learnkube.com/go-kubernetes-requests-limits)

This guide explains how to configure Kubernetes CPU and memory requests and limits for Go services through hands-on experiments in Linux containers using cgroup v2. Starting with Go 1.27, the runtime reads container CPU limits by default to compute and periodically update `GOMAXPROCS` without restarting—including during in-place resource resizes—with a floor of two threads on hosts with at least two cores. This behavior depends on the Go version declared in `go.mod` and `GODEBUG` flags, and ignores `requests.cpu`. Experiments show that setting `GOMAXPROCS` far above the CPU limit causes threads to exhaust the 100-millisecond quota quickly, triggering constant throttling, lower throughput, and sharp p99 latency spikes.

On the memory side, Go does not automatically derive `GOMEMLIMIT` from `limits.memory` because this soft limit only covers Go-managed memory, excluding the executable, cgo, direct `mmap`, and Linux kernel page cache. Setting `GOMEMLIMIT` too close to the hard limit or ignoring external memory still allows Linux to terminate the process with `SIGKILL` (OOMKilled exit code 137) even when the heap looks healthy. Tens of thousands of parked goroutines can also consume hundreds of MiB of stack memory invisible to heap profiles. The author recommends an eight-step workflow based on realistic load measurements, setting `GOMEMLIMIT` 5% to 10% below `limits.memory` and validating GC cost, CPU throttling, and latency.

## [Dancing backwards with Go: why TDD is weird](https://bitfieldconsulting.com/posts/dancing-backwards)

Author John Arundel offers a witty and accessible perspective on test-driven development (TDD) in Go through the metaphor of dancing backwards like Ginger Rogers. Instead of writing a function first and testing it afterward, the developer imagines that a slice-checking function `IsSorted` already exists and writes a test first whose name describes the desired behavior as a complete sentence. Next comes writing the bare minimum code needed to compile and watching the test fail, thereby verifying that the test can genuinely catch bugs rather than meaninglessly passing all the time.

The article walks readers through each step of the red-green-refactor cycle using the simplest code to pass tests, grouping similar cases into parallel table-driven tests with `t.Parallel()` and `t.Run`. When edge cases arise—such as a negative first element or a customer bug report of a crash on an empty slice—the author sticks to adding a failing test first before fixing the code to reproduce and lock down the bug permanently. Finally, when a teammate suggests replacing the entire custom loop with a single `slices.IsSorted` call from the standard library, the existing test suite paired with `gotestdox` confirms the refactoring is completely safe in an instant.

## [Desktop apps in Go, with native UI or a web frontend](https://mygo.run/)

MyGo is an MIT-licensed open-source framework for building cross-platform desktop applications in Go without requiring cgo. Its standout feature is the ability to choose or combine two UI models: a native UI written purely in Go and rendered on the GPU via Metal, Direct3D, or Vulkan with no embedded browser, or a web frontend running inside the operating system's built-in webview (WKWebView, WebKitGTK, WebView2). Because no browser is bundled, a basic macOS app has a binary size of around 7 MB, uses roughly 44 MB of memory with native UI or 62 MB with a webview, and consumes virtually zero CPU while idle.

For web frontends, developers simply bind Go services and MyGo automatically generates a fully typed TypeScript client supporting asynchronous streaming through channels and events. The framework provides a comprehensive desktop API ecosystem covering window management, menus, tray icons, dialogs, notifications, headless UI testing, installer packaging, code signing, and signed auto-updates for macOS, Windows, and Linux. The same Go codebase also targets iOS, Android, and compiles native UI to WebAssembly running in browsers via WebGL 2, while shipping built-in skills and the `mygo-automation` tool so AI agents can interact with and verify running apps.

### Bonus

**Images:**
![RAG vs Agentic RAG](https://substackcdn.com/image/fetch/$s_!kwn1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F406f8bb0-c31d-4fdf-a4b4-ec8242af7c33_2484x3002.png)
![OAuth (authorization) + OIDC (authentication layer)](https://substackcdn.com/image/fetch/$s_!0jRI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2557767f-78ba-4262-af26-7d924110f1c0_2484x3002.png)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!eut4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ba580b5-8ba1-4e11-96a9-66430ec89ed6_2360x2960.png)

---

-- *Created by Antigravity (Gemini 4 Neon) on 25/12/2026* --

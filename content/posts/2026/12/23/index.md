---
title: "Newsletter #155"
date: 2026-12-23
tags: ["AI-Assisted", "Go", "System Design", "AI Agents", "eBPF", "Git", "LLM"]
categories: ["Newsletter"]
---

*Enjoy Newsletter #155.*

## [Incident Report: Ingestion Outage](https://www.honeycomb.io/blog/incident-report-ingestion-outage)

Honeycomb's incident report analyzes a 52-minute disruption to its US telemetry ingestion service on November 25, 2026, consisting of 42 minutes of severe degradation and 10 minutes of complete unavailability. At first, the trigger appeared to be switching the Kafka client from Sarama to Franz-go to optimize for peak season, a change that had already passed weeks of heavy load testing. However, a rare race condition between Franz-go and newer Kafka stalled connections, causing queued requests and memory usage to spike. The system fell into a metastable failure state when load shedding and autoscaling could not keep up with servers crashing from out-of-memory errors, forcing the team to cut off incoming traffic for 10 minutes to recover.

The most valuable insight lies in the paradox of system optimization. Throughout November, Honeycomb rolled out several improvements that reduced cluster size by 36% by lowering CPU usage per event. Because autoscaling thresholds remained tied to CPU, concurrent load per node rose by nearly 55% and exposed a hidden bottleneck in a central `sync.RWMutex` lock combined with garbage collection pressure. The takeaway for operations engineers is that reliability is a global systems property: optimizing a single metric can make a system more brittle right as it begins scaling out, and thorough pre-release testing can create hesitation when a rollback is needed.

## [sync: RWMutex leaves a woken writer waiting ~60µs for a P while it holds the lock; throughput cliff at moderate write rates · Issue #83472 · golang/go · GitHub](https://github.com/golang/go/issues/83472)

This technical issue on the Go repository identifies the root cause behind a sudden throughput cliff in `sync.RWMutex` at a few tens of thousands of writes per second, even with CPU capacity to spare. The problem lies in how the last reader wakes the next writer in `RUnlock`: the woken writer already owns the lock and is placed in `runnext` on the reader's logical processor P. If the reader keeps computing, other processors trying to steal the writer must wait through a 3-microsecond sleep, which on Linux actually takes 56 to 60 microseconds due to default timer slack. Throughout that time, the lock is held idle while other goroutines pile up behind it, forming a lock convoy that cannot self-recover.

To fix this, the author proposes `CL 868181`, which passes `handoff=true` when waking the writer so the last reader immediately yields its P to the writer, similar to `sync.Mutex` starvation mode. Tests with a standard reproducer and real workloads pairing Sarama and Franz-go show the patch eliminates the lock convoy completely, cutting p99 latency from hundreds of milliseconds down to a few microseconds while fully utilizing CPU. Although one artificial microbenchmark regresses slightly due to extra context switches, the clear gains on real workloads confirm this is a safe solution.

## [Variable-Length Integers in Go](https://kmcd.dev/posts/variable-length-integers/)

This article compares six integer encodings in Go—Protobuf LEB128, QUIC, OmniBuf, Prefix-9, MessagePack, and fixed-width 64-bit integers (Fixed64)—across wire size, encode speed, decode speed, branch prediction, and compressibility. Instead of sending 8 full bytes padded with leading zero bits for small numbers, variable-length formats use continuation bits or length prefixes to save bandwidth. The author breaks down the trade-offs: LEB128 is compact but inspects each byte in a loop and takes up to 10 bytes for large values, QUIC supports at most 62 bits in big-endian order, and OmniBuf uses trailing zero bits in the first byte in little-endian order to decode with a single bit shift.

Benchmarks across six datasets on Go 1.27 reveal several notable findings. First, sorting the input before encoding speeds up many decoders by 2x to 3.5x by sharply reducing CPU branch mispredictions. Second, branchless decoding such as Prefix-9 turns out slower than expected because of loop-carried data dependencies and extra bit shifts compared to a 1-byte fast path. Most striking is the strength of Fixed64: the `unsafe` version copies tens of times faster than variable-length decoders and allows random access by index, though even when compressed with zstd it still uses more space and CPU than OmniBuf on small-heavy datasets.

## [eBPF Docker Monitor with Go](https://dayio.dev/posts/ebpf-docker-monitor/)

This hands-on guide walks step by step through building a tool to monitor network traffic and file access for Docker containers using eBPF and Go on Linux. Instead of tracking process IDs that constantly change as containers restart or scale, the author leverages a core Linux kernel detail: on systemd-based systems, each container lives in its own cgroup v2 directory, and that directory's 64-bit inode number matches the exact `cgroup_id` exposed to eBPF. With this unified identifier, the Go app simply scans the system directory and queries the Docker API directly over its Unix socket to map container names without pulling in a heavy SDK.

On the kernel side, the C program is compiled and embedded into Go via `bpf2go` with CO-RE so it runs across different kernel versions. The author uses a `tracked_cgroups` hash map to filter target containers and attaches `cgroup_skb` hooks on ingress and egress to sum byte counts with atomic operations, avoiding races across CPU cores. Alongside that, a `sys_enter_openat` tracepoint paired with a zero-copy ring buffer streams file-open events to user space while staying within eBPF's 512-byte stack limit. At the end, the author outlines extending the tool into a Prometheus metrics exporter displayed on Grafana.

## [Avent of TinyGo: //go:inline](https://dave.cheney.net/2026/12/07/avent-of-tinygo-go-inline)

Dave Cheney's article explains how TinyGo's compiler optimization levels affect LLVM's function inlining and when the `//go:inline` pragma actually makes a difference. The author draws a clear distinction between the two pragmas: `//go:noinline` is a strict directive forbidding the compiler from inlining a function, commonly used for testing or debugging, whereas `//go:inline` was originally added to TinyGo for hardware register access and is only a gentle hint. Because inlining must respect pointer semantics, stack behavior, and language rules, the compiler is always free to ignore that hint.

The core of the post is a breakdown of the five optimization levels in TinyGo 0.45 with LLVM 22, which are ordered by binary size rather than raw speed to suit memory-constrained microcontrollers. At the default `-opt=z`, TinyGo emits `minsize` on every function to prioritize smallest size, which completely overrides `inlinehint` and renders `//go:inline` ineffective. At `-opt=0`, the inliner does not run at all, while at `-opt=1` and `-opt=2`, the default threshold is already generous enough that the hint only affects a narrow band of medium-cost functions. Ironically, `//go:inline` has its biggest effect at `-opt=s` where it makes binaries larger, so most developers have no need to use it.

## [Release v1.0.0](https://github.com/charmbracelet/crush/releases/tag/v1.0.0)

Release v1.0.0 marks a maturity milestone for Crush, the terminal-based coding agent built by Charm as a lightweight binary supporting macOS, Linux, Windows, FreeBSD, and OpenBSD. Its headline upgrade is a real interactive terminal docked directly above the editor. Instead of hanging on programs that require input such as `git commit`, a Python REPL, or two-factor authentication, Crush lets the agent run commands while the user watches, and supports handing over the keyboard via `ctrl+t` so the user can enter passwords or edits before returning control to the agent.

In addition, Crush v1.0.0 significantly improves context compaction for long coding sessions. When context hits a configured threshold, the system preserves the most recent conversation verbatim, summarizes only older history, trims oversized tool outputs above 256 KiB into separate files, and saves the full transcript for reference. This release also enables Turtle, Charm's Go-based coreutils suite, by default on all platforms so commands like `cp`, `mv`, `grep`, and `sed` behave consistently. Other quality-of-life additions include a dedicated docs site, a visual mode picker, automatic plan saving to `.crush/plans/`, clickable links, and completion timestamps on every reply.

## [I released vz v4.0.0](https://blog.codehex.dev/en/posts/vz_v4_0_0/)

Right on its sixth anniversary, the author of the Go `vz` library announced v4.0.0, the biggest overhaul yet for the Linux and macOS virtualization layer behind Lima, vfkit, and Podman on Mac. The release clears a backlog of long-standing limitations: reconfiguring running VMs such as directory shares, networking, and displays; embedding guest UI directly inside Go apps via `VirtualMachineView` on Fyne, Wails v3, Gio, and MyGo; writing custom Virtio devices in Go; supporting layered disk images with `diskimagekit`; and introducing a nonblocking `signal.Notify`-style state notification API.

Under the hood, the author replaced most of the slow cgo bridge with generated Go bindings built on `purego`, keeping only a small amount of Objective-C for queues and window handling. By avoiding a Swift compiler or prebuilt archive, a clean build of the GUI example dropped from 16.13 seconds to 5.60 seconds while staying easy to distribute through Homebrew. The hardest piece was rewriting the `vmnet` virtual networking package from scratch with help from the AI agent Codex, where packet batching delivered a major breakthrough: host-to-guest TCP throughput jumped from 0.68 to 7.88 Gbit/s while host CPU time per GiB fell from 32.81 to 1.83 seconds.

## [Inside GitHub’s new Git storage architecture](https://blog.github.com/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/)

This post from GitHub reveals the internals of Project Rubicon, a next-generation Git storage system built for an era where thousands of AI agents work in parallel on a single repository. In internal testing, the system handled 5,000 concurrent agents sending 7,200 pushes per second to one repo while maintaining consistently low read latency. Rubicon rests on two principles: minimizing synchronous coordination and decoupling storage from compute. Because Git objects are immutable and content-addressed, all pack data and read-acceleration indexes live in Azure Blob Storage, while virtual replicas act solely as disposable compute layers that can be replaced at any time.

The key breakthroughs lie in two components tackling write and maintenance bottlenecks at massive scale. After trying to store reference state in Blob Storage—only to hit single-writer limits or slow down reads—GitHub built a dedicated replicated log service called Ref-CAS. It locks and reaches consensus per reference rather than across the whole repository, assigning version numbers so unchanged reads cost just a single comparison. Meanwhile, pack compaction and garbage collection move to a background fleet operating independently per shard under leases, keeping the pack count flat and paving the way for clone-free workflows and multi-file atomic commit APIs.

## [A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)

Maarten Grootendorst's guide with over 30 illustrations unpacks the concept of an agent harness—the software layer surrounding a large language model that turns a text-processing machine into an agent capable of memory, tool calls, and environment interaction. The author analyzes the source code of five open-source projects in increasing order of complexity, from the 600-line `TinyAgent` using the ReAct loop to four production systems: Pi, OpenCode, Hermes, and OpenClaw. The central point is that placing the exact same LLM inside four different harnesses produces four agents with completely different behaviors.

Readers see the clear progression from terminal coding tools to always-on personal assistants. Pi keeps a minimalist design with four core tools, stores sessions as Git-like branching JSONL files, compacts history when context fills up, truncates long logs, and supports mid-run steering. OpenCode decouples the loop from the terminal with an HTTP server backed by SQLite, adds a CodeAct-style Code Mode that chains tool calls, switches to Plan Mode with a single permission rule, and uses subagents to isolate search context. At the personal assistant layer, Hermes self-updates memory files, loads skills on demand, and uses a review agent to distill new skills, while OpenClaw adds a multi-channel chat gateway, 30-minute heartbeats, hybrid search, and overnight memory consolidation.

## [Apertus: Democratizing Open and Compliant LLMs for Global Language Environments](https://arxiv.org/abs/2509.14233)

This research paper from Project Apertus introduces a suite of fully open large language models at 8B and 70B parameter scales, addressing two systemic gaps in today's open model ecosystem: data compliance and global language coverage. Unlike many projects that release weights without open data pipelines or regard for content-owner rights, Apertus is pretrained entirely on publicly available, reproducible data. The researchers retroactively respect `robots.txt` exclusions and thoroughly filter out non-permissive, toxic, and personally identifiable content before training.

Beyond data transparency, Apertus incorporates notable techniques for privacy and multilingual capability. To reduce the risk of memorizing and reproducing training text verbatim, the authors apply the Goldfish objective during pretraining, strongly suppressing verbatim recall while preserving downstream task performance. For language coverage, the models are trained on 15 trillion tokens across more than 1,800 languages, with roughly 40% allocated to non-English content, approaching or surpassing open-weight counterparts on multilingual benchmarks. All data-preparation code, training code, checkpoints, and evaluation suites are released under a permissive license.

### Bonus

**Images:**
![How to Evaluate an AI Agent (Free Live Workshop)](https://substackcdn.com/image/fetch/$s_!ZTYJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9b1def06-e0f8-44e8-a862-c90094d7f538_1280x1464.jpeg)
![9 Popular MCP Servers Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!nwH_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc16da429-0988-47ba-81ba-b0391d845c4b_1695x2048.png)
![Blue-Green vs Canary vs Rolling Deployments](https://substackcdn.com/image/fetch/$s_!Jc65!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd2b1afaf-8cdc-4ddb-8b13-8290edd17006_1695x2048.png)

---

-- *Created by Antigravity (Gemini 4 Neon) on 25/12/2026* --

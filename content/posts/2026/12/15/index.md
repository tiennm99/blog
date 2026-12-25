---
title: "Newsletter #147"
date: 2026-12-15
tags: ["AI-Assisted", "Golang", "Security", "Networking", "Concurrency", "Performance", "TinyGo"]
categories: ["Newsletter"]
---

*Enjoy Newsletter #147.*

## [Our Response To The eMudhra Key Disclosure Incident](https://go.dev/blog/emudhra-incident)

On October 19, 2026, the Go security team shipped its first-ever URGENT track security release to protect users from a key disclosure incident involving the certificate authority eMudhra. Two days earlier, Mozilla had added eight eMudhra intermediate certificates to OneCRL in Firefox, prompting researchers to discover that their private keys were so weak they could be recovered in microseconds. Because the eMudhra root certificate is widely trusted, an attacker could sign valid TLS certificates for any domain to launch man-in-the-middle attacks. Since Linux lacks a unified revocation-checking mechanism like Windows or macOS, Go decided to block trust directly in the standard library.

In less than seven and a half hours after receiving the initial alert at 11:45, the team finalized a patch, tested it against certificates signed with the exposed keys, and released Go 1.27.3 and Go 1.26.10 at 19:13 before the weak keys were publicly disclosed the next morning. Running the urgent track for the first time also showed the need to shorten the release process, which currently takes over four hours, and to pre-announce earlier so the community can prepare. Over the long term, Go will prioritize adding revocation checking on Linux by investigating the UPKI project, while recommending that developers upgrade and verify their binaries with `govulncheck`.

## [crypto/tls: support UPKI revocation checking · Issue #82402 · golang/go · GitHub](https://github.com/golang/go/issues/82402)

This proposal adds an offline, default-on server certificate revocation checking mechanism to `crypto/tls` backed by a local cache conforming to the C2SP `upki-revocation` specification. On Linux and other platforms without native verifier integration, Go verifies certificate chains itself without general revocation checking; even the Windows verifier does not automatically request CRL or OCSP checks. Built on Mozilla's CRLite, UPKI stores compact revocation data locally to avoid the privacy risks and latency of OCSP while allowing updates independent of applications. Go does not link UPKI's Rust code directly, but simply reads `index.bin` and filter files produced by a system service, such as on Ubuntu 26.10 or NixOS.

On the API side, the proposal adds the `UPKIRevocationConfig` struct to `tls.Config` along with `ErrUPKIRevoked` when a leaf certificate is found to be revoked. Starting in Go 1.28, TLS clients automatically search for a cache in user directories before system directories, reopening the index on each check so updates take effect without a restart. If data is missing, embedded SCT timestamps are absent, or a certificate is outside filter coverage, the connection still proceeds under a fail-open policy, though users can tighten this via `MissingData`, `MissingSCTs`, and `NotCovered`. The check runs after hostname verification and before `VerifyPeerCertificate`, and the implementation is now complete for Go 1.28.

## [GO-2026-6860 - Go Packages](https://pkg.go.dev/vuln/GO-2026-6860)

Vulnerability report GO-2026-6860 (assigned CVE-2026-78661) documents a serious performance bug that can lead to excessive resource consumption in the extended standard HTML parsing package `golang.org/x/net/html`. The root cause lies in coalescing adjacent text nodes inside the internal functions `addText` and `fosterParent`. When the parser encounters input that needs to be appended to an existing text node, the old code used direct string concatenation (`n.Data += text`), forcing the runtime to reallocate a new buffer and copy the entire accumulated string on every token.

With crafted HTML documents containing many short text runs separated by ignored end tags, such as repeating `a</x>`, this repeated string concatenation pushes memory allocations and byte copying to quadratic O(n^2) complexity. An attacker can exploit this to slow down a service or exhaust memory when parsing untrusted HTML. The issue affects all versions of `golang.org/x/net/html` before `v0.62.0` through exported functions including `Parse`, `ParseFragment`, `ParseWithOptions`, and `ParseFragmentWithOptions`. The fix accumulates coalesced text in a per-node byte slice throughout parsing and converts it to a string only once at the end, completely eliminating repeated copying overhead.

## [proposal: net: Disable MPTCP by default · Issue #82717 · golang/go · GitHub](https://github.com/golang/go/issues/82717)

This discussion on the Go repository centers on a proposal to disable Multipath TCP (MPTCP) by default for network listeners in the `net` package, following Anthropic's research on Linux kernel vulnerability CVE-2026-98432. The research showed that an attacker could exploit a use-after-free bug in IPv4 TCP handling to achieve remote code execution on servers exposing an MPTCP listener, which Go has enabled by default since 1.24. However, the Go team clarified that the root cause lies in handling TCP SYN packets with IPv4 header options rather than MPTCP itself, so the definitive fix is patching the Linux kernel, while users seeking temporary mitigation can set `GODEBUG=multipathtcp=0`.

From that incident, the community broadened the debate to whether Go should enable MPTCP automatically when most other languages and servers like nginx keep it off by default. Many argued against disabling it because an OS kernel bug should not force the standard library to regress, while MPTCP enables seamless handovers and bandwidth aggregation at virtually no cost when clients use plain TCP. On the other side, some members emphasized that expanding the protocol surface always introduces new security risks and calls for a convincing practical justification rather than assuming a newer protocol is always better.

## [Go concurrency distilled](https://antonz.org/go-concurrency-distilled/)

Anton Zhiyanov's concise interactive mini-book is a comprehensive refresher on concurrent programming in Go with editable, runnable examples. It starts from the building blocks such as lightweight goroutines and `sync.WaitGroup` (including the `WaitGroup.Go` method), moving through buffered, unbuffered, and directional channels as well as `select`. The author clearly explains how to combine them into data-processing pipelines, manage cancellation signals with `context`, and use `time.Timer` and `time.Ticker` memory-efficiently by resetting timers instead of recreating them inside loops.

The second half dives into shared-state challenges and how to guard against them safely. It draws a clear line between data races detectable with the `-race` flag and logical race conditions that the tool cannot catch, then covers `sync.Mutex`, `sync.RWMutex`, semaphores, condition variables (`sync.Cond`), `sync.Once`, object reuse via `sync.Pool`, and `sync/atomic` operations. The book also covers modern concurrency testing with the `synctest` package and its fake clock, explains how the Go scheduler maps tens of thousands of goroutines onto OS threads, and walks through production diagnostics using metrics, `pprof` profiles, and `FlightRecorder`.

## [Go 1.28 HTTP/2 Parking: Measuring Memory Savings](https://abdolirad.me/articles/go-1-28-http2-parking-memory/)

This article benchmarks the memory savings of a new HTTP/2 parking mechanism being developed for Go 1.28. Previously, every open HTTP/2 server connection kept a goroutine running `serveLoop` waiting even when no streams were active. With the new mechanism, when `serveLoop` is idle and safety conditions are met, that goroutine can exit to free its stack, and the runtime spawns a new goroutine to take over when work arrives. To measure the exact impact, the author tested the same Go 1.28 binary with the temporary `GODEBUG=http2serveparking=0` flag toggled on and off, alongside Go 1.27.2 at 0, 1,000, and 5,000 idle connections.

Results across three runs on Linux show the biggest difference at 5,000 idle connections. With parking enabled, process RSS dropped from 218–224 MiB to 129–133 MiB, saving 84.7 to 92.6 MiB (roughly 38.9% to 41.4%). Goroutine count fell by exactly 5,000, cutting `StackInuse` by nearly 78 MiB from 99 MiB down to 21 MiB, while 1,000 connections saw RSS drop by 15.7 to 16.6 MiB. In contrast, `HeapAlloc` varied inconsistently across runs, serving as a reminder not to rely on a single metric. The author notes these numbers come from a development build with idle connections, yet they are well worth verifying under real workloads for services holding many long-lived HTTP/2 connections.

## [Partial updates with field masks](https://rednafi.com/go/patch-field-mask/)

When building REST APIs in Go, developers often run into a classic `PATCH` partial-update problem: distinguishing between an omitted field (keep the existing value), a `null` field (clear the current value), and a new value to overwrite it. Using pointers like `*string` in a Go struct leaves `nil` ambiguous because it cannot tell whether the client omitted the key or explicitly sent `null`. Instead of writing complex wrapper types for tri-state JSON decoding, this post suggests separating data values from update intent using field masks as described in Google's API design guide and Protobuf `FieldMask`.

With this approach, the client passes the list of fields to change in a query parameter such as `?update_mask=name,address`, while the request body holds the corresponding values. When `address` is in the mask and the body contains a new string, the server updates the address; if `address` is in the mask and the body sends `null` or is empty, it decodes to an empty string and clears the address; and if `address` is not in the mask, the server ignores it regardless of what the body sends. As a result, the `User` struct needs only plain string fields instead of pointers, the handler simplifies to a loop over mask paths returning 400 on unknown fields, and nested fields extend cleanly with dot notation like `address.city`.

## [Go 1.27 Turned 100 Connections Into 1](https://lleg.dev/posts/go-127-http1-connection-reuse-256kb/)

Starting in Go 1.27, `net/http` automatically reuses HTTP/1 connections even when a program calls `resp.Body.Close()` without reading the entire response body. Previously, if code only inspected the status code or used `json.NewDecoder` and stopped before trailing bytes, unread data left in the pipe forced Go to discard the connection and dial a new TCP connection. Go 1.27 fixes this by quietly draining the unread body in the background after close, subject to hard limits of 256 KB by `Content-Length` and a 50-millisecond timeout. The author compared Go 1.26.2 and 1.27.0 across 100 sequential GET requests with a simulated 20 ms dial delay to map out where the optimization stops working.

For 1 KB or 64 KB responses, new TCP connections fell from 100 to 1, cutting wall time from over 2.2 seconds to 29 ms. Near the 256 KB boundary, however, a race appears because the next request starts before the background drain finishes, raising connections to between 11 and 26; above 256 KB, when the server pauses over 50 ms mid-body, or with `Connection: close`, the count returns to 100. The trade-off is bandwidth: the client now downloads up to 256 KB of data it intends to discard (such as 63.5 KB instead of 4 KB for a 64 KB body), so for large resources developers should still use `HEAD` requests or drain manually.

## [Resource-focused static analysis for Go](https://gohawk.dev/)

gohawk is an industrial-grade static analysis tool for Go focused on catching resource management, concurrency, and error-handling bugs at compile time. Rather than checking routine code style, it targets subtle defects that can cause deadlocks or resource leaks in production. gohawk's effectiveness has been proven by finding and fixing bugs in major open-source projects such as Docker, Kubernetes, and Caddy. A prime example is its `lockorder` analyzer, which detects contradictory mutex locking orders across two functions to prevent deadlocks early.

For workflow integration, gohawk is designed to complement rather than replace familiar tools like `go vet`, Staticcheck, and go-critic. Its developer experience emphasizes simplicity and low friction: you can run gohawk standalone or plug it directly into `go vet` as an analyzer with no configuration files to maintain, since every check is controlled by command-line flags. When an issue is found, gohawk produces rich diagnostics that pinpoint the exact offending source span, present concrete evidence such as a return path that leaks a file, and suggest how to fix it.

## [TinyGo 0.44 - Smaller, Faster, Better](https://tinygo.org/blog/2026/tinygo-0.44-smaller-faster-better/)

TinyGo 0.44 arrives just weeks after 0.43 with three goals: smaller binaries, faster execution, and better reliability across microcontrollers and WebAssembly. To save memory, the `interp` package evaluates more initialization steps at compile time—including map lookups, `memset`, interface hashing, and deferred initialization—while the `os` package skips unused temporary-file startup work. The compiler also eliminates redundant slice bounds checks, avoids copying byte slices in more string comparisons, and moves PLL calculations out of startup on RP2040 and RP2350. Multicore support adds goroutine core affinity, fixes scheduler lock starvation, and extends to both Xtensa LX7 cores of the ESP32-S3.

The release adds new board support including Arduino Uno R4 (the first Renesas processor support), NUCLEO-F401RE, and M5Stack StampFly. On WebAssembly, the garbage collector now scans only the live portion of Asyncify stacks to speed up goroutine-heavy programs, and Linux builds are faster by linking `wasm-opt` with `mimalloc`. Companion packages also received major updates: `drivers` 0.37 adds 10 new peripherals written to avoid heap allocations; `espradio` brings Bluetooth to the classic ESP32, runs the radio separately on core 0 of the ESP32-S3, and adopts the `lneto` network stack; and `bluetooth` 0.17 enables Bluetooth from WebAssembly via the Web Bluetooth API alongside a refactor that raises test coverage to 87%.

### Bonus

**Images:**
![AI Terms You Need to Know](https://substackcdn.com/image/fetch/$s_!4n-C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcfe11eb9-4763-408f-8292-93c70f52c133_2528x3376.jpeg)
![GPT-2 to GPT-6: What Actually Changed](https://substackcdn.com/image/fetch/$s_!UAL4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F34853732-822d-46a0-9158-36c451d6aadd_2484x3002.png)
![Al Topics to Learn before Taking Al/ML Interviews](https://substackcdn.com/image/fetch/$s_!-Zr7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb904abe3-0129-461d-9aa9-879fca0134eb_2360x2960.png)

---

-- *Created by Antigravity (Gemini 4 Neon) on 25/12/2026* --

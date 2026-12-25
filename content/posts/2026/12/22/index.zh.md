---
title: "Newsletter #154"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "eBPF", "Performance", "TinyGo", "Next.js"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #154。*

## [Introducing Laravel Go](https://laravel.com/blog/introducing-laravel-for-go)

Taylor Otwell 发布了 Laravel Go 的首个测试版，这是一个面向 Go 的全栈 Web 框架，内置路由、中间件、会话、身份验证、数据模型、队列、邮件、持久化工作流和测试工具。项目没有照搬 Laravel PHP 或 Laravel Rust 的语法，而是以地道的 Go 风格重现 Laravel 的开发理念。每个新建项目都附带引导 AI 智能体按规范编写与测试代码的技能包。与 Laravel Rust 相比，Laravel Go 舍弃了少许极限性能，换来极快的编译速度、更低的磁盘占用以及更简洁的语法。

Laravel Go 直接构建在标准库 `net/http` 和 goroutine 之上，不依赖第三方框架，可无缝接入现有的 Go 处理器。应用状态和事务通过 `context.Context` 显式传递，共享服务统一声明在 `services/services.go` 中。框架支持基于 Go 结构体的类型安全输入校验、借助 `With` 预加载避免 N+1 问题的模型查询，以及直接编译进二进制文件的数据库迁移（支持 PostgreSQL、MySQL、MariaDB 和 SQLite）。除具备上下文取消与 panic 捕获能力的并发包 `task` 外，生态还提供面向数据库、Redis 和 SQS 的队列、在现有 worker 上运行的多日工作流、基于 Go 的 Reverb WebSocket 实时广播服务器、对 React、Vue 和 Svelte 的 Inertia 支持、自动 OpenTelemetry 链路追踪，以及基于 `tests.New(t)` 的测试方案。

## [What's coming in Go](https://go.antonz.org/)

`go.antonz.org` 是由 Anton Zhiyanov 维护的非官方追踪站点，帮助 Go 开发者快速了解即将进入后续版本的语言与标准库提案。页面将提案清晰划分为三类状态：已合并进下一版本且几乎确定发布的提案、已获批准但尚未实现的提案，以及很有希望很快通过的提案。在 Go 1.28 周期中，站点记录了 32 项已完成实现的提案，以及另外 32 项已获批准、预计在未来一两个版本落地的提案。

已合并进 Go 1.28 的 32 项提案覆盖语言语法、静态分析、安全、性能与标准库。语言层面的亮点包括在上下文类型明确时允许省略复合字面量的类型名，以及将整数转字符串收紧为仅限 `byte` 和 `rune`。在性能与系统方面，Go 将 `simd` 和 `simd/archsimd` 移出实验特性，新增用于并发计数的分片 `Counter`，加入进程内存分析以及 Linux Landlock 沙箱。列表还涵盖通过 UPKI 缓存检查 TLS 证书吊销、`flag` 和 `regexp` 的新迭代器、`maps.Grow`、`url.MustParse`、`MethodQuery` 常量、检测 `bufio.Scanner` 和 `sql.Rows` 遗漏 `Err` 调用，以及 `vetfiles` 和 `cgobindings` 两项实验性标志。

## [Go 1.28](https://go.antonz.org/go1.28/)

`go.antonz.org` 的 Go 1.28 详情页整理了 32 项已合并提案并附带具体代码示例。在语言层面，Go 1.28 允许在赋值上下文已明确目标类型（含指针）时省略复合字面量 `{...}` 的类型名，同时将 `byte` 和 `rune` 以外整数转字符串（如 `string(65)`）变为编译错误。性能方面，可移植的 `simd` 与面向架构的 `simd/archsimd`（支持 AMD64 AVX 至 AVX-512、ARM64 NEON、WebAssembly）正式走出实验阶段；按处理器分片的 `sync.Counter` 降低了并发计数竞争；`maps.Grow` 和 `maps.Copy` 预分配容量可减少约 50% 的扩容开销；`math.FMA32` 通过硬件指令实现单精度融合乘加。

在安全、网络与运维方面，`crypto/tls` 默认通过本地 UPKI 缓存离线检查服务器证书吊销状态（由 `GODEBUG=tlsupki` 和 `Config.UPKIRevocation` 控制）。`net/http` 新增 `r.QueryValue` 及多部分表单解析限制以防误读请求体，加入 `Server.HandleRequest` 和符合 RFC 10008 的 `MethodQuery` 常量，并将 `Transport.CancelRequest` 变为空操作。在 Linux 上，`syscall.SysProcAttr` 新增 `UseLandlock` 和 `NoNewPrivs` 以隔离子进程。工具链方面，`runtime/pprof` 增加 `procmem` 分析以对照 RSS 呈现 Go 与非 Go 内存；`go vet` 检查 `bufio.Scanner` 与 `sql.Rows` 遗漏 `Err()`；`gofmt` 停止自动转换弯引号；同时新增 `url.MustParse`、`flag`、`regexp` 和 `types.Scope` 迭代器、`synctest.Subtest`、`go/analysis`、`go/types/exportdata` 以及 `vetfiles` 和 `cgobindings` 实验特性。

## [proposal: all: remove 32-bit linux/arm from first class port list · Issue #83550 · golang/go · GitHub](https://github.com/golang/go/issues/83550)

在 Go 官方代码仓库中，团队成员 `matloob` 提交了第 83550 号提案，建议将 32 位 `linux/arm` 平台移出 Go 的一级移植列表。主要原因在于 32 位 `linux/arm` 的实际使用率远低于其他一级平台，同时 Go 团队也没有为它配备同等规模的测试基础设施。目前系统仅为 32 位 `linux/arm` 运行一台构建机，且只能逐个顺序执行测试。将其降级能够更真实地反映实际支持水平，而非维持名义上的一级承诺。

在讨论中，`dmitshur` 回顾团队曾在 2023 年中通过第 61481 号问题提出过类似提案但随后撤回，而此后维护构建机的成本不断上升，生产环境中运行 32 位 `linux/arm` 二进制文件的需求却并未增长，反而明显转向 64 位架构。`telemetry.go.dev` 上关于 `GOOS=linux GOARCH=arm` 编译目标频率的公开数据也支持将其划入次级平台。曾在 2023 年分享实际使用案例的社区成员 `apparentlymart` 也证实，其目前维护的软件分支因下载量极低已停止支持 `linux_arm`，且几乎没有收到明显的负面反馈。

## [Native Languages in Next.js](https://nextjs.org/blog/native-languages-in-nextjs)

十年来，Next.js 一直坚持单一语言与单一运行时的理念，即在 Node.js 上运行 TypeScript/JavaScript。进入 Next.js 16.5，团队开启重大转向，引入对原生编译语言的实验性支持，率先通过两项新的 App Router 约定（`route.go` 与 `proxy.go`）支持 Go，并同步推进用 Go 重写 `next start` 服务器的第一阶段。主要推动力在于 AI 智能体编程消除了跨语言切换门槛：在 Vercel 上，由智能体驱动的部署占比从 2026 年初的 3% 飙升至 11 月的 60%。团队因此可以直接在同一个 Next.js 应用内用 Go 编写 CPU 密集型路由或高吞吐 webhook 接收端，而无需拆分为独立服务。

选择 Go 首发是因为其快速的增量编译契合 `next dev`，拥有标准 `net/http` 包、紧凑的静态二进制文件和低内存占用。配合 Go 1.24 及以上版本与 Turbopack 启用 `experimental.goRoutes` 后，`route.go` 支持完整 HTTP 方法、动态路由、流式传输和标准 Go 包；`next build` 会将所有 Go 路由编译为单一可执行文件，生产环境无需安装 Go。在 200 次请求的实测中，累计 CPU 时间从 `route.ts` 的 23.412 秒降至 `route.go` 的 4.546 秒，降幅达 81%。除使用 `nextjs.org/go/proxy` 的 `proxy.go` 外，基于 Go 的 `next start --experimental-new-server` 可绕过 Node.js 直接调用 `route.go`，将吞吐量提升 4.3 倍（从 5,956 增至 25,818 请求/秒），p99 延迟降低 59%，单请求 CPU 减少 37%，并为后续引入 Rust 铺路。

## [Introduction to eBPF with Go](https://dayio.dev/posts/introduction-to-ebpf-with-go/)

文章首先解释了 Linux 用户空间与内核空间的边界——这是核心安全基础，但在监控网络或系统调用时会带来较高开销，因为需要像传统 `tcpdump` 那样不断复制数据。直接编写内核模块又风险极高，一个小错误就可能导致整个操作系统崩溃。诞生于 2014 年的 eBPF 通过运行前验证器将 Linux 内核变为安全的可编程平台，可挂载到打开文件、读取磁盘或网络连接等几乎所有系统事件。由此，Cilium 得以在 Kubernetes 中实现远超 `iptables` 的容器路由，Falco 能实时检测异常行为，Grafana Beyla 则支撑起大规模可观测性。

实战部分演示了结合 C 与 Go 构建 eBPF 应用的流程。极简的 C 语言 eBPF 程序基于 `libbpf`，声明 GPL 许可证以便调用 `bpf_printk`，定义全局变量 `my_pid` 作为与用户空间的桥梁，并通过 `SEC("tp/syscalls/sys_enter_write")` 挂载到 `write()` 跟踪点。函数将 `bpf_get_current_pid_tgid()` 右移 32 位获取进程号，过滤目标 PID 后写入 `/sys/kernel/debug/tracing/trace_pipe`。在 Go 侧，作者通过 `go:generate` 调用 `cilium/ebpf` 的 `bpf2go` 触发 `clang`，将 C 代码编译为 eBPF 字节码并生成同时支持小端与大端的内嵌 Go 文件。随后 Go 进程解除内存锁定限制、加载规范、设置 `my_pid`、挂载跟踪点并等待退出信号。

## [Set GOMAXPROCS for small Go programs on big hosts](https://peng.fyi/post/gomaxprocs-for-small-go-programs/)

在大型多租户宿主机上，系统通常会运行数百个小型 Go 程序副本，例如边车或凭据刷新器。尽管每个副本工作量很小，Go 默认会将 `GOMAXPROCS` 设为可见核心总数（例如 64 核宿主机上为 64），导致每个进程都为 64 个处理器分配 `P` 结构体、`mcache` 缓存、`sync.Pool` 分片、操作系统线程 `M` 及垃圾回收工作线程。在 64 核机器上的实测显示，100 个小型轮询程序副本在 `GOMAXPROCS=64` 时消耗 684 MiB 匿名内存、2,240 个线程和 0.98 个 CPU 核心；降至 `GOMAXPROCS=2` 后，资源占用降至 503 MiB、476 个线程和 0.54 个 CPU 核心。高密度运行在 64 核配置下时，单副本开销甚至比单独运行时更大，因为 Go 调度器会不断唤醒更多空闲线程。

自 Go 1.25 起，运行时会自动读取 cgroup CPU 配额（最小为 2）与 CPU 亲和性掩码，但这不适用于未设硬上限或仅配置 `cpu.weight` 的 cgroup，也不适用于 `go.mod` 仍声明 `go 1.24` 及以下的模块。解决办法是设置 `GOMAXPROCS=2`，或在环境变量为空时于 `main()` 中调用 `runtime.GOMAXPROCS(min(2, runtime.GOMAXPROCS(0)))`；选 2 而非 1 可避免某个 CPU 密集型 goroutine 阻塞其他任务和垃圾回收。对比 Rust，100 个采用 `tokio` 单线程 `current_thread` 运行时的副本仅消耗 16 MiB 内存、100 个线程和 121 毫秒/秒 CPU（相当于 `GOMAXPROCS=2` 下 Go 的四分之一），但需注意 `tokio` 的多线程默认配置同样会为每个 CPU 核心创建一个线程。

## [What's Coming in Go 1.28: Early Look at the Draft Release Notes](https://www.gopherguides.com/articles/golang-1-28-whats-coming)

基于 2026 年 11 月底发布的 Go 1.28 发布说明草案（预计 2027 年 2 月正式推出），Gopher Guides 的 Cory LaNou 梳理了开发者最应提前准备的四项实用变化。第一是类型推断复合字面量，当赋值上下文已有具体目标类型或其指针时可省略类型名，例如 `var ptr *Point = {1, 2}` 等价于 `&Point{1, 2}`；类型紧邻时很方便，但若省略会降低可读性则仍建议写明。第二是收紧 `string(int)` 转换：过去仅由 `go vet` 警告的经典陷阱——`string(97)` 返回 `"a"` 而非 `"97"`——从 `go 1.28` 起成为编译错误，仅允许 `byte`、`rune` 或无类型 rune 常量。

第三是 `runtime/pprof` 新增 `memory` 进程分析（以及 `/debug/pprof/memory`），在 Linux 和 macOS 上将 Go 堆、栈和元数据指标与操作系统 RSS 结合，以估算非 Go 内存并将共享页与匿名内存分离。配合 Go 1.27 的 goroutine 泄漏分析，排查 Kubernetes OOM 问题将清晰得多。第四，`go vet` 新增 `scannererr` 和 `sqlrowserr` 检查，捕获 `bufio.Scanner` 与 `sql.Rows` 循环后遗漏 `.Err()` 的问题以防止静默丢数；由于 `go test` 默认未启用这两项，CI 中需显式运行 `go vet ./...`。文章最后还简要提及了 `url.MustParse`、附带 `Flag.IsSet` 的 `flag.All` 迭代器、`GOAMD64=local` 以及 `GOFIPS140=certified`。

## [TinyGo 0.45 - Reflect On This](https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/)

TinyGo 0.45 正式发布，包含超过 560 次提交（需要 Go 1.26 或更高版本），在编译速度、运行性能与 Go 库兼容性方面均带来大幅跃升。编译器现在复用公共类型、常量和属性，并更快地对独立包进行类型检查，显著缩短大型项目的构建时间。得益于更智能的逃逸分析将变量留在栈上、只读 `[]byte` 转字符串免拷贝、接口调用按类型 ID 分派以及将切片清零循环合并为单次 `memset`，生成代码也更高效。运行时方面，堆会更早扩容，定时器改用二叉最小堆，垃圾回收按字节处理块状态。最引人注目的是 `reflect` 包新增了 `SliceOf`、`MapOf`、`ArrayOf`、`ChanOf`、`StructOf`、`FuncOf`、`Value.Call`、`CallSlice`、`MakeFunc`、通道操作以及 `Seq`、`Seq2` 迭代器，使众多现有 Go 包可直接运行在 TinyGo 上。

硬件方面，TinyGo 0.45 迎来面向人机界面应用、主频 360 MHz 的 RISC-V 芯片 ESP32-P4，覆盖三款新开发板并支持 USB 串口、PSRAM、GDMA、I2C、SPI、FPU 与 `cores` 调度器。ESP32-C3、C6 和 S3 系列新增 `machine/watchdog`、`CPUReset`、`machine/touch` 电容触摸以及通过 `espradio` 实现的 WiFi。在 RP2040 和 RP2350 上，`cores` 调度器修复定时器死锁并支持扫描运行中 goroutine 栈，已足够稳定并准备成为默认选项。经典 ESP32（现支持双核）、Arduino AVR 与 Arduino Nano R4 等老旧或新款开发板也获升级，同时新增 `-print-bounds`、`wasmprof`、`-libc=glibc` 工具及 `i2c-scan`、`repl` 示例。

## [Open sourcing PG Proxy: How we proxy 4 trillion queries a month](https://www.datadoghq.com/blog/open-source-pg-proxy/)

Datadog 正式开源了 PG Proxy——一款用 Go 编写的 PostgreSQL 代理，在数千台 PostgreSQL 主机前支撑着每月 4 万亿条消息、每日超 2 亿次身份验证以及超过 60 万个并发客户端连接。此前，Datadog 的数据库访问层分散在 PgBouncer、HAProxy 和 Envoy 之间，导致配置、监控与迁移至 Kubernetes 需要复杂协同。PG Proxy 将连接池、流量路由以及身份验证、配置和遥测集成点统一到单一层中。与单线程的 PgBouncer 不同，每个 PG Proxy 实例可利用多核实现每核每秒超过 1,000 条消息，并支持结合协议级命名预处理语句的事务级连接池。

在流量调度方面，通过 `pg_proxy.dynamic_routing=true` 启用动态路由后，符合条件的只读事务会自动转发至按权重分配的只读副本，写查询与加锁查询则留在主库，且副本响应缓慢时自动回退至主库。由于应用侧数据库名称与后端实际目标解耦，平台团队可以集中调整流量并完成集群迁移，无需应用修改配置。PG Proxy 还为服务身份体系开放了扩展钩子（Datadog 使用 JWT 替代静态密码），并集成 OpenTelemetry 或 Datadog 追踪以清晰拆分数据库等待耗时。项目同时提供可直接替代 PgBouncer 的独立应用与便于定制的 Go 库。

### Bonus

**图片：**
![Classic RAG, GraphRAG & Agentic RAG](https://substackcdn.com/image/fetch/$s_!zwWQ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8790e606-3b83-43d9-85e6-b3fb3d056fcc_1695x2048.png)
![Monolithic vs. Microservices Architecture](https://substackcdn.com/image/fetch/$s_!2l1t!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4c9fb06f-63c1-4e0f-94b0-684075d60516_2360x2960.png)
![What Is Agentic AI?](https://substackcdn.com/image/fetch/$s_!SDhT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F30da511f-23a4-4cde-bf73-7fb6edf5689a_1695x2048.png)

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

---
title: "Newsletter #156"
date: 2026-12-24
tags: ["AI-Assisted", "Go", "AI", "Open Source", "Performance", "Security", "OpenTelemetry"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #156。*

## [Go Contributions in the LLM Era](https://go.dev/blog/llm-era)

随着过去三个月提交给 Go 项目的 Change List（CL）数量较去年同期翻倍以上，Go 开发团队针对有 LLM 参与的贡献发布了新政策。非经常性贡献增长了两倍，但合并成功率却减半至 30%。当生成代码变得极其廉价时，贡献的核心价值正从“做什么”转向“为什么这项改动值得做”。团队强调，尽管凭感觉编程可能适合实验性应用，但编译器、基础库和数据库等底层系统需要简洁性、可读性和长期可维护性，只有人类判断力才能守住这些标准。

新政策要求贡献者无论是否使用 AI，都必须对自己的代码、文档和错误报告负全责。在提交审查前，作者必须仔细自查、遵守项目规范、能够解释每一行改动，且不得将 AI 列为共同作者。错误报告需说明实际影响范围，CL 描述开头应附带简明摘要，最好由人工撰写。不符合要求的贡献可能会被直接关闭而不予审查，屡次违规的账号将被封禁。项目也在考虑新增 `AGENTS.md` 文件和自我声明机制。

## [AI-Assisted Pull Requests: The Scourge](https://www.dolthub.com/blog/2026-12-16-open-source-vibes/)

DoltHub 的 Neil Macneale 分享了他对 2026 年由 AI 智能体生成的 Pull Request（PR）涌入开源项目的观察。过去写代码总是比读代码费力，但 AI 智能体彻底颠覆了这一规律。根据 Linux Foundation 对 234 名贡献者和维护者的调查，大型项目估计近三分之一的提交质量偏低或由 AI 生成，每十个项目中就有一个彻底禁止 AI 代码，包括 Zig、Godot 和 Gentoo。问题严重到 GitHub 不得不新增完全屏蔽外部 PR 的功能。

在 DoltHub，全年外部 PR 激增至 425 个，其中超过一半来自此前从未互动过的账号的“路过式”PR，通常是让 AI 随便修一个积压问题来刷简历或拿课程加分。这类贡献最大的危害在于打乱工作优先级，迫使工程师花时间审查本不急于修复的边缘问题。DoltHub 决定直接关闭此类 PR，并附言要求作者说明真实使用场景。团队鼓励社区先在 Dolt、Doltgres、DoltLite 或 DumboDB 仓库提 issue 交流，或加入 Discord 获得更好的支持。

## [Go 1.28 Release Notes](https://go.dev/doc/go1.28)

预计于 2027 年 2 月发布的 Go 1.28 发行说明草案在语法、编译速度、性能和安全方面带来了多项改进。语言层面，当编译器能从赋值上下文推断类型时，开发者可省略复合字面量中重复的类型名，同时禁止除 `byte` 和 `rune` 外的任意整数直接转换为字符串。借助类型数据提前导出和泛型编译优化，构建速度提升约 20%，目标文件缩小 20%，并配备更智能的构建缓存清理。环境变量 `GORESTRICTEDBUILD=1` 可在检查不可信模块时限制调用外部工具。

在标准库和运行时方面，Go 1.28 新增 `simd` 和 `simd/archsimd` 包以利用硬件向量指令，引入分片计数器 `sync.Counter` 降低并发竞争，并推出比旧堆分析更贴近实际 RAM 占用的进程内存分析 `procmem`。`net/http` 升级了统一管理 HTTP/1 与 HTTP/2 的连接池，并收紧表单解析限制。安全方面，Go 为 `sum.golang.org` 加入了后量子 ML-DSA-44 签名，并通过本地 UPKI 缓存自动检查 TLS 证书吊销。该版本还新增 `wasip1/wasm32` 移植，以及 `GOEXPERIMENT=vetfiles` 和无需 C 编译器即可调用预编译 C 库的 `GOEXPERIMENT=cgobindings` 两项实验。

## [crypto/ecdh, crypto/ecdsa: improve P-384 and P-521 performance [freeze exception] · Issue #83950 · golang/go · GitHub](https://github.com/golang/go/issues/83950)

在针对 Go 1.28 的冻结例外申请中，Filippo Valsorda 阐述了加速标准库中 P-384 和 P-521 两条密码学曲线的紧迫性。受 12 月 2 日安全通告影响，Go 1.26.12、1.27.5 和 1.28 将 TLS 客户端改为对尚未支持后量子密钥交换的连接发送 P-384 密钥共享以替代 X25519。此举防范了被动解密风险，却造成了 Go 历史上最大的性能回退，使 amd64 上每次 TLS 1.3 握手的 CPU 耗时增加 147%，TLS 1.2 增加 175%。若未能在 Go 1.28 中及时优化，FIPS 140-3 v1.28.0 模块将把这一低性能一直延续到 2028 年底。

为了快速且可靠地解决该问题，Filippo 邀请 Daniel Morsing 与 Verified Garbage 项目合作，为 amd64 和 arm64 生成从高层密码学规范一直到 CPU 指令级均经形式化验证的汇编内核。该提议得到了 Noise、Nebula、Tailscale 及形式化验证社区的支持。不过讨论也指出合并前仍有诸多挑战：目标文件重达 1.1 MB、使用 `BYTE` 指令与 `NOFRAME` 标记影响调用栈追踪、CPU 状态处理、Go 运行时抢占问题以及可信计算基规模。团队希望在 Go 1.28 中以最小安全改动落地，并在 Go 1.29 继续完善。

## [The Anthropic and OpenAI SDKs blew up my Go binary size by 75 MB](https://jo3-l.dev/posts/chonky-sdk/)

Joseph Liu 分享了一次意外经历：一个仅调用几次大语言模型 API 的小型 Go 项目，编译出的可执行文件竟超过 100 MB，其中仅 Anthropic 和 OpenAI 的两个 SDK 就占了 75 MB。尽管这两个库的大部分代码由 API 规范自动生成，但与 AWS 等同等规模却不会为基础任务引入大量冗余代码的 Go 库相比，这种膨胀仍令人不满。文章剖析了导致 Go 链接器死代码消除失效的两个技术原因。

第一个原因源于 Go 链接器长期存在的限制：只要项目中任何位置通过 `reflect.Value.MethodByName` 且参数无法静态确定来使用运行时反射，就会全局禁用所有导出方法的死代码消除。作者的项目虽未直接调用 `reflect`，但用 `html/template` 渲染静态网页，意外把约 500 个未使用的服务方法拉进了二进制文件。即便移除 `html/template`，两个库依然庞大，原因在于它们使用 `init()` 函数在启动时将全部联合类型注册到 JSON 序列化器，导致所有类型均被引用。最终，作者改用直接 HTTP 调用替代两个 SDK，恢复了轻快的编译速度。

## [You're using a too-old browser](https://utcc.utoronto.ca/~cks/cspace-bad/cspace-old-browser.html)

Chris Siebenmann 撰写此说明页面，解释部分读者访问其 Wandering Thoughts 博客或 CSpace 维基系统时遇到拦截页的原因。自 2025 年初以来，网络上涌现出大量高流量爬虫（部分用于训练大语言模型），它们常伪造非常老旧的浏览器 User-Agent 字符串，尤其是过时的 Chrome 版本。为减轻个人服务器负载，作者部署了实验性策略，拦截所有版本过旧的可疑浏览器。若使用最新浏览器的用户被误拦，他欢迎对方附上完整 User-Agent 字符串直接联系排查。

除总体说明外，文章还针对常触发拦截的常见工具给出了特别提示。对于 Inoreader 和 Feedly 用户，作者确认并未屏蔽其官方订阅抓取器，但这两项服务偶尔会用伪造的旧浏览器 User-Agent 抓取页面，并错误缓存该报错页展示给读者。即使是最新版的 Vivaldi 浏览器用户，也可能需要关闭 User-Agent 品牌伪装功能，使浏览器标识为 Vivaldi 而非 Google Chrome。最后，他指出 `archive.today`、`archive.ph` 和 `archive.is` 等归档服务的抓取行为与恶意爬虫难以区分因此遭到拦截，并建议改用 `archive.org`。

## [From 13 minutes to 8 seconds: optimizing our log block worker](https://depot.dev/blog/optimizing-log-block-worker)

Depot 的 Wito Delnat 回顾了团队在六周内将日志块处理服务的 p99 延迟从 13.6 分钟降至 8 秒的优化历程。该服务从 S3 读取 gzip 压缩的 OTLP 日志，并行解码进排序缓冲区，再编码为 Parquet 块上传回 S3。首个瓶颈在内存：使用 `proto.Unmarshal` 会将 72 MB 压缩数据膨胀成约 6.5 GB 零散 Go 对象，极易内存溢出。团队改用基于 `protowire` 自研的扫描器，仅记录原始字节切片上的偏移量，并与标准解码器对照进行模糊测试。他们还将任务拆为两阶段以复用 RAM，并按估算大小调度热点分区，使磁盘溢出归零。

在 CPU 和网络方面，团队在生产环境持续运行性能分析器与全量追踪，逐个击破最大瓶颈而非凭直觉猜测。测量发现原本以为受限于磁盘的操作实为锁竞争，每次加锁批量追加 1,024 行后，8 通道基准测试耗时缩短 35%。团队将 Parquet 行组编码并行化，使写入阶段从 2.7 秒降至 0.8 秒，并自写 `parquetfooter` 与 `parquetappend` 替代重度依赖反射的 `parquet-go`，使页脚解码提速 4 倍、编码提速 13 倍。最后，采集端在写入 S3 前先按分区合批并排序日志，使 S3 读取流量减少了 76%。

## [Analyzers and Go vet](https://internals-for-interns.com/posts/analyzers-and-go-vet/)

Jesús Espino 基于 Go 1.27.5 深入解析了内置静态分析工具 `go vet` 的内部机制，该工具专抓语法合法但几乎必然出错的逻辑问题。实际上 `cmd/vet/main.go` 仅 22 行，全部工作交由 `unitchecker.Main(vet.Suite...)` 处理，而 `vet.Suite` 包含 35 个构建在与 `gopls`、`staticcheck` 共享的 `go/analysis` 框架之上的独立分析器。每个分析器结构体具备两种核心数据共享机制：`Requires` 在同一包内横向共享结果，典型如 `inspect` 将语法树展平为带 `uint64` 位掩码的事件切片，可跳过无关子树，速度比 `ast.Inspect` 快约 2.5 倍。

第二种共享机制 `FactTypes` 通过 `vet.out` 文件在包之间纵向传递信息，使 `printf` 等分析器能在被导入包中记录格式化包装函数，并在导入方检查调用。运行 `go vet ./...` 时，`go` 命令会像编译一样构建动作图，为每个包生成 JSON 配置文件 `vet.cfg`，并依据类型导出数据及依赖 `vet.out` 的内容哈希计算缓存键。在 vet 进程内，各分析器在 goroutine 中按有向无环图并行执行，并借 `sync.Once` 确保共享分析器只运行一次。此外，`go test` 也会默认运行 `go vet` 的可靠子集并遵循 `go.mod` 中的 Go 版本。

## [Announcing v1 of OpenTelemetry Go Compile-Time Instrumentation](https://opentelemetry.io/blog/2026/go-compile-time-instrumentation-v1/)

OpenTelemetry 社区正式发布 Go 编译期插桩项目的 v1 稳定版，这是 Alibaba 与 Datadog 自 2025 年初起共同推动的厂商中立合作成果。不同于 Java、Python、Node.js 或 .NET 可在启动时轻松挂载监控代理，Go 程序编译为单一静态二进制文件，过去开发者只能手动埋点或借助进程外 eBPF 代理。新工具通过 `-toolexec` 钩入标准 Go 工具链，在编译阶段自动向应用代码、第三方库及标准库注入 OpenTelemetry 链路追踪与指标采集，全程无需改动业务源码。

使用时，团队只需在开发机或 CI/CD 容器构建流程中将一行 `go build` 替换为 `otelc go build`。v1 版本开箱支持 `net/http`、`database/sql`、gRPC、Redis 及 Go 运行时指标，遵循 OpenTelemetry 语义约定，并允许通过自定义规则格式扩展新库。文章还对比了三种互补方案：可重新编译且不想改代码时选编译期插桩，无法重编译或需多语言覆盖时选 eBPF（OBI），特定业务需求则用手动 API。接下来团队将扩充支持库、接入 OpenTelemetry Registry 并进一步降低运行开销。

## [TinyGo 0.41 - The Big Release](https://tinygo.org/blog/2026/tinygo-0-41-the-big-release/)

TinyGo 发布 0.41 版本，主仓库包含 150 余项提交，新增对 Go 1.26 的支持，并在嵌入式硬件、WebAssembly 与开发工具方面取得重大进展。首要亮点是与 Espressif 和 Seeed Studio 合作，通过全新 `espradio` 包为单核 RISC-V 的 `ESP32-C3` 及双核 XTensa LX7 的 `ESP32-S3` 提供 WiFi 支持。开发者如今可用 Go 直接在 ESP32 上运行 Web 服务器或 MQTT 客户端，并借助 `espflasher` 无需外部工具直接烧录，同时附带面向 XIAO 开发板的八个示例。蓝牙及更多芯片支持也在开发中。

与此同时，TinyGo 与 Arduino 合作支持集成了可运行 Linux 的 Qualcomm Dragonwing QRB2210 处理器与 STM32U585 微控制器的混合开发板 Arduino UNO Q。用户可通过 USB-C 使用 `adb` 或经网络使用 `ssh` 烧录程序，完整调用 GPIO、ADC、PWM、SPI、I2C 接口以及已收录进 TinyGo 140 余款设备驱动库的板载 LED 矩阵。在 WebAssembly 方面，得益于 Microsoft 和 Fastly 成员的努力，TinyGo 凭借反射、标准库、WASI 与浏览器网络能力的显著提升，现已能编译并运行 `typescript-go` 编译器。最后，`-print-allocs` 标志已兼容 `go tool cover -html`，便于在资源受限设备上排查堆分配问题。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

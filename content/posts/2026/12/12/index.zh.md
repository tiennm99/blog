---
title: "Newsletter #144"
date: 2026-12-12
tags: ["AI-Assisted", "Go", "Rust", "Concurrency", "AI Agents", "Performance", "Cloudflare"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #144。*

## [Kimi K3 Performance Optimizations in vLLM: The Road to 2.8× Throughput](https://vllm.ai/blog/2026-09-13-kimi-k3-performance-optimization)

在发布当天就让 Kimi K3 在 vLLM 上跑起来只是第一步；要高效地提供服务，开发团队必须重新梳理整个系统，从调度器一直到 GPU 上的计算内核。测试在一台 B300 服务器上进行，输入 8K、输出 1K token，并启用推测解码。与 v0.27.1 相比，9 月 13 日的主分支在 1、4 和 16 个并发请求下，吞吐量达到原来的 2.2–2.8 倍，平均延迟降低 56–60%，首 token 等待时间降低 72–85%。两次测试都关闭了前缀缓存，因为旧版本在这方面有 bug。

有四项改动比较有代表性。第一，旧调度器总是按最大请求数预留 token 预算，因此请求较少时，一段长输入会被拆到多次前向计算中；新做法按实际请求数分配预算。第二，KDA 的循环状态直接在一次输入处理过程中保存检查点，避免为很短的尾段再跑一遍模型。第三，混合了推测与非推测请求的批次改用连续切片，不再复制张量，在并发数为 4 和 16 时吞吐量提升 5.2–7.7%。第四，MXFP4 的收尾步骤被合并到后面的内核中，延迟降低约 5%。此外，ReplaySSM 根据最近的输入重建状态，而不是在每个草稿位置都保存一份；而沿序列维度切分 KV 缓存，则在一项 12 万 token 的测试中把容量从 193 万提高到 1975 万 token。

## [Toward Recursive Self-Improvement: How GLM Built Its Own Inference Infrastructure](https://z.ai/blog/glm-built-its-inference-infrastructure)

Z.ai 讲述了他们如何把 GLM-5.3-Flash 部署到由超过 100,000 个中国产 AI 加速器组成的集群上，其中很多工作由一个运行在 GLM-5.3 之上的基础设施智能体完成。从模型适配到具备生产条件用了不到两周，端到端吞吐量提升到最初基线的三倍。主要的经验是：仅有模型的编码能力还不够，因为像“吞吐量下降 20%”这样的指标，并不能告诉智能体问题出在哪一层。因此，他们打造了“密集反馈”，即与某个具体改动或计算内核挂钩、获取成本低且速度快、并且可以客观验证的反馈。

在正确性方面，对比切分上下文与不切分上下文两条执行路径的结果，暴露出 KDA 内核中的累积误差，原因是矩阵乘法默认使用 TF32 精度；修复已合并到 Flash Linear Attention 项目。在系统行为方面，智能体发现 KV 缓存传输从不与 DeepEP 调用重叠执行，随后找到了原因：C++ 一直持有 Python 的 GIL 锁。在合适的时机释放锁之后，传输 KV 时的性能损失从 20% 以上降到 1% 以下。在性能方面，智能体把现有内核中的技巧提炼成“优化骨架”，借此消除了重复计算，使一个解码内核的速度达到上一个版本的 1.71 倍。团队承认这还不是递归自我改进：选择目标、划定边界和评估风险的仍然是人。

## [Migrating the GitHub Copilot runtime to Rust, using Copilot](https://blog.github.com/ai-and-ml/generative-ai/migrating-the-github-copilot-runtime-to-rust-using-copilot/)

Stephen Toub 讲述了把 GitHub Copilot 的智能体运行时从 TypeScript 重写为超过 800,000 行 Rust 的过程。这个运行时支撑着许多产品，但 SDK 必须单独启动一个 Node.js 和 V8 进程，既占内存又拖慢启动。团队没有一次性替换，而是直接在主分支上通过 128 个 PR 逐个迁移组件：每个 PR 加入 Rust 代码，同时删除对应的 TypeScript 版本，因此产品始终可以发布。大部分代码由 AI 智能体编写，主要由一名工程师统筹，token 花费约 120,000 美元，人力估计约三周。在一项排除了推理延迟的测试中，以进程内嵌入方式运行时，每秒完成的会话数从 7.55 提高到 120，而十个客户端带来的内存增量从 1,383 MB 降到 126 MB。

文章没有回避过程中出现的 bug：尽管代码全部编译通过，仍有数十个回归问题被发现并修复。例如，整数字段被声明成浮点数，导致 Go 和 C# 的 SDK 拒绝接收数据；又如 JavaScript 的 `||` 运算符在处理空字符串时被错误翻译。所有权和借用错误只占编译器诊断的 1.7%，因此作者认为，智能体的主要收益来自静态类型本身，而不是 Rust 独有的特性。他总结了几条原则：把目标说得非常清楚，在迁移之前先投入端到端测试，不允许智能体擅自修改测试，先翻译再重新设计，以及优化编译–测试循环。

## [AI Agents Can Think. Now They Can Pay.](https://blog.bytebytego.com/p/ai-agents-can-think-now-they-can)

互联网上的付款流程一直假定买家是人：打开页面、查看价格、填写银行卡，然后点击按钮。ByteByteGo 介绍了 Machine Payments Protocol（MPP），这是由 Stripe 和 Tempo 共同撰写、于 2026 年 3 月 18 日推出的协议，让 AI 智能体可以自行为服务付费。当智能体调用 API 时，服务器返回 HTTP 402，并附上一个“质询”，写明金额、币种、收款方和有效期。智能体将其与签名密钥上预先绑定的限额进行核对，带上付款证明重新发送同一个请求，然后收到结果和收据。所有信息都放在 HTTP 头中，便于软件解析。对于尚未付款的请求，服务器不得产生副作用，而且每份证明只能使用一次。

对于非常小的金额，手续费可能比付款本身还高，因此 MPP 引入了会话的概念：智能体先存入押金，每个请求附带一张签名欠条，到会话结束时服务器才通过一笔交易收取总额。不过，省去注册账户也让卖家失去了很多：他们只能看到一个公钥，不知道背后是谁，难以处理滥用或争议。MPP 也还没有定义退款流程，身份识别则作为单独的一层来构建。文章建议为每个部署分配单独的密钥，并设置限额、到期日和收款方名单，同时始终检查已签名数据中的金额，而不是相信描述文字。截至 2026 年 8 月，交易量只有约 30,000 笔。

## [Preventing Case-Mismatch Bugs with Go’s Type System](https://endisukaj.dev/blog/preventing-case-mismatch-bugs.html)

Endi Sukaj 在构建产品索引流程时遇到了一个恼人的 bug：搜索服务明明返回了结果，大部分产品却没有得到数据补充。他把 map 的键和返回的名称打印到日志里，立刻看到了原因：键是 "Product One"，而结果是 "product one"。名称在某个环节被转成了小写，因此不再匹配。调用 `strings.ToLower` 就足以修复，但作者希望借助 Go 的类型系统防止这个 bug 再次出现。

最初的想法是声明 `type NormalizedProductName string`。这样可以避免一部分混淆，但任何人仍然可以把未经规范化的字符串直接转换成该类型。更好的方案是使用一个包含未导出字段 `value` 的 struct，再配上构造函数 `NewNormalizedProductName`，由它去除空白并转为小写。其他包中的代码无法自行给 `value` 赋值，因此必须通过这个函数来创建规范化的名称。只包含一个字符串的 struct 仍然可以比较，所以能照常用作 map 的键。当 map 的键和搜索结果都使用新类型时，两边必定采用同一种规范化方式。规范化仍然在运行时进行，但编译器会阻止把原始名称用作键，让旧错误更难重演。

## [Go concurrency distilled](https://antonz.org/go-concurrency-distilled/)

Anton Zhiyanov 把 Go 并发编程的各个主题浓缩成一本小书，示例可以直接在页面上修改和运行，另有 PDF 版本。作者提醒，这是一份快速复习资料，不适合初学者。前半部分从 goroutine、通道和 `select` 讲到如何把它们组合成处理流水线的模式：返回结果通道的函数、完成通道、取消通道，以及三种错误处理方式。书中重温了许多容易忘记的细节：重复关闭通道或向已关闭的通道写入会引发 panic，读写 nil 通道会永远阻塞，而且只有当读取方需要知道数据已经结束时才有必要关闭通道。对于 `context`，父子之间较短的超时总是优先生效。

接下来的部分区分了两个常被混淆的概念。当多个 goroutine 访问同一份数据，且至少有一方在写入时，就会发生数据竞争；`-race` 标志可以帮助检测。而由执行顺序引起的错误，例如两次取款都通过了余额检查，即使每个单独的操作都是安全的，也可能逃过这个工具；通常必须用互斥锁把整组操作包起来。同样，把多个原子操作组合在一起，并不会成为一个原子操作。书中还介绍了信号量、`sync.Cond`、`sync.Once`、`sync.Pool`，以及带有假时钟的 `synctest` 包，它让依赖时间的代码几乎可以瞬间完成测试。最后讲解调度器如何把 goroutine 分配到操作系统线程上，以及用于在生产环境中诊断问题的指标、性能剖析和跟踪。

## [Rethinking Classical Concurrency Patterns — the Bil Edition](https://bil-lang.org/blog/rethinking-classical-concurrency-patterns-bil-edition/)

文章重新审视了 Bryan C. Mills 在 GopherCon 2018 上关于经典并发模式的演讲，逐一对比每种模式在 Go 和 Bil 中的写法。Bil 是构建在 Go 工具链之上的扩展，去掉了 `go` 关键字和带缓冲的通道，代之以 occam 语言风格的 `par`、`seq`、`alt` 块。演讲中的两条建议，“只在有并发工作时才启动 goroutine”和“通过通信来共享”，在这里由编译器强制执行。`par` 块总是等所有分支完成后才交还控制权，因此异步回调的写法根本无法表达，而固定大小的工作池也不需要 `WaitGroup`。Future 以及一方发送、一方接收的队列几乎可以原样迁移。

值得一读的是，文章对取舍讲得相当坦率。用一个缓冲进程取代条件变量，可以消除虚假唤醒和信号丢失，但如果不主动使用 `pri alt`，饥饿问题依然存在。Go 中的信号量只是一个带缓冲的通道，而在 Bil 中必须专门写一个进程，并为每个客户端准备一个通道。用 `close` 向多方广播没有直接对应的写法：每个通道最多只能在一个 `par` 分支中读取，因此必须事先知道等待方的数量，并分别向每一方发送。出于类似的原因，`errgroup` 式的批量取消也需要额外的工作。作为回报，通信结构可以得到静态检查，而不共享内存的进程可以安全地放置在相互独立的处理器上。

## [We're building multiplayer AI. Here's what we've learned so far](https://newsletter.posthog.com/p/were-building-multiplayer-ai-heres)

当多人一起使用 AI 工作时，常见的做法是在 Slack 里呼叫一个机器人。PostHog 认为这会造成瓶颈，因为来自众多应用的丰富信息被压缩成了扁平的文本。他们在 PostHog Desktop 中尝试了另一个方向，即“Space”，也就是容纳人、智能体和工作成果的房间。第一条经验是必须有共享的上下文，否则两个人之间的细微差异可能会被智能体放大。让用户自己编写 `CONTEXT.md` 文件的做法失败了：90 天内只有 64 人创建过，14 人编辑过。团队转而采用每晚运行的任务，把当天发生的事情记录到有版本管理的 Markdown wiki 中，并且只依据已经发布、已经合并或已经决定的工作，以避免错误推断。

第二条经验是，大部分协作发生在写代码之前和之后。早期数据显示，大家主要是独自写代码，也许是因为不愿让别人改变智能体的方向，而讨论仍然集中在 GitHub 的审查环节。最明显的机会在于规划、调研和交接，在这些环节中，由智能体生成的交互式页面可以帮助分享成果，而无需重新打开原来的会话。最后一条经验是，协作范围是人的问题：PostHog 的员工按团队创建 Space，也按产品领域、事故或工作类型创建，而且与预期相反，他们更喜欢先在私密模式下开始。团队正在尝试在创建 Space 时就询问目标。

## [Introducing Forge: the open source pipeline for generating SDKs, CLIs, docs, and more](https://blog.cloudflare.com/forge-open-source-generation-pipeline/)

Cloudflare 的 API 有超过 3,500 个操作，由数百个用多种语言编写的服务提供。使用以前的托管代码生成工具时，一个团队可能无意中破坏生成流程，直到发布时才被另一个团队发现，而且有些服务甚至已经彻底关停。因此，Cloudflare 自己构建了 Forge，这是一套采用 Apache 2.0 许可证的开源流程，用于从 API 定义生成 SDK、命令行工具和文档。Forge 在每个团队自己仓库的 CI 中运行：对每次改动进行规则检查，然后生成 CLI、文档和 SDK 的预览版本，可在合并之前安装试用。这个工具还很新，但已经在为 `cf` 命令生成输出。

它的不同之处在于转换器可以插拔，也可以串联。目前 Forge 接受 OpenAPI 输入，并且在设计上允许将来支持 AsyncAPI、GraphQL 或 Protobuf。一个步骤的输出可以作为另一个步骤的输入：由 OpenAPI 生成 TypeScript SDK，再由该 SDK 生成 CLI 和 Cap'n Web 的规范，后者是 Cloudflare 的远程过程调用系统。许多其他工具也支持串联，例如从 Go SDK 生成 CLI，但不允许用户自行决定顺序。Cloudflare 还在增加一种方式，把 `cf dev` 这类手写命令放回文档中，因为它们并非源自任何 API。从长远来看，团队希望借助 Forge 发布新的 API 大版本，同时不破坏旧客户端，毕竟 10 年来只有 v4 这一个大版本。

## [The road to the agentic browser: A Kitesurf update](https://blog.cloudflare.com/kitesurf-update/)

Kitesurf 是面向 AI 智能体的浏览器，完全运行在 Cloudflare Workers 上，于 8 月推出。这次更新加入了 WebMCP，这项标准允许网站公开 `searchFlights()` 之类的函数，供智能体直接调用，而不必模拟既慢又容易出错的点击操作。Kitesurf 还新增了对 CSS 布局、CSSOM、自定义元素、JSON 模块和 import map 的支持，同时改进了 iframe。团队使用开源测试套件 Web Platform Tests，在快速开发的同时保持质量：目前已通过超过 730,000 个子测试，比推出时多 500,000 个。

对智能体来说，重要的是整个循环的延迟，而不仅仅是页面加载速度。因此，`getAttribute` 或 `parentNode` 等常见的读取操作，现在直接在用 Wasm 实现的 DOM 内部得到响应，不必在 JavaScript 引擎 Boa 与 DOM 之间多次往返；字体也只在需要时才加载。因此，尽管支持了更多标准，运行时间和 CPU 用量与推出时相比几乎没有变化。Kitesurf 现已支持 Browser Run 的全部 API，可以配合 CDP、Playwright、Puppeteer 或 MCP 使用。把运行页面代码与绘制图像分开的架构，还允许将绘制环节移到外部：团队已经做出了一个版本，通过 Kitty 图形协议直接在终端窗口中显示网页，也可以用纯 ANSI 文本显示。Kitesurf 在测试阶段免费，每个账户设有限额，Cloudflare 仍然承诺会将其开源。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --

---
title: "Newsletter #73"
date: 2025-12-20
tags: ["AI-Assisted", "Newsletter", "Go", "Databases", "Performance", "Caching", "System Design"]
categories: ["Newsletter"]
---

*~~最近我才知道 [OpenRouter 已支持接入 Claude Code](https://openrouter.ai/docs/guides/guides/claude-code-integration)，所以今天试了一下。本文由 [Claude Code](https://claude.com/product/claude-code)、[Open Router](https://openrouter.ai/) 和 [Z.AI: GLM 4.5 Air (free)](https://openrouter.ai/z-ai/glm-4.5-air:free) 共同完成。~~ 欢迎阅读 Newsletter #73。*

## [System Design Deep Dive: Time Series Databases (TSDBs) Explained](https://designgurus.substack.com/p/system-design-deep-dive-time-series)

时序数据库（TSDB）专为持续按时间顺序流入的数据设计，比如 IoT 传感器读数、应用日志或服务器监控指标。每个测量值都带着时间戳，便于跟踪变化和发现趋势。文章介绍了三个核心特性。第一，利用差值编码和游程编码（run-length encoding），根据数据中的重复模式高效压缩。第二，通过保留策略（删除或归档旧数据）和降采样（把旧数据按更粗的时间粒度聚合，例如计算每小时平均值），自动管理数据的生命周期。第三，时间本身就是主索引，因此按时间范围查询很快，许多系统甚至能直接查询压缩数据。

与关系数据库相比，凭借列式存储、仅追加写入和按时间分区，TSDB 更擅长处理高频写入，以及“90 天内每分钟的平均值”之类跨较长时间的聚合。应用需要大量连接查询或经常更新单条记录时，关系数据库仍更合适。这也是准备系统设计面试时值得掌握的知识。

## [How Memory Maps (mmap) Deliver 25x Faster File Access in Go](https://info.varnish-software.com/blog/how-memory-maps-mmap-deliver-25x-faster-file-access-in-go)

系统调用需要切换到内核，频繁重复小操作时，这笔开销就很明显。Varnish Software 的 Per Buer 介绍了内存映射（mmap），把文件映射为虚拟内存的一部分，便可直接通过指针读取，省去使用 pread() 定位和读取的过程。作者对自己的 Go 库进行测量，随机查找从 416.4 ns/op 降到 3.3 ns/op，顺序遍历则从 333.3 ns/op 降到 1.3 ns/op。直接操作指针也减轻了内存压力、降低了延迟。

mmap 的弱点在写入。写入尚未驻留在物理内存中的页时，CPU 会触发缺页异常。操作系统必须分配新页并先读入文件内容，然后应用才能覆盖写入。因此，性能完全取决于相关页是否已经在缓存中。pwrite 的表现更容易预测，也正因如此，Varnish Cache 后来加了 malloc 后端，以及使用 io_uring 的 Massive Storage Engine。实际开发基于 HTTP 的文件系统时，作者用 mmap 改写了读取 CDB 的部分，该场景下的查找速度达到了原来的 25 倍。

## [Bloom filters](https://eli.thegreenplace.net/2025/bloom-filters)

布隆过滤器是 Burton Bloom 于 1970 年提出的概率数据结构，只需很少的时间和内存，就能快速判断元素是否可能属于某个集合。它像一种概率缓存。回答“不存在”时，可以 100% 确定元素不在集合里。回答“存在”时，仍有很小的概率是假阳性。因此，大部分查询结果为否定时，布隆过滤器特别有效。比如，在费力读取磁盘文件之前，先看看某个键是否可能在其中。它由一个长度为 m 位的数组和 k 个哈希函数构成。插入元素时，用 k 个函数分别计算哈希，并将对应的位设为 1。查询时，只要有一位为 0，就能马上判定元素不存在。

Eli Bendersky 用示例逐步说明了过程，并附上 Go 实现，通过双重哈希从两个哈希值生成 k 个哈希函数，同时给出选择最优参数的公式：m/n ≈ -ln(ε)/ln²(2) 和 k = (m/n)·ln(2)。对 10 亿个元素，若假阳性率为 1%，过滤器需要约 96 亿位（约 1.2 GB）和 7 个哈希函数。一次查询只需检查 k 个位，所以成本几乎恒定，与已插入的元素数量和数据特征无关。

## [What the heck is AEAD again?](https://ochagavia.nl/blog/what-the-heck-is-aead-again/)

AEAD（Authenticated Encryption with Associated Data，带关联数据的认证加密）是当今的加密标准。TLS 1.3 把所有加密算法都建模为 AEAD，作为 HTTP/3 基础的 QUIC 要求使用 AEAD，Google 的 Tink 库加密数据时也只支持 AEAD。作者分别解释了术语中的各个部分。“认证”是为了证明密文在加密后没有被篡改。过去，开发者要自行组合加密和生成 HMAC 两个步骤，很容易出错，Apple iMessage 的漏洞就是一个例子。libsodium 等库把两个步骤封装到同一个 API 中，降低了误用的可能性。

“关联数据”是保持明文、同时需要防篡改的数据。比如在聊天应用中，服务器需要读取 `conversation_id` 来路由消息。若中间人把该标识改为同一对用户之间的另一段会话，而接收方没有验证标识，消息仍能成功解密，却会在错误的上下文中处理。AEAD API 要求同时验证密文和关联数据。AES256-GCM 和 ChaCha20-Poly1305 等标准化的 AEAD 算法可在多种库和语言中使用。作者建议遵循 Tink 的推荐，只有系统有特殊要求时才另做选择。

## [Ceilometer: Uber's Adaptive Benchmarking Framework](https://www.uber.com/in/en/blog/ceilometer-ubers-adaptive-benchmarking-framework/)

Uber 每次引入新服务器规格、升级操作系统内核或修改配置，都要在进入生产环境前仔细验证。以前的流程靠人工，各团队各自为政，结果也散落在电子表格里。Ceilometer 为此而建，是一个自适应性能基准测试平台。它使用标准测试配置，让结果可以公平比较，把测试套件打包到容器里，让硬件供应商自行运行，并提供上下文完整的报告。系统架构包括在专用集群上调度分布式测试、接收并规范化结果的服务、Blob 存储、中央数据存储和分析服务。它支持合成测试，也通过 Odin 平台测试有状态数据库，通过 Ballast 测试无状态服务。

它主要有两个用途。一个是认证新服务器规格（shape qualification），从供应商仍在研发时开始，一直覆盖到服务器在 Uber 环境中运行。另一个是与服务负责人共同验证基础设施变更，帮助隔离、复现和修复性能回退。Ceilometer 近期还用于验证云服务供应商提供的“免人工干预”升级。接下来的方向包括深化 AI/ML 集成、扩大所支持的生态、增强异常检测，并增加按组件划分的利用率指标。

## [Useful patterns for building HTML tools](https://simonwillison.net/2025/Dec/10/html-tools/)

Simon Willison 把 HTML、JavaScript 和 CSS 都装在同一个文件里的小应用称为“HTML 工具”。过去两年里，他做了 150 多个这样的工具，大部分由 LLM 编写。文章总结了这些经验中的设计模式。每个工具保持为一个文件，省去 React 和构建步骤，从 CDN 加载依赖库。先用 Artifacts 或 Canvas 快速做原型，项目变复杂后再转用编程智能体。工具则另找地方自行托管，避开 LLM 平台沙箱的诸多限制。

技术上，作者建议把复制粘贴用作数据输入输出渠道，把状态放进 URL 方便分享，用 localStorage 存放密钥或较大的状态，收集支持 CORS 的 API（也包括直接从浏览器调用 LLM 的接口），并支持打开本地文件和生成可下载文件。Pyodide 和 WebAssembly 让浏览器还能直接运行 Python 或较重的库。他也鼓励制作调试工具来探索浏览器的能力，以旧工具为基础改造出新工具，并保存提示词和对话记录。最后，他邀请读者做一套自己的工具集，例如托管在 GitHub Pages 上。

## [Memory Allocation in Go](https://nghiant3223.github.io/2025/06/03/memory_allocation_in_go.html)

文章深入分析了 Go 运行时的内存分配机制，这些知识有助于优化应用性能。Go 分三层管理堆。mheap 在全局按页和 span 管理内存，mcentral 按大小类别分配 span，mcache 则是每个处理器 P 的私有缓存，可以快速分配而无需加锁。对象分为三类：tiny（小于 16 字节且不含指针，由专用分配器打包进 16 字节的块）、small（16 到 32,760 字节，由 span 按 68 个大小类别管理）和 large（超过 32,760 字节，直接从 mheap 分配）。

Goroutine 的栈起始大小为 2 KB，需要时会借助连续栈（contiguous stack）机制扩容为原来的两倍，从而取代旧版本中会带来性能问题的分段栈。编译器通过逃逸分析（escape analysis）决定变量放在栈上还是堆上，确保内存安全。文末的三个案例展示了如何减少分配：复用切片的底层数组，把多个变量放进一个结构体，以及用 sync.Pool 复用对象。理解这些机制，能帮助 Go 开发者写出高效代码，避免内存管理带来的性能问题。

## [System Design Masterclass: Building a Global CDN and Edge Caching Strategy](https://designgurus.substack.com/p/system-design-masterclass-building)

文章分步骤介绍如何设计全球内容分发网络（CDN）及边缘缓存策略，核心原则是将内容放到离用户更近的地方。先确定用户在哪里，把内容分为静态资源（图片、CSS/JS 文件、视频）和动态内容（API 响应、个性化页面）。接着选择在主要用户群附近有接入点（PoP）的 CDN 提供商，利用任播或优化的 DNS 做智能路由。规模很大的服务可以通过使用多家 CDN 增加冗余。随后配置缓存规则，为静态资源设置较长的 TTL（几天或几周），对动态内容谨慎使用较短的 TTL 或几秒钟的微缓存，并合理设计缓存键。

为了让用户及时看到新内容，可组合三种失效方式：让缓存随 TTL 自然过期、通过 API 手动清除，以及在文件名里加版本号。最后，持续跟踪缓存命中率，从多个地区测量性能，测试故障场景，并利用 CDN 的 DDoS 防护和 SSL 卸载功能。作者把 CDN 比作遍布全球的图书馆分馆，读者可以从最近的分馆借书，省去跑到总馆的路程。

## [Protect Your API: A Developer's Guide to Rate Limiting and Throttling](https://designgurus.substack.com/p/system-design-blueprint-designing)

任何系统的资源都有限。流量突然增加、机器人尝试猜测密码，甚至前端代码中的一个错误，都可能让服务器过载。限流（rate limiting）限定了一个用户在给定时间内可以执行某项操作的次数，就像公路上的限速标志。它能发现发出异常多请求的 IP 地址，减轻部分 DDoS 攻击的影响。限流也能公平分配资源，避免一个“吵闹的邻居”拖慢所有人的应用，并能在多次登录失败后锁定登录，阻止暴力猜测密码。

限流通常设在应用层或中间件层。系统通过 IP 地址、用户 ID 或 API 密钥识别各个请求，再把近期调用次数与允许的阈值比较。超限请求会被拒绝，并返回 HTTP 429 Too Many Requests。文章介绍了四种常用算法。令牌桶（Token Bucket）允许短时间内的流量突发，Amazon 和 Stripe 都有使用。漏桶（Leaky Bucket）按固定节奏平滑请求流，适合数据库写入。另两种是固定窗口（Fixed Window）和滑动窗口（Sliding Window）。后半部分还讨论了用 Redis 实现分布式限流，这也是系统设计面试中常见的话题。

## [ACID vs BASE: The System Design Interview](https://designgurus.substack.com/p/acid-vs-base-the-system-design-interview)

所有大型系统都要权衡速度和可靠性，设计数据库时则要在 ACID 和 BASE 两种理念间选择。ACID 是严格的“完美主义者”，也是 MySQL、PostgreSQL 等关系数据库的黄金标准。原子性（Atomicity）确保事务要么完整执行，要么借助日志回滚。一致性（Consistency）要求数据满足模式约束。隔离性（Isolation）通过锁防止两个人同时买到最后一张票。持久性（Durability）把数据写入预写日志，避免故障后丢失。ACID 的弱点在于，数据分布在数百台服务器上时，很难横向扩展。

BASE 面向大数据时代，常见于 Cassandra、DynamoDB 和 MongoDB 等 NoSQL 数据库。系统始终可以响应（Basically Available），副本同步期间状态可能自行变化（Soft State），数据最终会达到一致（Eventual Consistency）。就像在 Instagram 上刚发了照片，朋友可能要几秒后才能看到。ACID 适合金融系统、库存管理和医疗记录。BASE 适合社交网络、实时分析和内容分发。简单来说，ACID 比较悲观，要把所有东西锁住。BASE 比较乐观，先尽快运行下去。如何选择，取决于这样一个问题：“如果数据有 2 秒钟不准确，会有人因此损失钱吗？”

## [Hash tables in Go and advantage of self-hosted compilers](https://rushter.com/blog/go-and-hashmaps/)

Go 没有内置的集合类型，所以开发者常用 map 来保存不重复的值。常见技巧是用 `map[int]struct{}` 代替 `map[int]bool`，因为空结构体的大小为 0 字节，按理说值这一部分便不占内存。但作者在实际环境里用了这个技巧，内存消耗却没有变化。Google 和 LLM 都声称这个技巧在 Go 1.24 中依然有效，LLM 即使开启网页搜索也这么说。

Go 编译器用 Go 本身编写（self-hosted compiler），所以作者很容易阅读运行时的源代码，找出原因。从 Go 1.24 起，map 改用 Swiss Tables 实现，键和值存在同一个槽位结构体里。结构体的最后一个字段如果大小为 0，编译器会强制让它占用 1 字节，以免指针越过内存边界，再填充 7 个字节，使其满足 int 类型键的 8 字节对齐要求。bool 同样占 1 字节，所以两种写法的内存用量相同。在 Go 1.24 之前，键和值分别放在两个数组里，使用 `struct{}` 时编译器可以完全省去值数组。由此得出的经验是，这个旧技巧不仅已失去作用，还会让代码更难读，而且别全信 LLM 的话。

## [Gist of Go: Concurrency](https://antonz.org/go-concurrency/)

《Gist of Go: Concurrency》是 Anton Zhiyanov 的交互式书籍，通过练习从基础讲解 Go 并发编程。很多资料介绍完 goroutine、channel 和 select 就让读者自行摸索，或只是列举并发模式，省略原理说明。这本书侧重让读者理解这些工具，知道怎样正确运用。每道练习大约用一页代码就能解完，同时又贴近实际场景。练习可以直接在浏览器里运行，有自动测试即时反馈，也有附带讲解的参考解答。读者只需掌握 Go 基础（学到接口和错误处理），即使没接触过 goroutine 或 channel 也能学。

内容从 goroutine、channel、流水线、时间和 context 讲到等待组、数据竞争、竞态条件、信号量、通知机制、原子操作，最后介绍测试和内部机制。书里有 500 多个交互式示例和 50 道附解答的自测练习，PDF 共 448 页，所有内容都是作者原创，未用 AI 生成。它源自作者于 2022 年开设的 Go 并发课程，迄今已有 250 名学员完成，平均评分为 5 星。读者可以在线阅读，也可以购买以解锁全部练习。

## [The State of AI Coding 2025 | Greptile](https://www.greptile.com/state-of-ai-coding)

Greptile 发布了一份关于 2025 年 AI 软件开发趋势的跨行业报告，依据是该工具审查过的拉取请求的内部数据，以及 PyPI 和 npm 上公开的包下载数据。工程团队速度方面，2025 年 3 月到 11 月，PR 大小的中位数增加 33%（从 57 行改动增至 76 行）。每位开发者的代码行数增加 76%（从 4,450 行增至 7,839 行），其中 6–15 人的中等规模团队增加了 89%。工具采用方面，mem0 占 AI 记忆软件包市场的 59%。向量数据库市场的领跑者优势仍不明显，Weaviate 以 25% 居首。CLAUDE.md 是最普及的 AI 规则文件格式，占 67%。Anthropic SDK 的月下载量增至原来的 8 倍，达到 4,300 万次，LiteLLM 则增至原来的 4 倍，达到 4,100 万次。

模型趋势方面，OpenAI SDK 仍以 1.3 亿次下载领先，但 OpenAI 和 Anthropic 的下载量之比已从 2024 年 1 月的 47:1 降至 2025 年 11 月的 4.2:1。性能比较测试了 GPT-5.1、GPT-5-Codex、Claude Sonnet 4.5、Claude Opus 4.5 和 Gemini 3 Pro 作为编程智能体后端的表现。Anthropic 的两个模型返回首个 token 最快（p50 低于 2.5 秒），OpenAI 的两个模型吞吐量最高，而 Gemini 3 Pro 在两个指标上都最慢。报告最后汇总了基础模型和相关应用的新研究。

## Bonus

### 图片

![A Guide to Retry Pattern in Distributed Systems](https://substackcdn.com/image/fetch/$s_!VQTW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fee73de9e-d2ee-407a-ac6e-93679bdd887d_2250x2624.png)


**评价：** *处理 URL 的速度很慢。和以前比，光是处理 1 个 URL 就多花了我不少时间。摘要忽长忽短，有时还夹杂中文字符（看起来是 Z.AI 模型的缘故）。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

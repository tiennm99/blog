---
title: "Newsletter #113"
date: 2026-06-24
tags: ["AI-Assisted", "Newsletter", "Rust", "AI Engineering", "Infrastructure", "Performance", "Database"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #113。*

## [Migrating from Go to Rust](https://corrode.dev/learn/migration-guides/go-to-rust/)

Matthias Endler 为正在考虑将服务从 Go 迁移到 Rust 的后端团队写了一篇长篇指南。重点不是“Rust 总比 Go 快”，而是 Rust 能把许多风险交给类型系统，让编译器在代码进入生产环境前就发现问题，包括 `nil` 值、错误处理、数据竞争、资源生命周期和所有权（ownership）。Go 更重视整个团队的工作效率，编译快、标准库强大，goroutine 也易用。Rust 的编译器更加严格，无须垃圾回收，并提供 `Result`、`Option`、trait 和 `Send`/`Sync` 检查。Go 的常用写法也要找到对应方式，将 `if err != nil` 改写为使用 `Result` 和 `?`，将 `nil` 对应到 `Option`，用 trait 对应 interface，确实有需要时再把 goroutine 改成 task。

最实用的部分是迁移策略。先从热点路径、worker 或边界明确的服务着手，保留原有 API，再用绞杀者模式通过网关逐个端点转移流量，避免一次重写整个系统。`cgo` 可以用，但往往比把 Rust 部分拆成独立服务更复杂。作者也直言迁移成本，借用检查器让第一个月比较吃力，编译更慢，异步函数染色令人头疼，某些领域的生态仍然较小。因此不必完全放弃 Go。Go 依然适合 Kubernetes 工具、CLI 和“乏味”的胶水服务。对于基础服务，如果可靠性、P99 延迟，以及 nil 或数据竞争等错误带来的运维成本超过学习和构建成本，投入 Rust 就更值得。

## [AI Engineering for Developers](https://www.lucavallin.com/blog/ai-engineering-for-developers)

Luca Cavallin 为熟悉后端、HTTP、队列、Kubernetes 和生产运维的开发者写了一篇 AI 工程长篇指南。他的核心观点是，将 LLM 引入产品时，模型并不是产品的全部，真正创造价值的是模型外围的系统，包括提示词、RAG、评估、智能体、推理（inference）、可观测性、安全和成本管理。因此，这项工作更接近后端工程，与训练模型的工作有很大不同。AI 的输出难以用绝对的对错来判断，也可能随模型、提示词或数据而变。要上线，一个演示还远远不够。需要准备评估数据集，在每次修改提示词或模型时做回归测试，并从一开始就安排金丝雀发布和监控。

文章从基本概念讲到实际做法。先按任务、成本和延迟选模型，在考虑 RAG 前先做好提示词工程。把 RAG 主要当成搜索问题来解决，混合搜索、重排序器、文档切块和来源引用比塞入更多上下文更重要。只有提示词和 RAG 都帮不上忙时才微调。用缓存、批处理和模型间路由优化推理。文章将智能体描述为调用工具的循环，需要清晰的模式定义、受限的权限、全程追踪，以及危险操作的审批步骤。生产环境部分强调防护措施、针对提示词和模型变更的独立 CI/CD 流程、按功能分摊成本，以及把每个智能体当作一个服务来管理，为其设置独立身份、最小权限和审计日志。

## [The invisible engineering behind Lambda’s network](https://www.allthingsdistributed.com/2026/04/the-invisible-engineering-behind-lambdas-network.html)

All Things Distributed 上的文章回顾了 AWS Lambda 背后近十年的网络基础设施优化。客户看不见这些工作，但能感受到函数的启动更快、更稳定。最初的问题出在 Lambda 接入 VPC 时的冷启动。系统除了创建 Firecracker microVM、启动运行时，还要构建通往客户 VPC 的专用网络路径，而创建 Geneve 隧道一度位于热点路径上。Lambda 团队采用 eBPF，省去维护自有内核补丁的负担。团队用占位 VNI 预先创建隧道，再在拿到实际 VNI 后覆盖报头，把隧道创建延迟从约 150 ms 降到 200 微秒。

更值得借鉴的是，他们如何处理每个 worker 多达 4,000 个网络的规模。团队在 worker 启动时就预先创建好 tap、veth、命名空间和规则，省去了每次调用函数时的创建工作，把随负载变化的开销变成一次性固定成本。他们用 eBPF 无状态地改写数据包，替代有状态 NAT，将 NAT 设置延迟降到原来的百分之一。把各个槽位的专用规则移入对应的命名空间后，根命名空间里 125,000 多条 iptables 规则减到了 144 条静态规则。团队还调整了创建网络的顺序，并分批挂载 eBPF，减少 RTNL 锁争用。规模大了，iptables 规则、conntrack，甚至一把内核锁，都可能成为瓶颈。最终，他们为常规工作负载和 SnapStart 建立了统一拓扑，让快照的网络容量达到原来的 20 倍，还将方案重新封装，供 Aurora DSQL 共用。

## [Selective Test Execution at Stripe: Fast CI for a 50M-line Ruby monorepo](https://stripe.dev/blog/selective-test-execution-at-stripe-fast-ci-for-a-50m-line-ruby-monorepo)

Aditya Anchuri 介绍了 Stripe 如何让一个约 5,000 万行的 Ruby monorepo 保持快速的 CI。代码库有近 100,000 个测试文件和 120 万个测试单元。串行运行全部测试约需四个月，而 Stripe 每周约有 50,000 次构建。选择性测试执行（Selective Test Execution，STE）系统解决了这个问题，平均每次构建只运行约 5% 的测试（中位数不到 0.5%），所需算力不到每次全量运行的 10%。

巧妙之处在于，Stripe 没有勉强为 Ruby 做静态依赖分析，而是在运行时观测。Ruby 的元编程、动态分派、配置和自动生成的文件，会使静态依赖分析漏掉依赖，或给出过于保守的结果。团队通过 `LD_PRELOAD` 加载内部 C++ 库，拦截所有打开文件的操作，把读取的文件与正在运行的测试关联起来，并将这种跟踪扩展到子进程。`open` 路径只记录最低限度的日志，聚合和索引都在热点路径之外进行。日志被汇总成 Roaring Bitmap 索引，将变更文件映射到需要运行的测试。索引存了约 30 亿个数据点，查询仍然很快。团队用 `hashdeep` 检测变更，除了 Git 中的文件，也能覆盖自动生成的文件。STE 还需要可复现的基线数据和适合实际 CI 的保障措施，包括始终重跑当前失败的测试、始终运行用 glob 匹配文件的测试、按变更文件清单运行 linter，以及在 MongoDB 中保存元数据和 Monotonic Revision ID，便于按提交顺序快速选取基线。

## [Being oncall taught me everything](https://yaoyue.org/blog/2026-oncall/)

Yao Yue 回顾了为 Twitter 的分布式缓存系统值班的 7.5 年。这项服务的吞吐量最高，也最常遇到严重事故。文章坦率地写到了值班的艰辛，也认为，正是与生产环境朝夕相处，才让作者形成了基础设施工程师的思维方式。值班让作者认识到，规模大了，可预测性比大多数情况下跑得快更重要，尾延迟比中位数更重要。简单清晰的架构能在危机中救场。扎实的运维离不开细致的观测、一致的配置、便于自动化的设计和合理的默认值。这些要在最初设计时就考虑进去，靠上线前两周仓促打补丁做不到。

更难忘的是与人共事的经验。定期重启 Memcached 原本是为了防止全站故障，有时却会引发故障。作者学会了选择风险较低的时段、提前通知大家，最重要的是犯错后主动承担责任，因为这是重新赢得同事信任最快的办法。许多故障之所以能解决，靠的是坚持缩小排查范围，以及来自基础设施各个领域的同事帮忙，包括运维和内核工程师、上游服务负责人、管理者和值班搭档。作者直言，看到软件在生产环境中运行并出过故障，工程师才算真正理解它。开发者也应参与自己所写软件的部署、监控和排障。

## [Claude as your performance analysis partner](https://developers.redhat.com/articles/2026/05/29/claude-your-performance-analysis-partner)

Archana Ravindar 试着用 Claude 辅助分析 Go 的 CPU 性能剖析数据和执行追踪，重点考察 POWER10 架构上的 Green Tea 垃圾回收器，使用 `sweet` 基准测试套件。Claude 的价值不在于直接写出正确的补丁，而在于能快速读取 `pprof`、汇编转储或追踪时间线等庞大且难读的材料。例如，Claude 指出了 `runtime.tryDeferToSpanScan` 中的热点路径，发现先做原子 `Load8`、再做 `Or8` 的模式，建议合并成一条 `Or32` 指令。实验结果反而更慢，Claude 也帮助解释了原因，是伪共享和 GC worker 之间的争用。这个例子说明，减少原子指令不一定能提速。

Claude 也能辅助底层分析，例如对照汇编确认编译器没有缓存 `q.class.sizeclass`，按性能剖析中的热点程度给 GC 的 TODO 排序，以及建议在追踪中留意哪些现象，比如 GC 期间处理器空闲、标记辅助出现空档、GC 运行过于频繁，或 `gcMarkDone` 持续太久。作者区分了两种工具的作用。性能剖析告诉你开销在哪里，追踪则帮助理解系统为什么卡住，特别是涉及垃圾回收和调度时。每项建议仍要重新测量，因为缺少上下文时，很容易错判依赖架构、缓存行、指令集或寄存器压力的优化。Claude 最适合用来缩小排查范围、列出调查事项，结论仍要交给基准测试。

## [Things you didn't know about indexes](https://jon.chrt.dev/2026/04/15/things-you-didnt-know-about-indexes.html)

Jon Charter 用一个易懂的例子解释 Postgres 的索引。索引像书的目录，让数据库沿着排好序的结构查找数据，省去扫描整张表。重要的取舍是，读得更快，写得就更慢。写入数据（`INSERT`、`UPDATE`、`DELETE`）时通常还要更新索引，并负担后续清理的成本。索引也占用存储空间和缓存，让查询规划器需要考虑更多方案。因此，“给所有东西加索引”很少是好策略。

最实用的部分是介绍哪些常见错误会让索引用不上。复合索引依赖列的顺序，必须按实际查询模式安排。比如 `(type_1, type_2)` 有助于按 `type_1` 或同时按两列查询，但只按 `type_2` 过滤时通常效率较低（PostgreSQL 18 的跳跃扫描能改善部分情况）。对列应用 `lower(name)` 之类的函数，会让 `name` 上的普通索引被跳过，因为数据库需要一个按 `lower(name)` 这个表达式排序的结构。隐式类型转换也会产生类似的影响。可以用 `EXPLAIN` 或 `EXPLAIN ANALYZE` 确认规划器实际选中了哪个索引，而不是靠猜。文章还介绍了函数索引、用于少量数据子集的部分索引（例如软删除记录或满足 `is_legendary = true` 的记录），以及通过 `INCLUDE` 建立的覆盖索引，后者可以让部分查询使用 `Index Only Scan`。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

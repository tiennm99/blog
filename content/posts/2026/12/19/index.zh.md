---
title: "Newsletter #158"
date: 2026-12-19
tags: ["AI-Assisted", "AI Agents", "LLM", "Go", "PostgreSQL", "Software Architecture", "Performance"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #158。*

## [Brownfield Agentic Engineering](https://addyo.substack.com/p/brownfield-agentic-engineering)

Addy Osmani 分享了如何在历史悠久的存量系统（brownfield）中安全地部署 AI agent——在这类系统里，团队隐性知识、遗留服务与跨团队约束往往存在于代码仓库之外。作者认为不应放任 agent 自由修改，而应由人类将代码库划分为三个区域：绿区拥有完善的测试与良好的隔离性，允许 agent 在紧凑循环中工作；黄区质量参差不齐，修改前必须先编写刻画现有行为的表征测试；红区涵盖认证、计费、权限等敏感模块，每一步都需要人类结对把关。

团队只应记录代码本身无法表达的信息，如业务细节、历史背景与架构权衡。针对黄区与红区，应将只读调研阶段独立出来，沉淀持久的理解文档后再在新上下文中规划，审查阶段则依据验收标准重新开始。审查中反复出现的意见应沉淀为运行框架（harness）里的自动检查规则、hook 或测试。在系统现代化改造时，应先用表征测试或像 Netflix 那样比对真实流量来锁定现有行为，再以完整单元推进迁移并删除旧路径。结合 Bun（11 天内将 535,000 行 Zig 迁移至 Rust）、Asana 与 Shopify 的实践，作者强调只有在验证机制可靠后才应并行扩展，并应以真实缺陷与已移除的遗留依赖来衡量进展。

## [Run 40% more post-training experiments on the same GPUs with llm-d time-slicing](https://llm-d.ai/blog/increase-researcher-velocity-rl-llm-d-time-slicing)

Aishu Kamal 与 Sunil Arora 展示了 `llm-d` 协作时间片切分（co-operative time-slicing）在同一 GPU 集群上并发运行多个全参数 LLM 后训练任务的实证结果。与可共享冻结基座模型的 LoRA 不同，SFT 或强化学习（RL）等全参数训练要求每个任务独占全部权重与优化器状态，迫使研究团队不得不在排队等待与独占 GPU 之间取舍——而 RL 在生成与训练间交替时，独占 GPU 有 30%–74% 的时间处于闲置。

作者将 `llm-d` 技术栈集成进基于 Kubernetes 的自托管微调服务 OpenRL，该服务提供 Tinker 风格的原语 `generate_samples`、`forward_backward` 与 `optim_step`。借助 Kubernetes Dynamic Resource Allocation 超额分配硬件，每个工作单元只需包裹 `acquire()` 与 `yield()`，即可由 TimeSlice Orchestrator 轮流授予 GPU 独占权，并由 Snapshot Agent 在 VRAM 与主机内存间快照和恢复状态。在 2 块共享 NVIDIA H100 GPU 上并发运行三项异构任务（使用 Qwen3-1.7B 的 Text-to-SQL RL、Qwen2.5-7B 的 Math RL 与 Gemma 4 E2B 的 Dialogue SFT）仅耗时 39 分钟，而串行运行需 54 分钟（同等时间多运行 40% 实验，GPU 小时数从 1.80 降至 1.30，节省 28%）。相比 6 块独占 GPU，该方案减少 67% 物理 GPU 数量并节省 38% GPU 小时数（从 2.10 降至 1.30），训练 GPU 利用率从 15.6% 翻倍提升至 34.2%，且收敛质量保持不变。

## [Training a 4B model to produce 81% faster query plans than Postgres](https://rohanbansal.com/qorl)

Rohan Bansal 分享了一项实验：训练 4B 参数开源小模型（`empero-ai/Qwen3.8-4B-Distill`）生成 `pg_hint_plan` 提示，使 PostgreSQL 执行重复分析查询的速度超越默认计划。选择连接顺序属于 NP 难问题；PostgreSQL 依赖列统计信息与均匀分布假设，面对倾斜数据时容易严重误估行数。作者构建了包含六个工具的 `qo-agent` 框架，供模型查询表结构、列统计和默认计划，并输出可编译为 SQL 提示的 `PlanAction`，在 CEB（13,646 条查询）上训练，并在确认连接图无重叠后于 JOB（IMDb 的 113 条查询）上评估。

为降低四个并发 PostgreSQL 容器的测量噪声，将 `shared_buffers` 从 128 MB 提升至 2 GB 后数据可常驻缓存，等价计划误判率下降四倍（从 5.0%–5.4% 降至 1.2%–1.8%），JOB 总耗时也从 95 秒缩至 60 秒。原始 4B 模型在 113 条查询中有 99 条无法生成有效计划，因此作者先利用 400 条 GPT-6 Astra 轨迹通过 2,120 万参数 LoRA 进行离策略蒸馏以教会模型使用框架，取得 1.16x 加速。随后作者采用带锚点的 GRPO 变体避免误奖与默认计划等价的方案，并通过 Tailscale 连接 Lambda 上的 2x H100 与家中的四个 PostgreSQL 容器，以租借 worker 方式并发执行 20 条采样轨迹。经过 1,200 步更新（总成本约 1,200 美元），三次采样取最优达到 1.81x 加速，总延迟降低 44.7%（68 条提速，0 条退化）。

## [Lisp to Go transpiler in 500 lines of code](https://blog.bilus.dev/posts/lisp-to-go-transpiler/)

在将 Phoenix LiveView 移植到 Go 的过程中，bilus.dev 的作者尝试了 `jennifer` 与 `dave/dst` 等多种 Go 代码生成工具后，抽离出名为 `qudy` 的独立库。该库允许在以反引号开头的注释（`//\``）中直接编写 Go 代码模板，支持 `~name` 变量插值、`~{expression}` 表达式以及行尾反斜杠拼接行，而外层的循环与条件仍是易读的普通 Go 代码。为检验该库的能力，作者用不到 500 行代码实现了一个从类 Clojure 的 Lisp 方言到 Go 的转译器，从而直接借力 Go 的类型检查器与库生态。

代码生成分为两层：`qudy` 先处理编译器模板生成一个 Go 程序，再由该程序解析 Lisp 并输出目标 Go 代码。词法与语法解析阶段使用标准库 `text/scanner` 切分词元，并递归构建由单个元素（`atom`）与嵌套集合（`kids`）组成的 `form` 树，暂不赋予语义。代码生成阶段检查每个列表的首元素：算术运算输出带括号且显式转换为 `int64` 的表达式，`defn` 则读取 Clojure 风格的类型标注（`^int64`）生成完整 Go 函数，并为末尾表达式自动补上 `return`。`examples/lispg` 中的完整版已支持局部变量、条件分支、闭包与同构列表，足以实现递归版 `map`、`reduce`、`filter`、打印目录树以及用 `net/http` 运行小型 HTTP 服务器。

## [Four ways to pay an order in Go](https://viviersoft.com/blog/ddd-go-2-four-ways-to-pay-an-order/)

延续 Go 领域驱动设计（DDD）系列文章，Valentin Vivier 通过四个版本重构订单支付功能，逐步将业务逻辑与数据库解耦。版本 0 是常见写法：开启 PostgreSQL 事务，用 `SELECT ... FOR UPDATE` 锁行，经四个 `if` 检查（已取消、已支付、金额不符）后执行 `UPDATE`。这种方式直观易懂，却将业务规则焊死在数据库连接上，测试时必须启动 PostgreSQL 或模拟 `*sql.DB`，且订单生命周期散落各处。版本 1 按经典 DDD 将规则收拢到 `Order` 聚合对象，通过 `Pay`、`raise`、`apply` 与 `changes` 实现无数据库测试，但仍存在四个缺陷：直接修改状态字段会绕过 `raise`、决策与状态变更耦合、领域逻辑内调用 `time.Now()` 以及在领域实体里夹带基础设施状态 `changes`。

在版本 2 中，作者将对象拆分为两个不接触数据库和时钟的纯函数：`decide(OrderState, OrderCommand) ([]OrderEvent, error)` 接收状态与命令（携带外部传入的 `Now`）返回新事件或错误，`evolve(OrderState, OrderEvent) OrderState` 借助 Go 的值语义更新状态。版本 3 使用泛型 `Decider[C, S, E]` 与统一 `Handle` 函数将其抽象为 Jérémie Chassaing 提出的 Decider 模式。该方案支持无需 mock 的 `given/when/then` 表驱动测试、借助封闭和类型（`//sumtype:decl`）检查分支完备性、版本冲突时安全重试，并同时适用于事件溯源与常规 CRUD——但作者提醒不要对简单数据过度使用。

## [happytoolin/unolog: unolog emits one structured, canonical event per request for Go services. Formerly happycontext.](https://github.com/happytoolin/unolog)

`unolog`（原名 `happycontext`）是一个面向 Go 服务的日志库，核心理念是为每个 HTTP 请求或后台任务只输出一条结构化的规范事件，而非大量零散、缺乏上下文的日志行。该库要求 Go 1.25+（`gin`、`echo`、`fiberv3` 需 Go 1.26），启动时将配置编译为不可变的 `*unolog.Runtime`，内置 `net/http`、`gin`、`echo`、`fiber` v2/v3 及 `worker` 集成。处理请求时可通过 `unolog.Add` 或零分配的强类型 `unolog.AddFields` 附加上下文，数据先写入预写日志（WAL）缓冲区，待请求结束时再一次性生成单条记录。

该库提供 `slog`、`zap`、`zerolog` 适配器以及两个零外部依赖的 JSON 输出目标：同步的 `JSONSink` 与在后台 goroutine 写入的异步 `AsyncJSONSink`。灵活的采样链（`ChainSampler`）始终保留错误与 panic，同时通过字段上限（`MaxFields` 默认 256）、字符串长度限制（`MaxValueBytes` 默认 32 KiB）与 panic 隔离保证日志永不拖垮应用。在真实结账路由基准测试中（95% 成功、5% 失败，涵盖 15 组路由与日志器组合，Apple M4、Go 1.27），`unolog` 较直接写日志提速 32%，单次请求操作系统写入次数从 5.95 降至 1.00，日志字节数减少 50%（堆内存增加 39%，分配次数增加 32%），而被采样丢弃的空生命周期仅耗时 204 ns、产生 2 次分配。

## [Why Do LLMs Lie?](https://blog.bytebytego.com/p/why-do-llms-lie)

ByteByteGo 通过一个 AI 客服助手的例子解析了 LLM 产生虚假信息（幻觉）的原因：助手自信承诺 30 天内可退款且 5 个工作日到账，但公司实际政策仅为 14 天且无时效承诺。这并非有意撒谎，而是基于概率预测下一个 token 的必然结果：流畅的语句与笃定的措辞并不能证明事实正确。错误可分为三类且彼此重叠：事实幻觉（违背现实）、忠实度幻觉（违背所给文档）以及编造（凭空捏造条款、确认号或引用）。此外，训练评估机制很少奖励承认不确定，从而诱导模型盲目猜测，而未经校准的自报置信度同样不可靠。

为提升 LLM 应用的可靠性，作者提出了分层防御策略。首先利用 RAG 提供最新、范围明确且未割裂关联条件的政策文档，并结合工具调用（API）查询真实客户数据，仅在系统返回成功后才确认操作完成。应用还应设计合法的证据不足状态（如“需要人工审核”），清楚区分已知信息与缺失项。最后，不应将思维链（chain-of-thought）或调低 `temperature` 视为准确性的保证，而应增加独立步骤核验每项论断与引用，并将明确无歧义的规则交给常规代码处理。

## [Commit Description as a Thinking Tool](https://yedhu.me/posts/commit-description-as-a-thinking-tool/)

Yedhu Krishnan 分享了在 AI agent 辅助编程时代坚持手写 commit 描述、将其作为思考工具的习惯。过去，作者常花五到十分钟撰写并通读重大变更的提交说明，以集中沉淀上下文，阐明“做了什么”以及更关键的“为什么这么做”。有时采用第一人称（如“我这样做是因为……”、“我先这样处理直到我们……”）不仅方便同事和未来的自己回溯原因，重读代码并总结的过程本身也能促使重新审视设计决策、发现更优解。

在使用 AI agent 后，代码与 commit 描述常一并由 AI 生成，但作者认为 AI 撰写的描述暗藏风险。由于真实背景分散在聊天工具、项目管理软件或线下讨论中，缺乏真实原因的 AI 会编造听起来合理却完全错误的解释。即便提供足够上下文让 AI 写得头头是道，也只有人类能验证代码是否真正符合意图。因此，作者选择亲手撰写提交信息与描述：如果自己都说不清“为什么”，就说明正在交付一段自己并不理解的代码——同时这也能迫使开发者明确记录 AI 无法推断的临时方案退出条件。

## [Code you didn't write](https://jaredpalmer.com/blog/code-you-didnt-write)

Devin 背后的团队 Cognition 工程副总裁 Jared Palmer 探讨了当开发者不再亲手敲代码时，工程“品味”所扮演的角色。手写代码时，判断力会随着打字速度悄然发挥作用：起名、拆分过长函数或合并重复分支。打字的缓慢无意间限制了糟糕决策造成的破坏，而 AI 编程工具消除了这种缓慢，以快于阅读的速度生成数百行看似合理的代码。

许多人认为品味如今变成了审查时的过滤器，但这种看法忽略了最关键的部分。评判他人写的代码本就比自己写更难——尤其是看起来“还行”的代码——而且等到审查阶段时，该做什么、如何划分结构、舍弃什么等核心决定早已尘埃落定。如果真正的问题是在三处重复拉取了相同数据，你却要求加一层缓存，AI 只会为错误方案写出漂亮的缓存，而不是删掉两次多余调用。AI 模型容易学会语法、命名等局部品味，却很难掌握与具体问题绑定的品味：哪些是本质复杂度、哪些是偶然复杂度，以及明年哪部分会变化。因此，善用 AI 的最佳方式是把更多时间花在深入思考问题本身，而非一味打磨提示词。

## [Ultra Ethernet 1.1 extends the specification to scale-up networks and adds programmable congestion control](https://www.networkworld.com/article/4235340/ultra-ethernet-1-1-extends-the-specification-to-scale-up-networks-and-adds-programmable-congestion-control.html)

成立于 2023 年、面向 AI 与高性能计算（HPC）基础设施的超以太网联盟（UEC）继 2025 年 6 月发布 1.0 版后，于 10 月 12 日正式推出 UEC 1.1 规范。此次更新的一大重点是扩展至单台服务器节点内加速器之间的纵向扩展（scale-up）网络——这类高速小包流量极易受传统 IPv4/UDP 以太网帧 66 字节开销拖累。UEC 1.1 新增 Unified Local 配置以在无损网络（PFC 或 CBFC）上将确认信息附带于请求中，推出 Unified Forwarding Header（UFH）将寻址放入 12 字节 MAC 帧以替代 20 字节 IPv4 头部，并通过空闲缩减将帧间隔从平均 84 字节压缩至固定 80 字节，同时与 Open Compute Project 合作将其纳入 ESUN 规范。

在拥塞控制方面，UEC 1.1 通过两项机制突破了 1 比特 ECN 与网卡（NIC）固化算法的局限：Congestion Signaling（CSIG）附加 4 或 8 字节标签，由沿途交换机写入最大排队延迟或最低可用带宽并回传发送端；Programmable Congestion Management（PCM）允许在 NSCC 与 RCCC 之外加载可编程拥塞控制算法。此外，In-Network Collectives（INC）将 allreduce 等归约操作下沉至交换机，使带宽需求减半（生成 1 GB 结果时每个端点仅需发送 1 GB 而非 2 GB）。规范还补齐了 RDMA verbs 映射、管理平面（Redfish、YANG）与合规自声明流程，以便现有硬件尽快通过软件与固件更新获得支持。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

---
title: "Newsletter #93"
date: 2026-03-28
tags: ["AI-Assisted", "Newsletter", "AI", "PostgreSQL", "Rust", "System Design", "Performance"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #93。*

## [Lessons from Building Claude Code: How We Use Skills](https://x.com/trq212/status/2033949937936085378)

Anthropic 工程师 Thariq Shihipar 总结了公司内部在 Claude Code 中使用数百个技能的经验。他首先纠正了技能“只是个 Markdown 文件”的说法。实际上，每个技能是一个目录，可以包含脚本、资源和数据，供智能体自行发现和操作，还有动态注册 hook 等配置选项。团队归类后发现，技能通常落在几类熟悉的用途上：库与 API 参考资料、产品验证、数据检索与分析、团队流程自动化、生成脚手架代码、代码质量保障、CI/CD 与部署、故障处理手册，以及基础设施运维。好的技能通常只属一类，难以理解的技能往往横跨多类。

写技能时，作者建议略过显而易见的内容，重点说明哪些地方需要引导 Claude 跳出默认行为。从实际失败中积累的“Gotchas”（易踩的坑）是最有价值的内容。`description` 字段不是写给读者看的摘要，而是说明*何时*应激活技能。技能可以将用户配置保存到 `config.json`，还没有配置时用 `AskUserQuestion` 询问用户，也可以在固定的数据目录中用日志文件或 JSON 保存“记忆”，并预先提供脚本，让 Claude 把交互轮次用在组合脚本上，省去反复写同样的代码。技能之间可以按名称互相引用。团队还通过 `PreToolUse` hook 统计使用情况，了解哪些技能常用、哪些很少被激活。

## [The Future Of Software Engineering with Anthropic](https://www.akashbajwa.co/p/the-future-of-software-engineering)

Akash Bajwa 总结了一场圆桌讨论。参与者包括 Anthropic 的 Ash Prabaker，以及来自 Stripe、NVIDIA、Microsoft、Google DeepMind、xAI、Apple、Scale AI 和 OpenAI 的技术负责人。他们讨论了 AI 如何重塑软件开发。Claude Code 于 2024 年底起步，最初是一个简单的命令行界面，设计时瞄准的是模型未来六到十二个月的能力，其普及靠的是实际价值，而非强制推行。贯穿讨论的是递归改进：更好的编程工具能帮助改进模型，模型又能反过来改进工具。一些公司已经有系统自动对故障分类、对照评估套件，并发起修复问题的拉取请求，几乎不需要人工介入。

流程方面，先写测试已成为默认做法。人工代码审查逐渐成了瓶颈，保障质量的作用反而不那么明显。代码注释仍会保留，因为下一次智能体会话需要用到。人写的上下文文档依然有用，过时或由智能体自行生成的文档则可能有害。招聘时，一些公司更看重候选人是否愿意在技术前沿不断试验，纯粹的编码技能相对没那么重要。尚待解决的问题包括如何让智能体处理持续数小时的任务，同时保留人工监督，如何大规模管理上下文，以及当 AI 让一切看起来都可行时，该怎样排定优先级。

## [Rob Pike's 5 Rules of Programming](https://www.cs.unc.edu/~stotts/COMP590-059-f24/robsrules.html)

Go 语言的共同创作者、曾在贝尔实验室工作的 Rob Pike，总结了五条简明的编程规则。北卡罗来纳大学的 COMP590 课程把它们用作教学资料。前两条讲优化。程序的时间会花在哪里，很难事先猜到，因为瓶颈往往出现在意想不到的地方。没有证据时，先别急着加速。应先测量，只有发现某段代码的耗时明显压过其余部分时，才着手调整。这两条规则换了一种方式表达 Tony Hoare 的名言：“过早优化是万恶之源。”

第三和第四条提醒读者，复杂算法的常数项很大，n 较小时会很慢，而 n 往往就不大。这类算法也更容易出错，更难实现，所以要选用简单的算法和数据结构。Ken Thompson 将其总结为：“拿不准时，就用穷举。”第五条是核心：数据决定一切。选对数据结构并合理组织之后，算法几乎会自然浮现。是数据结构而不是算法，才是编程的中心。

## [Introduction to PostgreSQL Indexes](https://dlt.github.io/blog/posts/introduction-to-postgresql-indexes/)

Dalto Curvelano 面向对索引已有直观认识、却不清楚其工作方式的开发者，解释 PostgreSQL 索引的内部机制。文章先讲数据如何保存在堆的 8 KB 页面中，以及索引为何能减少读取的数据量。示例中，对一张有 100 万行的表执行查询，顺序扫描约需 265 ms，加上索引后只需 0.077 ms。按照经验，查询返回的行少于总数的约 15–20% 时，索引才有用。超过这一比例，查询规划器通常会选用顺序扫描。索引也有成本：占用磁盘和内存，拖慢 INSERT、UPDATE 和 DELETE，并增加查询规划器的工作量，所以不宜到处添加。

文章大部分篇幅在介绍各类索引。B-Tree 是默认且最灵活的选择。从 PostgreSQL 18 起，即使查询没有按第一列过滤，跳跃扫描（skip scan）也允许使用多列索引。哈希索引只支持等值比较，但对 UUID 或 URL 等较长的数据，比 B-Tree 更紧凑。BRIN 体积很小，适合仅追加的表和时序数据。GIN 可用于全文搜索、数组和 JSONB，GiST/SP-GiST 则用于几何数据和范围值。作者也介绍了部分索引，只为一部分行建索引。带 `INCLUDE` 的覆盖索引在数据和可见性映射满足条件时，可以省去读取堆的步骤。表达式索引则为函数的结果建立索引。

## [Using Rust and Postgres for everything: patterns learned over the years](https://kerkour.com/rust-postgres-everything)

Sylvain Kerkour 分享了用 Rust 和 PostgreSQL 支撑几乎整个后端时总结的设计模式。他倾向于选简单、稳定的工具，以降低成本，让运维更灵活。开篇的例子是把一个数据处理服务从 Go 改写为 Rust，并采用高性能内存分配器。每批数据的处理时间从约 30 分钟缩短到不到 5 分钟，RAM 需求从 4 GB 降到 512 MB，空指针错误也不再出现。

代码方面，作者在 ORM 和 `sqlx` 之间选择了后者，因为它简单、性能好，还能通过宏在编译时检查 SQL 语句。写入时用 `UNNEST` 将数据分成每批最多 10,000 行，以免数据库过载。许多常见的基础设施组件由 PostgreSQL 本身取代。`pg_try_advisory_lock()` 可用于选出领导者，例如为 CRON 调度器选主，无须 ZooKeeper 或 Redis。`UNLOGGED` 表可代替 Redis 存放临时数据，省去写 WAL 的步骤，因此更快，代价是崩溃后无法保证数据持久保存。用 UUID v7 做键以减轻索引碎片，并在取任务时使用 `FOR UPDATE SKIP LOCKED`，就能把 PostgreSQL 用作可靠的任务队列。

## [air traffic control: the IBM 9020](https://computer.rip/2026-01-17-air-traffic-control-9020.html)

J. B. Crawford 回顾了 IBM 9020 的历史。这套多计算机系统曾由美国联邦航空管理局（FAA）用于空中交通管制自动化，第一套完整系统于 1967 年安装。在此之前，最初为军用防空而建的 SAGE 曾被考虑用于民航，但它既不检查分配的飞行高度是否唯一，也无法发现飞机之间已失去安全间隔，而空中相撞正是当时的政治热点。

IBM 9020 本质上是通过共享内存连在一起的六到七台 S/360 计算机。共享内存由 Storage Element 管理，实时控制程序分派工作并协调数百台外围设备。最值得一提的是容错能力。故障发生时，OEAP 程序会自行诊断，略过瞬时故障，或重写配置寄存器，将故障硬件从系统中移除，空中交通管制仍能继续。系统一直服役到 20 世纪 80 年代中期，部分显示系统甚至沿用到了 90 年代。这说明，只要软件和冗余机制设计得足够谨慎，商用硬件也能承担事关人命的应用。

## [SFQ: Simple, Stateless, Stochastic Fairness](https://brooker.co.za/blog/2026/02/25/sfq.html)

Marc Brooker 介绍了随机公平队列（Stochastic Fairness Queuing，SFQ）。这个算法来自 Paul McKenney 于 1990 年发表的论文，是他最喜欢的分布式系统小型算法之一。传统的公平排队方式给每个客户维护一个独立队列，需要 O(客户数) 个队列，轮转处理也要付出相应开销，规模一大就不可行。SFQ 只使用固定数量的队列，即 O(1)，再通过哈希函数把客户分配给各个队列。如果两个客户被哈希到同一队列，而其中有个“吵闹的邻居”，另一方就会一直吃亏。因此，SFQ 会定期更换哈希函数，使这一轮碰撞的客户对在下一轮几乎都不会再次碰撞。

Brooker 还提出一种变体，把 SFQ 与 shuffle sharding 和二选一策略（best-of-two）结合起来。为每个客户分配一个队列子集，可以只有两个队列。每个请求都进入子集中较短的队列，子集则定期重新打乱并分配。这样，队列数量、入队和出队成本都为 O(1)。只要“吵闹的邻居”占比小，这个方法也能把他们与其他客户有效隔离。无论是在一台服务多个客户的服务器上，还是在多台机器之间做负载均衡，都可以用这一技巧。

## [How many branches can your CPU predict?](https://lemire.me/blog/2026/03/18/how-many-branches-can-your-cpu-predict/)

Daniel Lemire 测量了现代 CPU 的分支预测器能“记住”多少分支。测试用循环生成随机值，只有值为奇数时才写入缓冲区，理论上 CPU 会猜错一半。但如果反复运行同一串随机值，CPU 就会逐渐记住分支的结果。逐步增加序列长度，就能找出准确率跌回随机猜测水平的临界点。结果是，AMD Zen 5 可以完美预测约 30,000 个分支，Apple M4 约为 10,000 个，Intel Emerald Rapids 则只有约 5,000 个，相当于 Zen 5 的六分之一。

实际教训在于怎样测性能。测试数据集如果小到能被分支预测器全部记住，CPU 就会记住模式，测得的数字会比跑真实数据时好看许多。因此，要让测量结果反映实际运行环境，应该用足够大且多样的数据集，避免反复使用一小组数据。

### Bonus

**图片：**
![Different Types of Tests](https://substackcdn.com/image/fetch/$s_!tS1T!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F958d36d9-6b19-4949-b6a6-6aa614ede834_2508x2960.jpeg)
![How Single Sign-On (SSO) Works](https://substackcdn.com/image/fetch/$s_!c4WE!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd86cd367-494f-4031-9793-f27e6142e54b_2508x3000.png)
![How LLMs Use AI Agents with Deep Research](https://substackcdn.com/image/fetch/$s_!em-f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7e7e23e9-2a5a-4b06-a3fa-ccb6c5493f1d_2508x3000.png)
![How hackers steal passwords](https://substackcdn.com/image/fetch/$s_!kRPi!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3d3b2bb9-fc09-48d9-89b7-52bc37098af9_2360x2960.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

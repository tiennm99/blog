---
title: "Newsletter #78"
date: 2026-02-01
tags: ["AI-Assisted", "Newsletter", "Software Engineering", "Databases", "Garbage Collection", "Performance", "AI Coding"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #78。*

## [The Next Two Years of Software Engineering](https://addyosmani.com/blog/next-two-years/)

Addy Osmani 认为，软件行业正处于转折点。AI 编程工具已从提供代码补全建议，发展为能够自主完成任务的智能体。大规模招聘让位于对效率的要求，企业更青睐有经验的人，以及配备好工具的小团队。作者没有直接作预测，而是提出了面向 2026 年的五个问题，每个问题都附有两种对立的情景。初级岗位招聘可能崩塌（哈佛大学的一项研究显示，公司采用生成式 AI 后，初级岗位就业人数下降了约 9–10%），也可能随着软件渗透到各行各业而回暖。基础技能可能逐渐荒废，也可能变得比以往任何时候都宝贵。开发者的角色可能缩小到只审查 AI 生成的代码，也可能扩展到协调整个系统。专长过于单一的人容易被替代，而在一两个领域有深度、又广泛了解其他领域的 T 型工程师更受青睐。计算机科学学位可能被训练营、在线课程或企业内部培训赶超。

已有 84% 的开发者在用或打算使用 AI。价值在于审查 AI 输出、找出逻辑错误、安全漏洞和偏离需求的地方。最出色的开发者善于识别何时不能相信 AI，写代码的速度只是其次。初级开发者应该借助 AI 学习，避免把它当成拐杖。资深开发者则应继续保障质量、指导同事、设计架构。最重要的是持续学习。

## [Databases in 2025: A Year in Review](https://www.cs.cmu.edu/~pavlo/blog/2026/01/2025-databases-retrospective.html)

卡内基梅隆大学的 Andy Pavlo 回顾了数据库领域的 2025 年，从 PostgreSQL 的主导地位说起。18 版加入了异步 I/O 系统和跳跃扫描（skip scan）。商业动态更加热闹。Databricks 斥资 10 亿美元收购 Neon，Snowflake 以 2.5 亿美元收购 CrunchyData，Microsoft 推出 HorizonDB，三个横向扩展 PostgreSQL 的项目 Multigres（Supabase）、Neki（PlanetScale）和 PgDog 也展开竞争。2025 年，各家数据库管理系统也都有了 MCP（Model Context Protocol）服务器。这股热潮在 OpenAI 于 3 月支持该标准后爆发。作者提醒，这些服务器主要只是转发查询，应该坚持最小权限原则。文件格式领域也热闹起来，FastLanes、F3、Vortex、AnyBlox 和 Amudai 五种新格式挑战 Parquet。

文章的行业花絮列出了一系列交易。IBM 收购了 DataStax（估计金额为 30 亿美元）和 Confluent，Salesforce 以 80 亿美元收购 Informatica，Fivetran 和 dbt Labs 则出人意料地合并。Databricks 两轮融资分别筹得 40 亿和 10 亿美元，同时 Fauna、PostgresML、Hydra、MyScaleDB 和 Voltron Data 等多家初创公司关门。文章最后提到，Oracle 创始人 Larry Ellison 以约 3,930 亿美元的估计身家成为世界首富。按作者的说法，即使算上通胀，他也是历史上最富有的人，超过了 John D. Rockefeller。

## [12 Predictions for 2026](https://tomtunguz.com/2026-predictions/)

Tomasz Tunguz 对 2026 年提出 12 项预测，重点是 AI 智能体进入实际运营。企业将首次愿意为智能体支付比雇人更高的费用，就像用户愿意比坐 Uber 多付约 31% 来坐 Waymo 一样。随着 SpaceX、OpenAI、Anthropic、Stripe 和 Databricks 的 IPO，2026 年有望创下流动性纪录。向量数据库重新成为必不可少的基础设施。据 METR，AI 能完成的任务时长每 7 个月翻一番，因此到年底，智能体可能已能自主执行超过 8 小时的工作流程。AI 预算将首次受到严格审查，成本最低只有原来十分之一的小模型和开源模型会因此走俏。Google 则凭借从前沿模型到视频生成和搜索等多条战线的实力拉开差距。

面向智能体的可观测性将成为竞争最激烈的一层。稳定币预计会占国际支付的 30%，抢占 SWIFT 的业务。智能体发出的查询至少比人多一个数量级，迫使数据库重新设计。数据中心投资会达到美国 GDP 的 3.5%，相当于铁路扩张时期的水平。许多购买决策从智能体的调研开始，Web 也会转向优先为智能体设计。通过重新启用 HTTP 402 状态码的 x402 协议，Cloudflare 将成为智能体支付的守门人。

## [The Garbage Collection Handbook](https://gchandbook.org/index.html)

这是自动内存管理经典著作《The Garbage Collection Handbook》第二版的介绍页面。它的前身是 Richard Jones 的《Garbage Collection》（Wiley，1996 年出版），2012 年的版本记录了当时该领域的现状。硬件、软件和运行环境此后都发生了很大变化，新版因此更新了全书内容，从简单的传统算法讲到并行、增量、并发和实时垃圾回收等现代技术，常配有伪代码和插图。书中详细分析了高性能商用垃圾回收器，解释如何与运行时系统交互等难点，还增加了 90 多页，包括关于持久化和节能垃圾回收的新章节。

大多数现代编程语言都使用垃圾回收，理解回收器如何工作，有助于开发者为应用选择和配置合适的回收器。电子版包含超过 37,000 个内部链接，指向章节、小节、算法、插图和原始研究论文。另有一个收录近 3,400 篇垃圾回收相关出版物的在线数据库。这本手册的第一版已有中文版和日文版，均于 2016 年出版。

## [Vibe-Coded Is the New "Made in China"](https://gabriel-afonso.com/blog/vibe-coded-is-the-new-made-in-china/)

Gabriel Afonso 发现，在 r/selfhosted 上，新项目一被贴上“vibe-coded”的标签，立刻就会受到质疑。“Vibe coding”是 Andrej Karpathy 于 2025 年初提出的概念，指跟着感觉走，把实现交给大语言模型，自己只关心想做什么。在作者看来，常常引发怀疑的是这个标签传递的信号，代码质量本身往往是其次。过去，做软件本身的难度就是一道筛选门槛，能发布开源项目的人肯定投入了不少精力，也更可能长期维护。现在，谁都能在几个小时内做出应用，写出超出自身能力的代码，项目作者甚至可能读不懂自己发布的代码。因此，“vibe-coded”如今就像过去的“中国制造”标签，成了廉价、用过就扔的代名词。

作者用国际象棋作类比。1997 年，Deep Blue 击败 Kasparov 后，国际象棋反而更流行了，因为人类学会了与机器协作。DHH、Tanner Linsley 和 Boris Cherny 等受人尊敬的开发者也用 AI，却不让人反感，因为真正的作者依然是他们。Claude Code 的创建者 Boris Cherny 还表示，自己过去 30 天的全部贡献都由 Claude Code 编写。时间仍是可靠的筛选标准。一个拥有真实用户、持续维护了两年的项目，体现的是无法伪造的投入。如今的怀疑，是规则改写之际，开源生态保护自己的方式。

## [The production bug that made me care about undefined behavior](https://gaultier.github.io/blog/the_production_bug_that_made_me_care_about_undefined_behavior.html)

作者回顾了一个 C++ 生产系统中的故障，该系统每年处理数十亿欧元的付款。某个 HTTP 端点本应只让 `error` 或 `succeeded` 两个字段之一为 `true`，客户收到的响应里，这两个字段却同时为 `true`，尽管每个字段只被赋值一次，且两者互斥。问题出在 `Response response;` 这一行。在 C 中，读取未经显式初始化的结构体字段属于未定义行为。C++ 的情况更复杂。`Response` 包含 `std::string`，所以它不是 POD 类型，编译器会生成并调用默认构造函数。该函数只初始化 `std::string`，两个 `bool` 字段里留下的却是垃圾值。

解决办法是用 `Response response{};` 把所有字段置零，或自行编写默认构造函数，逐一初始化各字段。即使把所有警告选项都打开，编译器也不会提醒。`clang-tidy` 能发现这类问题，Address Sanitizer 配合 UndefinedBehaviorSanitizer（或 Valgrind）也能在运行时捕获错误，但需要很高的测试覆盖率，也并非每次都会报告。作者写了一个 libclang 插件来扫描整个代码库。文章还提到一个棘手的例外。在很多情况下，读取未初始化的 `std::byte` 或 `unsigned char` 值是允许的，读取这样的 `bool` 值则属于未定义行为。作者的结论是，C++ 初始化变量的方式太多，语法看起来和 C 相同，行为有时却截然不同，规则还会随标准版本变化。

## [Don't fall into the anti-AI hype](https://antirez.com/news/158)

Redis 的创建者 Salvatore Sanfilippo（antirez）一直喜欢逐行写软件，也承认 AI 将永久改变编程。他曾认为还要等上几年，现在改变了看法，因为大语言模型已经能独立完成大块工作或中等规模的项目，几乎不需要协助。短短一周内，他靠写提示词和偶尔查看代码来指引方向，只花几个小时就做完了原本要几周的四件事：为 linenoise 库加入 UTF-8 支持和使用伪终端的测试框架，修复 Redis 因时序和 TCP 死锁问题导致的间歇性测试失败，让 Claude Code 在 5 分钟内写出一个 700 行的纯 C 库，运行类似 BERT 的嵌入模型推理，速度只比 PyTorch 慢 15%，以及让 Claude Code 在约 20 分钟内根据设计文档重新实现 Redis Streams 的内部改动。

在他看来，大多数项目已无须亲手写代码。他很高兴自己的代码被用于训练模型，并把这看成普及代码和知识的一种延续。AI 会像 90 年代的开源软件一样，帮助小团队与大公司竞争。同时，他也担心这种技术集中在少数公司手中。他建议不要拒绝 AI，认真用几个星期来试新工具，别试五分钟就下结论。编程的乐趣在于创造，现在我们能造出更多、更好的东西。

## [Performance Hints](https://abseil.io/fast/hints.html)

《Performance Hints》由 Jeff Dean 和 Sanjay Ghemawat 撰写，发布在 Google 的 Abseil 网站上，总结了他们优化性能时使用的原则和技巧。文档引述了 Knuth 的完整观点：约 97% 的时候可以忽略小优化，但别错过关键的 3%。一味先求简单、以后再考虑性能，往往是错的。大型系统如果一开始就忽视性能，会得到一份平坦的性能剖析结果，到处都有损耗，却找不到热点。因此，只要可读性不会明显下降，就应选更快的方案。文档介绍如何根据基本操作的延迟快速估算性能（L1 缓存约 0.5 ns、分支预测错误约 5 ns、主存约 50 ns），如何用性能分析器测量，以及 CPU 性能剖析结果较平坦时怎么办，例如积累多项 1% 的改进，或调整更高层的结构。

其余部分列出了有代码示例的优化技巧。设计 API 时，为在封装边界内部优化留出空间。改进算法，并用紧凑的内存表示减少访问的缓存行，例如用下标代替指针、用 arena 分配内存、用数组代替 map。提前为容器预留容量，避免复制，从而减少分配。通过快速路径、预计算和缓存省去多余工作，也避免在热点路径上记录日志。此外，还要控制代码大小，并用短临界区、拆分以减少争用、SIMD 和避免伪共享（false sharing）等手段实现并行化。文档最后给出了有关 Protocol Buffers 和 `absl::flat_hash_map` 等数据结构的建议。

## [Software Engineering Job Market 2026: Data, Trends and Outlook](https://www.finalroundai.com/blog/software-engineering-job-market-2026)

文章分析了软件工程为什么曾是最稳妥的职业，如今却成了最容易受冲击的职业，裁员消息几乎每周都有。FRED 转载的 Indeed 数据显示，招聘信息数量在 2022 年年中见顶，到 2024 年大幅下降，此后仍未恢复。主要原因是 2021–2022 年的数字化浪潮。当时，怕错失机会的情绪和低利率，让科技巨头到初创公司都招了过多的人。需求没跟上，AI 就成了裁员时方便拿来顶罪的理由。另一个原因是远程招聘。一名美国资深工程师每年可能花费 10 万美元，印度只需 4 万美元，而“用 AI 替代岗位”听起来比“把工作转移到国外”更进步。METR 的研究还发现，资深工程师使用 AI 时反而慢了 19%（涉及 16 名开发者、246 项任务）。

软件工程这个职业依然存在，减少的是对基础编码工作的需求。美国劳工统计局仍预计开发者岗位会增长约 15%。SignalFire 发现，Meta、Netflix、Uber 和 Google 的招聘速度超过了员工离职速度。Antler 的 Magnus Grimeland 则认为，代码越多，需要工程师修的错误也就越多。变化的是技能要求，现在更看重系统设计、性能、安全和有效使用 AI。初入行的人更难，因为初级岗位的招聘信息比 2022 年前少了约 40%。文章也建议了 2026 年值得学的语言：做 AI/ML 学 Python，做前端学 JavaScript/TypeScript，做后端和基础设施学 Go，做企业应用学 Java，做 iOS 开发学 Swift。

### Bonus

**图片：**

![12 Architectural Concepts Developers Should Know](https://substackcdn.com/image/fetch/$s_!0P7Z!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7546f89c-8b6f-4ced-8d40-4e0137ab5941_2360x2852.png)
![Top Developer Tools You Can Use in 2026](https://substackcdn.com/image/fetch/$s_!Co3P!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb7f3c175-c0d6-4d02-992d-114ac588b45c_2252x2752.png)
![5 Rate Limiting Strategies To Protect the System](https://substackcdn.com/image/fetch/$s_!Ty5s!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fecc68f5e-6353-4487-a779-92bb11440bc5_2360x2960.png)
![How Live Streaming Works?](https://substackcdn.com/image/fetch/$s_!dPjo!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2543392-5e04-4dd6-b39a-72fdfe3a3048_2360x2770.png)
![5 Leader Election Algorithms Powering Modern Databases](https://substackcdn.com/image/fetch/$s_!MJUT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F06243bf8-f149-4075-bc81-99af15be3579_6001x7802.png)
![A Guide to Database Sharding](https://substackcdn.com/image/fetch/$s_!Xrbz!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8c99d0d5-8e5b-4e82-bb28-9fbd470e3bc6_2250x2624.png)
![Modern Storage Systems](https://substackcdn.com/image/fetch/$s_!NCWv!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0adc9c84-37f2-4a96-96a6-f7f26bbd1b7e_2360x2960.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

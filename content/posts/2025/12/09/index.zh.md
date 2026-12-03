---
title: "Newsletter #66"
date: 2025-12-09
tags: ["AI-Assisted", "Software Architecture", "Books", "AI Coding", "Testing", "PostgreSQL", "Kafka"]
categories: ["Newsletter"]
---

*~~iFlow 的免费 API 已经用了不少次，今天就来试试它的 [iFlow CLI](https://github.com/iflow-ai/iflow-cli)，用的是 GLM-4.6 模型。~~ 欢迎阅读 Newsletter #66。*

## [The Ultimate List of Best Software Architecture Books (2026)](https://www.workingsoftware.dev/the-ultimate-list-of-software-architecture-books/?&aid=recmw058VtqAJCyyK)

软件架构是决定产品质量的基础。好的设计能降低出错风险，也让后续添加功能更容易。Patrick Roos 为 2026 年精选了一批软件架构书籍，既有 Richards 和 Ford 的《Fundamentals of Software Architecture》以及《Software Architecture in Practice》（第 4 版）、《Designing Data-Intensive Applications》和《Enterprise Integration Patterns》等经典，也有贴近当代实践的书，如讨论分布式系统取舍的《Software Architecture: The Hard Parts》和面向云平台的《Building Multi-Tenant SaaS Architectures》。

书单也重视人与组织。《Architecture for Flow》的作者 Susanne Kaiser 将 Wardley Mapping、领域驱动设计和 Team Topologies 结合起来，让业务战略与架构相互衔接。Gregor Hohpe 的《The Software Architect Elevator》帮助架构师在技术与业务之间搭起桥梁。《Collaborative Software Design》讲如何让各方利益相关者参与设计。《Facilitating Software Architecture》和《Reviewing Software Systems》（后者介绍轻量级架构评审方法 LASR）帮助架构师和开发者更有效地协作。书单还介绍了 2025 年末至 2026 年间新近推出或预计出版的两本书：Lilienthal 和 Schwentner 的《Domain-Driven Transformation》给出遗留系统现代化的路线图，Simon Brown 的《The C4 Model》讲如何用结构化图示传达架构。

## [How I use AI (Oct 2025)](https://ben.stolovitz.com/posts/how_use_ai_oct_2025/?utm_source=tldrnewsletter)

Ben Stolovitz 分享了截至 2025 年 10 月，他在日常工作中使用 AI 的方式，主要用到的是大语言模型（LLM）。编程是 AI 带来变化最大的地方。GitHub Copilot 的自动补全能写完熟悉的代码片段，也能帮他发现一门语言的惯用写法，他称这种体验“很神奇”，但它不擅长复杂算法。智能体模式在处理大型改动时越来越有用，但仍需严格测试、清晰的指导文档和人工监督。查资料时，AI 很擅长找回那些记不太清的文章，或解释常识性知识，但找产品或研究资料就不太擅长，也容易编造引文，或一味附和用户提出的任何假设。

总结和转录尤其出色。AI 能在几分钟内提炼数百页文档或一整场会议的内容。作者把博客视为表达自我的方式，坚持亲自写作。他只把 AI 当成一位挑剔的编辑，让它建议更合适的措辞，再自己按原意改写。对于 AI 生成的图像和音乐，他最为谨慎，认为这些作品缺乏创作深度和人与人之间的联系。

## [Stop Vibe Coding Your Unit Tests](https://www.andy-gallagher.com/blog/stop-vibe-coding-your-unit-tests/?utm_source=tldrnewsletter)

Andy Gallagher 提醒读者，完全把单元测试交给 LLM 编写又不加把控，会带来问题。在他看来，LLM 往往生成过多测试，只验证代码现在做了什么，忽略代码本该做什么。例如，对一个简单的 React 按钮组件，Claude Sonnet 4 生成了约 30 个测试，共约 200 行。大多测试的是默认渲染、props 值或 HTML 属性等显而易见的行为，而框架和库已经保证了这些行为。这些测试把代码“锁死”在当前实现上，每次重构都得跟着改一大片。它们还占用智能体的上下文窗口，干扰语义搜索结果，让同事审查拉取请求时不堪重负。

作者建议有针对性地编写每个测试，明确要测试的行为，检查 AI 生成的结果，让测试文件简短、聚焦。LLM 仍然擅长处理算法性、抽象性较强的代码，但对于常见的产品代码，真正要确认的是团队有没有做对要做的东西。原则就是少而精。

## [Game design is simple, actually](https://www.raphkoster.com/2025/11/03/game-design-is-simple-actually/?utm_source=tldrnewsletter)

Raph Koster 提出了一个包含 12 个步骤的框架，帮助读者系统地理解游戏设计。在他看来，游戏的本质是掌握解决问题的方法。预测能力的进步才是玩家感到有趣的根源，外在效果带不来这种乐趣。玩具是一个有约束的系统，加上目标就成了游戏，核心机制是一个需要处理的“问题对象”。玩家通过循环与游戏互动。一类是操作循环，玩家采取行动、获得反馈、从中学习。另一类是进展循环，局势不断升级和变化，让旧解法不再奏效。好的反馈要让玩家知道自己能做什么、刚做了什么、结果如何，以及是否更接近目标。难度也要与玩家的学习能力相匹配。

在系统层面，游戏由许多较小的游戏组成，各个循环相互衔接，形成经济体系与价值链。通过故事、画面、声音和隐喻呈现问题的方式，会深刻影响玩家体验。因此，游戏设计是一门综合艺术，需要兼顾系统设计和体验设计。玩家的动机也各不相同，所以没有一款游戏适合所有人。这些原则听起来简单，同时做好全部 12 项才是真正的挑战。

## [Architectural debt is not just technical debt](https://frederickvanbrabant.com/blog/2025-10-31-architectural-debt-is-not-just-technical-debt/?&aid=recufcl24hU9MXCJC)

Frederick Van Brabant 区分了架构债务和技术债务。技术债务通常来自代码里的权宜之计，架构债务则来自后果长期存在、且影响超出代码范围的结构性决策。作者从三个层面分析架构债务。在应用与基础设施层，企业架构师应关注集成模式、系统之间的重叠和对供应商的依赖，因为这一层的债务会推高成本，拉长交付时间。业务层涉及所有权、管理责任和过时的流程，文档失实可能在审计时引发严重问题。战略层最危险。业务能力定义有误，或框架只落实了一半，都可能让错误的假设在未来三到五年内蔓延到整个组织。

企业架构师有足够的时间和视野来发现这种债务。除了发出警告，还需要用现状、目标状态和业务收益组织起有说服力的论证，并用数据争取领导层认同。作者也建议慎重选择哪些债务值得优先处理。与保存权威数据的系统相比，试验创新点子的系统更能容忍债务，前提是试验结束后清理干净，并确保有足够的资源真正处理这些债务。

## [The Search Problem: Why Your Computer Finds Things Faster Than You Do](https://deyaa1251.github.io/deyaa1251/posts/b_tree/?utm_source=bonobopress&utm_medium=newsletter&utm_campaign=2155)

文章解释了 B-tree 为什么对现代系统如此重要。作者回忆了自己实现二叉搜索树（BST）的经历。他发现，一加入模拟磁盘读写，性能就大幅下滑。BST 的查找成本取决于树高，平衡时为 O(log n)，退化时可能达到 O(n)。如果读取每个节点都要访问一次磁盘，那么在 100,000 个文件里查找时，BST 约需读盘 17 次，B-tree 只需 3 次。因为 B-tree 的每个节点都存储多个键，成了“胖节点”，大小正好填满一个磁盘块（4 KB），树也就很矮。据作者报告，在模拟中按顺序插入 100,000 个元素时，BST 退化为高达 40,000 层的链表，耗时约 23.5 分钟。B-tree 则只有 3 层，3 秒便完成。

无论数据按什么顺序到来，B-tree 都能保证最坏情况下的性能稳定。因此，B-tree 及其变体广泛用于 MySQL、PostgreSQL、MongoDB 等数据库的索引，也用于许多其他存储结构。这里的经验超出了数据结构本身。具体场景决定了怎样设计才最合适。B-tree 牺牲了最佳情况下的性能，换取对最坏情况的保证，而这对实际运行的系统至关重要。

## [Kafka is fast -- I'll use Postgres](https://topicpartition.io/blog/postgres-pubsub-queue-benchmarks?utm_source=bonobopress&utm_medium=newsletter&utm_campaign=2155)

文章测量了用 Postgres 充当发布订阅（pub/sub）系统和队列时的性能，把它作为 Kafka 等专用系统的替代方案。在测试配置中，发布订阅模式下的消息大小为 1 KiB，一台配有 4 vCPU 的机器每秒约能写入 5,000 条消息（4.8 MiB/s），分发倍数为 5 时读取吞吐量为 24.6 MiB/s，p99 延迟为 60 ms。采用数据复制的三机集群保持了相同的吞吐量，只是 p99 延迟升到了 186 ms。一台配有 96 vCPU 的机器写入速度可达 238 MiB/s，读取速度可达 1.16 GiB/s，而 CPU 利用率仅约 10%。在队列模式下，4 vCPU 的机器处理速率约为 2.81 MiB/s，p99 延迟为 17.7 ms，96 vCPU 的机器则能达到 19.7 MiB/s。

作者的结论是，Postgres 还能满足需求时，就继续用它。对绝大多数处理量低于每秒几 MB 的组织来说，Postgres 用约 20% 的投入就能满足约 80% 的场景。在小规模下，引入一套新系统，运维成本和组织负担往往大于收益。“Just Use Postgres”也因此凭着简单和可靠越来越流行。

## [You Need To Become A Full Stack Person](https://den.dev/blog/full-stack-person/?utm_source=tldrnewsletter)

Den Delimarsky 认为，在 AI 时代，每个人都要成为一个“全栈型人才”（full-stack person）。LLM 正在让许多技术技能变得更普及，但创造力、批判性思考和执行速度的结合，能形成持久的职业优势。不同岗位的边界越来越模糊，产品工程师的兴起就是例子。他们既负责界面和服务端，也要理解用户。作者认为，T 型模式（一项专长加广泛的基础知识）已经过时。他推崇 π 型模式，在广泛的跨学科知识之上，同时在产品判断和技术能力两个方面做深。

文章列出了十项值得培养的能力：创造力与审美、批判性思考、沟通、跨学科知识、善用 AI、产品判断、执行速度、快速学习、系统思维和主动性。品味和判断力无法由 AI 代替。AI 是用来实现想法的工具。它降低了写代码的成本，选对要做的事却依然需要同样的投入。编写代码已不再是瓶颈，真正拉开差距的是“先动手，办法总能找到”的主动性。

**评价：** *iFlow CLI 开头做得挺好，越到后面越爱用英文。加分的一点是它能通过代理绕过限制，访问不少 URL（不过代理在中国，看着有点让人不放心）。用的时候也看见不少整行都是中文的输出，我看不太懂，还有点犯怵 :v 我会试着改进 AGENTS.md，之后再试一次。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

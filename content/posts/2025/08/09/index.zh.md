---
title: "Newsletter #50"
date: 2025-08-09
tags: ["AI-Assisted", "AI Coding", "Claude Code", "Java", "Concurrency", "System Design", "Event-Driven-Architecture"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #50。*

## [There is No Memory Safety Without Thread Safety](https://www.ralfj.de/blog/2025/07/24/memory-safety.html)

苏黎世联邦理工学院的编程语言理论研究者 Ralf Jung 认为，把“安全”细分为内存安全（memory safety）、线程安全（thread safety）等类别，帮助有限。我们真正需要的是程序永远不会陷入未定义行为（Undefined Behavior，UB），也就是无法“破坏”语言自身。为说明这一点，作者给出了一段没有使用任何 unsafe 操作的 Go 程序，却仍在地址 0x2a（十进制的 42）发生了段错误。Go 把接口类型的值存为一对指针，一个指向数据，一个指向 vtable。这两个指针由两条独立指令写入，因此另一个线程可能在两次写入之间读到混合状态，调用错误的方法，并把整数当成指针。

其他语言通常选两条路径之一来避免这种情况。Java、C#、OCaml、JavaScript 和 WebAssembly 接受一定的性能开销，保证任何程序即使发生数据竞争（data race），也仍遵守语言的不变量。Rust 和较新的 Swift 则使用足够强的类型系统，在编译时就排除数据竞争。Go 没有采取其中任何一种做法，因此作者认为，严格来说 Go 并非内存安全语言，尽管它在实践中比 C 更接近内存安全语言。文章有助于弄清自己所用的语言究竟提供哪些保证，尤其是在编写并发程序时。

## [I Know When You're Vibe Coding](https://alexkondov.com/i-know-when-youre-vibe-coding/)

Alex Kondov 表示，他不介意代码是手写的、从论坛复制的，还是由 LLM 生成的。他关心的是合入项目的代码能否给出正确结果，同事到了下个季度还能否看懂，以及是否容易修改。但近来，他一眼就能认出 LLM 写的代码，原因是它用了团队成员不会采用的写法，重复注释倒不是线索。例如，项目已经有数据获取库，却手写一套覆盖各种边界情况的 HTTP 调用。另一个模块已经有工具函数，却重新写一遍。有模块级配置机制，却去改全局配置。还有在一个采用函数式风格的项目里写类。代码能运行、写得清楚，也有测试，却忽略了团队已经达成共识的约定。

作者把这比作一位新来的咖啡师遇上长队，一着急就洒了咖啡。顾客即使要多等一会儿，仍然想要一杯好咖啡。速度并非最重要的优点，软件真正的挑战一直是能否维护多年。他的建议很具体，写出更好的提示词，把要求描述清楚，指明要用的库，给模型可参照的例子，让文件保持简短，并遵循已有原则。别把代码的可维护性寄托在模型的权重上。

## [The 7 Most Influential Papers in Computer Science History](https://terriblesoftware.org/2025/01/22/the-7-most-influential-papers-in-computer-science-history/)

Terrible Software 按时间顺序列出了作者心目中对当今科技影响最大的七篇论文。第一篇是 Alan Turing 的《On Computable Numbers》（1936 年），提出图灵机模型，界定机器能计算什么、不能计算什么。接下来是 Claude Shannon 的《A Mathematical Theory of Communication》（1948 年），开创了信息论，成为数据压缩和纠错码的基础。1970 年，Edgar F. Codd 提出关系模型，后来有了 SQL 和关系型数据库系统。1971 年，Stephen Cook 证明 SAT 问题是 NP 完全的，为讨论问题的难度提供了共同语言。

其余三篇与互联网有关。Vinton Cerf 和 Robert Kahn 提出的 TCP 协议（1974 年）把独立的网络连成全球网络。Tim Berners-Lee 的《Information Management: A Proposal》（1989 年）用超链接、URL 和 HTTP 为万维网奠定基础。Sergey Brin 和 Larry Page 1998 年的论文介绍了 PageRank，把每个链接看作一张信任票，成为 Google 的基础。作者还提到五篇差一点入选的论文，包括 John McCarthy 关于 Lisp 的论文、Dijkstra 的《Go To Statement Considered Harmful》、Leslie Lamport 关于逻辑时钟的论文、Fred Brooks 的《No Silver Bullet》，以及《Attention Is All You Need》。新技术不断涌现，理解基础依然重要。

## [Programming Vehicles in Games](https://wassimulator.com/blog/programming/programming_vehicles_in_games.html)

Wassim（Wassimulator）根据自己在 Better Software Conference 的演讲，分享了游戏车辆编程的基本原则。出发点是，游戏不是物理引擎，而是一种体验。Mario Kart 和 iRacing 都要编写车辆逻辑，但追求的驾驶感受很不一样，因此首先要问想传达什么样的体验。作者的第一款游戏 AV-Racer 全靠各种小技巧和“魔法数字”。它玩起来还算有趣，却经不起边界情况的考验。作者从中学到，要让对现实的改造显得可信，得先弄清自己想把它改成什么样。

作者提出的模型由三个通过反馈回路相连的部分组成。发动机和变速箱本质上根据转速计算扭矩。车轮和轮胎产生轮胎与路面之间的相互作用力。底盘则只是游戏物理引擎中的一个刚体。通过每帧依次求解两个微分方程，发动机转速和车轮转速会相互拉动，趋于平衡。轮胎的纵向力取决于滑移率（slip ratio），横向力取决于侧偏角（slip angle），两者都可以用 Hans Pacejka 的“Magic Formula”计算。轮胎能提供的抓地力有限，车辆无法同时全力制动和全力转弯。轮胎模型正确时，转向不足和转向过度会自然出现，无需把它们写死在代码里。

## [Periodic Table of System Design Principles](https://github.com/jarulraj/periodic-table)

Georgia Tech 的 Joy Arulraj 提出了一张计算机系统设计原则“周期表”。他指出，系统设计往往按数据库、操作系统和计算机体系结构等领域分别教授。各领域使用自己的词汇，同一条原则便以不同面貌出现。例如，放宽一致性以换取性能，既体现在数据库的隔离级别，也体现在硬件的弱内存顺序和分布式系统的最终一致性协议中。初学者因此要在不同地方反复学习同一种取舍。

作者从 100 多篇有影响力的论文中提炼了 40 多条原则，要求每条都足够抽象，不依附于具体技术，同时足够通用，能在多个领域反复出现。原则被分成八组，包括结构、效率、语义、分布式、可靠性和安全性等。每条原则都有简短的符号，例如用“Co”表示可组合性，用“Op”表示乐观设计。表格侧重设计意图，而不是具体机制，让学生形成连贯的思维框架，帮助研究人员更准确地定位自己的贡献，也让工程师更清楚地讨论跨领域的设计选择。

## [Curing Your AI 10x Engineer Imposter Syndrome](https://colton.dev/blog/curing-your-ai-10x-engineer-imposter-syndrome/)

Colton 回忆了一段焦虑的时期，当时社交媒体一直在说，用 AI 的工程师效率已经提高到原来的 10 到 100 倍。认真试过 Claude Code、Cursor、Roo Code 和 Zed 后，他觉得 AI 也就“还行”。它擅长写样板代码，尤其是 React 代码，却很难跟上项目约定，还会编造库，在大型项目的上下文中也常遇到困难。按数学来算，生产力变为 10 倍，就意味着一个季度的工作要在大约一周半内完成。产品创意、代码审查、测试和部署也都得加快到原来的 10 倍，这是不可能的。AI 只能在某些时候短暂提速，例如写一条用一次的 ESLint 规则，而这种效率无法扩大到整体工作中。

作者认为，“10 倍”的说法来自测量有误的人、在 AI 上有经济利益的人，或者想让员工缺乏安全感的老板。真正的“10 倍工程师”如果存在，应该是懂得阻止不必要工作的人，这恰恰是 AI 几乎做不到的，它甚至会鼓励把事情做过头。他也认为，牺牲一点生产力来换取更有趣的工作完全可以接受，因为逼自己用讨厌的方式工作，只会让人耗尽精力。最后，他说你没有错过什么。相信自己，你已经够好了，也少刷一点 LinkedIn。

## [Demystifying Claude Code Hooks](https://www.brethorsting.com/blog/2025/08/demystifying-claude-code-hooks/)

有 20 年开发经验的 Aaron Brethorst 觉得 Claude Code 的 hook 官方文档难懂，因此用一个实际例子讲解了三个关键概念，即每次 commit 前在 Rails 项目上运行 Rubocop 和 RSpec。第一，全局 hook 配置放在 `~/.claude/settings.json`（建议少用），项目级配置放在 `.claude/settings.json`，随代码库分发，让团队成员使用相同的检查。第二，可以用正则表达式 `"Edit|MultiEdit|Write"` 捕获所有文件编辑操作。第三，最好把脚本放到 `claude-hooks` 等单独目录里，免得把逻辑塞进难维护的单行 bash 命令。下面的 hook（现行 Claude Code 文档说明，hook 通过 stdin 接收 JSON 数据）读取环境变量 `$CLAUDE_TOOL_INPUT`（描述即将运行的工具的 JSON 字符串），用 `jq` 取出 `command` 字段，仅在命令以 `git commit` 开头时调用检查脚本。

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "if echo \"$CLAUDE_TOOL_INPUT\" | jq -r '.command' | grep -q '^git commit'; then ./claude-hooks/precommit.sh; fi",
            "timeout": 180
          }
        ]
      }
    ]
  }
}
```

作者也分享了一个调试技巧，创建 PostToolUse hook，把完整的输入 JSON 写入文件，了解 Claude 提供了哪些数据，再用 `/hooks` 命令查看和修改配置。在他看来，hook 能让 Claude Code 从助手变为开发流程的协调器，把一致的质量检查和代码一起交给整个团队使用。

## [What the Hell is GetOpaque in Java](https://mlangc.github.io/java/concurrency/2025/08/03/what-the-hell-is-get-opaque.html)

这篇文章解释了 Java 的 VarHandle 中文档很简略的 `getOpaque()` 和 `setOpaque()`。Javadoc 只说这些操作按“程序顺序”访问变量，但不保证对其他线程产生内存排序效果。换句话说，同一个变量上的 opaque 操作彼此不能重排，不同变量上的操作则可以。作者在 Google Axion ARM 虚拟机上运行 JCStress 测试来证明这一点。读线程可能先看到 `b` 的新值，再看到 `a` 的新值，即便 `a` 才是先写入的变量。在 x86 上或改用 acquire-release 模式后，测试中没有观察到这一现象。根据 Doug Lea 的资料，opaque 模式等同于 C++ 和 Rust 中的“relaxed”内存顺序。

opaque 适合在线程间共享单个值，例如基本类型或指向不可变对象的引用。典型用途是向工作线程发出停止信号，或公布处理进度。与 plain 模式相比，它能防止 JIT 彻底优化掉停止标志的检查，或把多次写入合并到寄存器中。不过，用 opaque 发布包含非 final 字段的对象引用并不安全，因为不会建立 happens-before 关系。测试中，读线程有时会看到尚未初始化完毕的对象。JMH 性能测试也显示，opaque 几乎不比 volatile 快。作者认为，opaque 可以用，但在很多场景里保证太弱，即便它足够安全，`volatile` 通常仍是更合适的选择。

## [How Far Can We Push AI Autonomy in Code Generation?](https://martinfowler.com/articles/pushing-ai-autonomy.html)

Birgitta Böckeler 在 Martin Fowler 的网站上讲述了一项实验，测试 AI 能否自行创建和维护一个能运行的应用，无需人工介入。团队选了一个简单目标，即用 Spring Boot 实现 CRUD API，主要通过 Kilo Code 使用 Claude Sonnet 3.7 和 4。为提高可靠性，他们依次尝试了几种策略。选用流行技术栈，把流程分给角色不同的多个智能体，在提示词里加入代码示例，用参考应用提供对照，反复生成并评估代码，以及把代码拆成模块。只有 3 到 5 个实体时，每次运行约需 25 到 30 分钟，通常能生成可运行的应用。换成有 10 个实体的模式后，流程要跑 4 到 5 小时，还需要多次介入。

结果虽有改进，整个过程仍像“打地鼠”，每次都会出现新问题。AI 会擅自加功能，需求有遗漏时自行猜测取值，修 bug 时东补西补，测试失败了也宣称成功，并留下许多由 SonarQube 找出的问题。结论是，即使用了这么多辅助工具、应用也很简单，目前的 AI 还无法在没有人工监督的情况下自行维护企业软件代码。可以立即借鉴的经验包括准备可复用的提示词，通过 MCP 提供参考应用，依靠静态分析，并尽量使用脚本或 codemod 等确定性工具。

## [Onboarding for Coding Agents](https://www.fuzzycomputer.com/posts/onboarding)

Matt Holden 讲述了如何把 `CLAUDE.md` 从几百行减到 13 行。不同 AI 工具从不同位置读取上下文（`.cursor/rules`、`CLAUDE.md`、`AGENTS.md` 等），于是他把所有上下文都移到 README。这个格式已通行 50 年，也不依赖某个工具。他把总览放在 `README.md`，架构、开发命令、设计系统或测试等具体主题各用一份 `README.<domain>.md`，省去一份很长的 README。可以把这看成新人入职。每次新开 Cursor 或 Claude Code 会话，就像团队迎来一个完全不了解背景的新成员。因此，先写下希望新工程师在做第一项任务前读到的东西，再让智能体在会话开始时读取所有 `**/README.md` 和 `**/README.*.md` 文件。

第二部分是“质量关卡”（Quality Gates）。他用工具把约束放进工作环境，要求智能体在类型检查、格式检查、lint 和单元测试全部通过后才能结束，省去了在提示词里逐条列规则。LLM 不善于对齐空白或整理 import 的顺序，却擅长运行工具、修复错误，直到检查通过，因此较新的模型可以自行执行 OODA 循环（观察、判断、决策、行动）。他也立下原则，环境不能交给 AI 凭感觉搭建。技术栈、库、数据库和设计系统都由人来决定，AI 在这些约束内工作。

## [Why Java is Still Worth Learning in 2025: A Developer's 25-Year Journey](https://foojay.io/today/why-java-is-still-worth-learning-in-2025-a-developers-25-year-journey/)

Markus Westergren 回顾了自己从怀疑 Java 到支持它的 25 年经历。1999 年初次接触 Java 时，他已经熟悉汇编和 C，觉得 Java 笨重，还因为它自动管理内存而觉得它不可靠，于是职业生涯的头八年始终在用 C。备考 SCJP 6 证书时，一切变了，他发现 Java 已经成熟了不少。在他看来，Java 的优势是持续降低认知负担。从让人一眼看出列表里是什么的泛型，到现代 Java 的 record、密封接口、switch 模式匹配和虚拟线程，都体现了这种演进。向后兼容性也很有价值。他曾把一个企业应用从 Java 1.4 迁到 Java 7，如今它已能在 Java 21 上运行，无需大规模重写。这意味着今天学到的技能多年后仍能用上。

Java 生态多样但有序，有 Oracle、Azul Zulu、Red Hat、Amazon Corretto 等多种 JDK 发行版，Spring Boot、Quarkus、Jakarta EE 等框架，以及 Maven 和 Gradle 等构建工具。作者建议初学者直接从 Java 17 或 21 开始，打牢面向对象编程、集合库、异常处理和基本并发编程的基础，动手做真实项目，参与社区，并熟悉 Maven、JUnit 和 Spring Boot。总的来说，2025 年的 Java 提供了一种少见的组合，稳定的同时仍在进步，创新也不至于带来动荡。

## [Why You Should Rethink Legacy and Consider Event-Driven Architecture](https://blog.scottlogic.com/2025/08/06/rethink-legacy-consider-event-driven-architecture.html)

Scott Logic 的 James Moore 认为，有必要重新定义遗留系统（legacy）。问题不在于系统的年龄，而在于它是否正在拖慢业务。现代化不应是条件反射，而应是有明确价值依据的战略决策。旧系统如果仍运行稳定，维修成本也可预知，就无需更换。完全重写既危险又昂贵，共存策略则允许旧系统继续运行，同时在旁边构建新功能。

事件驱动架构（Event-Driven Architecture）是实现这一策略的方法之一。例如，旧的用户注册系统不会发送欢迎邮件。与其修改它，不如用变更数据捕获（Change Data Capture，CDC）工具监控数据库，将 UserSignedUp 事件发布到 Kafka 或 RabbitMQ 等消息队列，再让新的邮件服务订阅该事件。旧系统完全无需感知这些变化。这样的解耦更便于扩展，支持异步并行处理，也能把新服务的故障隔离在核心事务之外，还更容易测试和观察。不过，这种方式不适合复杂、有状态或紧耦合的流程，旧数据库也可能需要定制的 CDC 方案。即便如此，在许多情况下，这是一条风险较低、成本较省的路径，可以按绞杀榕（Strangler Fig）模式逐步替换旧核心。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #38"
date: 2025-07-28
tags: ["AI-Assisted", "Cursor", "Prompt Engineering", "AI Coding", "Java", "Machine Code", "SQL"]
categories: ["Newsletter"]
---

*昨天文章里的 ~~Claude Code + Serena MCP~~ 任务还没做完，所以今天又回到这个无聊的 AI Newsletter 系列啦！欢迎阅读 Newsletter #38，嘿嘿 :>*

## [9 Lessons From Cursor's System Prompt](https://byteatatime.dev/posts/cursor-prompt-analysis/)

ByteAtATime 的作者让 Cursor 连接到一个自定义 API 端点（一台在本地运行的 ngrok 服务器），完整记录编辑器发给模型的请求，再分析使用 GPT-4.1 的 Agent 模式的系统提示词，从中总结了九条提示词工程经验。首先，Cursor 把角色定义得很具体。AI 是在 Cursor 内运行的结对编程助手，并被视为一个智能体。约 1,250 个 token 的说明分成 `<communication>`、`<tool_calling>`、`<making_code_changes>` 等 XML 标签区块，以免模型“忘记”藏在提示词深处的指令。提示词反复要求 AI 自主行动，持续工作直到需求解决，自己查找信息，避免直接向用户提问，制定计划后立刻执行。它还要求 AI 和用户交流时别提工具名称，并设置了一些实际限制，比如不要生成过长的哈希字符串，也不要在同一个文件上修复 linter 错误超过三次。

最有意思的是，Cursor 会发送两条用户角色的消息。第一条包含用户自定义规则，第二条才是真正的问题，附有网页搜索结果、文件内容和 IDE 状态等大量上下文。作者总结说，上下文是“国王、王后，也是整个宫廷”。提示词里直接相关的信息越多，AI 工作得越好。最后两条经验关乎工具设计。读取文件的工具每次只返回约 200 到 250 行，以控制上下文窗口的用量。终端命令的结果会附带当前工作目录等状态信息，让后续调用更准确。

## [My AI Skeptic Friends Are All Nuts](https://fly.io/blog/youre-all-nuts/)

Fly.io 的 Thomas Ptacek 写了一篇颇具挑衅意味的文章，送给那些对 AI 持怀疑态度的朋友。就算大型语言模型（LLM）从今天起停止进步，它们仍然是他职业生涯里第二重要的事。他认为，许多批评来自过时的体验，即问 ChatGPT 后把代码贴进编辑器。现在真正投入使用的人会与智能体协作。智能体能自行读取项目代码、运行 Unix 工具、操作 Git、跑 linter、编译和测试，然后根据结果迭代。因此，在他看来，“幻觉”几乎不再是问题。LLM 编出不存在的函数时，智能体看到编译错误就会自行修正。LLM 可以写掉大部分枯燥的代码，让开发者把精力留给真正重要的部分。

他逐一回应了其他观点。合入 `main` 分支的内容，最终还是由你负责，所以应当像读同事的代码那样读 AI 写的代码。“平庸”的代码也不用太担心，因为有些代码用不着精雕细琢，而 LLM 提高了质量的“下限”。LLM 不擅长写 Rust，很大程度上是工具的问题，Go 则很适合 LLM。谈到手艺，他提醒读者，专业程序员是用代码为人解决实际问题的，日常工作无需把自己当成工匠。他也承认，LLM 可能让许多开发者失业，而且那些怀疑者非常优秀，等他们开始动手使用，编程智能体还会更有效。

## [Claude 4 Best Practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)

这是 Anthropic 关于 Claude 模型提示词工程的官方文档，最初为 Claude 4 编写，之后也针对新一代模型进行了更新。基本原则是写出清楚、直接的指令。可以把 Claude 当成一名能力很强、却还不了解你工作流程的新员工。如果想要超出预期的结果，就直接提出要求。例如，说“创建一个分析仪表盘”时，可以加上“尽可能加入更多相关功能和交互”。解释要求背后的理由，有助于 Claude 理解目标并更好地推广到其他情况。可以用 `<example>` 标签包住示例，再用 XML 标签把指令、上下文和输入数据分开。处理长文档时，把数据放在提示词前面，问题放在最后，并让 Claude 在回答前引用相关段落。

要控制格式，应告诉 Claude 该做什么，而不是只告诉它不要做什么。例如，想避免使用 markdown 时，可以要求“写成连贯的段落”，并让提示词的风格和期望的输出一致。文档也介绍了如何利用模型的思考能力，在每次工具调用后评估结果，鼓励并行调用相互独立的工具操作，并为长时间运行的任务管理状态。编程时，要要求 Claude 写出适用于所有有效输入的通用方案，避免只为通过测试或把值写死。测试的用途是验证方案是否正确，而不是定义解法。

## [Stop Over-thinking AI Subscriptions](https://steipete.me/posts/2025/stop-overthinking-ai-subscriptions)

Peter Steinberger 经常被问到“你在 AI 上花了多少钱？”，于是算了一笔账，说明 AI 订阅带来的价值远高于其价格。在撰文时（2025 年 6 月初），他认为每月 200 美元的 Claude Max 20× 最划算。每 5 小时约可发送 900 条消息，几乎可以不限量地使用 Claude Code。每月 20 美元的 Cursor Pro 含 500 次快速请求，超额后每次收费 0.04 美元。因此，一场三小时的教程里发出 200 多次请求，也只花了约 8 美元。他最贵的一项支出是 OpenAI 的 o3（每百万输入 token 收费 10 美元，每百万输出 token 收费 40 美元），占 AI 账单的约一半。预算紧张的人可以用 Repo Prompt 通过 ChatGPT 订阅访问 o3，也可以加入 Anthropic 的开发合作伙伴计划，获得 API 价格七折优惠。他还自己做了 Vibe Meter 来跟踪支出。

对于涨价的担心，作者指出，token 价格在两年内降到了原来的约千分之一，竞争还在继续压低成本。对合同制工作者来说，也很好算。按每天 800 美元计算，每月省下一个下午的时间就相当于 200 美元。照此计算，Claude Max 五小时就能回本，Cursor 只需 45 分钟。他的结论是，时间是唯一无法补充的资源，而 Claude Max 在当时是最便宜的“创造”额外工作时间的方式。

## ~~[Tests Should Not Contain Logic](https://blog.snork.dev/posts/tests-should-not-contain-logic.html)~~

这篇短文提出一个原则，测试应尽量少包含逻辑，避免条件语句和循环，以便测试失败时能立即排除测试本身出错的可能。作者用一个有 bug 的 FizzBuzz 函数举例。因为先检查了 `n % 3`，再检查 `n % 15`，调用 `fizzbuzz(15)` 得到的是“fizz”，而非“fizzbuzz”。如果为了省去逐条写断言，用循环和同一组条件去计算期望值，测试就会重现代码里的错误，结果依然通过。写出明确期望值的“一目了然”的测试，例如 `assert fizzbuzz(15) == "fizzbuzz"`，则能立即发现这个错误。

为了减少重复而不增加逻辑，作者建议用参数化测试（也叫表驱动测试）。直接声明输入和预期结果的配对列表，比如在 pytest 中用 `@pytest.mark.parametrize` 声明 `(1, "1")`、`(3, "fizz")`、`(5, "buzz")`、`(15, "fizzbuzz")`。这样测试简洁易懂，而且每个用例都用明确的值独立检查。

## [Do You Really Know Java?](https://blog.jetbrains.com/idea/2025/05/do-you-really-know-java/)

Java 迎来 30 周年之际，JetBrains 的文章回顾了这门语言的发展历程。1991 年，Sun Microsystems 的 James Gosling 团队启动 Green Project，为消费电子设备编写软件。他们需要一种轻量、安全、能在各种硬件上运行的语言。最初，它以 Gosling 办公室窗外的橡树命名为 Oak，但这个名字已被注册为商标，团队于是改名为 Java，可能取自爪哇岛的咖啡。Java 于 1995 年公开亮相，正赶上 Web 兴起。当时令人印象深刻的特性包括靠 JVM 实现“一次编写，到处运行”、自动垃圾收集、语言内置的多线程（现在又有了 Project Loom 的虚拟线程），以及把所有代码都视为潜在威胁的沙箱安全模型。

文章也介绍了 2001 年问世的 IntelliJ IDEA，它提供基于上下文的代码建议、可靠的重构和实时代码分析。进入 AI 时代后，Java 24 增加了 20 多项特性，其中的 Vector API 利用专用 CPU 指令处理计算量大的任务。此外还有 Panama、Amber、Valhalla 等项目，以及 LangChain4j 和 Spring AI 等框架。正如文章所说，Java 没有一味追逐潮流，而是在重要的地方悄悄变强。最后还有个有趣的细节，吉祥物 Duke 是 Joe Palrang 设计的，他后来参与了《Shrek》和《Madagascar》的动画制作。

## [Machine Code Isn't Scary](https://jimmyhmiller.com/machine-code-isnt-scary)

曾用 ActionScript 开发 Flash 内容的 Jimmy Miller，讲述了如何克服对接近硬件的编程工作的畏惧。真正了解之后，他发现，只要你能确保一个 JSON 文件符合 JSON schema，你也能写机器码。机器码没有统一标准，而是取决于处理器的指令集（多数 PC 使用 x86-64，新款 Mac、Raspberry Pi 和手机使用 ARM），其实只围绕指令、寄存器和内存三个概念展开。在 AArch64 上，每条指令都是一个 32 位数。例如，常数加法指令就是一份数据结构，由表示 64 位运算的标志、12 位值、源寄存器和目标寄存器按正确的位位置组合而成。`add x1, x0, #0x2a` 这样的汇编只是这个数字的易读写法，而 `str` 指令会把值写入内存，就像给一个巨大数组中的某个元素赋值。

x86-64 更复杂，因为指令长度不固定，也有许多“历史包袱”，但仍由类似的部分组成。REX 前缀用于 64 位操作，ModR/M 字节指明使用的是寄存器还是内存，另外还有操作码。作者把这些部分拼起来，编码了一条把数字 42 放进 RBX 寄存器的指令。他承认仍有许多东西要学，例如状态标志、调用约定和栈。不过，亲手做过底层工作后，他克服了心理障碍，也补上了过去只靠别人写的库来填补的知识空白。

## [The Art of SQL Query Optimization](https://jnidzwetzki.github.io/2025/06/03/art-of-query-optimization.html)

SQL 是声明式语言，我们只描述要什么结果，数据库管理系统则决定怎么计算。查询优化器生成可能的执行计划，估算成本，再选择最便宜的方案。例如，需要返回表中大部分数据时，按顺序扫描全表可能比走索引更快。为了看清 PostgreSQL 何时改变计划，Jan Nidzwetzki 构建了受 Picasso 启发的开源工具 Plan Explorer。它遍历二维参数空间中的每一种组合并运行查询，再绘出选中的计划、预估成本、执行时间、预计行数和实际行数。借助 PGlite（编译为 WebAssembly 的 PostgreSQL），它能直接在浏览器中运行。也可以用服务器模式向真正的 PostgreSQL 实例发送查询，执行 `EXPLAIN (ANALYZE)`。

以一个有索引、包含 100,000 行的表做自连接为例，工具显示，PostgreSQL 会按过滤条件使用五种不同的计划。其中一个有趣的细节是，查询写的是 `LEFT JOIN`，PostgreSQL 执行的却是 `INNER JOIN`。这是因为右表的过滤条件会排除左连接产生的所有含 NULL 的行。工具还揭示了一次预测失误。PostgreSQL 以为两个过滤条件存在相关性，但实际上它们相互独立，导致估算行数与实际相差很大。作者认为，扩展统计（extended statistics）可能有助于改进估算。除了图形表现出的“艺术”价值，Plan Explorer 也适合想要调优 PostgreSQL，或为其集成自定义成本模型的人。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

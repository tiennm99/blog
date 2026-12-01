---
title: "Newsletter #42"
date: 2025-08-01
tags: [ "AI-Assisted", "Thuật toán", "Thiết kế hệ thống", "Go", "Java", "AI Agents", "Career" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #42。*

## [Challenging algorithms and data structures every programmer should try](https://austinhenley.com/blog/challengingalgorithms.html)

Austin Z. Henley 认为，有些算法和数据结构确实很有意思。它们曾出现在面试中，也改变了他看待问题的方式。他推荐亲手实现以下六种。给相互依赖的元素排序时，可以用拓扑排序，例如确定构建系统中的任务执行顺序，或电子表格中的单元格计算顺序。递归下降解析可以把每条语法规则映射为一个函数，几小时就能搭出一个简单的编译器。Myers 字符串比较算法则是 Git 默认用来展示两个版本差异的算法。

布隆过滤器是了解概率数据结构的入门例子。它只用很少的内存，就能明确判断某个元素不存在，而相反的结果只表示“可能存在”。作者坦言，他在面试之外从没用到过它。片段表把文本表示为一系列片段，每个片段指向原始内容或新增内容。编辑时无需反复复制整个字符串，撤销和增量保存也更容易。VS Code 使用的就是基于这一思路的变体。最后，伸展树是一种自调整二叉树，无需保存额外的元数据，就会把刚访问的元素移到根节点。它像一棵自带缓存的树，实现起来比红黑树容易得多。文末还推荐了字典树、线段树和并查集等。

## [Everything I know about good system design](https://www.seangoedecke.com/good-system-design/)

Sean Goedecke 将系统设计定义为组织应用服务器、数据库、缓存、队列和事件总线等服务的方式。他认为，好的设计往往看起来很平淡，系统长期稳定运行，没人需要为它操心。状态是最棘手的部分，有状态的组件可能进入故障状态，所以应尽量减少这类组件，并让每张表只有一个负责写入的服务。数据库索引要与常用查询匹配，应使用 JOIN 避免在内存里拼接数据，并将读查询交给只读副本。

遇到耗时操作，先执行立即响应用户所需的最少步骤，其余步骤通过队列交给后台任务。缓存本身也是状态的一种来源，应该先尝试加快原操作，再考虑加缓存。Kafka 这样的事件枢纽有用，但不宜滥用，直接调用 API 往往更容易追踪。作者建议聚焦承载主要负载的处理流程，在错误分支详细记录日志，同时监控 p95 和 p99，重试时使用熔断机制和幂等键，并预先决定故障时的行为。限流故障时应放行请求，身份验证故障时则始终拦截。他总结说，好设计在于把平淡但经过验证的组件用在合适的地方。

## [AI Coding Agents are Already Commoditized](https://www.seangoedecke.com/ai-agents-are-commoditized/)

Sean Goedecke 认为，编程 AI 智能体没有什么“独门诀窍”。2023 年，他先用 GPT-3.5、后用 GPT-4 做了一个智能体，需要细细调校才不至于让模型卡住。当时不少人以为必须用复杂技巧，例如让一群智能体互相检查，或让它们深入理解代码库结构。实践中，基础模型稍微聪明一点就够了。Claude Sonnet 3.7 的优势是能持续紧扣任务，并在执行过程中作出更好的决定。智能体本身的代码只是让模型在循环中调用文件读写工具。

因此，要在这个市场脱颖而出很难。OpenAI Codex 这样的开源方案提高了行业的质量基线，而各家的推理服务成本同样可以互相替代，更换供应商很容易。作者甚至只用了约 50 行配置，就用免费的 GitHub Actions 和 GitHub Models 搭了一个智能体。按他的判断，胜出的办法是占据分发渠道，例如借助 GitHub 内置集成的优势，或者训练出更好的模型，并只在自家的智能体中提供。

## [Java, What's Old? Part I: Collections](https://foojay.io/today/java-whats-old-part-i-collections/)

Anthony Goubard 介绍了 JDK 集合相关工具中一些容易被忽略的功能。它们都在 Java 8 或更早的版本中问世，可以直接使用。除了 `Optional<Integer>`，Java 还提供 `OptionalInt`、`OptionalLong` 和 `OptionalDouble`，可直接处理基本类型。`IntSummaryStatistics` 和 `DoubleSummaryStatistics` 会记录最小值、最大值、总和、计数及平均值，并支持合并统计结果。作者是在参加十亿行挑战时发现它们的。`LinkedHashMap` 有一个构造方法，可按访问顺序而非插入顺序排列条目，再重写 `removeEldestEntry` 就能做出一个轻量的 LRU 缓存。可以用 `Collections.synchronizedMap` 包装它以支持多线程访问，遍历及需要原子性的操作序列仍须正确同步。

`WeakHashMap` 对键持有弱引用。当键没有任何强引用时，垃圾回收器可以移除对应的条目。值不使用弱引用，条目可能随时消失，因此不适合依赖遍历或先检查再获取。作者在文件管理器 Ant Commander Pro 中用它缓存格式化后的时间字符串，以降低滚动表格时的 CPU 负载。最后，`BitSet` 存储每个布尔值大约只需 1 位，大小可以灵活调整，还有许多位操作方法，比 `boolean[]` 或 `List<Boolean>` 节省得多。

## [Challenging projects every programmer should try](https://austinhenley.com/blog/challengingprojects.html)

Austin Z. Henley 推荐了一些让他受益匪浅、每次重做都能有新收获的项目，尤其适合学习新语言或框架。编写文本编辑器时，需要选择 rope、间隙缓冲区或片段表之类的文本存储结构，弄懂光标如何“记住”列位置，再实现基于命令模式的撤销和换行。写一款《太空侵略者》风格的 2D 游戏，可以学到屏幕绘制、游戏循环、输入处理，以及用工厂模式管理对象。给 Tiny BASIC 之类的小语言写编译器，输出你熟悉的任意语言，就会接触词法分析、递归下降解析、抽象语法树、语义检查和代码生成。做一个迷你操作系统则能帮助理解引导加载、内存管理、分页、调度和文件系统。

想挑战更高难度的话，作者推荐做电子表格和游戏机模拟器。电子表格兼有文本编辑器和编译器的难点，还会用到有向无环图与响应式编程。做模拟器可以先从 CHIP-8 入手，再转向 NES 或 Game Boy。每个项目都附有知识点和延伸阅读，文末还收录了社区的建议，比如自制数据库、光线追踪器或类似 grep 的命令行工具。

## [Autonomous coding agents: A Codex example](https://martinfowler.com/articles/exploring-gen-ai/autonomous-agents-codex-example.html)

Birgitta Böckeler 把编程 AI 智能体分为两类。一类由程序员监督，在 IDE 中由人操控，例如 GitHub Copilot、Cursor 和 Claude Code。另一类在后台自主运行，例如 OpenAI Codex、Google Jules 和 Devin，会在自己的环境中完成整个任务，然后创建拉取请求。她给 Codex 布置了一个 Haiven 应用里的小任务，把筛选器标签“client-research”显示为“Client Research”，并公开了完整日志。智能体读了 AGENTS.md 和 README，接着用 `grep` 反复搜索不同关键词，三次误入 node_modules 都没吸取教训，最后找到了可扩展的现有函数 `toReadableText`。虽然改法很简单，它却没能运行测试，提交的拉取请求也导致两项回归测试失败。

她由此提出几点观察。智能体越来越依赖纯文本搜索，而非更复杂的代码搜索机制。远程开发环境至关重要，但为智能体配置齐全 Node、Python、Semgrep 和 Gitleaks 等工具的做法还不成熟。她用 Codex、Jules 和 Claude Code 共运行了六次，每次都给出了能用的方案，但只有两次复用了现有代码，其余四次引入了重复实现。她也提出一个问题，团队要在什么时候彻底放弃一份没做好的拉取请求，以免陷入沉没成本效应？

## [Implementing an Undo/Redo System in a Complex Visual Application](https://mlacast.com/projects/undo-redo)

Alkemion Studio 是一款面向桌上角色扮演游戏的可视化头脑风暴与写作工具。开发负责人 mlacast 分享了如何搭建能感知上下文的撤销与重做系统。用户可以在 Board、Editor 或 Node 面板等不同位置操作，所以核心原则是，用户不能撤销自己看不见的东西。每次操作都是一个带 undo 和 redo 方法的 Action。ActionGroup 把多项操作归为一次撤销，例如删除 Node 时一并删除 Token。单例 ActionStore 分别用两个 Action Volume 存储已执行和已撤销的 Action，再通过配置文件判断当前上下文允许哪些操作，据此构建按全局索引排序的撤销栈和重做栈。

受 Docker 启发的容器抽象会在用户打开对话框时创建隔离环境。环境内的操作既可以取消，也可合并回主环境，类似事务。最大的难点是操作跨上下文移动时仍要保持时序，因此创建、撤销和重做操作时都要调整索引，确保刚重做的操作始终位于栈顶。尚待解决的是操作间的依赖关系，作者打算用预先配置的依赖图处理。

## [The software engineering 'squeeze'](https://newsletter.manager.dev/p/the-software-engineering-squeeze)

Anton Zaides 认为，过去 10 到 15 年，软件工程是只要苦学一年就能获得最高收入的职业，公司愿意雇用任何通过面试的人。在他看来，这份工作其实没那么难，结果培养出大量水平一般的工程师。这些人现在正受到不景气的就业市场和 AI 的双重挤压。他直言，许多工程师习惯了轻松的工作，还常常抱怨，而其他行业的新人往往得从辛苦又低薪的岗位做起，才能一步步往上走。

他依然很乐观。由“氛围编程”创业者创办的公司有不少会成功，并需要优秀工程师来扩大规模。工程师需要培养一些产品经理的技能和设计品味，不能只靠领取写得很详细的工单照着做，因为在他看来，市场上水平一般的工程师太多，优秀的却不够。他建议失业的人试用新的 AI 工具，解决身边的实际问题，也强调转行没什么可羞愧的。如今，这个行业适合真正愿意从事这份工作的人。

## [Go is 80/20 language](https://blog.kowalczyk.info/article/d-2025-06-26/go-is-8020-language.html)

Krzysztof Kowalczyk 称 Go 是一门遵循二八原则的语言，以 20% 的复杂度提供 80% 的实用性。不喜欢它的人想要的是 85% 或 97%。他援引 Rob Pike 的话说：“没人否认 87% 比 80% 更实用。问题在于，多出来的 7% 实用性要多付出 36% 的努力。”例如，结构体标签比注解或宏简单。标准测试库只有几百行，相比之下 jUnit 有好几万行，但基本功能仍然齐全。goroutine 能以远低于 C# 或 Rust 异步机制的复杂度实现并发。切片、映射和通道等内置类型，早在 Go 支持用户自定义泛型前就具有泛型特性。

作者认为，C#、Swift 和 Rust 不断增加功能，连 JavaScript 也朝这个方向发展。但功能也有下限，没有枚举可以接受，缺少结构体就不够实用。每项功能都要花费使用者的精力。他们既要学会如何用、何时用，也要能读懂同事的代码，这就是 Google 需要制定 C++ 代码规范的原因。实现者也要付出代价。十多年过去了，Swift 编译器仍然慢而不稳定，而 Go 从 1.0 版起就快速、跨平台且稳定。

---

*本文由使用 Opus 5.5 的 Claude Code 于 2026 年 9 月 27 日重写，由使用 GPT 6.1 Sol 的 Codex 于 2026 年 11 月 9 日审阅和编辑，后由使用 Sonnet 5.5 的 Claude Code 于 2026 年 11 月 16 日再次核查。*

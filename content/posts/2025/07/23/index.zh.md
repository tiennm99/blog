---
title: "Newsletter #34"
date: 2025-07-23
tags: [ "AI-Assisted", "TDD", "Java", "System Design", "Performance", "Career", "AI Coding" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #34。*

## [Why TDD Doesn't Lead to Dumb Code](https://tidyfirst.substack.com/p/why-tdd-doesnt-lead-to-dumb-code)

Kent Beck 反驳了一个常见说法，即测试驱动开发（TDD）会让代码变得“笨拙”，因为程序员只写刚好能通过每个测试用例的代码，从来不会归纳出通用做法。在他看来，采用 TDD 写出的代码，其设计质量取决于开发者做出的设计决定，和不用 TDD 时一样。他用计算阶乘的函数举例。先写 `assert factorial(1) == 1`，实现中返回 1。加入 `assert factorial(2) == 2` 后，先暂时改成返回 2。程序员可以从这里找出背后的结构，避免一直增加条件分支。结果 2 其实是 `2 * 1`，其中的 2 就是参数 `n`，1 是递归调用的结果。这样一步步小幅调整，就能得到通用的 `n * factorial(n - 1)`。

实际困难在别处。有时测试用例还不够多，无法把代码约束在正确的状态。有时我们也还不知道怎么归纳通用解法，甚至可能把几个特殊情况保留多年。只要代码能正确处理所需的情况，这仍然可以接受。无限复制代码却永远不会发生。最后，他指出，朴素的实现会和测试套件紧紧绑在一起，每加一条断言都得修改函数。归纳出通用解法可以解除这种耦合，让人能够增加测试而无需改代码，也能改代码而无需改测试。

## [How Discord Indexes Trillions of Messages](https://discord.com/blog/how-discord-indexes-trillions-of-messages)

Discord 讲述了如何重做从 2017 年起就建立在 Elasticsearch 上的消息搜索系统，以应对数万亿条消息。旧系统暴露了许多问题。基于 Redis 的索引队列在积压时会丢消息。某个 Elasticsearch 索引或节点出故障，批量索引操作就无法容错。大型集群运维成本高，也难以升级或滚动重启，而超大型服务器（guild）的索引会过度膨胀。解决办法是在 Kubernetes 上使用 Elastic Operator 部署 Elasticsearch，把它拆成多个小集群，并按“cell”架构分组。团队将队列迁到 Google PubSub，提高持久性和重新处理消息的能力，再用 Rust 和 Tokio 编写路由器，按目标集群和索引对消息分组，然后批量建立索引。

cell 架构也带来了新功能。私信（DM）在独立的 cell 中按 `user_id` 分片，用户就可以搜索自己的所有私信。对于触及 Lucene 约 20 亿文档上限的“Big Freaking Guilds”，Discord 会在专用 cell 中将消息重新索引到拥有更多主分片的索引里。最终，索引吞吐量翻了一倍，查询延迟中位数从 500 毫秒降到不到 100 毫秒（p99 从 1 秒降到不到 500 毫秒）。团队能运营 40 个集群和数千个索引，并在不影响服务的情况下自动升级集群。

## [Data Oriented Programming (DOP) in Java](https://nejckorasa.github.io/posts/data-oriented-programming-in-java/)

面向数据编程（DOP）把面向对象编程的惯常做法倒了过来。它不再把状态和行为打包在一个类里，而是用简单、被动的结构为数据建模，逻辑放在操作这些数据的独立函数里。文章列出四条原则。把数据建模为不可变且透明的形式，只对必要的数据建模，使无效状态无法表示，并把操作与数据分开。现代 Java 通过三项特性很好地支持这一做法。record 是轻量的数据载体，字段为 `final`，但它不会自动让字段引用的对象也变得不可变。密封类限制子类型的集合，让编译器知道所有可能的情况。配合模式匹配的 `switch` 可以做穷尽性检查，把错误从运行时提前到编译时。

例如，`Shape` 包含 `Circle`、`Rectangle` 和 `Triangle`。函数 `getCenter` 可以写成一个 `switch` 表达式，省去给每个子类添加方法，也不需要用 Visitor 模式。如果增加 `Pentagon` 之类的新类型，编译器会指出所有缺少分支的 `switch`。因此，作者建议避免使用 `default` 分支，以保留这项检查。DOP 也适合显式处理结果。例如，用带有 `Ok` 和 `Error` 两种变体的 `Result` 类型，迫使调用方处理所有可能性。这样写出来的代码更易读、更好维护，耦合更少，也更好测试，重构更安全、成本更低。

## [Why performance optimization is hard work](https://purplesyringa.moe/blog/why-performance-optimization-is-hard-work/)

作者认为，性能优化之所以难，是因为它本质上要穷举大量方案，技能和知识并不能省去这些尝试。从组合来看，有些技术搭配起来才有效，有些却会在组合后变慢。排除那些“显然不行”的方案也只是在猜，因为简单算法可能靠向量化取胜，自以为巧妙的代码也可能因分支预测错误而落后。从连续参数来看，混合排序或 FFT 等有切换阈值的算法，需要通过试验选择参数，每次调整后还得重新测量，所以有一套自动化测量工具很有价值。从不兼容的情况来看，硬件限制也会迫使人做取舍，例如两张查找表无法同时放进缓存，或者寄存器压力太大。

作者也反驳了“编译器比人聪明”的看法。编译器不会沿着开发者的抽象来推理，甚至可能把寄存器分配得很差，因此应当始终检查汇编代码，并使用 `perf` 等分析工具。文档也是一道障碍。x86 有许多详细资料，Apple Silicon 却几乎没有，优化工作主要得靠逆向分析。总之，优化需要探索几十种情况，使用还不够好的工具，并协调彼此冲突的优化办法。不过，许多小改进累积起来仍很值得，因为能给用户节省时间。

## [Good vs Great Animations](https://emilkowal.ski/ui/good-vs-great-animations)

Emil Kowalski 总结了几个实用技巧，让界面动画从不错变得出色。首先，动画需要有明确的起点。下拉菜单应从按钮的位置展开，可以通过修改 `transform-origin` 来实现，Radix 也提供了现成的对应 CSS 变量。缓动函数（easing）最重要。对已经显示在屏幕上并开始移动的元素，`ease-in-out` 能模拟汽车那样自然的先加速后减速，而多数情况可以默认使用 `ease-out`。CSS 内置的曲线通常不够有表现力，所以作者几乎总是自定义曲线，并推荐参考 easing.dev 和 easings.co。

跟随鼠标位置的交互中，把数值直接绑到指针上，看起来会不自然。Motion 的 `useSpring` hook 会按弹簧的方式对变化做插值，让动作更自然。不过，它只适合装饰性动画，银行应用里的功能性图表就不需要这种效果。熟悉工具同样重要。例如，`clip-path` 能让标签栏文字的颜色转换和指示条对齐，3D 变换也能做出新的效果。作者认为，当各家软件都已经足够好用时，精心打磨的动画可以让产品脱颖而出。

## [Senior engineers should make side bets](https://www.seangoedecke.com/side-bets/)

Sean Goedecke 认为，初级工程师应该做好分配到的工作，因为他们需要有经验的人监督，而把眼前的任务做好是晋升的最佳途径。资深工程师除了照任务清单做事，还应该留出 10% 到 20% 的时间做一些“额外押注”（side bets）。这些是他们相信对公司有价值、但还没人留意的项目，可以是新功能、性能优化，或者加快开发速度的改动，前提是能带来具体收益。额外押注风险很高。最坏的情况是浪费了时间，还被管理层认为做了不重要的事。大多数押注都会失败，失败后可以悄悄放下，继续做别的事。

值得尝试的原因是，只要有一次成功，就能弥补其余尝试。日常工作也可以由别人来做，而额外押注带来的价值完全来自你。成功后，可以通过内部文章或和管理者沟通，主动让别人知道。如果不好意思说，也许收益还不够具体。作者举了自己在 GitHub 的例子。提示词编辑器里用来打开提示词的按钮没人用，而把 AI 推理权限集成到 GitHub Actions 的功能确实有人在用。他每年有两三次押注成功。如果一直失败，也许就应该停下来。

## [Avoiding Skill Atrophy in the Age of AI](https://addyo.substack.com/p/avoiding-skill-atrophy-in-the-age)

Addy Osmani 提醒读者留意 AI 编程助手带来的一个矛盾。生产力提高了，稍不留意，技能也可能退化。Microsoft 和 Carnegie Mellon 在 2025 年的调查发现，对 AI 的信任程度越高，受访者自报的批判性思考就越少。这一结果无法证明 AI 会造成长期的技能衰退。迹象通常逐渐出现。例如，不再读文档，不再自己调试而是直接把报错贴给 AI，复制代码却不知道它为什么能运行，不愿自己设计架构，甚至忘了基础语法。Osmani 担心，这会影响学习和指导新人。他也承认，淘汰一些过时技能很正常。重要的是分清哪些技能可以交给机器，哪些必须继续练熟。

他的办法是把 AI 当成协作者，而不是拐杖。始终验证并理解结果，主动寻找 bug 和边界情况，请 AI 逐行解释。安排“无 AI 日”，自己写代码、看文档。求助前，先尝试自行解决 15 到 30 分钟。像审查同事的代码那样审查 AI 生成的代码。记下自己经常向 AI 求助的主题，补齐缺少的知识。像结对编程一样协作，由自己掌舵。核心是用 AI 增强自身能力，而不是取代它，同时保留解决问题的乐趣和本领。

## [Cursor best practices](https://x.com/paraschopra/status/1917466537637859544)

![Cursor best practices](https://pbs.twimg.com/media/Gpw1p1waYAAeAyY?format=jpg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改。*

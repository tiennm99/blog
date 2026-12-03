---
title: "Newsletter #16"
date: 2025-05-03
tags: [ "AI-Assisted", "Programming Languages", "Code Quality", "Readability", "Latency", "Tech Industry", "Career" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #16。*

## [Choosing Languages](https://steveklabnik.com/writing/choosing-languages)

微软宣布把 TypeScript 编译器移植到 Go 后，社区立刻争论起来，“为什么不用 C#？”“为什么不用 Rust？”Steve Klabnik 因此写了这篇文章。他的观点很简单，用你想用的语言写程序就好。技术约束往往取决于具体环境，外人很少了解一个项目的实际情况。微软的主要考虑是要移植（port）现有代码，无需从头重写。旧代码的结构与 Go 相当接近，更容易移植。Klabnik 也不喜欢“为手头的工作选对工具”这条建议，因为很少有人故意选错。一个选项看似不对，往往只是因为我们没有看到它背后的全部要求。

文章最深刻的部分是他自己的经历。2013 年，他还在 Rails 团队时，曾嘲笑过一个用 Node 编写 `grep` 工具的人，伤害了对方。这件事让他意识到自己的话有分量，也让他意识到当时 Ruby 社区的“轻蔑文化”已经影响了自己。加入 Rust 社区后，他主动推动一种文化，谈论 Rust 时着眼于它自身的优点，避免贬低其他语言。这也让他对这一次“用 Rust 重写”的呼声更加反感。他最后说，每个人选择语言都有自己的理由。即便意见不同，也没有理由对别人不客气。

## [How Long Should Functions Be?](https://tidyfirst.substack.com/p/how-long-should-functions-be)

Kent Beck 认为，“函数应该有多少行？”这个问题从一开始就问错了，因为软件是逐渐长大的。函数不管起初有多短，都会随时间变长，越长的函数也越容易继续变长。为了验证这个想法，他测量了 JUnit 5 中 12,513 个函数的长度。大部分函数只有 1 到 4 行（光是两行的就有 5,491 个），最长的函数有 74 行。数据非常符合幂律分布（power law），指数 α ≈ 2.46，R² 为 0.96，平均长度约为 3.49 行。

由于这是幂律分布，中心极限定理不适用。项目越大，平均函数长度就越长，最长的函数也会随着系统扩展而变长。因此，合适的答案是一个分布，而不是一个数字：许多短函数，少数长函数。我们无法改变函数长度遵循这一规律的事实，但可以让分布的斜率变大，也就是让短函数更多，让最长的函数短一些。作者知道的唯一一个实证结果来自 Keith Braithwaite 的研究，其中测试驱动开发（TDD）与更大的斜率相关。

## [What Makes Code Hard To Read: Visual Patterns of Complexity](https://seeinglogic.com/posts/visual-readability-patterns/)

作者在检查一个项目、寻找缺陷时发现，即使代码质量不错，自己也很快感到疲惫。他原以为问题出在圈复杂度（cyclomatic complexity）上，实际原因却是代码难读。可读性目前没有通用的衡量标准，所以他参考了最接近的两项指标。20 世纪 70 年代提出的 Halstead 指标会统计运算符和操作数。两者越多，读者就越需要推想它们如何相互作用。SonarSource 的认知复杂度（Cognitive Complexity）则会在控制流偏离线性顺序时加分，在控制结构发生嵌套时也会加分。此外，他还分析了函数的形态、命名方式和变量的生命周期。

据此，作者总结了八种一眼就能识别、适用于各种语言的模式。函数要小，少用变量和运算符。避免生僻语法，优先沿用项目中熟悉的写法。用辅助函数或中间变量把 `map`/`filter` 操作链或长表达式拆成逻辑清晰的几组。条件应简短，少混用多种逻辑运算符。除非情况非常特殊，否则别用 `goto`。减少嵌套，实在需要时就拆成独立函数。变量名要清晰、好区分，也要避免变量遮蔽（shadowing）。最后，尽可能缩短变量的生命周期。代码审查时，可以用这些标准展开讨论。

## [IO Devices and Latency](https://planetscale.com/blog/io-devices-and-latency)

PlanetScale 的 Benjamin Dicken 通过多幅交互式图解回顾了存储设备及其延迟的历史。磁带顺序存储数据，因此随机访问非常慢。机械硬盘（HDD）使用高速旋转的磁盘和可移动的磁头，显著缩短了随机访问时间。固态硬盘（SSD）没有机械部件，速度快得多，也擅长并行读写。不过，如果固态硬盘在写入新数据前需要执行垃圾收集（garbage collection）、清理不再使用的数据页，性能就可能下降。

到了云上，供应商通常会把存储和计算分开，使用 EBS 这样的网络挂载磁盘。这能提高数据持久性，也方便扩大容量，但每次读写约要 250 微秒，而直连 NVMe 磁盘约需 50 微秒，CPU 访问 RAM 则只需约 100 纳秒。此外，每秒读写操作数（IOPS）还有上限。例如，EBS GP3 默认提供 3,000 IOPS，需要更高额度就得额外付费。文章也借此介绍了 PlanetScale Metal。每个数据库（Vitess 或 Postgres）都在直连 NVMe 磁盘上运行，标配一个主节点和两个副本以确保数据持久性。扩容时无需中断服务，也没有 IOPS 上限。

## [The good times in tech are over](https://www.seangoedecke.com/good-times-are-over/)

Sean Goedecke 说，在近十年的时间里，软件工程师的工作都很舒服。福利多，很少被裁员，人也总被当成天才来照顾。最近两年局面变了，裁员从 2023 年开始，Meta 等公司甚至公开裁减绩效被评为较低的员工。他认为，根本原因是利率。2010 年代的利率接近零，投资者把钱投进科技公司，于是企业大举招聘，各种项目都做，即使暂时无需盈利也行。2023 年利率升至约 5% 后，利润突然变得重要。新冠疫情只带来了一波短期增长，而 AI 目前还未成为裁员的原因。

结果是，公司不得不聚焦领导层真正在意的少数目标，贡献开源代码、改善开发者体验等许多活动的预算都被砍掉了。他建议工程师接受一个现实，自己的利益现在可能与公司的利益冲突。你仍然可以追求自己认为正确的事，但要付出代价，尤其是初级工程师。好的一面是，科技行业更贴近现实，规则也更清楚了。为公司创造价值会得到奖励，创造不了价值就会受罚，而这里的“价值”指的是推动领导层的具体计划。

## ~~[Once You're Laid Off, You'll Never Be the Same Again](https://mertbulan.com/2025/01/26/once-you-are-laid-off-you-will-never-be-the-same-again/)~~

Mert Bulan 讲述了自己和大部分队友被裁的那一天。回头看，他指出了五个先兆。团队活动突然取消。员工收到包裹即将送达的通知，其实是用来退回设备的箱子。领导层方向不明，反复重组。出现没有明确内容的强制会议。还有上市公司公布季度业绩的时间点。最让他难以释怀的是，从自学 React Native、接下 CEO 交办的特别项目，到给公司推荐人才，所有额外努力都没有意义。裁员时，你只是 Excel 表格里的一行，去留由根本不认识你的人决定。

作者认为，公司即使在公布创纪录利润时也会裁员，公司和员工之间的信任已经因此破裂。他还指出，德国的劳动法无法阻止大规模裁员。许多有过类似经历的人，如今只做分配给自己的工作。他也给还没被裁过的人提了几点建议。按合同规定的时数工作。想晋升就换公司，别指望靠超额付出获得内部晋升。持续参加其他公司的面试，利用外部工作邀约提高收入，也别太担心简历上有几份任期较短的工作。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![What is MCP?](https://substack-post-media.s3.amazonaws.com/public/images/840e868d-2c83-4b1b-a881-df1da6c6e332_1309x1536.gif)
![How to Design a System like Instagram](https://substack-post-media.s3.amazonaws.com/public/images/6ff106a0-de83-48b0-9eb4-3f8bf0d43a57_1280x1566.gif)
![How to load your websites at lightning speed](https://substack-post-media.s3.amazonaws.com/public/images/214c0c6c-2426-49d0-9fa8-cdb9ce089dcc_1280x1585.gif)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

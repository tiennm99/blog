---
title: "Newsletter #30"
date: 2025-05-17
tags: ["AI-Assisted", "Education", "LLMs", "Caching", "JavaScript", "Developer Experience", "PostgreSQL"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #30。这一期汇总今天的技术资讯。*

## [What I'd do as a College Freshman in 2025](https://muratbuffalo.blogspot.com/2025/04/what-id-do-as-college-freshman.html)

计算机科学教授 Murat Demirbas 问自己，如果 2025 年能重当大学新生，他会怎么做。第一个答案依然是学计算机科学。有人说“已经没人需要学编程了”，但他认为 AI 工具不能代替真正的熟练程度：调试能力、抽象思维和迅速适应变化的能力都要自己练出来。他建议扎实学习计算机科学和 AI，再将 AI 与系统、数据库或编程语言等一个专业领域结合，成为“π 型”人才：在两个领域有深度，对许多其他领域也有广泛了解。

除了专业能力，软技能也不能忽视。清晰的沟通有助于远程工作、公开分享和使用 LLM，而管理能力从管理自己开始。作者仍认为美国是科技职业最好的起点，大学则是结识优秀伙伴并一起做项目的最佳场所。他借用朋友的比喻：要么做具备创业思维、能走各种地形的 Jeep，要么做专注于特定领域、在铺好的路上跑得快的 Ferrari，别做容易被替代的 Corolla，因为在 AI 时代，这正是会被自动化的部分。最后要做长期打算，让技能和人际关系像复利一样积累，而不是追赶潮流。

---

## [LLMs Are Weird Computers](https://www.phillipcarter.dev/posts/llms-computers)

Phillip Carter 提出了一个有趣的角度：把大语言模型（LLM）看作一种“奇怪”或“颠倒过来”的计算机，与熟悉的“传统”计算机并排比较。传统计算机处理得极其精确，遇到模糊要求却容易不知所措；LLM 恰好相反，很擅长处理模糊性，必须绝对精确时反而会遇到困难。

把 LLM 视为一种有独特属性的新型计算机，能让开发者更看清它的长处和局限，知道哪些任务适合交给 LLM，哪些时候仍需传统计算方式。

---

## [Every Caching Strategy Explained in 5 Minutes](https://www.swequiz.com/blog/every-caching-strategy-explained-in-5-minutes)

SWE Quiz 的文章简要介绍了常见的缓存策略，这是优化应用性能的一项基础知识。在 Cache-Aside（也称懒加载）模式下，应用自行管理缓存：先查缓存，只有未命中才查数据库，适合读取频繁、允许短时间使用旧数据的系统。Read-Through 则让应用只与缓存交互，必要时由缓存从数据库加载数据，因此应用代码更简洁。

写入方面，Write-Through 同时写入缓存和数据库，保证一致性，但会拖慢写入。Write-Behind（Write-Back）先只写缓存，再异步同步到数据库，写入更快，但缓存发生故障时可能丢数据。Write-Around 写入时绕过缓存，缓存只用于读取，适合写入后很少被立刻读到的数据。选哪种策略取决于应用对性能、一致性和容错的要求。

## [Some features that every JavaScript developer should know in 2025](https://waspdev.com/articles/2025-04-06/features-that-every-js-developer-must-know-in-2025)

WaspDev 汇总了让代码更简洁、高效的现代 JavaScript 功能。`drop()`、`take()` 和 `filter()` 等迭代器辅助方法可以逐项处理大型数据集，不用创建耗费内存的中间数组。`at()` 支持用负索引访问数组，例如 `arr.at(-1)` 可取最后一项。`Promise.withResolvers()` 可以创建 Promise，并方便地将对应的 `resolve` 和 `reject` 取出来供外部调用。

文章还介绍了一些没有得到充分利用的技巧：用回调函数传给 `replace()` 和 `replaceAll()` 做复杂的字符串替换，用 `[a, b] = [b, a]` 交换变量而不用临时变量，用 `structuredClone()` 代替 `JSON.parse(JSON.stringify())` 对对象进行深拷贝。此外，还有让模板字符串更灵活的标签模板，不妨碍垃圾回收、可用来把附加数据与对象关联的 `WeakMap`／`WeakSet`，以及 `Set` 上的 `union()`、`intersection()`、`difference()` 等新集合运算。

## [What Makes a Great Developer Experience?](https://www.codesimplicity.com/post/what-makes-a-great-developer-experience/)

Max Kanat-Alexander 从事开发者体验（DX）超过 20 年，参与过 Google 和 LinkedIn 的重要 DX 设计。他总结了这个领域的基本原则。在他看来，良好的体验要优化三件事：循环耗时，即从开发者产生意图到实现它要多久；专注能力，即能否不受打扰地持续工作；以及认知负荷，即完成一件事要掌握多少知识、作出多少决定。

文章大部分篇幅讨论改善 DX 的难点：通过数据和开发者反馈弄清真正的问题，逐步上线并帮助用户采用，从而管理变化；提供能显著节省人力时间的工具，别只考虑节约机器资源；对不合适的要求礼貌地说“不”或“现在还不行”；让造成问题的人承担相应负担。这些例子说明，DX 最难的部分通常在于人，而非技术。

## [When Life Gives You Java](https://oblac.rs/when-life-gives-you-java/)

Igor Spasić 分享了不得不用 Java、又希望写出好代码时的做法，经验来自表现力更强的函数式语言。他默认将所有类设为包级可见（package-private），确有需要才公开，并将每个包视为一个模块。约 95% 的引用声明为 `final`，以利用不可变性。这样一来 `null` 几乎消失，只出现在很小的范围里。他在自己的代码中不再使用继承，而是优先做对象组合，不过接入外部库时仍有时不得不用继承。

作者按函数式的“输入、处理、输出”思考。由于 Java 没有一等函数，每个类通常只封装一个函数或少数几个紧密相关的函数。他用实现 `sealed interface` 的 `record` 对代数数据类型（ADT）建模。业务错误按类型用独立的 ADT 表示，作为结果的一部分返回，只有内存、I/O、数据库断开等真正的运行时错误才用异常。小型类因此变多，但作者认为换来更模块化、意外更少的代码是值得的。

## [Just Throw It Into Postgres](https://simonsafar.com/2025/throw_it_into_postgres/)

Simon Safar 认为，把所有数据硬塞进严格规范化的关系模式和把原始数据存进目录树的无数文件之间，还有一个折中方案：先把数据直接放进 PostgreSQL，不急着设计组织方式。借助 JSONB，PostgreSQL 可以直接查询 JSON 文档内部的字段，索引和重要的列则可以等有了数据之后再加。

作者用三个例子说明。第一，他为 Emacs 做了 Java 代码导航工具，分析编译后的 class 文件，记录“函数 A 调用函数 B”等关系，再用 `COPY` 在几十秒内将数十万条记录导入 PostgreSQL。它够快，可以为自动补全每秒多次调用 `psql`。第二，他把 Make Me a Hanzi 的数万张汉字 SVG 图存进带 JSONB 列的表中，结合字典表来快速检索。第三，他存下通过 MQTT 服务器发送的温度传感器数据，再用 Grafana 绘图。共同的建议是先存下数据、之后再组织，而不是一开始就试图设计出完美的模式。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，随后由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日复核。*

---
title: "Newsletter #4"
date: 2025-02-27
tags: ["AI-Assisted", "Newsletter", "Java", "Programming Languages", "Redis", "Engineering Career", "Game Development"]
categories: [ "Newsletter" ]
---

*大家好，上周我找到了不少文章，全塞进一期 Newsletter 又太长了。所以今天就在周中加更一期吧 ^^。*

## [Management Mantras](https://blog.staysaasy.com/p/management-mantras)

Stay SaaSy 博客上的这篇文章总结了四句管理者的“口诀”。第一句是“别给人施恩”。在公司里，每个人都该做当下最重要的事。因此，当有人说“我来帮你”时，那件事通常本来就是对方的职责，或者暴露了流程漏洞，也可能打乱既定的优先顺序。这就引出了第二条原则，员工不需要别人施恩。公司为员工做的事，要么是员工应得的回报，要么是管理者应尽的职责。所以，通知员工加薪时，如果对方道谢，可以回答“不用谢，这是你应得的”。

第三条原则是“我能解决这个问题”。公司越大，越容易找到可以甩锅的人。作者认为，在一家好的公司，如果你参与的每个项目都失败了，就得自己证明问题不出在你身上。因此，管理者需要引导团队对阻碍成果的每个问题承担责任。最后，管理是每天都要做的事。大部分工作并不轻松，比如推动大家做得更好、解决冲突、给出反馈。管理者的价值在于改变行为，而改变是每天一点一滴地提醒和帮助积累起来的，靠偶尔几次重大决定很难做到。

## [The Ultimate Guide to Programming Languages: Choosing the Right Tool for the Job](https://dev.to/mohammad-reza-mahdiani/the-ultimate-guide-to-programming-languages-choosing-the-right-tool-for-the-job-4be2)

DEV Community 上的这篇文章介绍了 2025 年五种流行的编程语言及其优缺点。Python 容易上手，在机器学习、数据科学、Web 开发和自动化方面都有丰富的库，但速度比编译型语言慢，也不适合移动应用。JavaScript 是 Web 的“王者”。它可以直接在浏览器里运行，通过 Node.js 用于服务端，也可以借助 Electron 或 React Native 开发跨平台应用。它的动态类型也容易引发运行时错误。凭借 JVM、稳定性和可扩展性，Java 成为企业开发中的“主力”，但语法比较冗长，小应用的启动速度也偏慢。C++ 在性能和资源控制方面表现出色，适合游戏引擎、嵌入式系统和仿真，但学习难度大，需要自行管理内存。Rust 是一颗冉冉升起的新星。它无需垃圾收集器就能保证内存安全，适合系统编程、WebAssembly 和密码学，不过生态规模仍然较小。

从趋势来看，Python 仍然领跑机器学习领域，Julia 则正在性能要求高的任务中取得进展。Solidity 和 Rust 在区块链领域表现突出。Kotlin Multiplatform 和 Flutter（Dart）因为能统一移动端、Web 和桌面端的开发而受到欢迎。作者认为，没有一种语言适合所有情况，选对语言要看项目需求、团队经验和长期目标。

## [Discovery Coding](http://jimmyhmiller.com/discovery-coding)

Jimmy Miller 借用了写作中常见的两种做法。有的人先列提纲，有的人在动笔时才逐渐发现故事会如何展开。作者把编程中的对应做法称为“Discovery Coding”（探索式编程）。这种做法从写代码入手，在实践中弄清问题，详细设计留到后面。采用这种做法的人会问自己，新代码要解决什么问题，系统各部分会怎样交互。只有动手写过代码、看到系统如何“抵抗”之后，他们才会确定方向。这种做法容易被看成杂乱无章，尤其是在大家偏爱静态类型系统和约束严格的工具的今天。作者强调，创作过程和最终成品需要分开看，探索式编程一样能做出严谨的成果。

作者认为，就连习惯先列提纲的人也能从中受益。写代码做探索时，没有预先定好的方案，可以避免把熟悉的解法硬套进去，还能真正理解系统的约束。Clojure 或 Smalltalk 那种直接在运行中的系统上编程的方式，以及即时可视化工具，都很适合这种工作方式。文章最后呼吁社区接纳不同的思考方式。过程没那么规整，效率也可以很高。归根结底，软件设计是由人完成的。

## [Building a best-selling game with a tiny team](https://newsletter.pragmaticengineer.com/p/thronefall)

这期 The Pragmatic Engineer 播客的嘉宾是 Jonas Tyroller，他是 Thronefall 的两名开发者之一。这是一款把塔防和王国建设结合起来的极简策略游戏，第一年售出约 100 万份。Jonas 使用 Unity、C# 和 Blender。游戏的每一关都是一个场景，场景中的对象挂载了控制其行为的脚本。让人意外的是，团队不审查代码，也不写单元测试，直接把改动推到主分支。对于两名经验丰富的开发者而言，这是一款只需发布一次的小型游戏，在这些做法上花时间并不划算。对更大的项目来说，它们会更重要。问题主要通过团队自己试玩、Beta 测试以及上线后的玩家反馈发现。

开发从做原型开始，每个原型只花 1 到 2 天。先打磨玩法，再处理画面，目的是找到既能卖得出去、又让团队自己乐在其中的点子。最大的技术难题是游戏单位的寻路。团队买了一个采用 A* 算法的插件，再按需调整，让单位的移动看起来自然。Jonas 还会用 ChatGPT 生成样板代码、转换着色器代码，以及询问自己不熟悉的主题。从中得出的经验是：独立游戏开发需要各种技能，从设计、编程、作曲到宣传。要练出本事，就得多做游戏。有了 Unity 和大量教程，现在做游戏比以往任何时候都容易。

## [Serving a billion web requests with boring code](https://notes.billmill.org/blog/2024/06/Serving_a_billion_web_requests_with_boring_code.html)

Bill Mill 回顾了为美国政府的 Medicare 保险计划比较网站设计 API 系统的过程。数百万人在这个网站查找并购买医疗保险计划。系统每天处理约 500 万次请求，平均延迟不到 10 毫秒，累计处理了超过 10 亿次请求。作者遵循《Choose Boring Technology》的理念，选用了 PostgreSQL、Go 和 React 这些“无聊”的技术。仅有的两项冒险决定是，把服务端分成三个大模块（druginfo、planinfo、beneinfo），各用各的数据库，再用 gRPC 在模块之间通信。gRPC 让团队能以代码定义接口，但工具链比较繁琐，作者也承认或许不用它更好。grpc-gateway 倒是处理了超过 10 亿次请求，从没出过问题。

团队还通过许多决定保持系统简单。接口严格向后兼容，只增加字段，不删除字段。多条件搜索靠一个很长但注释详尽的函数拼接 SQL 查询字符串，因此没有引入 Elasticsearch。数据库每天通过 shell 脚本和 cron 执行的 ETL 流程重建，再用 PostgreSQL 的 COPY 命令加载超过 2.5 亿行。作者认为，最大的失误是用维护起来很费工的 SQL 模拟来写测试，本来可以直接用真实的数据库测试。即使受到公共部门的种种约束，也完全可以做出高质量的软件。

## [Java Language Evolution in 2025 - Inside Java Newscast #84](https://www.youtube.com/watch?v=dPzle3EN4CM)

这期 Inside Java Newscast #84 通过 Project Amber 回顾了 Java 语言在 2025 年的发展方向。这个项目专门改进语言语法和特性。预览特性包括更灵活的构造函数体（允许在调用 `super()` 或 `this()` 之前执行语句）、让小程序更简洁的简化版 main 方法、用一条语句导入整个模块，以及在 `instanceof` 和 `switch` 中对基本数据类型进行模式匹配。视频还区分了仍在探索的方向，包括通过解构从对象中提取数据、用“withers”创建只改动几个值的 record 副本，以及字符串模板（string templates），最后提到序列化机制的改进。

## [Valhalla - Java's Epic Refactor](https://www.youtube.com/watch?v=Dhn-JgZaBWo)

Brian Goetz 在 Devoxx Belgium 2024 的演讲中介绍了 Project Valhalla。该项目旨在缩小 Java 中类和基本类型之间的差异。重点是值类，它允许用类为数据建模，同时追求更紧凑的内存布局。视频还讨论了不允许 null 的类型、赋值分析，以及更严格的初始化规则。

## [How might AI change programming?](https://registerspill.thorstenball.com/p/how-might-ai-change-programming)

Thorsten Ball 确信 AI 会改变编程，并列举了 Claude 帮他写的一系列工具。一份 Python 脚本可以把 Newsletter 的 RSS 转成 Markdown，一个 MCP 服务器可以用于 Tailscale，此外还有 200 多行 Rust 代码，以及一个显示 Markdown 文件的小型 Go 服务器。它们大多第一次就能运行。尽管 AI 在一些代码库里还不够好用，但编写和重写某些类型的代码已变得非常便宜。这会像编译器、互联网、版本控制和 StackOverflow 当年一样改变编程工作。问题在于，它会怎样改变编程？

作者列出了一系列开放问题。大型语言模型缺乏针对新语言的训练数据，新语言还有机会流行吗？我们会把提示词和源代码一起保存，还是把代码拆成许多小程序，让 AI 更容易理解？`CONTEXT.md` 会不会成为新的 `robots.txt`，用来帮助 AI 理解代码库？为当前模型优化代码，会不会产生一种新型技术债？编译器会不会提供上下文更丰富的错误消息，方便 AI 修复？函数名会不会变得更长、更明确，因为这样 AI 更容易理解？文章没有给出答案，却为思考这个职业的未来提供了许多值得探讨的方向。

## [Hands-On Career: The Evolution of a Java Champion](https://blog.vanillajava.blog/2025/01/hands-on-career-evolution-of-java.html)

Chronicle Software 创始人 Peter Lawrey 拥有 30 多年的编程经验。作为一名已担任 Java Champion 十年的开发者，他分享了对生成式 AI 时代编程职业的看法。他描述了八个职业发展方向，涵盖技术深度、解决问题、协作与沟通、理解业务和战略管理，并说明了从刚入行到成为首席工程师、解决方案架构师等角色，工作重心会怎样变化。自己创办公司后，职责范围还会扩展到销售、财务、法律和人力资源。ATM 的出现让银行柜员转向价值更高的工作，柜员并没有因此被取代。程序员同样会适应变化，转向仍需要人类智慧的工作。

关于如何使用 AI，作者强调，AI 按统计规律工作，结果具有不确定性。它的回答只有一定概率是对的，需要具备专业知识的人检查。一个实用办法是先让 AI 制订计划，再让它执行，这样通常能得到更完整的结果。随项目维护需求文档和计划（文档驱动开发），也能让 AI 的输出更稳定。AI 在自我评价、数据分析和审美方面仍然较弱。作者认为，挑选正确代码的能力比编写代码的能力更重要。经验、专业知识和判断力依然无法由 AI 取代。

## [Token Bucket Rate Limiter (Redis & Java)](https://foojay.io/today/token-bucket-rate-limiter-redis-java/)

文章介绍了如何用 Redis 和 Java 实现令牌桶限流算法。基本思路是以固定速率向一个“桶”里补充令牌，每个请求消耗一个令牌，桶空时就拒绝请求。桶最多能存放一定数量的令牌，系统可以利用之前积存的令牌应对短时突发流量。使用 Redis 时，每个客户端都有两个键，分别记录令牌数量和最近一次补充的时间。收到请求时，程序读取这两个值，按经过的时间计算应补充多少令牌，总数以桶的容量为限。有令牌就扣掉一个，然后通过 MULTI/EXEC 事务写回数据。读取发生在事务外，所以有多个并发请求时，整个操作还不具备原子性。作者使用 Jedis 库编写了 `TokenBucketRateLimiter` 类，再用 Redis TestContainers、JUnit 5 和 AssertJ 编写测试，覆盖了容量内放行、令牌耗尽时拒绝、随时间逐步补充、各客户端独立限流和拒绝的请求不计入等场景。完整的 Java 和 Kotlin 源代码可以在 GitHub 上找到。

此外，代码会将补充的令牌数向下取整，却会在每个请求到来时更新时间戳，包括被拒绝的请求。如果请求不断到来，间隔又短到还来不及产生一个令牌，累计的时间就可能丢失，导致桶无法按预期速率补充令牌。

## Bonus?

呜呜，这期没有 Bonus 啦，各位 :<

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

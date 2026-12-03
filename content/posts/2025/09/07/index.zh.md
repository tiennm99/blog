---
title: "Newsletter #52"
date: 2025-09-07
tags: [ "AI-Assisted", "Java", "Design-Patterns", "Security", "LLM", "Complexity", "Work-Life-Balance" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #52。*

## [Traps to Developers](https://qouteall.fun/qouteall-blog/2025/Traps%20to%20Developers)

qouteall 写了一份长长的编程“陷阱”清单。这些行为不符合直觉，容易被误解，往往要等到出错才会被注意到。作者按主题整理，先从 HTML 和 CSS 讲起，例如 flexbox 或 grid 中的 `min-width: auto` 可能让元素无法缩小，外边距会折叠，层叠上下文会让 `z-index` 只在当前上下文内生效，移动浏览器上的 `100vh` 可能比实际可见区域还大。接下来介绍 Unicode 和文本处理、NaN、无穷大和舍入误差等浮点数问题，以及时间处理相关的陷阱。

后半部分按语言和平台展开，涵盖 Java、Go、C/C++、Python、Rust、SQL 数据库、并发与并行编程、传递依赖冲突、Linux 与 bash、后端、React、Git、网络、区域设置（locale）、正则表达式和微软生态。每项通常只有几行，并附参考链接，适合先浏览一遍，遇到奇怪的错误时再回来查。刚入行的开发者也能借此提前了解那些看似正确、其实容易出错的地方，省下几小时的调试时间。

## [Active Record vs. Repository Pattern](https://javabulletin.substack.com/p/active-record-vs-repository-pattern)

Suraj Mishra 比较了面向对象编程中两种常见的数据访问模式。采用 Active Record 时，每个类直接映射到一张表，每个对象对应一行，并自带 `find`、`save` 等 CRUD 方法，这是 Rails 中常见的做法。它容易上手，靠“约定优于配置”减少配置，也适合快速开发简单应用。但它让模型与数据库模式紧密耦合，违反单一职责原则，业务一复杂就容易变得臃肿。

Repository 通过类似集合的接口，把数据访问逻辑和业务逻辑分开。在 Spring Data JPA 中，这通常是一个继承 `JpaRepository` 并注入服务层的接口。单元测试时可以模拟仓储，因此更易编写测试。更换数据源，例如从关系型数据库换到 NoSQL，对业务逻辑的影响也较小。代价是多了一层抽象，增加了复杂度，也会拖慢早期开发。作者认为，小型且业务简单的应用适合 Active Record，优先考虑维护、扩展和测试时则适合用 Repository。

## [Thread.sleep(0) is not for free](https://mlangc.github.io/java/performance/2025/08/14/thread-sleep0-is-not-for-free.html)

这篇短文澄清了一个常见误解，Java 的 `Thread.sleep(0)` 并非毫无开销。官方文档允许在等待时间为零时走捷径，只检查中断状态，但实际实现会进入原生代码并执行 `os::naked_yield()`，在 Linux 上就是 `sched_yield()`。后者的文档建议避免滥用，因为它会引起不必要的上下文切换。按作者用 JMH 测得的结果，每次调用的开销相当于生成 128 字节的随机数据。CPU 过载时影响最大，使用 20 个线程的 `Thread.sleep(0)` 版本，吞吐量甚至不及单线程运行。

因此，如果代码用 `sleep` 在出错或负载过高时退避，就别像下面第一段那样向 `Thread.sleep` 传入零延迟。可以照第二段写，只在确实需要等待时调用。作者还建议用文档明确说明了零等待快捷路径的 `TimeUnit.sleep`。如果本意就是让出 CPU，直接调用 `Thread.yield()` 更能表达意图。

```java
int delay = allGood ? 0 : waitShorty;
Thread.sleep(delay);
```

```java
if (!allGood) {
    Thread.sleep(waitShortly);
}
```

## [Why do video games use kernel-mode anti-cheats?](https://malwaresourcecode.com/home/my-projects/write-ups/why-do-video-games-use-kernel-mode-anti-cheats)

文章旨在回应对内核模式反作弊软件的担忧。Windows 分为用户模式和内核模式，内核通过驱动程序充当软件和硬件之间的管理者。如今，进入内核的驱动程序必须经过微软审核和签名（驱动程序签名强制机制），Patchguard 会阻止它修改其他内核组件。一旦不再安全，驱动程序还可能被列入阻止名单。反作弊需要进入内核，是因为只有在那里才能通过 `PsSetCreateProcessNotifyRoutine` 收到每次创建进程的通知，杀毒软件和 EDR 也使用这项技术。程序启动后，可以通过静态分析查找作弊工具的特征字节序列，并通过代码完整性检查、ETW、API 挂钩或微筛选器等做行为分析。

对于隐私担忧，作者认为许多疑虑源于了解不够全面。带签名的恶意内核组件极为罕见，目前约 99.9% 的恶意软件在用户模式运行，因为攻击者只需很少的权限就能窃取数据。为了“监视”玩家进入内核，没有必要。作者认为，对内核反作弊保留不信任，归根结底是对安全模型的判断，但这个判断不应建立在错误信息上。

## [Why LLMs Can't Really Build Software](https://zed.dev/blog/why-llms-cant-build-software)

Zed 的 Conrad Irwin 从面试经验中总结出，优秀的软件工程师会反复进行一个循环。先建立对需求的心智模型，再写代码，然后建立对代码实际行为的心智模型，最后找出两者的差异并修正代码或需求。LLM 能写出不错的代码，也会读代码、跑测试、加日志，但无法保持清晰的心智模型。它默认自己写的代码正确，测试一失败，就猜该改代码还是改测试，走不通就全删了重来。这是因为模型难以察觉上下文缺失，过分依赖窗口内最近的信息，还常会编造细节。而人可以暂时放下整体背景，集中解决一个问题，然后回到全局。

尽管如此，作者也承认 LLM 很有用。它能快速生成代码，擅长整理需求和文档，也足以独立完成简单工作。但任务一复杂，它保留的准确上下文就不足以支持它反复改进，直到得到可用的解法。工程师依然要负责把需求说明白，并确认代码确实做到了声称能做的事。在 Zed，由人掌舵，LLM 是人手头多出来的一件工具。

## [The Java Type System is Broken](https://wouter.coekaerts.be/2018/java-type-system-broken)

Wouter Coekaerts 在这篇 2018 年的文章里，介绍了他在 JDK 10 上验证的类型系统漏洞。有些是为了向后兼容而故意留下的，例如原始类型和未经检查的类型转换，可能导致“堆污染”，也就是参数化类型中的数据与声明不符，不过编译器会发出警告。作者想找的是另一类写法，编译器认为安全，一条警告也不发，却仍会在没有显式类型转换的地方抛出 `ClassCastException`。文章介绍通配符和捕获转换后，依次指出 Lambda、局部内部类、泛型类中的内部类、类型变量边界检查，以及用外部类的类型变量作为内部类的边界，都可能破坏类型保证。最后还提到了两个值得留意的情况，Lambda 中的自动拆箱和 `TreeSet`。

作者还发现部分同类问题此前已有报告，另向 JDK 提交了几个新问题。按他的判断，这些缺陷不影响安全性，也很难无意间遇到，但提醒我们 Java 泛型本就脆弱，别忽视编译器警告。文章以“一切都坏了，一切又都没事”收尾，并呼吁重新打磨这个多年来不断受向后兼容和新功能拉扯的类型系统。

## [The Pragmatic Engineer 2025 Survey: What's in your tech stack? Part 2](https://newsletter.pragmaticengineer.com/p/the-pragmatic-engineer-2025-survey-part-2)

The Pragmatic Engineer 于 2025 年 4 至 5 月开展的读者调查收到了约 3,000 份答卷。报告第二部分关注软件工程师用于项目管理、沟通协作、数据存储和后端运维的工具。JIRA 虽曾被选为最让人讨厌的工具，在项目管理领域仍居首位。Linear 正成为强劲对手，Azure DevOps 的普及度也出人意料。即时聊天由 Slack 领先，视频通话由 Microsoft Teams 领先，Confluence 是最常用的文档工具，Figma 在设计领域遥遥领先。35 种数据库中，PostgreSQL 被提到最多，其次是 MySQL、Redis 和 MongoDB。后端基础设施主要围绕 AWS 服务、Docker、Kubernetes 和 Terraform。

作者从中得出几点看法。项目管理也是开发者工作的一部分，这类工具被提到的次数与 IDE 相当。选 PostgreSQL 很难出错，所以更实际的问题是“有什么原因让我们不能用 Postgres？”即使还没用 Kubernetes，也值得了解，因为四分之一的受访者已经在系统中使用它。最后，即使出现了分支，Redis 和 Terraform 转用非开源许可证似乎也没影响它们的普及度。受亚马逊支持的 OpenSearch，使用量已达到 Elasticsearch 的约 25%。

## [Why do software developers love complexity?](https://kyrylo.org/software/2025/08/21/why-do-software-developers-love-complexity.html)

Kyrylo Silin 问道，既然开发者都知道 KISS（Keep It Simple, Stupid），为什么还是会被复杂性吸引？部分原因在于营销。没人会为一个 `cat` 命令的竞品兴奋，但一个功能丰富、到处宣传的“catzilla”就能勾起好奇。复杂也暗示投入、专业性和稀缺性，渐渐成为地位的象征，与实际需求无关。现代软件像金字塔一样堆起依赖、框架和抽象层，内里却可能是空心的。作者概括说，复杂性高喊“快看我！”，简单性低声问“你留意到了吗？”。他喜欢用 React 和原生 JavaScript 来对比。

除了营销，文章还列出四种内在动力。解难题的吸引力，旧系统和技术债让打补丁比简化容易，团队人多、人人都加一层抽象以防万一，以及必须创新来体现差异的压力。最后的建议是，如果非建金字塔不可，就明确目的、打牢地基，并确保里面真有价值。为一件 50 行就能做完的事写 500 行抽象前，先问自己是在帮用户和维护者解决实际问题，还是仅仅在满足自己。

## [The Important Things in Life](https://hamvocke.com/blog/important-things/)

Ham Vocke 解释了博客近来为何没什么动静。春夏两季，他忙着过那些让生活变美好的日子，顾不上写文章或做个人项目，而他很乐意如此。在一家成长中的初创公司工作仍然很费精力，也让他不断学习、成长，但工作中的挑战、烦恼或成就通常留不下太久。真正留下来的是屏幕之外的时光。他参加了相识二十五年以上的朋友的婚礼和纪念活动，时隔二十年再次去音乐节，周末与朋友烧烤，探望多年未见的兄弟，在父母准备退休时陪伴他们，还与妻子趁周末去看德国南部的风景。

这篇短文提醒技术从业者照顾好工作之外的生活。文章最后给了一句朴素的建议：“拥抱朋友，给家人打个电话，出门去创造一些回忆。”

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![How Does SSO Work?](https://substack-post-media.s3.amazonaws.com/public/images/4bf62d5c-e538-4fba-8d4f-aa00d0bd064a_3000x3900.png)
![Best Practices in API Design](https://substack-post-media.s3.amazonaws.com/public/images/e249b1bd-134e-4242-ac16-1d50daf804d3_3000x3900.png)
![Top Strategies For Reliability and Fault Tolerance](https://substack-post-media.s3.amazonaws.com/public/images/82b8257a-93c3-4861-b211-88d57b12bc93_2250x2624.png)

## Bonus：一些有趣的视频

[Vibes won't cut it — Chris Kelly, Augment Code](https://www.youtube.com/watch?v=Dc3qOA9WOnE)
[these coding blogs will make you a better programmer](https://www.youtube.com/watch?v=Z3fwe6AAgaM)

## Bonus：一些有趣的代码仓库

[Computer science foundation/ Interview preparation/ Junior to Senior Developer](https://github.com/bansalankit92/java-spring-fullstack-interview-question-answers)

## Bonus：一些有趣的书

[Java interview questions and answers - Boosting your java career](https://enos.itcollege.ee/~jpoial/allalaadimised/reading/Java-Interview-Questions.pdf)

~~[Java Puzzlers - Traps, Pitfalls, and Corner Cases](https://github.com/shannonasmith/Java_books/blob/main/Java%20Puzzlers%20-%20Traps%2C%20Pitfalls%2C%20and%20Corner%20Cases%20(2005).pdf)~~

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

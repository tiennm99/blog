---
title: "Newsletter #84"
date: 2026-02-26
tags: ["AI-Assisted", "Newsletter", "AI Coding", "Performance", "Go", "Clean Architecture", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #84。*

## [Automatic programming](https://antirez.com/news/159)

Redis 作者 Antirez 用“自动编程”指借助 AI 编写软件的过程。他相信不久之后，人们只会把这叫作“写软件”。他把它与氛围编程区分开来。后者让语言模型根据笼统的描述生成软件，用户几乎不参与过程，在东西跑不起来时才反馈。自动编程则不同，编程者清楚正在发生什么，会不断按自己的设想在多个层面引导模型，从整体架构到告诉 AI 怎样写一个具体的函数，连*要做什么*也由人决定。因此，同一个模型交给不同的人，结果可能很不一样。

Antirez 认为，用这种方式创建的代码属于你，你完全可以为它自豪。模型最初的训练数据来自人类，他把它看作一份集体赠礼，而非拿走别人的东西。他以 Redis 为例。Redis 在技术上没有太多新鲜之处，只是一组基础数据结构加网络代码，有能力的系统程序员都能写。让它好用的是背后的构想与愿景。他的结论是，编程已经可以自动化，愿景暂时还不行。

## [Software Performance Engineering: The Ideas I Keep Coming Back To](https://ricomariani.medium.com/software-performance-engineering-the-ideas-i-keep-coming-back-to-6f421b6a9505)

Rico Mariani 总结了八个跨越语言与时代、反复出现的性能工程经验。共同的观点是，性能不在于技巧或巧妙的代码，而在于思考方式。首先，性能是整个系统的问题。棘手的故障往往源自架构，如内存分配过多、数据局部性差、隐式同步或增长失控，极少只是某个函数慢。抽象并不免费，只是把成本隐藏了起来，必须了解抽象最终如何实现、会运行多少次。成本模型比 API 本身更重要，两个看似等价的 API 可能相差十倍，因为其中一个每次调用都分配内存，或访问了未缓存的内存区。性能分析器只能告诉你时间花在*哪里*，无法直接解释*为什么*。

内存才是真正的瓶颈，因为 CPU 与内存的速度差距越来越大。“过早优化是万恶之源”经常被误解。真正的问题是在不了解成本的情况下设计系统，造成“过早劣化”（premature pessimization）。编程语言也会塑造人们对成本的理解，明确表达数据所有权和生命周期的语言更容易推断。最后，性能会在成千上万次几乎看不见的小改动中慢慢退化，因此应定期把设计意图与实际情况对照。

## [Go's synctest is amazing](https://oblique.security/blog/go-synctest/)

Oblique 的 Eric Chiang 分享了使用 Go 1.25 的 `testing/synctest` 包的经验。他测试的是含有大量后台循环的代码，例如清除数据库过期记录，或在多个实例间选主。人们最常提到 synctest 在带虚拟时钟的“气泡”中运行测试，所以 `time.Sleep` 几乎立即结束。但作者看重的是，可以确定性地推断事件的*顺序*。只有气泡内的所有 goroutine 都处于可持久阻塞状态，通常卡在通道、等待组或时间相关函数上，synctest 才会推进时间，而且只推进到最短的休眠结束。这样就能用时间做同步，这在普通程序里是不该依赖的。例如一个每分钟运行的循环，虚拟时间经过三分钟就必定运行三次。

实际使用时，只要休眠时间比 `RunDeleteExpiredSessions` 的周期长，测试就能确定过期会话已经删除，再检查结果。整个测试不到一秒。团队也把 synctest 用于含数十个循环的选主逻辑，无需修改源码，就能在任意时刻停下来检查数据库状态。作者提醒，要了解哪些操作算作阻塞，并确保所有 goroutine 都妥善清理。

## [Why Clean Architecture Confuses Everyone (And How I Learned to Stop Worrying)](https://dev.to/rpereira15/why-clean-architecture-confuses-everyone-and-how-i-learned-to-stop-worrying-1i5k)

有十多年软件开发经验的 Rômulo Pereira 解释了为什么整洁架构容易让人困惑，团队往往花几小时争论目录结构，却错过了重点。Spring Boot 等框架让违反原则变得很容易，加一个注解就能让业务逻辑依赖 JPA、Jackson 等组件。按控制器、服务、仓储、模型等技术层来分，也容易让人只想着技术。按订单、商品、客户等功能来分，则会促使人思考系统*做什么*。作者做过高流量计费系统和实时数据平台，认为业务逻辑应该足够“平淡”，不必知道数据存在哪里、请求来自 REST 还是消息队列、采用哪种框架。别只因“整洁架构要有端口和适配器”便创建接口。永远只有一个实现的接口只是形式。

真正的检验是能否改动。更换数据库、把 REST 换成 GraphQL 或更换框架，是否可以完全不碰业务逻辑？作者会先编写纯粹、不加注解的用例，再把 Spring 放在系统边界。比起争论包名，更该问业务逻辑好不好测试、升级框架要改多少文件、新人能不能看懂系统在做什么。从简单做起，让业务规则保持清晰，使测试无需模拟整个世界。

## [The third golden age of software engineering – thanks to AI](https://newsletter.pragmaticengineer.com/p/the-third-golden-age-of-software)

在这期 The Pragmatic Engineer 播客中，Gergely Orosz 与 UML 共同创造者、IBM 软件工程首席科学家 Grady Booch 对谈。Booch 把行业分成三个“黄金时代”。第一是算法时代（1940 到 1970 年代），第二是面向对象的抽象时代（1970 到 2000 年），第三个正围绕系统展开。它始于抽象上升到整个库和平台的时候，早于这波 AI 浪潮。他指出，生存焦虑并不新鲜。编译器和高级语言问世时，程序员也曾担心被取代，职业仍然继续发展。AI 编程工具又提高了一层抽象。用他的话说，“工具变了，问题没变”。

Booch 认为，现有 AI 工具主要用反复出现的问题训练，因此很擅长自动化 Web CRUD 之类熟悉的模式，但计算领域的边界远不止这些。行业飞速变化时，扎实的知识基础更加重要。他也承认，软件交付流程最容易被自动化，从事这类工作的人需要重新学习技能。他鼓励人们把握机会，“现在该展翅，不必害怕脚下的深渊”。

## [AI coding workflow](https://newsletter.systemdesign.one/p/ai-coding-workflow)

Louis-François Bouchard 在 The System Design Newsletter 的客座文章中分享了他的 AI 编程流程。他发现，AI 并非投进问题就吐出可运行答案的“自动售货机”。更合适的比喻是，一位聪明的队友五分钟前才加入项目，写得很快，但你没告诉他，就不会知道架构、惯例和约束。六步循环最有效。提供上下文（README、`AGENTS.md` 或 `CLAUDE.md` 等规则文件，以及相关代码、堆栈跟踪或日志），先做计划（改计划比撤销代码便宜），分小步写代码以便审查，再审查、测试和迭代。

作者还采用轻量的多智能体分工。规划者拆分任务并找边界情况，实现者按已批准的计划写代码，测试者编写测试，讲解者总结改了什么、为什么。他用推理能力强的模型做规划，用更快的模型做实现。文章也列出常见问题，包括长对话中上下文逐渐偏移、API 版本不对、调试循环偏离目标、代码质量逐渐下滑，以及过度依赖 AI。总原则是把 AI 产出当作草稿，始终让审查和测试发挥兜底作用。

### Bonus

**图片：**
![Git pull vs. git fetch](https://substack-post-media.s3.amazonaws.com/public/images/625a6789-c32d-4a27-a5f5-c174fb920637_2360x2960.png)
![Top Authentication Techniques](https://substackcdn.com/image/fetch/$s_!-Lov!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcf928dd3-de16-4605-a702-762df269c9f2_2250x2862.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

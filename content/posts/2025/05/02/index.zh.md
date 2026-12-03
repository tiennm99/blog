---
title: "Newsletter #15"
date: 2025-05-02
tags: [ "AI-Assisted", "Java", "LLMs", "GitHub Copilot", "Microservices", "Spring Boot", "Performance" ]
categories: [ "Newsletter" ]
---

*我一般是按一天只发一篇的节奏来的。不过最近懒得更新，攒了太多好文章，所以接下来这段时间先耍个小花招，把发文日期往前挪挪，也尽量多写一点，把攒下的文章都补上。比如今天是 5 月 10 日，我却把这篇算在 5 月 2 日。翻翻 Git 历史就知道啦，嘿嘿。欢迎阅读 Newsletter #15。*

## [Here’s how I use LLMs to help me write code](https://simonwillison.net/2025/Mar/11/using-llms-for-code/)

Simon Willison 总结了两年多来使用大型语言模型（LLM）辅助编程的经验。他认为，有效使用 LLM 是一项需要练习的技能，并不是自然而然就会的。可以把 LLM 看作增强版的自动补全工具。它能填补知识空白，也可能犯下难以预料的错误，因此始终要由人来把关。作者也提醒，训练数据有截止时间。如果某个库在那之后有过重大改动，就需要把新的示例放进提示词（prompt）。对话的上下文至关重要，因此要主动提供现有代码或示例，也可以使用支持载入整个项目的工具。

具体做法上，作者在项目初期用 LLM 调研可用的库和实现方案。真正动手写代码时，他会给出详细指令，例如函数签名和明确的要求，然后继续分几轮让模型修改和重构，把第一版作为迭代的起点。自己运行并测试代码则是不可省略的一步。文章举了一个用 Claude Code 构建 commit 历史汇总页面的例子，花了约 17 分钟和 0.61 美元，不过作者仍得手动配置 GitHub Actions。最大的收益是速度。LLM 让一些过去不值得费力去做的项目变得可行，也放大了开发者已有的专业能力。

## ~~[I use Cursor daily - here's how I avoid the garbage parts](https://www.nickcraux.com/blog/cursor-tips)~~

这篇文章分享了日常使用 Cursor 的经验。Cursor 是建立在 VS Code 基础上的代码编辑器，深度集成了 GPT-4 等大型语言模型。作者给出了不少实用技巧，包括重要快捷键、怎样编写提示词以得到更准确的回答、如何结合整个项目的代码来使用聊天功能，以及怎样按个人和项目的需求调整工作流程和 Cursor 配置。

作者特别强调，人和 AI 需要配合好，人也要参与把关，这样才能在更短时间内写出质量更好的代码。无论是刚接触 Cursor，还是已经在用、想进一步用好它的人，都可以参考这篇文章。

## [Why Java endures: The foundation of modern enterprise development](https://github.blog/developer-skills/why-java-endures-the-foundation-of-modern-enterprise-development/)

GitHub Blog 上的这篇文章解释了为什么 1995 年诞生于 Sun Microsystems 的 Java，在近 30 年后仍是企业软件开发的基础。Java 的核心优势是“一次编写，到处运行”。代码只需写一次，就能在多个操作系统上运行，无需重新编译。这门语言也在不断更新，例如 Java 23（2024 年 9 月）为初学者简化了语法，模式匹配和 record 类则让代码更简洁、更易维护。

Java 的生态也很庞大，从标准库到 Spring Boot、Hibernate 等框架，省去了开发者重新实现常见方案的工作。Minecraft、Netflix 和 LinkedIn 都是典型例子。在 AI 领域，Python 在研究阶段占优势，Java 则擅长大规模部署，比如 Uber 的 Michelangelo 平台。Deeplearning4j、LangChain4j 等库让人们能为现有 Java 系统加入 AI 功能。文章认为，市场仍然需要掌握 Java 的人，而 Java 重视代码的长期可用性、可扩展性和可维护性，因此还会保持自己的地位。

## [Part 5: Implementing a Web UI using Vaadin and GitHub Copilot Agent Mode](https://itnext.io/part-5-implementing-a-web-ui-using-vaadin-and-github-copilot-agent-mode-563e74f131aa)

这是 Saeed Zarinfam 关于使用集成 AI 的 IDE 开发 Java 应用的系列文章的第 5 篇。这次，作者在 VS Code 中使用 GitHub Copilot 的 Agent Mode 和 Claude 3.5 Sonnet，为采用 Spring AI 的示例项目 Employee Assistance Chatbot 构建 Web 界面。他使用的是 Vaadin Flow，一个相对少见、可以完全用 Java 编写 Web 界面的框架。作者详细记录了各个步骤和用过的提示词，以便观察 Copilot Agent Mode 的实际表现。他还拿它与 Windsurf 的 Cascade 智能体作了比较。此前，他曾用 Cascade 较为顺利地搭建了一个带缓存层的 Spring Boot REST 服务。

这次不同的是，作者对 Vaadin Flow 不太熟悉，所以文章也在检验，面对使用者较少的框架时，LLM 能否真的帮上忙。正如文章副标题所暗示的，答案比较谨慎。LLM 目前还不太适合处理较冷门的编程语言和框架，开发者在上手一项陌生技术时，很难完全依靠 AI。

## [Microservices vs. Monoliths: How to Choose the Right Architecture for Your Project](https://dev.to/jhonifaber/microservices-vs-monoliths-how-to-choose-the-right-architecture-for-your-project-2bep)

文章比较了单体和微服务这两种常见架构，帮助开发团队选择合适的方向。在单体架构中，界面、业务逻辑和数据库操作全放在同一个部署单元里，容易构建、测试、调试和运维。代价是，扩容时要复制整个系统，即使只有一部分需要扩容。团队规模大时，容易发生代码合并冲突，整个应用都被限制在同一套技术上，哪怕只有一点小改动也得全部重新部署，增加了风险。

微服务把应用拆成独立服务，各自承担一项业务功能，通过 API 通信。这样可以按需扩容，让各团队自主工作，各服务也能选择适合自己的技术。拆分服务有助于隔离故障，但一个服务出问题时，依赖它的服务仍可能受到波及。这样做也提高了复杂度，需要编排、监控和服务发现工具，同时还要处理网络延迟和数据一致性。文章介绍了 SAGA 模式，它由一系列本地事务和补偿操作组成，有两种实现方式，即基于事件的去中心化协同（choreography），以及由中央协调器负责的编排（orchestration）。架构的选择取决于应用需求、团队规模和长期目标。

## [Designing a Scalable Architecture - with Some Spring Boot Examples](https://dev.to/jhonifaber/designing-a-scalable-architecture-with-some-spring-boot-examples-340o)

文章介绍了设计可扩展系统的核心原则，并用 Spring Boot 举例。作者区分了纵向扩展（提升单台机器的能力）和横向扩展（增加实例），随后逐项讲解关键组件。可以把应用拆成微服务，分别扩容，用 Spring Cloud Config 管理配置，并用 Docker 打包。服务还可以设计为无状态，例如用 JWT 做身份验证，这样服务器无需保存和查找登录会话。

在数据层，文章提到了分片和用于减轻主库压力的只读副本（read replica），也讨论了 MongoDB 等 NoSQL 方案在一致性与可用性之间的取舍。对于异步处理，作者介绍了 Kafka、RabbitMQ 等消息代理，以及可以让方法在独立线程上运行的 Spring Boot 注解 `@Async`。此外，还有使用 `@Cacheable` 和 `@CacheEvict` 的缓存，以及负责路由、身份验证、访问限流和熔断的 API 网关。作者提醒，要让系统在扩展过程中保持稳健，日志、安全、监控和错误处理也都不可或缺。

## [Java is Very Fast, If You Don’t Create Many Objects](https://blog.vanillajava.blog/2022/09/java-is-very-fast-if-you-dont-create.html)

高性能 Java 专家 Peter Lawrey 指出，即使垃圾收集（GC）本身的开销不高，对象分配仍会极大地影响高吞吐量系统中的 Java 性能。在一项使用 Ryzen 5950X CPU 和 Chronicle Wire 的基准测试中，完全不分配对象时，系统每秒可处理约 6,000 万到 6,800 万个事件，延迟为 467 到 528 纳秒。只要每个事件多创建一个 44 字节的对象，吞吐量就会降到每秒约 3,700 万到 5,000 万个事件，降幅约 25%，延迟则增加约 166 纳秒。

值得注意的是，GC 每分钟只占约 170 毫秒（运行时间的 0.3%）。主要问题出在多个核心同时分配对象时对 CPU 的 L1/L2/L3 缓存造成的压力。用多个线程测试时，分配速度在每秒约 2.2 亿个对象时趋于平稳，线程数超过八个后，延迟陡增。Chronicle Wire 的办法是在反序列化时，默认对每种事件复用同一个对象，既免去了对象分配，代码也保持简单。经验是，在金融系统等对延迟敏感的场景，减少对象分配比调优 GC 更能带来明显改善。

## ~~[Microbenchmarks: Java Locks vs Atomic](https://blog.tombert.com/posts/2025-03-04-lock-benchmark/)~~

~~这篇文章详细分析了多线程编程中不同同步机制（synchronization）的性能。作者用基准测试比较了互斥锁、自旋锁、读写锁等多种锁以及无锁方案，评估了它们在不同负载下的表现。~~

~~基准测试显示，各种锁的表现有明显区别，主要发现包括以下几点。~~
~~1. 对于竞争少、耗时短的任务，自旋锁通常比互斥锁更高效~~
~~2. 读多写少时，读写锁能带来较大收益~~
~~3. 无锁方案在某些场景下可以提供出色的性能，但实现和维护都要复杂得多~~

~~文章也讨论了影响锁性能的因素，包括延迟、吞吐量、随线程数增长的扩展性，以及缓存一致性的影响。作者还就如何根据应用特点和数据访问模式选择合适的同步机制给出了实用指导。~~

~~对开发高性能多线程系统的程序员来说，这篇文章有参考价值，可以帮助他们根据项目的具体要求做出合适的选择。~~

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![API Protocols 101](https://substack-post-media.s3.amazonaws.com/public/images/ad16adef-3082-42bd-ac99-9a569ad2e33b_2250x2624.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

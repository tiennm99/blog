---
title: "Newsletter #13"
date: 2025-04-22
tags: ["AI-Assisted", "Newsletter", "Distributed Systems", "Java", "Spring Boot", "gRPC", "Performance"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #13。*

## [Designing a Distributed ID Generator](https://siddharthsabron.in/blog/id-generator/)

文章介绍了作者如何为分布式系统构建一个 Snowflake 风格的 64 位 ID 生成器，省去数据库自增（auto-increment）机制所需的中央协调服务。作者先解释了为什么不宜使用随机字符串做主键。字符串比较比数字慢，索引占用更多空间，而且向 B 树插入随机值会造成碎片，降低数据访问的局部性。随时间递增的数字 ID 可以让索引更紧凑，新记录通常也会插入到树尾附近。

文章的重点是 ID 的结构。41 位用于记录自选时间起点（epoch）以来的毫秒数（大约够用 69 年），10 位用于分片编号（最多 1024 个分片），12 位用于序列号（每个分片每毫秒可生成 4096 个 ID），最后通过位移和按位或运算把这些部分合在一起。作者也直言，上生产环境前还需补足几项内容，例如处理序列号溢出、时钟偏差和分片编号分配机制。这篇文章解释了为什么给主键选什么数据类型会直接影响性能。

## [3,200% CPU Utilization](https://josephmate.github.io/2025-02-26-3200p-cpu-util/)

Joseph Mate 讲述了一次 Java 服务器过载的事故。当时服务器几乎无法通过 SSH 登录，CPU 使用率达到 3,200%，也就是 32 个核心全部满载。他借助 Java 17 中带 CPU 时间的线程转储，查出大量线程卡在 `TreeMap.put()` 里。根因是多个线程同时写入同一个 `TreeMap`，却没有同步机制。发生竞态条件时，内部红黑树的结构会被破坏并形成环，导致查找或插入元素陷入无限循环。值得注意的是，只有在 NullPointerException 被吞掉时，才会看到这种故障。例如，异常发生在没有异常处理器的线程池或某个 gRPC 服务里，系统还在运行，日志却没有留下任何痕迹。

作者用实验复现了故障，在多种语言中进行了测试，并提出修复建议。最简单的办法是用 `Collections.synchronizedMap` 包装，或者换用线程安全的数据结构。他还强调要设置多道防线。出现 NPE 时发出告警，监控异常的 CPU 使用率，为 executor 注册异常处理器，认真审查代码，使用静态分析工具，并编写多线程测试。这个案例说明，竞态条件会破坏数据，也可能造成严重的性能故障。

## [A map metaphor for architectural diagrams](https://www.giorgiosironi.com/2025/02/maps-metaphor-for-architectural-diagrams.html)

Giorgio Sironi 建议把架构图看成地图。地图并不等于疆域，任何模型都会略去细节，因此都有“失真”之处。不过，模型只要聚焦于完成某项工作所需的信息，就仍然有用。正如地形图和行政区划图各有侧重，每张架构图也应只表现一个主要的信息维度。如果一张图总是跟不上代码变化，它的抽象程度可能还不够。

作者分享了在 Miro 之类的数字白板上使用一套轻量“地图”的做法。图中只有方框和箭头，用便签记录决定，用颜色标记状态。决策数量大了，架构决策记录（Architectural Decision Records，ADR）就很难维护。这些地图取代了维护 ADR 的做法，并且会持续更新。示例包括系统上下文（借鉴 C4 模型）、限界上下文（bounded context）及各自的语言、模块之间的静态架构、测试策略、可观测性和所用的技术栈。重要的是由整个团队共同维护这些地图，技术负责人只是其中一员。每次开始一项新工作时，都可以先参考它们。

## [About "Developer philosophy"](https://tryingthings.wordpress.com/2025/02/28/about-developer-philosophy/)

Sorin Costea 记录了读完 qntm 的《Developer philosophy》后的一些思考。他问，AI 时代还有初级程序员的位置吗？他谈到年轻人对职业机会的担忧，并拿过去的海外外包浪潮作比较。对于重写系统，作者同意，让重写成为选项的问题并非一夜之间形成，但也认为那些逐渐积累的缺口通常仍能逐个解决。在他看来，重写是一个大项目，很容易延期。一旦延期，“不太重要”的部分就会被跳过，到头来又产生新的技术债。

结尾，作者简短回应了其余建议。等能影响决策的人达成共识后，再把好的做法自动化。边界情况往往要到后期才暴露，符合二八法则。别指望重写的版本从一开始就很简单。即便代码看着容易测试、逻辑正确，仍可能出人意料。这些看法务实，带着些许怀疑，为原文提供了另一种视角。

## [Team learning session: surviving legacy code by J.B. Rainsberger](https://www.giorgiosironi.com/2025/02/team-learning-session-surviving-legacy.html)

Giorgio Sironi 介绍了如何根据 J.B. Rainsberger 的“Surviving Legacy Code”练习组织团队学习。假设一个原本写 TypeScript 的团队必须接手公司的核心 PHP 系统。这个系统测试不足或难懂，也很少有人清楚代码里的“坑”。学习目标分三部分。描述并理解遗留代码，编写不同层级的测试，并在测试的保护下安全重构。团队还会接触一门新语言，以及 Composer、PHPUnit、PHPStan 和 PHP-CS-Fixer 等配套工具。

整支团队共用一台电脑协作（ensemble），每周约一小时，分几次处理一个故意写得很糟糕的虚构项目。建议先运行应用，弄清它解决的问题，再用 golden master 技术记录当前行为（需要处理随机数种子，保证结果可以复现），之后再写较低层级的测试，并拆出需要测试的单元。因为代码是虚构的，也没有交付期限的压力，成员可以坦然承认自己哪些地方没看懂。每次结束前都会回顾所学，并记录接下来要探索的方向。

## [Trimodal Nature of Tech Compensation in the US, UK and India](https://newsletter.pragmaticengineer.com/p/trimodal)

The Pragmatic Engineer 的作者 Gergely Orosz 用 Levels.fyi 的 20,000 多个数据点，验证美国、英国和印度科技行业薪酬的“三峰”（trimodal）模型。这个模型把公司分为三档。Tier 1 涵盖其余大多数公司，Tier 2 是大型科技公司（Big Tech），Tier 3 包括头部高速成长企业（scaleup）、对冲基金和量化交易公司。在美国，不论是初级工程师还是高级工程师，Tier 2 和 Tier 3 的薪酬中位数和第 75 百分位通常都是 Tier 1 的约两倍，而 Tier 2 和 Tier 3 的薪酬区间重叠较多。

文章列出了各档薪酬最高的公司，也指出了几个值得留意的现象。对冲基金不给股权，但年末现金奖金非常高，因此是唯一一类现金收入超过 Big Tech 的机构。在英国，对冲基金和金融公司领先。在印度，一些公司给高级工程师的薪酬达到 1,000 万卢比或更高。作者也提醒，未上市公司的股权可能推高总薪酬，但也伴随风险。文章可供了解薪酬市场和规划职业方向时参考。

## [9 Software Architecture Patterns for Distributed Systems](https://dev.to/somadevtoo/9-software-architecture-patterns-for-distributed-systems-2o86)

Soma 概述了九种管理分布式系统中数据流和通信的常见架构模式，这也是系统设计面试常见的主题。第一组包括 Peer-to-Peer，节点可以直接通信，无需中央协调器。API Gateway 提供统一入口，负责身份验证、限流和向后端服务路由。Pub-Sub 通过主题进行异步通信。Request-Response 是客户端和服务器之间常见的同步模式。Event Sourcing 则把每次状态变更都保存到事件序列中。

其余四种模式侧重数据处理和协调。ETL 用于提取、转换和加载数据。Batching 按批次处理数据。Stream Processing 实时处理持续到来的数据。Orchestration 则由中央组件协调各服务之间的工作流。文章简要解释了每种模式，并提供示意图和应用示例。它适合用来快速熟悉基础概念，再深入学习各个模式。

## [Extending Java APIs - Add Missing Features Without the Hassle](https://foojay.io/today/extending-java-apis-add-missing-features-without-the-hassle/)

Shai Almog 介绍了 Manifold 的扩展功能，可以为已有的 Java 类加上缺少的方法，无需等到新版 Java 发布。开发者只需在包含待扩展类全限定名的包中编写一个用 `@Extension` 标记的类，再写静态方法，并给第一个参数加上 `@This`。例如，可以直接向 `Collection` 添加 `map()`，省掉调用 `stream()` 的步骤。Manifold 在编译时把方法调用替换为对扩展方法的调用，原有类本身保持原样，运行时也没有中间层。如果 Java 以后加入了签名相同的方法，会优先调用原生方法，因此升级时更顺畅。

Manifold 也为集合、`String`、I/O 和 JSON 提供了许多现成的扩展，例如 `removePrefix()` 或 `padStart()`，并给数组增加了 `isEmpty()` 等方法。文章还介绍了使用 `@Structural` 的结构化接口，可以通过同一个自定义接口使用 `String` 和 `Collection`，无需声明 implements，让 Java 带有结构类型语言的特点。想把 Java 代码写得更简洁的人可以了解一下这个工具。

## [How Spring Boot Reloads Configuration Without Restart](https://medium.com/@AlexanderObregon/how-spring-boot-reloads-configuration-without-restart-4d9dc9e8b926)

Alexander Obregon 解释了 Spring Boot 如何在不重启应用的情况下更新配置。默认情况下，配置只在启动时加载。要让改动在运行中生效，通常从 Spring Cloud Config Server 获取配置，用 `@RefreshScope` 标记需要刷新的 bean，再通过 Actuator 的 `/actuator/refresh` 端点触发刷新。

文章深入解释了内部过程。端点被调用时，Spring 会发布一个 `RefreshEvent`，`ConfigurableEnvironment` 随后从外部配置源更新为新值。带 `@RefreshScope` 的 bean 由 CGLIB 创建的代理包装，会先失效，下次调用时再按新配置重新创建。作者提醒，不属于可刷新 bean 的属性要等重启后才生效。在有多个实例的系统中，Spring Cloud Bus 使用 RabbitMQ 或 Kafka 等消息代理，通过 `/actuator/bus-refresh` 同时向所有服务广播刷新事件。文章让读者在使用注解时了解背后的机制。

## [Building High-Performance RPC Services with gRPC and Spring Boot](https://www.javacodegeeks.com/2025/03/building-high-performance-rpc-services-with-grpc-and-spring-boot.html)

Eleftheria Drosopoulou 介绍了如何把 gRPC 集成到 Spring Boot，构建高性能 RPC 服务。gRPC 是 Google 的开源 RPC 框架，用 HTTP/2 做传输，用 Protocol Buffers 定义接口。它使用比 JSON 紧凑的二进制格式，借助 HTTP/2 实现多路复用，支持双向流，还能从 `.proto` 文件自动生成客户端和服务端代码，因此很适合微服务之间的通信。作者也用表格从协议、数据格式、性能、流式传输和易用性几个方面比较了 gRPC、REST 和 WebSockets。

实践部分依次介绍了加入 `grpc-spring-boot-starter` 库、在 `.proto` 文件中定义服务、用 Maven 插件生成 Java 类、实现服务、配置 gRPC 服务端并运行应用。文章最后介绍了适用场景。gRPC 适合需要高性能和双向流的微服务，REST 适合简单且需要浏览器兼容的 CRUD API，WebSockets 适合需要保持连接的实时通信。这是 Java 开发者动手试用 gRPC 的一个起点。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Latency and Partition Tolerance in Distributed Systems](https://substack-post-media.s3.amazonaws.com/public/images/39f5b04d-ad39-4bbe-a32f-f47792d4ef62_2250x2682.png)

## Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[8 Most Important Tips for Designing Fault-Tolerant System](https://www.youtube.com/watch?v=3Lis4w4_bBc)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #21"
date: 2025-05-08
tags: [ "AI-Assisted", "Java", "JVM", "Garbage Collection", "Concurrency", "Spring Boot", "Payment Systems" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #21。*

## [How to Monitor JVM's Non-Heap Memory Usage](https://www.baeldung.com/java-jvm-monitor-non-heap-memory-usage)

Baeldung 的文章介绍了几种监控 JVM 非堆内存用量的工具。非堆内存指堆外的内存，例如 Metaspace、JIT 编译器和 GC 使用的区域，以及直接缓冲区（direct buffer）。最简单的办法是用 `jcmd`。启用 Native Memory Tracking 后，`jcmd <pid> VM.native_memory` 会列出每个区域中已预留（reserved）和已实际提交（committed）的内存量。如果更喜欢图形界面，jconsole 的 Memory 选项卡内置了非堆内存图表。VisualVM 则能显示 Metaspace，还可加装 MBeans 和 Buffer Pools 插件，查看各区域和直接缓冲区的详细信息。

需要深入分析时，Java Mission Control 可以通过 MBean Browser 查看非堆内存总量（注意，这个数字不含直接缓冲区）。从 Java 20 起，也可以用 JFR 持续记录 Native Memory Tracking 数据，查看各类内存的消耗量。最后，JMX Exporter 可以在兼容 Prometheus 的 `/metrics` 路径上导出 MemoryMXBean 的指标，把非堆内存纳入现有监控体系。作者建议，简单场景使用 `jcmd` 或 jconsole，需要细节时结合使用 JFR 和 JMC，并始终把监控工具本身的资源开销算进去。


## [Unlocking the Power of Interfaces: Creative Approaches in Java](https://gainjavaknowledge.medium.com/unlocking-the-power-of-interfaces-creative-approaches-in-java-635f390a1e0d)

Real World Java（Gain Java Knowledge）在 Medium 上的这篇文章展示了 Java 接口的多种用途。接口为类定义应遵守的“契约”，也能将组件解耦，让代码更易扩展、复用和维护。作者介绍了接口的八种灵活用法，从策略模式（Strategy）讲起。可以为一组算法定义 `PaymentStrategy` 这样的接口，在运行时切换具体实现，比如信用卡支付和 PayPal。接着是回调接口，让被调用方可以回头调用使用方的代码。还有与 Java 8 起提供的 lambda 表达式搭配使用的函数式接口，以及混入接口（mixin interface），让一个类可以组合多个接口的行为，实现行为层面的多重继承。

其余部分讨论通过接口做依赖注入（dependency injection），以降低类之间的耦合，以及观察者模式（Observer）。文章还介绍如何借助共同的接口类型，把不同类型的对象存入同一个集合，体现多态，以及如何用默认方法（default method）为接口增加行为而不破坏已有实现。对于刚入行的开发者，这些简短示例展示了接口如何构成许多常见设计模式的基础。

## [How Java Manages Thread Synchronization with Locks and Monitors](https://medium.com/@AlexanderObregon/how-java-manages-thread-synchronization-with-locks-and-monitors-541ce7c7a0b2)

Alexander Obregon 解释了 Java 如何在 JVM 层同步线程。每个对象都关联一把内置锁（intrinsic lock）和一个监视器（monitor）。线程进入 `synchronized` 方法或代码块时，必须取得监视器的所有权，其他线程则要等待（JVM 可以根据锁竞争程度短暂自旋或挂起线程）。监视器会记录哪个线程持有锁、哪些线程在等待进入，以及哪些线程在通过 `wait()`、`notify()` 和 `notifyAll()` 这套机制等待信号。只有持有锁时才能调用这些方法，否则会抛出 `IllegalMonitorStateException`。内置锁是可重入的（reentrant），持锁线程可以再次进入，由监视器内部的计数器记录重入情况。为了降低开销，JVM 也使用轻量级锁（lightweight locking），只有锁竞争持续一段时间后才“膨胀”（inflate）为完整的监视器。偏向锁（biased locking）曾经也被采用，但从 JDK 15 起默认禁用。

后半部分介绍了 `java.util.concurrent.locks` 包中的 `ReentrantLock`。它比 `synchronized` 更灵活，可以用 `tryLock()` 非阻塞地尝试获取锁，用 `lockInterruptibly()` 让等待线程能够被中断，还可以用多个 `Condition` 为不同条件设置各自的等待队列，比如生产者与消费者模型中的有界缓冲区。底层依靠 AbstractQueuedSynchronizer（AQS），用双向链表和 `LockSupport.park()` 管理线程队列。文章也提到了公平锁（fair lock）。它会把锁交给等待最久的线程，但有额外开销，所以多数系统仍使用默认模式。

## [Building a Custom Spring Boot Starter for Shared Logic](https://medium.com/@AlexanderObregon/building-a-custom-spring-boot-starter-for-shared-logic-9be5699aff18)

Alexander Obregon 介绍了如何把日志配置、异常处理、数据库配置等共用逻辑打包成自定义 Spring Boot starter，省去在各项目间复制代码。starter 的核心是自动配置机制。用 `@AutoConfiguration` 标记一个类，在其中声明 bean，再结合 `@ConditionalOnMissingBean`（应用已经自行定义该 bean 时就跳过）或 `@ConditionalOnClass`（所需类在 classpath 上时才启用）等条件。从 Spring Boot 3 起，该类在 `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` 文件中注册，取代旧版本的 `spring.factories`。结合 `@ConfigurationProperties` 和 `@EnableConfigurationProperties`，用户还可以通过 `application.properties` 自定义 starter。

后半部分讨论打包与发布。对于第三方 starter，Spring 文档推荐用 `[tên]-spring-boot-starter` 这种命名形式，避开官方项目使用的 `spring-boot` 前缀。其余步骤包括声明 `spring-boot-autoconfigure` 和配置处理器，让 IDE 提示属性，运行 `mvn clean install` 在本地测试，再发布到内部或公共 Maven 仓库。作者也建议让 starter 保持精简，把非必需的依赖标为 `optional`，避免使用它的应用出现版本冲突。结构正确且条件满足时，Spring 会在启动过程中自动处理剩下的工作。

## [Real-World Garbage Collection Solutions](https://dzone.com/articles/real-world-garbage-collection-solutions)

DZone 上的这篇文章列举了几个真实案例，说明调优 GC 能以较低成本大幅改善性能。作者先列出要跟踪的指标，包括吞吐量（应用真正工作的时间占比，关键系统应达到约 99%）、GC 暂停带来的延迟、GC 占用的 CPU 时间，以及响应时间。要收集数据，可以用 `-Xlog:gc*:file=<đường dẫn>`（Java 9 及以上）或 `-XX:+PrintGCDetails -Xloggc:<đường dẫn>`（Java 8 及以下）开启 GC 日志，再用 GCeasy 等工具进行分析。

三个案例说明了调优的效果。一家保险公司在高峰期接连发生 Full GC。增加内存并调整堆大小后，吞吐量提高了 23%，GC 消耗的 CPU 时间减半。一个控制仓库机器人的应用使用 CMS，堆大小为 126 GB，偶尔会暂停长达 5 分钟。改用 G1 后，最长暂停缩短到约 2 秒，平均为 198 毫秒。一家云服务商使用 Parallel GC，40 GB 的堆在两代之间均分。将年轻代（young generation）缩小到 1 GB 后，吞吐量升至 99%，平均延迟从 12 秒降至 139 毫秒。作者的结论是，Java 应用变慢时，应先分析 GC。

## [Java Naming Conventions](https://www.baeldung.com/java-naming-conventions)

Baeldung 总结了 Java 的基本命名约定，让代码清晰、一致，便于协作。类名使用 UpperCamelCase，用能准确描述职责的名词或名词短语，例如 `CustomerAccount`，避免缩写和含义模糊的名称。接口名也用 UpperCamelCase，体现实现类承诺提供的行为，例如 `Printable`。变量用 lowerCamelCase，`static final` 常量则用 UPPER_SNAKE_CASE，例如 `MAX_BALANCE`。方法名用 lowerCamelCase，并以描述动作的动词开头，例如 `deposit()` 或 `print()`。包含多个元素的变量和返回多个元素的方法应采用复数形式。

包名用全小写字母，采用反向域名写法，例如 `com.baeldung.namingconventions`，这样既能合理组织代码，也能避免与其他包重名。枚举类型用 UpperCamelCase 命名，内部常量用 UPPER_SNAKE_CASE，例如 `DayOfWeek.MONDAY`。注解与类一样，也用 UpperCamelCase，例如 `@Auditable`。这些约定虽然简单，却是新手开发者应该及早养成的基本习惯。

## [Vibe Coding vs Reality](https://cendyne.dev/posts/2025-03-19-vibe-coding-vs-reality.html)

Cendyne 对“vibe coding”热潮提出了反驳。这一说法源于 Andrej Karpathy 提出的“跟着感觉走”，忘掉代码，让大型语言模型（LLM）自己写。作者承认，Cursor 或 GitHub Copilot 等工具的智能体模式，从空目录搭起项目时表现很亮眼，但随着项目变大，新鲜感很快就没了。在使用 Claude 3.7 Sonnet 的过程中，作者列出了一连串反复出现的错误。复制 TypeScript 接口而不导入，重新创建已有组件，把需要信任的逻辑放在客户端，只修改代码来迎合测试而不修正测试，多处重复代码只重构一处，以及超过上下文窗口后，输出变得毫无意义。

作者认为，根本问题是模型无法学习新信息，无法同时跟踪多个实时来源（比如服务器日志和端到端测试结果），也缺少与组织相关的短期和长期记忆机制。Claude Plays Pokémon 的例子表明，即便每次刷新上下文时都有交接笔记，模型还是会重犯旧错误。vibe coding 可以带你走完通往原型的 80% 路程，但要做出可靠、安全、值得付费的软件，仍然需要有经验的人。

## [Sell Yourself, Sell Your Work](https://www.solipsys.co.uk/new/SellYourselfSellYourWork.html)

solipsys.co.uk 博客上的这篇短文提醒读者，做出出色的技术成果还不够。如果你把自己关在房间里，做出很棒的东西，却从不告诉别人，就没有人知道或受益，付出的努力也就白费了。作者遇到过许多能力很强却不愿写报告的人，他们觉得写报告无聊、困难，也和工作无关。事实上，写作和表达都要清楚、简洁。拼写错误或杂乱的文风就足以流失一部分读者。表达清楚，才能让你的工作为别人节省时间，并为自己赢得信誉。

作者引用了 Richard Hamming 在 1986 年的演讲“You and Your Research”里说的话。做完工作还不够，你还得把它“推销”出去，因为每个人都忙着自己的事。要讲得足够好，好到别人愿意先放下手头的工作来读。写作、正式演讲和非正式交流的技巧都要练。即使自己创业，仍然得推销公司的产品和服务。作者最后呼吁，让世界也能从你的工作中受益。

## [Building Resilient Payment Systems at SSENSE: Our Journey Towards Asynchronous Processing](https://medium.com/ssense-tech/building-resilient-payment-systems-at-ssense-our-journey-towards-asynchronous-processing-56d46dc2b348)

时尚电商平台 SSENSE 的工程团队分享了把支付系统从同步处理改为异步处理的过程。在旧模式下，支付与订单生命周期紧密相连。有些支付服务提供商（PSP）按批次处理交易，交易状态可能几小时甚至几天都不明确。促销期间流量激增，系统压力很大，退款也变得复杂，需要人工处理。团队把支付确认和下单分开。订单先进入等待状态，流程可以继续推进，同时引入多家 PSP，减少对单一供应商的依赖。

在实现上，支付服务与 cron 任务（用 TypeScript 编写，在 Kubernetes 上运行）共用一个数据库。系统通过 webhook 接收 PSP 的通知，再把领域事件发布到事件总线，让订单服务或财务集成层据此更新。每笔交易都有明确的状态，分别是 Queued、Pending、Complete、Declined 或 Failed。发送请求失败时，系统会立即重试几次，然后把交易转为 Queued，由 cron 任务重新发送。幂等键保证不会创建重复交易。交易失败会自动创建客服工单，另一个 cron 任务会找出“卡”在 Pending 状态的交易。最终，支付体验更加顺畅，高峰期运维更灵活，各系统之间的数据也能保持一致。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

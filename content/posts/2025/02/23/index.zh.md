---
title: "Newsletter #3"
date: 2025-02-23
tags: ["AI-Assisted", "Newsletter", "Java", "JVM", "Redis", "Database Sharding", "Career"]
categories: [ "Newsletter" ]
---

*大家好，又一个周末过去了。来和 MiTi 一起轻松读读 Newsletter #3 吧。*

## [Java's Plans for 2025 - Inside Java Newscast #83](https://www.youtube.com/watch?v=y26XGt8d_kI)

Java 官方频道发布的 Inside Java Newscast 第 83 期通过 Babylon、Loom、Leyden、Lilliput、Panama 和 Valhalla 等主要 OpenJDK 项目，梳理了 Java 在 2025 年的路线图。视频逐一总结了各项目已经取得的进展和接下来计划开展的工作，Amber 项目则留到另一期介绍。这是快速了解 Java 语言和平台整体发展方向的一种方式。

## ~~[Why You Should Learn Kotlin in 2025](https://dev.to/empiree/why-you-should-learn-kotlin-in-2025-47g0)~~

~~Dev.to 上的这篇文章鼓励开发者在 2025 年了解 Kotlin，重点介绍它的现代语言特性、与 Java 的互操作性以及多样的应用场景。文章也讨论了 Kotlin 开发者的就业市场和潜在薪资。~~

## [Mastering Java Logging: Best Practices for Effective Application Monitoring](https://dev.to/nithinbharathwaj/mastering-java-logging-best-practices-for-effective-application-monitoring-20h7)

Dev.to 上的这篇文章汇总了 Java 应用的日志记录实践。作者建议用 SLF4J 作为抽象层，搭配 Logback，这样更换底层日志库时无需修改源代码。文章还说明了如何选择 TRACE 到 FATAL 之间的日志级别，既避免漏掉重要错误，也避免给告警系统增加噪声（文章提到了 FATAL，但 SLF4J 和 Logback 只有 TRACE、DEBUG、INFO、WARN 和 ERROR）。文章也介绍了用 logstash-logback-encoder 以 JSON 格式记录结构化日志，以及用 MDC 自动在每行日志中附加请求 ID、用户 ID 等上下文信息。

后半部分着重讨论性能与运维，包括使用异步 appender、避免在日志语句里进行昂贵的计算，以及推迟生成日志消息（SLF4J 2 可以通过链式 API 传入 `Supplier`）。安全方面，作者强调要遮盖信用卡号、密码等敏感数据。最后，文章介绍了如何用 ELK 或 Graylog 集中收集日志，以及如何配置日志轮转和保留期限，以免磁盘被占满。

## [Fixed Window Counter Rate Limiter (Redis & Java)](https://foojay.io/today/fixed-window-counter-rate-limiter-redis-java/)

foojay.io 上的这篇文章介绍了如何用 Redis 和 Java 实现固定窗口计数限流器。算法把时间划分为固定区间，对每个区间的请求计数，超过阈值就拒绝。它实现简单，但请求可能集中在两个窗口交界处。实现使用 Jedis，每个客户端有自己的键。先用 GET 读取计数，再在一个 MULTI/EXEC 事务中用 INCR 递增计数，并用带 NX 标志的 EXPIRE 设置过期时间。这样只会在键刚创建时设置过期时间，窗口也就不会因每次请求而延长。

文章也说明了如何用 Redis TestContainers、JUnit 5 和 AssertJ 测试以下情况：接受限额内的请求、拒绝超额请求、在窗口到期后重置计数、为不同客户端独立计数，以及拒绝的请求不计入计数器。需要留意，读取和检查都发生在 MULTI/EXEC 事务之外，因此并发请求仍可能同时超出阈值。要更严格地执行限制，可以用 Lua，或用 WATCH 配合重试。

## [How JVM handles exceptions](https://foojay.io/today/how-jvm-handles-exceptions/)

foojay.io 上的这篇文章从字节码层面解释了 Java 虚拟机（JVM）内部的异常处理机制。方法可以有一张异常表，每一行记录受保护的指令范围（from、to）、跳转到处理程序的位置（target）以及要捕获的异常类型；能处理任意类型的处理程序则用 “any” 表示。遇到 athrow 指令时，JVM 从操作数栈弹出异常对象，并在表中查找合适的处理程序。找不到时，它就沿调用栈向上查找。如果整个调用链都没有捕获异常，线程会在完成未捕获异常的处理后终止。

作者也分析了编译器如何把 try-catch-finally 代码块转换为字节码。在示例中，finally 的代码出现在正常执行路径上，而 try 或 catch 里抛出异常时，标为 “any” 的条目会让控制流经过 finally。如果你想弄清异常抛出后到底发生了什么，这篇文章值得一读。

## [Database Sharding Explained](https://architecturenotes.co/p/database-sharding-explained)

Architecture Notes 上的这篇文章介绍了分片（sharding），也就是当一台数据库服务器无法承受负载时，把数据拆分到多台机器上的技术。在分片之前，作者建议先考虑更简单的办法：没有明显瓶颈时先不做调整、纵向升级硬件、复制数据以提高读取能力，或把一部分数据转移到专用系统，比如用 Elasticsearch 做搜索、用 S3 存储大文件。

文章接着介绍了三种分片方式：按键的哈希值分片（分布均匀，但难以重新分片）、按值的范围分片（需要查找表和分布良好的键，才能避免热点），以及按关系分片（把相关数据放在同一个分片上）。作者解释了分片键的作用，区分了逻辑分片与物理分片，并介绍了如何在需要保证原子性时，用两阶段提交协调跨分片事务，代价是额外的写入和可观的复杂性。文章的核心观点是，分片有助于扩展系统，但会带来很重的运维负担。

## [Protecting your time from predators in large tech companies](https://www.seangoedecke.com/predators/)

在这篇文章中，Sean Goedecke 提醒大型科技公司里的优秀工程师，要留意那些不断占用他们时间的人，他称这些人为“掠食者”。其中有两类典型人物：一类是其他部门的产品经理，私信请你“顺手改一下”，借此绕过正式的优先级流程；另一类是能力较弱的工程师，习惯反复求人帮忙而不自己学习，也不承认别人的付出。

为了保护自己的时间，作者建议识别不对等的请求，也就是请求者几乎没花力气，你却得投入大量精力的情况。回应时应投入与之相称的精力。最好把请求移到公开频道，让自己的付出得到记录，也让管理者知道进展。作者也提醒要区分合理的请求：支持主管、下属或正在学习的新工程师，仍是你的职责。最重要的是记得，完成项目才是主要工作。

## [How to improve your WFH lighting to reduce eye strain](https://rustle.ca/posts/articles/work-from-home-lighting)

rustle.ca 上的这篇文章分享了在家工作时如何布置照明来缓解眼睛疲劳。作者指出三个主要原因：难以察觉的屏幕闪烁，尤其是亮度调低且屏幕是唯一光源时；窗外阳光刺眼、室内明暗不均等高反差环境；以及视线长期停留在同一距离。针对最后一个原因，作者建议遵循 20/20/20 规则：每隔 20 分钟，看向约 20 英尺（约 6 米）外的物体至少 20 秒。

具体建议包括尽量利用自然光、用薄窗帘把阳光打散而不是完全遮住、在室内布置多个间接光源以消除暗区，以及选择可调光、无频闪、显色指数（CRI）高且色温约 2700K 的暖色灯泡。也可以用亮度与屏幕相当的台灯，或在屏幕后加一盏背光灯。

## [Working fast and slow](https://www.seangoedecke.com/working-fast-and-slow/)

Sean Goedecke 认为，工作效率有起伏并不是需要解决的问题。他会主动根据两种状态安排工作。高度专注时，复杂的工作也变得容易。他会集中精力处理影响大的任务，尽量减少干扰，一做就是好几个小时。但这种状态会消耗有限的精力，需要时间恢复。

难以集中注意力时，他会转去做相对轻松的事，比如处理简单任务、审查拉取请求，或支援其他项目。作者认为，在不专注时硬做难题，只会造成错误，事后修正的成本甚至高于等待，还可能让人头疼。这种做法也符合大型科技公司的自然节奏：工作相对轻松的时期，与需要全力投入的重要项目交替出现。

## Bonus

### Bonus #1：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Top Strategies to Reduce Latency](https://substack-post-media.s3.amazonaws.com/public/images/fe9062b4-fd0e-4530-8e20-eea854b8490e_2250x2814.png)
![The Ultimate API Learning Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/9c309ad3-78a8-4511-a6f2-e69c06d5c500_1280x1566.gif)
![10 Essential Components of a Production Web Application](https://substack-post-media.s3.amazonaws.com/public/images/a44f9f4b-193d-484e-bbf1-169751104380_1280x1568.gif)
![How do we design effective and safe APIs?](https://substack-post-media.s3.amazonaws.com/public/images/d5155be3-163d-479c-a75e-632e0f98dd36_3006x3453.jpeg)
![Code First v.s. API First](https://substack-post-media.s3.amazonaws.com/public/images/aad520f5-00d9-4606-af4b-fdb5d1ac63c4_1600x1483.png)
![Oauth 2.0 Explained With Simple Terms](https://substack-post-media.s3.amazonaws.com/public/images/bb375f63-bf06-4956-b3a3-914fd6aa2d91_1280x1664.jpeg)
![Session, Cookie, JWT, Token, SSO, and OAuth 2.0 Explained in One Diagram](https://substack-post-media.s3.amazonaws.com/public/images/c1155e03-c3dc-4192-8e05-e6b87dc6a574_1280x1664.gif)

### Bonus #2：其他几个有意思的链接

- [Self-hosted Alternatives to Popular Software](https://openalternative.co/self-hosted)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，随后由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日复核。*

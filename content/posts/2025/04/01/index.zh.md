---
title: "Newsletter #9"
date: 2025-04-01
tags: ["AI-Assisted", "Newsletter", "Infrastructure", "Java", "Go", "Redis", "Observability"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #9。*

## [To avoid being replaced by LLMs, do what they can't](https://www.seangoedecke.com/what-llms-cant-do/)

大型语言模型（LLM）越来越擅长写代码。面对这一趋势，Sean Goedecke 给软件工程师提出了短期、中期和长期的建议。眼下，可以充分利用 AI 工具，理解语言模型的工作原理，以便参与 AI 项目，同时努力晋升，因为初级岗位很可能最先被取代。作者认为，这一阶段可能持续至少五年，因为大企业的变化没那么快。

中期，作者建议深入大型系统的遗留代码（legacy code）。目前，LLM 最擅长的是竞赛编程，那里的问题清晰、范围小、容易验证，代码量也少。在长期运行的系统中开发功能，需求往往模糊，结果难以验证，代码量还可能达到数百万行。要做好这类工作，LLM 需要解决长上下文问题，还需要更好的评估基准（eval），但相关数据散落在各个公司的私有代码库中。长远来看，LLM 最难取代的是承担责任。人们信任工程师，因为工程师做错了必须承担后果，而 LLM 没有什么可失去的。因此，公司仍然需要至少一名工程师来监督 LLM，把模型的计划变成人们可以信赖的承诺。

## [How Instagram Scaled Its Infrastructure To Support a Billion Users](https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure)

ByteByteGo 的文章回顾了 Instagram 扩展基础设施的历程。它起初是一个在 AWS 上运行、只有 13 名员工的照片分享应用，后来发展为拥有超过 10 亿用户的平台。早期，团队每逢周末前都得手动添加服务器，数据库经常不堪重负，监控和负载均衡也都还没有实现自动化。加入 Facebook 后，Instagram 迁入 Facebook 的数据中心，并从三个方向扩展。首先是横向扩展，增加服务器和数据中心。其次是提高单台服务器的性能，合并查询、使用缓存，并用 C++ 重写消耗大量 CPU 的 Python 函数。最后是通过每天超过 40 次的持续部署扩大工程团队。

在架构上，Django 处理请求，RabbitMQ 和 Celery 承担发送通知等异步任务。PostgreSQL 保存需要高一致性的结构化数据，Cassandra 保存动态消息流、活动日志等分布式数据。Memcached 用作缓存，Haystack 则保存照片和视频。一个值得留意的做法是用 Memcache Lease 防止惊群效应（thundering herd）。缓存数据过期时，只有第一台拿到“租约”的服务器可以查询数据库，其余服务器必须等待或暂时使用旧值。部署流程包括代码审查、自动化测试、在一小组服务器上进行金丝雀部署（canary），以及监测细化到函数的 CPU 使用情况。

## [The State of Scala & Clojure Surveys](https://www.jvm-weekly.com/p/the-state-of-scala-and-clojure-surveys)

Artur Skowronski（JVM Weekly）介绍了近期关于 Scala 和 Clojure 的两项调查。VirtusLab 于 2024 年底开展的 Scala 调查有 232 人参加。93.1% 的受访者喜欢或热爱 Scala，但项目的平均年限已达 7 年，意味着大多数是旧系统。常见生态包括 Typelevel（41.8%）、Akka（35.3%）和 ZIO（23.3%），53% 的项目结合使用了多个生态。只有 22.4% 的商业项目已迁移到 Scala 3。受访者遇到的三大问题是编译慢、生态分散导致升级到 Scala 3 困难，以及维护旧项目的资源不足。招聘也让人头疼。56.5% 的受访者不知道去哪找 Scala 开发者，23.2% 的公司正在考虑改用 Kotlin、Rust 或 Go，不过 88.4% 的受访者仍会为新项目选择 Scala。

在 Clojure 方面，State of Clojure 2024 调查显示，73% 的受访者在工作中使用这门语言，主要用于 Web 开发和企业应用。58% 已升级到 Clojure 1.12，54% 在 Java 21 LTS 上运行。这次调查新增了关于 Clojure 方言（dialect）的内容。Babashka 可以快速运行脚本，省去等待 JVM 启动的时间，因此很受欢迎。ClojureDart 把 Clojure 带到 Dart 生态，用于 Web 和移动端开发。此外还有 Squint、Jank 和 Cherry 等实验项目。对初学者来说，最大的挑战仍是理解宏与同像性（homoiconicity）。

## [LinkedIn Integrates Protocol Buffers With Rest.li for Improved Microservices Performance](https://www.linkedin.com/blog/engineering/infrastructure/linkedin-integrates-protocol-buffers-with-rest-li-for-improved-m)

Karthik Ramgopal 和 Aman Gupta 介绍了 LinkedIn 如何用 Protocol Buffers（Protobuf）取代 JSON，把它作为 Rest.li 的默认序列化格式。Rest.li 是他们的开源 REST 框架，有超过 50,000 个在生产环境运行的 API 端点。JSON 易读，也被许多语言支持，但文本格式的体积大、占用带宽多，序列化和反序列化也慢，成了性能瓶颈。团队评估了 Flatbuffers、Cap'n'Proto、MessagePack、CBOR 和 Kryo 等多种选择，最终选用 Protobuf，因为它最符合要求。数据包要小，序列化要快，还要支持 LinkedIn 正在使用的各门语言。

难点是 Rest.li 的 PDL 数据模型没有 Protobuf 要求的字段编号。团队用一张符号表（symbol table）解决这个问题，建立字段名和整数之间的双向映射。服务启动时自行生成符号表，客户端获取后缓存在本地。对于 Web 和移动应用，符号表在编译时生成，条目只增不删。迁移通过客户端配置逐步启用。结果是响应的平均吞吐量提高了 6.25%，请求提高了 1.77%。数据包较大的服务延迟最多降低 60%，所有服务的速度都没有显著下降。LinkedIn 的下一步是从 Rest.li 逐渐迁移到 gRPC。

## [Story: Redis and its creator antirez](https://blog.brachiosoft.com/en/posts/redis/)

Brachiosoft 的文章讲述了 Redis 创造者 Salvatore Sanfilippo（antirez）的经历。antirez 在西西里长大，六岁时接触到 TI99/4A 电脑，跟父亲学了 BASIC。十几岁时，他曾把编程搁置了几年，十八九岁时又重新开始。他自学了 C，并发现 ping 程序中的一个漏洞。他在 Bugtraq 上发表的文章让米兰的安全公司 SECLAB 向他发出邀请。在那里，他想出了 Idle Scan 技术，编写了 hping 工具，六个月后离职回到西西里。

Redis 源于 LLOOGG，这是 antirez 在 2007 年推出的实时 Web 访问流量分析工具。MySQL 的每项操作都要读写硬盘，跟不上需求，所以他先用 Tcl 写了一个名叫 LMDB 的内存数据库原型，之后用 C 重写，于 2009 年发布了 Redis。Hacker News 上的反响一开始比较冷淡，但 Redis 很快有了一些重要用户。GitHub 用它构建了任务队列 Resque，Instagram 构建了完全基于 Redis 的系统，Twitter 也多次邀请 antirez 到总部打造时间线方案。后来，VMware 出资让他全职开发 Redis，他之后去了 Pivotal 和 Redis Labs。2020 年，在投入了十多年后，antirez 卸下了维护者的职责。他已经厌倦了在两个目标之间拉扯，一边是让代码像艺术品一样漂亮，一边是满足庞大用户群的实际需求。

## [Tracing: structured logging, but better in every way](https://andydote.co.uk/2023/09/19/tracing-is-better/)

Andy Dote 解释了为什么在他看来，追踪（tracing）在各方面都比日志记录（logging）更好，以及如何逐步从日志转向追踪。作者认为，日志级别（debug、info、warning 等）往往没有意义。文本消息只能用很慢的全文搜索来查找。日志输出会和屏幕上的其他输出混在一起，各行日志之间没有因果关系，时间数据又得手工测量，因此缺乏一致性。追踪的情形不同。每个 span 本身就有开始时间、结束时间和持续时间。span 之间有父子关系，可以跨越多个服务以进行分布式追踪，也让绘制时间图或回答否定式问题变得容易，比如“哪些请求没在缓存中找到用户”。

实践部分用一个 Go 示例展示了使用 OpenTelemetry 的三个步骤。先加入 tracer，为每个函数开启 span。接着包装错误，在 span 上记录错误状态和事件。最后把日志消息换成可过滤的属性，例如把“found user in cache”换成 `user_in_cache: true`。改完的代码长了几行，却包含多得多的信息。作者还建议把循环体拆成单独的函数，或在循环结束后记录汇总信息，以免覆盖属性。他也建议采用可观测性驱动开发（Observability Driven Development），并用 Honeycomb（或 Lightstep）查看追踪数据。

## [Software engineering job openings hit five-year low?](https://newsletter.pragmaticengineer.com/p/software-engineering-job-openings)

Gergely Orosz 分析了 Indeed 的数据，发现美国的程序员招聘信息目前只有 2020 年 1 月的 65%，仅为 2022 年年中峰值的 1/3.5，较一年前下降了 8%。加拿大、英国、法国和德国也有类似趋势，只有澳大利亚还没有跌破 2020 年的水平。Indeed 上的招聘信息总量比 2020 年多了 10%，但软件开发岗位却减少了 34%，降幅远大于市场营销（-19%）、销售（-8%）或银行和金融（-7%）。

作者提出了几个可能的原因。主要原因是利率上涨，结束了零利率时期，风险投资也随之减少。2021 到 2022 年的大规模招聘过后，企业依然人手过剩。许多公司想“等等看”，先看看生成式 AI 工具的效果再招聘，比如 Salesforce 因为 AI 将生产力提高了 30%，所以保持工程师人数不变。小团队也表现得很高效，比如只有 25 名工程师的 Linear 和只有 13 名工程师的 Bluesky。他还指出，Indeed 的数据可能没有充分反映初创公司和大型科技企业的招聘情况。未来有几种可能。小团队会更高效，更多初创公司会诞生。把英文描述转成可运行应用的服务会大量涌现。也可能是非专业人士通过 AI 创建的软件，在需要进一步开发和维护时，为程序员带来更多机会。

## [We switched from Java to Go and don't regret it](https://glasskube.dev/blog/from-java-to-go/)

Glasskube 的 Philip Miglinci 讲述了团队从 Java/Kotlin 转向 Go 的经历。团队用了多年 Java 和 Spring，但他们在为 Kubernetes 开发工具时发现，其他 operator（大多用 Go 编写）几乎不耗资源，而团队用 Kotlin 写的 operator 加上配套工具，即便空闲也占用超过 2 GB 的 RAM。因此，他们用 Go 重写了包管理器，后来也为 Distr 选用了 Go。Distr 是一个开源软件分发平台，也是团队的第一个 Go Web 应用。

文章从多个方面比较了两种生态。Java 使用 JIT 编译器，支持增量编译和运行时重新加载代码，但 Gradle 和 Maven 比较占内存。Go 使用 AOT 编译，产出单个可执行文件。一个轻量的 Spring Boot 应用大约需要 8.2 秒才能启动，Go 服务器则不到 100 毫秒就准备就绪。Java 偏向 Spring 或 Quarkus 等全功能框架，Go 更常用灵活组合的小型库，少一些“黑魔法”。Go 没有 Spring 式的依赖注入机制，而是通过函数或构造函数传入依赖（`context.Context` 只用于截止时间、取消信号和请求级数据）。两边的调试能力和 IDE 支持大致相当，不过 Java 的栈跟踪更容易读。发布工具方面，GoReleaser 获得了较高评价。作者认为 Go 适合云原生应用和 Kubernetes 工具，而 Java 对其他一些项目仍是不错的选择。

## [Secure Java applications: A deep look into 3 different issues](https://developers.redhat.com/articles/2024/11/18/secure-java-applications-deep-look-3-different-issues)

Martin Balao Alonso（Red Hat）分析了可能损害 Java 应用数据机密性、完整性或可用性的三个问题。第一个是整数溢出。`byte`、`short`、`int` 和 `long` 采用有符号二进制补码表示。在没有显式类型转换时，`javac` 能检测出一些超出取值范围的赋值，但按语言规则，算术运算仍可能溢出。可以用 `Math::xxxExact` 方法检测溢出，或用 `BigInteger` 计算任意大小的整数。

第二个问题是根据不可信的输入分配资源。如果服务器立即按消息头声明的大小分配缓冲区，攻击者可以用很小的代价耗尽内存。因此，应分块逐步分配，并限制单个客户端的连接数。第三个问题是涉及解释器和 JIT 编译器的时序攻击（timing attack）。执行时间不应取决于秘密数据，但就连简单的比较也会产生耗时不同的执行路径。攻击者还可能影响 C2 编译器的统计数据，引发去优化（deoptimization），从而泄露秘密。作者建议使用 XOR 等位运算让比较以恒定时间执行，并仔细分析 JIT 生成的机器码。

## [Java Devs Rejoice! This Open-Source Secret Weapon Will Cut Your Coding Time in Half](https://www.indiehackers.com/post/java-devs-rejoice-this-open-source-secret-weapon-will-cut-your-coding-time-in-half-a7869a56de)

Brett Hoffman 介绍了 esProc SPL，一种完全用 Java 编写的开源数据处理语言。文章从一个常见的难题讲起。用 Java 写数据处理逻辑很冗长，按两个字段分组并聚合就需要一整段代码。SQL 简洁，但与数据库紧密绑定，难以扩展和迁移。Java 8 的 Stream、Kotlin 和 Scala 都试图缩小这个差距，但在简洁性上仍远不及 SQL。另外，Java 是编译型语言，每次修改都要重新编译和部署。

作者认为，SPL 解决了这两个问题。语法和 SQL 一样简洁，在复杂计算上甚至更短，比如用一行找出一只股票连续上涨的最长天数。计算不依赖数据库，IDE 支持单步调试并能直观显示结果。它可以在内存和外存中处理大规模数据，只需一个 `@m` 选项就能并行处理。SPL 通过 JDBC 嵌入 Java 应用，足够轻量，可以在 Android 上运行，也可作为微服务架构中的计算引擎。此外，SPL 能连接数据库、RESTful 接口、文件或 JSON 等多种数据源，进行联合计算。由于它是解释型语言，还支持运行时热替换代码（hot-swapping），无需重启服务。

## Bonus：来自 [Inside Java](https://inside.java/) 的一些有趣视频

[Garbage Collection in Java - The progress since JDK 8](https://inside.java/2025/02/15/devoxxbelgium-gc-progress/)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

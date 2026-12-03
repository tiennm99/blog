---
title: "Newsletter #85"
date: 2026-02-28
tags: ["AI-Assisted", "Newsletter", "Claude Code", "Java", "Databases", "Go", "Cloud"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #85。*

## [How I Use Claude Code](https://boristane.com/blog/how-i-use-claude-code/)

Boris Tane 分享了自己近 9 个月使用 Claude Code 的流程。他遵循一条原则：书面计划经过仔细审阅并获批后，才能让 Claude 动手写代码。这样，架构决策权仍掌握在开发者手中，结果也明显更好。在调研阶段，作者会要求 Claude “深入”阅读相关代码，把理解写入 `research.md`。缺少这样的强调，Claude 就只会匆匆浏览一遍。这份文件可以用来确认 Claude 是否理解了系统，因为用 AI 编程时，代价最高的错误是改动单独看能跑，却把系统的其他部分弄坏。

接着，Claude 编写 `plan.md`，列出实现思路、代码示例、需要修改的文件和取舍。最有价值的是反复批注的过程。作者直接在计划里写备注，纠正错误假设、删去多余方案，或补充业务知识，然后请 Claude 更新计划，加上一句“先别实现”。这个过程重复 1 到 6 次，之后再往计划中加入详细的待办事项列表。所有决定都明确后，用一条固定指令要求 Claude 按计划完成所有任务，直接在计划中标记进度，并在整个过程中不断做类型检查。这样一来，实现就变得“无聊”了。只需给出简短反馈，走错方向时撤销改动，并在同一个长会话里跑完整套流程，让 Claude 不断积累上下文。

## [Next-Generation DB Ingestion at Pinterest](https://medium.com/pinterest-engineering/next-generation-db-ingestion-at-pinterest-66844b7153b7)

Pinterest 在系列文章的第一篇介绍了新一代数据库数据摄取框架，用来替换旧的批处理流程。旧系统的延迟常超过 24 小时，每天都要重新处理整张表，即使变更的数据不到 5%，而且不支持逐行删除。新框架采用变更数据捕获（CDC），使用 Debezium/TiCDC、Kafka、Flink、Spark 和 Iceberg，支持 MySQL、TiDB 和 KVStore。CDC 服务在不到一秒内把事件写入 Kafka。Flink 将事件写入 S3 上仅追加的 Iceberg CDC 表，延迟不到 5 分钟。Spark 则定期取出每个主键最新的一条变更，用 `Merge Into` 更新基础表。该表是线上表的副本，延迟在 15 分钟到一小时之间。

团队选择 Merge-on-Read，因为 Copy-on-Write 的存储成本高得多。文章分享了三项优化。第一，用 `bucket()` 函数对主键做哈希，并据此给基础表分区，使数据均匀分布，方便 Spark 并行处理。第二，设置 `WRITE DISTRIBUTED BY PARTITION`，把同一分区的数据集中在一次写入中，减少生成的小文件。第三，对于超大表，先把 CDC 数据写入一个采用相同分区方式的临时表，然后进行分桶连接（bucket join），省去每次合并前对整张基础表重新分发数据的过程。计算成本因此下降了 40% 以上，延迟也明显降低。下一篇将讨论数据模式的自动演进。

## [Thank you, AI](https://www.kraxel.org/blog/2026/01/thank-you-ai/)

Gerd Hoffmann 讲述了自己为何关闭自托管的 Git 服务器。他从 2011 年起就一直维护这项公开服务，此前用的是 CVS。为 AI 收集数据的机器人向 cgit 网页界面发出大量无意义的请求，最终压垮了这台小服务器，而获取完整仓库最高效的办法其实只要克隆一份。作者不想把空闲时间花在与机器人周旋上，于是决定直接转到 GitLab 和 GitHub，不再重建服务器。大部分仓库在这两个平台上已经有副本，他也把旧链接改成了对应的新地址。

现在唯一留下的自托管服务是博客的 Web 服务器。博客早在 2018 年就从 WordPress 迁移到 Jekyll，只包含静态页面，很难被压垮。但机器人仍引发了另一场故障。几百万个 404 响应都没让它们意识到 cgit 已经不在了，日志文件膨胀得太快，默认配置的 logrotate 来不及轮转，磁盘被写满。作者后来调整了配置。这则短故事展示了 AI 数据采集浪潮给小型自托管服务运营者带来的实际负担。

## [Java UI in 2026: The Complete Guide](https://robintegg.com/2026/02/08/java-ui-in-2026-the-complete-guide)

Robin Tegg 汇总了截至 2026 年超过 25 个由 Java 编写的用户界面框架和库，按 Web、桌面、移动端和终端四种平台分类。文章的主要观点是，这些并非勉强维持的老旧项目，而是可以在生产环境使用的技术，仍在积极维护，已在大型企业、银行和政府机构运行，服务数亿用户。Web 方面，Vaadin 和 Apache Wicket 可以完全用 Java 编写界面，无须 JavaScript。PrimeFaces 和 Jakarta Faces 面向 Jakarta EE 生态。HTMX 搭配 Spring Boot 走超媒体路线。j2html 生成类型安全的 HTML，Thymeleaf 是传统的界面模板选项，TeaVM 则把 Java 字节码编译为 JavaScript 或 WebAssembly。

桌面方面，JavaFX 是现代标准，JCEF 内嵌 Chromium，以便使用 HTML/CSS 界面。FlatLaf 让 Swing 焕然一新，NetBeans Platform 和 Eclipse RCP 适合带插件系统的大型模块化应用。移动端方面，Codename One 可以一次编写、到处运行，无须 Mac 也能在云端编译 iOS 应用。Gluon Mobile 通过 GraalVM 原生编译扩展 JavaFX。终端方面，JLine 处理命令行输入，Maven 和 Gradle 都在用它。Lanterna 提供构建文本界面的工具集。每个框架都附有介绍、代码示例和入门链接，文中还有一张表，帮助读者按实际场景选择工具。

## [Java Full Stack Development in 2026](https://www.ophion.org/2026/02/java-full-stack-development-in-2026/)

作者回顾了将 www.scanii.com 从使用 webpack 和 TypeScript 的 Spring Boot 应用迁移到更精简的架构，所有渲染都在服务端完成。他认为，采用 React、TypeScript 并把代码拆成两部分，只有在有专门团队时才合理。对于一个人人都能身兼数职的小团队，简单的方式能带来更高的生产率。合并后的代码只需在 IntelliJ 中点一下“Run”就能启动，前端打包耗时降为零，还支持自动重载。页面仍能像单页应用一样局部更新，Lighthouse 性能得分达到 100，省去代码转译步骤后也更容易调试。

迁移分三步。先选择 Spring Boot 支持的模板引擎，团队选了 JTE，因为在模板里就能使用整个 JDK。接着，移除打包工具，用 HTML 标准里的 import maps 取代，搭配 WebJars 直接从应用提供第三方库，省去对第三方 CDN 的依赖。最后，借鉴 Rails 的做法，用 Hotwire 的 Turbo 和 Stimulus 添加交互，让页面可以局部更新，余下的 JavaScript 则可以沿用熟悉的 MVC 结构。迁移遇到了两个主要问题。第一个是缺少热重载，团队让浏览器轮询是否有变化，并由服务器监视文件系统。第二个是 Spring Security 依靠每个表单里的随机令牌来防御 CSRF，这与 Turbo 的页面缓存冲突。团队因此根据浏览器发来的 `Sec-Fetch-Site` 请求头，自行编写了 CSRF 过滤器。

## [Sharding Databases with Spring Boot: Patterns, Pitfalls, and Failure Modes](https://dev.to/adamthedeveloper/sharding-databases-with-spring-boot-patterns-pitfalls-and-failure-modes-4p37)

这篇指南解释了分片，也就是把数据横向拆到多个较小的数据库中，并介绍如何用 Spring Boot 实现。单台服务器升级到极限、查询随数据量增长而变慢、写入吞吐量成为瓶颈，或需要提高可用性时，就可能要用分片。最重要的决定是选分片键，例如用户 ID 或租户 ID。键需要有足够多的不同值，让大多数查询只访问一个分片，而且键本身几乎不变。文章比较了按范围、哈希、查找表和地理位置分片的四种策略。简单取模会在增减分片时移动几乎所有键，一致性哈希平均只影响约 1/N 的键。

实现部分介绍如何配置多个数据源、负责确定分片的服务，以及带路由功能的 JdbcTemplate。带分片键的查询直接发到一个分片。缺少分片键时，查询必须发给所有分片，再合并结果。跨分片连接最难，可以通过反范式设计、在应用中连接，或将相关数据放在同一分片来处理。两阶段提交速度慢，协调器故障时容易卡住，所以作者建议用 Saga 模式并接受最终一致性。文章还提到用 Actuator 监控、通过双写迁移数据，以及选错分片键、写死分片数量或缺少各分片独立备份等常见错误。作者建议确有必要时才使用分片。

## [Go Made Me Fast, Rust Made Me Care, AWS Made Me Pay](https://dev.to/tirixa-hub/go-made-me-fast-rust-made-me-care-aws-made-me-pay-2f82)

作者在 AWS 上用了多年 Go，一切看似顺利，部署快，团队生产率也高。但在云上，系统很少轰轰烈烈地出故障，倒是容易“在财务上出故障”。Go 适合作为后端的默认选择，因为并发模型简单、标准库强、可执行文件小、启动快，出故障的方式也通常易于预测。问题是低效率会悄悄累积，这里多用 10% 的 CPU，那里多占 200 MB 内存，再多开一台机器“以防万一”。Go 的垃圾回收器虽然好用，仍有代价，包括预留内存、消耗 CPU 周期、高负载下难以预测的延迟，以及更低的容器密度。AWS 只管寄账单。

高吞吐量服务和流式数据管道开始让 Go 吃力时，作者用上了 Rust。他强调，Rust 并不会神奇地更快，它是迫使开发者正视内存分配、数据所有权、内存布局和缓存行为。第一个 Rust 服务的开发耗时是原来的三倍，但运行时内存用量很平稳，延迟稳定，CPU 用量也符合预期。这样就可以用更小规格的 EC2 实例，提高容器密度，减少 ECS/EKS 上的内存不足故障，还能降低 CPU 密集型任务的 Lambda 成本。经验是把语言用在合适的地方。Go 适合 API、业务逻辑和胶水代码，Rust 适合数据管道、对延迟敏感的组件和 CPU 密集型任务。

## [The Cloud Is Not Your Computer: Why Go and Rust Developers Secretly Miss the Monolith](https://dev.to/tirixa-hub/the-cloud-is-not-your-computer-why-go-and-rust-developers-secretly-miss-the-monolith-594c)

同一位作者用讽刺的口吻写道，使用云计算更像是一场协商，与使用自己的电脑是两回事。在 Go 或 Rust 里写代码，会让你觉得一切都有确定的行为，也都在掌控之中。但在云上，“服务器”是虚拟的，“磁盘”在网络另一端，“网络”由软件定义，安全边界只是一条不知从哪里抄来的 IAM 策略。你以为自己在运行软件，其实是在“租用概率”。Go 假设万事皆可能出错，悄悄返回一个 `error`。Rust 要求你证明内存的所有权，但这个安全的程序仍要在层层容器、集群、VPC、负载均衡器和 CDN 后面运行。你在代码里忙着修错，真正的原因却可能是安全组或少了一个索引。

作者怀念单体架构，因为它可预测，容易部署，也容易调试。只要用 SSH 连上一台机器，看日志就能动手修复。现在，你把 CloudWatch、Prometheus、Grafana 和 Datadog 都打开了，还是不知道为什么会出现 `503`。即便如此，Go 和 Rust 在云上依然发展得很好，因为它们是在不诚实的环境里讲实话的语言。Go 把错误当作一等值，Rust 在编译时就能保证许多内存安全条件，两者都减少了不确定性。如今，优秀的云工程师除了代码写得好，还要了解网络拓扑、IAM 权限的影响范围、监控策略、延迟预算、故障域和成本模型。

### Bonus

**图片：**
![Must-Know Software Architecture Patterns](https://substackcdn.com/image/fetch/$s_!V-F7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F57c857fb-0db2-4701-93f7-343fac614657_2250x2862.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

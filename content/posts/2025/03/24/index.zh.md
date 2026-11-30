---
title: "Newsletter #8"
date: 2025-03-24
tags: ["AI-Assisted", "Newsletter", "Distributed Systems", "Databases", "Microservices", "Infrastructure", "System Design"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #8。*

## [Let's deadlock all the things](https://info.michael-simons.eu/2025/02/05/lets-deadlock-all-the-things/)

Michael J. Simons 讲述了自己把代码从旧版 `HttpURLConnection` 迁移到 Java 的 `HttpClient` 时犯下的一个“低级”错误。`HttpClient` 没有提供一个可直接写入请求体的输出流，比如用 Jackson 写入一份很大的 JSON 时就会遇到这个问题。他把 `PipedInputStream` 和 `PipedOutputStream` 配成一对，却在同一个线程里进行读写，尽管 JavaDoc 已经明确警告这种做法可能导致死锁。最初的测试因为数据量小，都能正常运行。但实际发送的数据一旦超过 1024 字节的默认缓冲区，线程就会卡住。反复发生足够多次，系统里的线程就会被耗尽。

作者认为，少一点过度自信、多找一个人来审查代码，再仔细测试边界情况，都可能防止这个错误。AI 或许可以帮忙生成测试数据，但很难发现 API 用错了，就连 IntelliJ 也没有发出警告。最终的做法是分别创建两个流，在读写线程之外把它们连接起来，再用一个单独的虚拟线程执行写入，并在同一个线程里关闭输出流。对刚入行的开发者来说，这件事提醒他们要仔细阅读文档，弄清所用 API 的线程模型。


## [Engineers who won't commit](https://www.seangoedecke.com/taking-a-position/)

Sean Goedecke 认为，在技术讨论中态度暧昧、迟迟不表态，只有刚入行的工程师才可以这样做。当你已经是会议室里最了解背景、技能最强或最有影响力的人时，就有责任提出观点，哪怕只有约 55% 到 60% 的把握。沉默会迫使了解更少的人自己猜，让能力最弱却声音最大的人有机会把整个团队带向一个糟糕的主意，最后还把困难的技术决策推给管理者。作者直言，这种态度是怯懦，根源在于害怕犯错。他自己也曾不得不克服这种恐惧。

在他看来，只要判断有理有据，而且你不常判断失误，即便结果错了，管理者通常也相当宽容。回避估算时间也是同样的道理。管理者需要一个粗略数字来做计划，回答“看情况”只会让他们自己猜。例外是有害的工作环境，那里会惩罚估算不准确的工程师，保持沉默也就可以理解。他还指出，与掌握相同背景信息的同事讨论时，完全可以对各种意见保持开放。


## [Patterns for building realtime features](https://zknill.io/posts/patterns-for-building-realtime/)

Zak Knill 总结了构建实时功能的四种常见设计模式。这类功能需要服务器主动把一名用户的改动发送给其他用户。poke/pull 最容易集成。服务器只“戳”一下客户端，让它们自己再调用 API 获取新状态，但这样容易让大量客户端同时向服务器发出请求。使用缓存或错开请求时间可以缓解这一问题。Push state 直接发送完整的新状态，客户端不容易与服务端不同步，但状态很大时扩展性较差，客户端也很难确切知道改了什么。Push ops 只发送变更操作（如更新待办事项的 `completed` 字段），更轻量，但需要获取初始状态的机制，也要求服务器准确掌握客户端的状态。Event sourcing 则直接发出发生过的事件，各客户端必须自行实现业务逻辑来解释它。

在传输层，WebSocket、SSE 和轮询都是通过 HTTP 在一个客户端和一台服务器之间建立一对一通信。当系统横向扩展、拥有多个服务器副本时，收到变更的服务器往往并未持有那些需要接收更新的客户端的连接。作者建议用 Pub/Sub 服务承担连接和数据分发的基础设施，这样各个副本就无需不断轮询数据库。


## [Optimizing the databases at Quora](https://quoraengineering.quora.com/Optimizing-the-databases-at-Quora)

Quora 工程团队分享了随着系统规模不断扩大，如何优化数据库，在处理海量数据的同时保证用户访问时的性能。第一项策略是按 `user_id` 对数据分片（sharding），把负载分散到多台数据库服务器上。与此同时，团队分析常见查询，补充合适的索引并去掉多余的查询。Quora 还建立了多层缓存。应用层缓存经常访问的数据，数据库层缓存常见查询的结果，Memcached 则作为分布式缓存。团队还将读写分开，使两者可以独立扩展。

除了这些技术，Quora 还投入建设了全面的监控和告警系统，以跟踪数据库性能并及早发现故障。团队总结了几点经验。性能优化需要经常进行，数据库管理值得用工具来自动化，同时要一直在性能与系统的简单性之间取得平衡。


## [Failure Mitigation for Microservices: An Intro to Aperture](https://careersatdoordash.com/blog/failure-mitigation-for-microservices-an-intro-to-aperture/)
DoorDash 的 Cong Ma 和 Matt Ranney 分析了微服务系统中的几类常见故障。级联故障会从一个服务蔓延到另一个服务。服务已经退化时，重试进一步加重负担，就会形成“重试风暴”（retry storm）。几个节点故障后，流量压到其他节点，就会陷入“死亡螺旋”（death spiral）。亚稳态故障（metastable failure）则因为正反馈而无法自行恢复。负载削减（load shedding）、熔断和自动扩缩容等常见手段只能看到各服务的局部状态，配置阈值也难选，彼此之间还无法协同。作者也建议提前根据预测扩容，把准备工作放在负载上涨之前。

在此基础上，文章评估了 FluxNinja 的开源项目 Aperture。它从全局视角管理可靠性，将每个节点的指标收集到 Prometheus 中，由一个独立运行的控制器按照 YAML 编写的策略监控指标与 SLO 的偏差，再在各节点触发负载削减或分布式限流等操作。在测试环境中将 Aperture 接入一个核心服务后，DoorDash 发现它能有效削减负载，配置起来也比现有方案容易。跨多个服务协同缓解故障等进阶功能仍未经过测试。


## [Zero Configuration Service Mesh with On-Demand Cluster Discovery](https://netflixtechblog.com/zero-configuration-service-mesh-with-on-demand-cluster-discovery-ac6483b52a51)
Netflix 团队回顾了迁移到服务网格的过程。Netflix 从 2008 年开始上云。据文章介绍，单是流媒体系统，自 2010 年起就已经完全运行在 AWS 上。当时云原生工具还很少，他们自行开发了 Eureka 用于服务发现，也开发了 Ribbon 处理进程间通信（IPC）。这套架构顺利运行了十年，但内部流量逐渐混用 REST、GraphQL 和 gRPC，涉及多种语言，还需要自适应并发限制和熔断等功能。为每种语言维护一套独立的库变得很昂贵。使用以 Envoy 为代理的服务网格，就可以把 IPC 功能集中到一处。

最大的障碍是，Envoy 要求预先声明服务需要调用的所有集群。每个服务可能会与几十个集群通信，服务负责人通常也不清楚完整清单。而系统有数百万个端点，把所有集群推送给每个代理也不现实。Netflix 联合 Kinvolk 和 Envoy 社区开发了按需集群发现（On-Demand Cluster Discovery）。当请求发往未知集群时，Envoy 会暂停请求，通过 CDS 向控制平面查询，并通过 EDS 取得基于 Eureka 数据的端点，然后继续处理。有了这项功能，迁移无需额外配置，代价是发往每个集群的第一个请求会多花几毫秒。因此，对延迟极其敏感的服务仍需预先声明集群或预热连接。


## [The Quest to Understand Metric Movements](https://medium.com/pinterest-engineering/the-quest-to-understand-metric-movements-8ab12ae97cda)
Pinterest 团队介绍了三种方法，作为根因分析（RCA）系统的基础。关键指标异常上升或下降时，原因可能出在任何地方，从操作系统升级到数据管道故障都有可能。第一种方法叫 Slice and Dice。它按国家、设备类型、Pin 类型等维度把指标划分成一棵分段树（灵感来自 LinkedIn 的 ThirdEye），然后给每个分段的异常程度打分。这种方法对视频指标尤其有效。第二种方法 General Similarity 会用 Pearson 相关、Spearman 秩相关、欧氏相似度和动态时间规整（dynamic time warping），找出在同一时间段内走势相似的其他指标。前两种相关性度量最有用，因为可以计算 p 值，也能很好地呈现反向关系。不过，相关性并不等于因果关系。

第三种方法 Experiment Effects 反过来运用 A/B 测试流程。给定一个指标，系统会通过 Welch 的 t 检验和一些噪声过滤规则，按对该指标的影响程度给实验排序。它已经集成到实验平台，覆盖近 2,000 个指标。三种方法可以反复组合使用，逐步缩小搜索范围。接下来，Pinterest 希望引入用户反馈机制，使用因果发现（causal discovery）找出指标之间的因果关系，并将 RCA 接入数据探索和可视化工具。


## [Meta's Hyperscale Infrastructure: Overview and Insights](https://cacm.acm.org/research/metas-hyperscale-infrastructure-overview-and-insights/)
Chunqiang Tang 概述了 Meta 的超大规模基础设施以及从中得到的经验。他认为，直接建设这种规模基础设施的工程师虽然不多，但今天许多常用技术都起源于此。Meta 的工程文化有四个特点。通过持续部署加快开发，借助 monorepo 和 PyTorch、Llama、Presto 等开源项目保持技术开放，直接在真实系统上做研究，省去设立独立系统研究实验室的环节，以及把通用基础设施标准化（例如各产品逐步统一用 ZippyDB 做键值存储）。为了提高生产力，Meta 将持续部署推进到极大规模，每天进行超过 100,000 次配置变更，97% 的服务部署完全自动化。编写 serverless function 的工程师人数比编写传统服务的多约 50%。

为了降低硬件成本，Meta 把遍布全球的数据中心看成一台机器，自动在各区域之间分配和迁移负载，通过软硬件协同设计补足低成本硬件的局限，并按热、温、冷数据划分存储层级。在 AI 方面，Meta 对整个技术栈进行协同设计，涵盖 PyTorch、AI 加速器、网络基础设施和 Llama 等模型。Meta 预计，在这个十年结束之前，数据中心将有一半以上的电力用于 AI。


## [Incremental Platforms: Monolithic Modular Architecture](https://newsletter.optimistengineer.com/p/incremental-platforms-monolithic)
Marcos F. Lobo 在面向 SaaS 产品的渐进式架构（incremental architecture）系列开篇介绍了模块化单体架构。整套代码作为一个应用打包和部署，内部则划分成职责清晰的模块，各模块通过明确界定的接口和契约通信。这种做法保持了单体架构的简单性，也能获得各部分独立设计的好处。为此，作者建议划清边界，并用外观模式（facade）等手段隐藏内部实现。让每个模块保持高内聚、低耦合，代码包按模块组织，以便今后有需要时可以拆分。结合 CI/CD 测试各个用例，通过依赖注入或消息、事件通信管理依赖。

这种架构只需要一个部署包，部署和运维都更简单，也更容易开发和重构。模块间调用在内存中进行，比通过网络调用快。事务一致性更容易保持，按限界上下文（bounded context）划分模块时，也能很好地支持领域驱动设计（Domain-Driven Design）。作者认为，它适合早期项目、小团队和重视一致性的系统。业务需求变化时，它也为逐步迁移到微服务打下了扎实的基础。


## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM)


## Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![How to Build Idempotent APIs](https://substack-post-media.s3.amazonaws.com/public/images/c3beec9e-cd04-4748-ae7e-3299b42883f6_2360x2824.png)
![12 Algorithms for System Design Interviews](https://substack-post-media.s3.amazonaws.com/public/images/2f632296-4214-4ec8-a1d2-280e9b7f2696_1280x1532.gif)
![How Kubernetes Works?](https://substack-post-media.s3.amazonaws.com/public/images/65a92a81-f2c5-4aed-9faa-35a66124cffe_1283x1536.gif)
![PostgreSQL 101: The Everything Database](https://substack-post-media.s3.amazonaws.com/public/images/a6903386-4b5f-450e-b64d-839c6fdf8238_1280x1601.gif)
![Top 12 Tips for API Security](https://substack-post-media.s3.amazonaws.com/public/images/06c5ad46-faaf-479b-bde3-b5de8033b4e9_1280x1664.gif)


## Bonus 3：来自 [DesignGurus](https://designgurus.io/) 的一些有趣图片

![System Design Master Template](https://www.designgurus.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fdownload%2Fstorage%2Fv1%2Fb%2Fdesigngurus-prod.appspot.com%2Fo%2Fee5726e8e29469477b999c100%3Fgeneration%3D1726724098184989%26alt%3Dmedia&w=3840&q=75&dpl=dpl_3Rx6M949Pc1cQKT3QTdj87FcKNdg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #72"
date: 2025-12-15
tags: ["AI-Assisted", "Newsletter", "Compilers", "System Design", "Replication", "DDD", "Software Architecture"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #72。*

## [The Easiest Way to Build a Type Checker](https://jimmyhmiller.com/easiest-way-to-build-type-checker)

Jimmy Miller 说，他读过 Hindley-Milner 和算法 W 的资料，却始终弄不清类型检查器究竟怎么实现，直到接触了双向类型检查。核心是把工作分成两个方向。`infer` 根据表达式推断类型，`check` 则确认表达式是否符合预期类型。这样写比较简单，代价是语言需要少量类型标注，通常只在函数定义处加，局部变量仍可自动推断。作者用约 100 行 TypeScript 实现了一个小型语言的类型检查器，支持数字、字符串、函数、函数调用、`let` 和语句块。

文章逐项讲解实现。抽象语法树（AST）比字符串更容易遍历。上下文只是一个从变量名到类型的 `Map`，每进入一个新函数或语句块就复制一份。作者以增加加法为例，演示 `infer` 和 `check` 如何交替递归调用，直到遇到最简单的情形。这个检查器离完整还很远，但可以从这里动手扩展，弄懂类型系统，省去一开始就啃晦涩论文的功夫。

## [Deprecation](https://abseil.io/resources/swe-book/html/ch15.html)

这是《Software Engineering at Google》的第 15 章，讨论如何有计划地淘汰过时系统。该章的前提是“代码是负担，而不是资产”，因为系统都要花钱运行和维护。已有功能相当的替代方案时，同时维护两套会增加复杂性，拖慢新系统的发展。不过系统年头长本身并不是淘汰的理由。组织也应只选力所能及的淘汰项目，并承诺做到底。

作者解释了淘汰为什么难。海勒姆定律意味着用户会依赖没有承诺过的行为。新系统很少与旧系统完全等价，工程师对自己写的代码有感情，为清理工作争取资源也往往难以说服别人。Google 区分建议弃用和有截止日期的强制淘汰，强调明确负责人、设定里程碑并提供迁移支持，还可通过静态分析或大规模代码变更阻止新增用法。对开发者而言，重要的经验是从一开始就把系统设计得可以逐块替换，并优先就地改进，避免整套重写。

## [16 Replication Concepts Every Software Engineer Should Know (Simple Guide for 2026)](https://designgurus.substack.com/p/16-replication-concepts-every-software)

Arslan Ahmad 用实际例子讲解十六个数据复制概念，说明大型系统如何保持可靠、快速和耐故障。文章从三种模式讲起。单领导者复制把所有写入交给一个主节点。多领导者复制适合多区域应用，但必须解决冲突。Dynamo 一类的无领导者复制允许任意节点接收写入。随后介绍同步、异步和半同步复制，说明数据持久性与延迟之间的取舍。例如，银行会等副本确认交易，社交网络则可以容忍图片在其他区域晚几秒显示。

后半部分介绍读写仲裁 quorum（例如五个副本中必须有三个确认）、复制延迟与读取旧数据的风险、主节点故障时的故障转移、跨地理区域复制，以及读取修复（read repair）和提示移交（hinted handoff）等自愈技术。这是一份简明入门，帮助开发者了解日常使用的分布式数据库在底层如何运作。

## [50 System Design Concepts for Beginners in 90 Minutes [2026 Edition]](https://designgurus.substack.com/p/50-system-design-concepts-for-beginners)

Arslan Ahmad 在一篇文章中汇总了 50 个重要的系统设计概念，面向初学者和准备面试的人。每个概念都有简短解释和容易想象的例子。基础部分包括纵向与横向扩展、CAP 与 PACELC 定理、ACID 与 BASE、吞吐量与延迟、阿姆达尔定律、强一致性与最终一致性、有状态与无状态架构，以及如何在单体、微服务和无服务器架构之间选择。

后续部分依次讲到网络与通信（负载均衡、CDN、gRPC 与 REST）、数据存储（分片、复制和索引）、熔断器、重试和幂等性等可靠性模式、缓存策略、消息队列、以追踪和 SLI/SLO 实现的可观测性，以及 OAuth、TLS 和零信任等安全概念。贯穿全文的是取舍。没有完美方案，设计者需要了解每种方案的代价，按实际问题选择。比如，许多良好的系统从单体起步，等确实有需要才拆成微服务。

## [DDD: A Toolbox, Not a Religion](https://threedots.tech/episode/ddd-toolbox-not-religion)

在这期 No Silver Bullet 播客里，Three Dots Labs 的 Miłosz 和 Robert 聊到，为什么软件项目开局很有希望，最后却变成没人愿意碰的遗留代码。新功能和原设计越来越偏离，团队没有重新建模，只是一遍遍打补丁。他们认为，大多数项目失败不是因为技术挑战，而是因为没有处理好业务复杂性。SaaS 应用用的技术往往相似，真正让公司彼此不同的是各自服务的领域。

两位作者把领域驱动设计（DDD）当成工具箱，而不是宗教。不必套用所有模式，按遇到的问题选择合适的就行。不要解决想象中的问题，例如在有任何实际功能之前，先花几个月造框架或平台。他们提到，有一次写了一个使用泛型的消息框架，最后却没完成游戏创作挑战。建议先弄懂业务模型，再设计数据模式。即使不使用战术模式，也应应用识别核心领域、划分模块边界等战略模式。正如 Miłosz 所说：“DDD 关乎理解你正在做的领域，再用代码把它建模好。”

### Bonus

**图片：**
![Saga Pattern Demystified: Orchestration vs Choreography](https://substackcdn.com/image/fetch/$s_!lwoL!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb1ec5785-ad8a-4350-b07d-005f7b04b1f1_2250x2624.png)
![Virtualization vs. Containerization](https://substackcdn.com/image/fetch/$s_!SfCa!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F55ac4874-04fc-4ea7-a083-bde8f6f99cf5_2360x2960.png)
![5 REST API Authentication Methods](https://substackcdn.com/image/fetch/$s_!zlUS!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F156acc80-7588-4fc1-8f43-7fa1458d646c_2360x2770.png)
![What is a Firewall?](https://substackcdn.com/image/fetch/$s_!CYiE!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5eb76d35-fba8-48de-84d1-228060740d89_2360x2960.png)
![Modem vs. Router](https://substackcdn.com/image/fetch/$s_!fKIx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7278af0a-b8cb-4b72-bd48-341e92286b1b_2360x2960.png)
![A Guide to Service Mesh Architectural Pattern](https://substackcdn.com/image/fetch/$s_!zdVq!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60a16dc3-e973-4d2d-a0c2-7d426d5fe6c9_2250x2624.png)
![What is a REST API?](https://substackcdn.com/image/fetch/$s_!Q7Mr!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F73400113-5bd5-4c40-a7e3-7346fb229256_3000x3900.jpeg)
![How Java HashMaps Work?](https://substackcdn.com/image/fetch/$s_!Phtx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7dce573-ac95-46cc-a80d-62f80e6f0602_800x989.jpeg)
![Virtualization Explained: From Bare Metal to Hosted Hypervisors](https://substackcdn.com/image/fetch/$s_!1-F-!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F473c684e-3c14-44c1-9889-97fef9caef15_2360x2960.png)
![Must-Know System Performance Strategies](https://substackcdn.com/image/fetch/$s_!yDvA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa3c9b76d-b1b9-4284-a64e-16faa832544e_2250x2624.png)
![Apache Kafka vs. RabbitMQ](https://substackcdn.com/image/fetch/$s_!_5Is!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6ebf5287-65fa-4db7-8490-54792fd1886c_2360x2920.png)
![The HTTP Mindmap](https://substackcdn.com/image/fetch/$s_!1Hk2!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fced11d9e-ce25-439e-9a56-4ccf37c1854f_2360x2770.png)
![How DNS Works](https://substackcdn.com/image/fetch/$s_!hn6T!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa0f70b08-6fa9-4413-9bd4-0571f99dba60_2360x2664.png)
![Can a web server provide real-time updates?](https://substackcdn.com/image/fetch/$s_!Sny4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7911abd9-06ce-48f4-98c5-c3305b752fb7_800x1142.jpeg)

**视频：**
[How Does a URL Shortener Work?](https://www.youtube.com/watch?v=HHUi8F_qAXM)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

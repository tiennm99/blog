---
title: "Newsletter #57"
date: 2025-09-30
tags: ["AI-Assisted", "Agentic AI", "Career", "Monorepo", "Distributed Systems", "Code Quality", "Java"]
categories: ["Newsletter"]
---

*~~这篇文章使用 [Claude Code Router](https://github.com/musistudio/claude-code-router) 编写，模型是跑在 [iFlow Platform](https://platform.iflow.cn/docs/api-mode) 上的 `qwen3-coder`。~~ 欢迎阅读 Newsletter #57。*

## [Agentic AI has changed my career](https://medium.com/@elliotgraebert/agentic-ai-has-changed-my-career-2c6e3dd29708)

Skydio 的一位技术总监 Elliot Graebert 坦言，自己太早进入管理岗位，整个职业生涯几乎没怎么写代码。大约四个月前，他开始直接在控制公司无人机机队、拥有数百万行代码的 monorepo 里做“vibe coding”。现在他已经跻身贡献最多的五个人之列，有时一小时能发出多达十个 pull request。他区分了两种工作方式。vibe coding 像是用 Windsurf 或 Cursor 与 AI 结对编程，反馈循环以秒计，需要你持续关注。agentic AI 则像给一位热心的实习生派活，反馈循环以分钟计，你在完成后再回来查看。他先用单个编辑器亲手修小的界面 bug，速度只有原来的一半。后来，他在三个环境里并行使用 Gemini、Claude 和 GPT，合力攻一个难解的 bug，速度提高到原来的 1.5 倍。再后来，他用上下文文件（Windsurf Rules）记录代码约定和测试命令，每次 AI 遇到困难就继续完善，速度达到了原来的 3 倍。

真正跃升到 10 倍靠的是 Coder Tasks，它提供从提示词自动走到 pull request 的环境，再配合两项 MCP 集成。GitHub 用于读取 issue 和创建 pull request，触发 CI 和 Vercel 的预览。Playwright 让 AI 自行打开浏览器、复现 bug、修复后再验证。核心经验是，agentic AI 要靠无需人工应答的反馈循环才能发挥作用。这样他就能同时跑几十项任务，例如一天内完成整批数据筛选组件的迁移。他也强调，AI 不会自行解决一切，工具仍需要投入。最有意思的是，现在连设计师、产品经理和试飞团队都能直接为产品做贡献。

## ~~[The Evolution Of Garbage Collectors From Javas CMS To ZGC And A JVM Vs Go Vs Rust Latency Shootout](https://codemia.io/blog/path/The-Evolution-of-Garbage-Collectors-From-Javas-CMS-to-ZGC-and-a-JVM-vs-Go-vs-Rust-Latency-Shootout)~~

~~内存管理是编程中的重要主题，在 Java、Go 和 Rust 等语言中尤其如此。这篇文章探讨垃圾收集器（GC）如何从 Java 传统的 Concurrent Mark-Sweep（CMS）演进到现代的 Z Garbage Collector（ZGC）。~~

~~ZGC 在缩短应用暂停时间方面迈出了一大步，目标是把暂停控制在 10 毫秒以内，不受堆大小限制。和 CMS 等前代 GC 相比，这带来了很大的性能差异。~~

~~文章还比较了几个平台的延迟表现。~~
~~- JVM（使用 ZGC）。GC 设计的改进显著缩短了暂停时间~~
~~- Go。借助并发算法和三色标记，GC 高效且延迟低~~
~~- Rust。所有权模型完全省去了 GC，在没有 GC 开销的情况下提供可预测的性能~~

~~**要点：**~~
~~- ZGC 把应用的暂停时间降到 10 毫秒以内~~
~~- Go 用高效的标记算法保持低延迟~~
~~- Rust 的所有权模型完全消除了对 GC 的需求~~
~~- 语言选择对性能和用户体验有显著影响~~

## ~~[New in Java25: Generational Shenandoah GC is no longer experimental](https://theperfparlor.com/2025/09/14/new-in-java25-generational-shenandoah-gc-is-no-longer-experimental/)~~

Java 25 正式让分代 Shenandoah 结束试验阶段，可以用于生产环境。Shenandoah 是一款低暂停时间的垃圾收集器（garbage collector），从 Java 12 起提供，几乎与应用并发运行。分代模式在 Java 24 中以试验特性的形式推出，把内存分成年轻对象区和老对象区。大多数对象很快就会“死掉”，这样划分可以免去重新扫描长期存活对象的不必要工作，从而提升性能、降低内存用量。

Java 25 稳定了这项特性，也修复了许多 bug，降低了垃圾收集开销，提高了内存区域管理效率，并改进了工具和日志。文章认为，这些改进让分代 Shenandoah 足够成熟，可以用于实际应用。启用它时也无需再添加 `-XX:+UnlockExperimentalVMOptions`。这是 Java 优化垃圾收集的一项重要进展。

## [If all the world were a monorepo](https://jtibs.substack.com/p/if-all-the-world-were-a-monorepo?utm_source=tldrnewsletter)

Julie Tibshirani 讲述了自己使用 CRAN 的经历。CRAN 是 R 语言的中央软件包仓库，接受更新前既会测试提交的软件包，也会测试每个依赖它的包。她发布包含破坏性 API 改动的 `grf` 2.0 时，CRAN 拒绝上线，直到下游的 `policytree` 完成更新。她起初觉得这不合理，为什么自己还得管别人的代码？后来她逐渐意识到，这超出了速度与稳定性之间的取舍，体现的是软件维护中一种“极度的同理心”。用户的代码也是库开发者的责任，正如在 monorepo 中那样。

她拿自己在 Elasticsearch 工作时的情况作比较。各个项目自行升级的做法，让数千个项目在多年后仍停留在旧版本。她在 Databricks 看到大规模迁移后发现，由工程团队负责整个过程，包括修复依赖该代码的项目，完成率就会明显上升。尽管 R 软件包接受了比 npm 或 PyPI 等生态更不一致的 API，用户更新依赖时却几乎不会遇到麻烦。其他生态也值得想想这一点。

## [9 Software Architecture Patterns for Distributed Systems](https://dev.to/somadevtoo/9-software-architecture-patterns-for-distributed-systems-2o86?=&aid=recZm2jVus1yqUHWw)

文章介绍了九种常见的分布式系统架构模式，在实际设计中用得上，也经常出现在系统设计面试中。通信方面，Peer-to-Peer 让节点无需中央协调器即可直接通信，用于文件共享和区块链。API Gateway 为后端服务提供统一入口，在微服务架构里负责安全和负载均衡。Pub-Sub 通过 broker 解耦消息发送方和接收方，适用于实时消息、事件驱动系统和 IoT。Request-Response 让客户端发送请求、接收服务器对应的响应，常见于 REST API 和 Web 应用（这种模式不一定要同步执行）。

数据管理和处理方面，Event Sourcing 把状态保存成一连串不可变事件，便于审计和重放，常用于金融系统。ETL（提取、转换、加载）把多个来源的数据汇入数据仓库，用于分析和数据迁移。Batching 把数据攒成批次，一次处理以提高性能。Streaming Processing 实时处理源源不断的数据，适用于金融、IoT 或网络安全。Orchestration 则用中央协调器安排各服务之间的工作流。作者认为，弄清各种模式的长处与取舍，有助于构建在需求变化时仍然可靠、易扩展和易维护的系统。

## [Sort Lines in Source Code](https://testing.googleblog.com/2025/09/sort-lines-in-source-code.html?=&aid=recV8wgDMqTb7Hwko)

Kyle Freeman 在 Google Testing Blog 上发表的这篇文章改编自一期“Tech on the Toilet”。文章以一个熟悉的场景开头，你在配置文件最后一行开启双人模式，但运行游戏时找不到这个功能。原来，`enable_two_players` 这一开关被声明了两次，值还不同。各行顺序混乱时很难看出来。一排序，重复的两行就挨在一起，错误立刻暴露。主要观点是，有序的列表和代码行更容易阅读和维护，也有助于预防错误。

为自动完成排序，作者介绍了 keep-sorted（[github.com/google/keep-sorted](http://github.com/google/keep-sorted)）。在需要排序的行前后加上 `keep-sorted start` 和 `keep-sorted end` 注释，再运行 `keep-sorted [file1] [file2] ...`。也可以把它接进 pre-commit，让它在每次 commit 时自动运行。这个工具还可以忽略大小写，或者按数字、前缀和正则表达式排序。例如，用 `by_regex` 根据行末注释对 Go 数组排序。排序前，要确认原有顺序不影响含义，例如依赖的加载顺序就可能有含义。

## [Rating 26 years of Java changes](https://neilmadden.blog/2025/09/12/rating-26-years-of-java-changes/)

Neil Madden 回顾了使用 Java 的 26 年，从 1999 年的 Java 1.1.8 一路到 Java 25。他按个人看法为语言和核心库的历次变化打分，界面、图形、虚拟机和 GC 不在评分之列。高分特性包括 java.util.concurrent（10/10），设计好到大家会用它替代原来的集合类。try-with-resources（10/10）大幅提高了异常处理的安全性。Records（10/10）在作者看来“早就该有了”。默认使用 UTF-8（10/10）一下子修掉了数千个字符编码问题。泛型得了 8/10，`var` 类型推断是 9/10。Collections Framework 只得 4/10，lambda 因堆栈跟踪难读同样得了 4/10，switch 表达式作为一项不错的小改进得了 6/10。

低分方面，NIO 因 API 繁琐得了 0/10。Streams 只有 1/10，被称为现代 Java 最大的失误之一，原因是复杂、过度承诺并行性能，还容易泄漏资源。密码学 API 易被误用，也只有 1/10。最差的是 Modules，得分为 -10/10，造成的改动很大，实际好处却很少。虚拟线程很有前景，但检验得还不够，作者没有给分。文章也提到按时间发布的节奏、模式匹配和后量子密码学，并邀请读者一起讨论这些评分。


## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Python vs Java](https://substack-post-media.s3.amazonaws.com/public/images/aa5ea98b-c832-429d-8e48-63f25b7feb5a_3000x3900.jpeg)
![Design Patterns Cheat Sheet](https://substack-post-media.s3.amazonaws.com/public/images/4863d93c-ca2a-4b5a-b0b4-fe3621a6c184_2250x2920.png)
![Design Patterns Cheat Sheet](https://substack-post-media.s3.amazonaws.com/public/images/d6d04f12-2adc-4d8e-a9ca-2de16399066f_2250x3376.png)
![CI/CD Simplified Visual Guide](https://substack-post-media.s3.amazonaws.com/public/images/a370bb6a-82d3-45ad-b6f4-a2a9a4317402_800x1099.jpeg)
![How Apache Kafka Works?](https://substack-post-media.s3.amazonaws.com/public/images/5d9faeeb-3428-44c8-94fd-4b52fc287da3_3000x3900.png)
![Load Balancers vs API Gateways vs Reverse Proxy](https://substack-post-media.s3.amazonaws.com/public/images/45136e24-79ee-4c6d-a53a-89df6afebef6_3000x3900.png)
![Understanding Load Balancers: Traffic Management at Scale](https://substackcdn.com/image/fetch/$s_!4Uyj!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1a1213e2-86cb-4fa8-bf72-e37ffe0da44d_2250x2624.heic)

*整体来说，内容很简洁，我还挺满意的，大概有 Claude Code 搭配 Claude 模型八成的水平。考虑到它免费，我已经很满意啦 :)))*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

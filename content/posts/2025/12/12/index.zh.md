---
title: "Newsletter #69"
date: 2025-12-12
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Java", "Linux", "AI Agents", "Productivity"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #69。 ~~本文由 [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[iFlow Open Platform](https://platform.iflow.cn) 和 GLM-4.6 共同完成~~*

## [How and Why Netflix Built a Real-Time Distributed Graph: Part 1 — Ingesting and Processing Data Streams at Internet Scale](https://netflixtechblog.com/how-and-why-netflix-built-a-real-time-distributed-graph-part-1-ingesting-and-processing-data-80113e124acc)

Netflix 从视频点播扩展到含广告的订阅套餐、直播活动和移动游戏后，要了解一名会员在多个设备和多条业务线上的使用过程，变得很困难。微服务架构有数百个服务，每个服务各自管理数据，导致数据分散，分析团队只能手动拼接。于是，数据工程团队构建了实时分布式图（RDG），把数据表示为图，使查询可以沿着节点和边“跳转”来查找关系，省去开销很高的 JOIN 操作。出现新实体时，这种结构也容易扩展，还便于发现模式或异常。

第一部分聚焦数据接入和处理层。用户操作经 API Gateway 进入 Kafka 主题（每个主题每秒最多约有 100 万条消息，使用 Avro 编码，同时写入 Iceberg 表供历史数据重放）。Apache Flink 作业会过滤噪声、补充元数据、把事件转为节点和边，再在短时间窗口内合并更新并去重，之后每秒向 Data Mesh 写入超过 500 万条记录。值得注意的经验是，用一个 Flink 作业处理所有主题很难调优，所以团队改为每个 Kafka 主题各用一个作业，接受更高的运维成本，以换取稳定性和独立调优的能力。

## [Start Small, Scale Smart: The Real Value of Incremental Architecture](https://newsletter.optimistengineer.com/p/incremental-architecture-what-you)

渐进式架构的设计目标是让系统容易演进。它基于一个判断：一开始就做复杂系统，最后就会得到一个跑不起来的复杂系统。作者认为，团队如何组织比技术更重要。完整负责一个业务领域的跨职能团队，比按技术层划分的团队更有效率。想做微服务，首先要有独立运作的团队。架构师要像老师一样指导同事，亲自写代码、维护系统的一致性，避免只发号施令。知识应该通过结对编程和集体编程来传播。与其问“要多久？”，不如问“能把范围再缩小一些吗？”

在技术方面，文章建议遇到实际需要解决的问题时再引入架构模式，用绞杀者模式（Strangler）逐步从旧系统中剥离出更干净的模块，并构建体积小、职责单一、边界明确且可替换的组件。这些组件将来就可以成为微服务。在事件驱动架构中，各组件发出事件，省去集中协调，从而减少依赖。领域驱动设计则用共同语言帮助团队在写代码前明确事件、后果和触发事件的角色。

## [Java Interview Question - Why Collection doesn't extend Cloneable and Serializable interfaces?](https://javabulletin.substack.com/p/java-interview-question-why-collection)

这道面试题围绕 Java 的一项设计决定。接口 `Collection` 没有继承 `Cloneable` 和 `Serializable`，因为有些集合无法或不适合被复制或序列化。在根接口强制加入这两个接口，会给许多实现加上不切实际的约束。文章举例说明，`Collections.unmodifiableList()` 只是一个视图，深拷贝会破坏它的语义。使用弱引用的 `WeakHashMap` 与序列化不兼容。包含不可序列化的比较器的 `TreeMap` 也无法序列化。至于 `ConcurrentSkipListMap`，它实际上同时实现了 `Cloneable` 和 `Serializable`，因此应从这类例子里排除。

此外，两者都是有诸多缺点的标记接口。`Cloneable` 没有声明任何方法，而且容易引发浅拷贝错误。`Serializable` 会给版本变更带来困难，也有潜在的安全风险。Java 1.2 引入 Collections Framework 时，设计者把选择留给各个具体类，只在适合的情况下实现这些接口，以保持 API 简洁。如今，复制集合时宜用 `new ArrayList<>(list)` 这样的构造方式或 `List.copyOf()`，序列化时则可用 JSON 等格式取代默认序列化。

## [We stopped roadmap work for a week and fixed 189 bugs](https://lalitm.com/fixits-are-good-for-the-soul/)

作者介绍了每季度举办一次的“Fixit Week”。这段时间，整个约有 45 名工程师的团队会暂停按路线图推进的工作。在一周内，来自两个时区的 40 名工程师修复了 189 个问题，人均 4 个，最多的一人修了 12 个。规则很明确：每个问题最多花 2 天，只处理终端用户遇到的小问题或提高开发效率的小改进，期间不开会、不做设计，也不做路线图上的工作。活动采用游戏化设计，按照工作量计分，设有排行榜和每日进展更新，还为“第一个修复的问题”或“最烦人的问题”等成就发 T 恤。

值得一提的成果包括，一项提出已有 4 年的功能需求在一天内解决，以及一个仅有 25 行的 GitHub Action 让前端开发者每天都能少做许多操作。成功的要素包括提前给问题打标签和估算工作量，有足够多的人参加以形成氛围，积分不与绩效考核挂钩，并使用 AI 工具减轻切换上下文的负担。作者认为，Fixit 让人对自己的手艺感到自豪，也让大家享受看到改动立即发布的喜悦，增强了团队精神。

## [The Math of Why You Can't Focus at Work](https://justoffbyone.com/posts/math-of-why-you-cant-focus-at-work/)

文章用三个参数为生产力建模。λ 是每小时被打断的次数（模拟为泊松过程），Δ 是每次被打断后恢复专注所需的分钟数，θ 是完成有意义的工作所需的最短连续时长（复杂工作通常需要 30–60 分钟）。工作能力按各段专注时间内能容纳多少个完整的 θ 时间块来计算。因此，即使总时长相同，被切碎的时间也远不如连续时间有效。文中引用的研究显示，上班族大约每隔 2–3 分钟就会被打断一次，并需要 10–16 分钟恢复专注。

按目前许多工作场所的条件，从数学上看几乎没有留给深度工作的空间，而参数稍作调整就能产生很大差别。作者提出三种办法。设立沟通边界并保护工作日程，以降低 λ。拆小任务，让 θ 适应环境。改善上下文管理来缩短 Δ，例如记下工作进展，以便快速接着做。

## [Tech predictions for 2026 and beyond](https://www.allthingsdistributed.com/2025/11/tech-predictions-for-2026-and-beyond.html)

Werner Vogels 对 2026 年及更远的未来做了五项技术预测。第一，实体 AI 将为最需要陪伴的人重新定义陪伴。全球有六分之一的人受到孤独影响，死亡风险会因此增加 32%。对陪伴机器人 Paro 的研究显示，95% 的失智症患者与它有积极互动。第二，“文艺复兴式开发者”的时代将到来。生成式 AI 会像过去的编译器和云计算一样增强开发者的能力，而不是取代开发者，因为人仍能提供对业务约束、客户需求和系统的理解。第三，抗量子安全将成为必需。破解 2048 位 RSA 所需的量子比特数估算已降至 100 万以下。据他预测，约五年内，量子计算机可能破解 RSA 和椭圆曲线加密。

第四，国防技术从一开始就按军民两用设计，因此转向民用的速度比 10–20 年前快得多，例如 Anduril 的营收在 2024 年已达到 10 亿美元。最后，AI 个性化学习将普及。AI 家教每月只要约 4 美元，Khanmigo 在第一年就覆盖了 140 万名学生，而使用 AI 工具的教师每周可节省约 5.9 小时用于教学。

## [Why I (still) love Linux](https://it-notes.dragas.net/2025/11/24/why-i-still-love-linux/)

Stefano Marinelli 回顾了自己与 Linux 相伴的近 30 年。1996 年，在用过 DOS 和 Commodore 64 之后，他通过 Linux 第一次真正接触 Unix，体会到以前的操作系统未能带给他的自由。到 1998 年，他已作为演讲者和译者积极参与社区。“桌面 Linux 元年”始终没有到来，但 Linux 通过 Android 在手机上取得了成功，也在服务器和嵌入式设备上大获成功。Ubuntu 帮助 Linux 走进个人电脑，并吸引企业参与开源。

作者也直言批评。许多发行版偏离了 Unix“只做一件事，把这件事做好”的理念，systemd 就是典型例子。缺乏明确目的的创新牺牲了稳定性，一些公司按照自己的利益引导开发，“vibe coding”和不稳定的依赖也拉低了软件质量。尽管他在许多工作负载上更青睐 BSD 和 illumos，仍然喜爱 Alpine、openSUSE 等发行版，也看到硬件支持已好得多。他感谢 Linux 为自己的职业和学习打开了大门，并相信自己还会与 Linux 相伴下一个 30 年。

## [Why (Senior) Engineers Struggle to Build AI Agents](https://www.philschmid.de/why-engineers-struggle-building-agents)

文章解释了为什么资深工程师做 AI 智能体时常比刚入行的工程师慢。传统软件工程具有确定性，而基于语言模型的智能体本身就有概率性。新人更信任模型，因此发布得快。资深工程师则试图“靠写代码消除”这种概率性。作者列举了五个挑战。第一，文本是新的状态存储形式。“计划没问题，不过重点放在美国市场”这样的反馈，要保留为自然语言，以免被硬塞进固定的模式。第二，交出控制权，让模型处理难以预料的对话走向，省去把每条分支硬编码的工作。例如，用户原本想取消订阅，听到优惠后又改了主意。

第三，把错误当成输入。捕获错误并作为上下文交回智能体，让它自行修复，避免程序半途停止。第四，从单元测试扩展到评估（eval）。除了确定性的测试，还需要衡量可靠性，由模型给输出质量打分，并跟踪中间推理步骤。第五，智能体会变，API 则保持不变。智能体按字面含义理解，因此 API 要有清晰的说明和明确的命名，例如用 `user_email_address` 代替 `email`，避免产生幻觉。总之，工程师需要用一部分确定性换取语义上的灵活性。

## [How Java Achieves Zero-Copy File Transfer](https://javabulletin.substack.com/p/how-java-achieves-zero-copy-file)

零拷贝是一种把文件从磁盘传到网络套接字的技术，可以省去经由 JVM 内存复制数据的步骤。传统方式是先把数据从磁盘读入内核缓冲区，复制到用户空间缓冲区，再复制回内核发出去。零拷贝由操作系统直接在内核缓冲区之间传送数据（从页缓存到套接字缓冲区，再到网卡）。这样能降低 CPU 负载，减少上下文切换，提高吞吐量，并因临时字节数组的分配减少而减轻垃圾回收压力。

Java 主要有三种做法。在平台和目标通道支持时，`FileChannel.transferTo()` 可以利用 `sendfile`。`transferFrom()` 的传输方向相反，是否使用同一个系统调用因情况而异。`MappedByteBuffer` 把文件页映射到 JVM 的地址空间，支持只读、读写和写时复制模式，单靠它无法建立通向网络的零拷贝路径。在高性能服务器上，Netty 的 `DefaultFileRegion` 能利用原生传输层的零拷贝能力。这项技术也有局限。TLS 若在用户空间处理，通常会因为需要加密数据而阻断直接传输。文件很小时，系统调用的开销可能让零拷贝得不偿失。需要修改数据的操作（如压缩）也无法走这条路径。

### Bonus

**图片：**
![Top Strategies to Build High Availability Systems](https://substack-post-media.s3.amazonaws.com/public/images/20ed383c-5900-4f31-9041-afb5581b1ad4_2250x2624.png)
![Cloudflare vs. AWS vs. Azure](https://substackcdn.com/image/fetch/$s_!Eyti!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F862d0649-d77b-410f-95a5-6505c9eeb15a_2250x2814.png)
![Popular Backend Tech Stack](https://substackcdn.com/image/fetch/$s_!52bX!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F65613a28-2320-4bb6-a610-5ab96b13240d_800x903.jpeg)
![HTTP vs. HTTPS](https://substackcdn.com/image/fetch/$s_!JV_9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa95473e0-5a68-43c6-841e-540a6b198d6d_2360x2960.png)
![Forward Proxy versus Reverse Proxy](https://substackcdn.com/image/fetch/$s_!5rGo!,w_550,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fac99f98d-49a7-4933-b06f-8da0901d210e_800x939.gif)
![Things Every Developer Should Know: Concurrency is NOT parallelism](https://substackcdn.com/image/fetch/$s_!qtkE!,w_550,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4646c2e2-a6fb-44e7-a091-73fcbd8fa498_800x1040.gif)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

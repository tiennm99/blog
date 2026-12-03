---
title: "Newsletter #19"
date: 2025-05-06
tags: [ "AI-Assisted", "Java", "Kubernetes", "CI/CD", "Kafka", "AI Coding", "Writing" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #19。*

## [A love letter to the CSV format](https://github.com/medialab/xan/blob/master/docs/LOVE_LETTER.md)

xan 是 medialab 开发的 CSV 命令行处理工具。它的作者写了这封“情书”，反驳那些不断宣称 CSV 在 Parquet、按行组织的 JSON 或 MessagePack 面前已过时的文章。作者认为，CSV 并非万能，却有不少容易被忽略的优点。它的规范简单到几秒钟就能讲清楚（逗号分隔值，换行分隔记录，特殊值用双引号括起来）。它不归任何一方所有，也是纯文本，人可以直接读写。CSV 还可以用极少的内存逐行流式读取，也能高效地把新行追加到文件末尾。Parquet 等列式存储格式在这些操作上差得多，不过只读少数几列时，它们反而更出色。

此外，CSV 采用动态类型，由各语言自行决定如何解析值。这很灵活，稍不留神也容易出错。CSV 还很紧凑，列名只出现一次，省去了 JSON 或 XML 那样的重复键名。尤其是，由于用两个连续双引号来转义双引号的规则是对称的，将 CSV 文件的字节顺序完全反转，得到的仍是有效的 CSV。因此可以快速读取大文件的最后几行，尤其适合恢复被中断的处理流程。作者最后开玩笑说，Excel 讨厌 CSV，这或许说明 CSV 做对了。对刚入行的开发者来说，文章提醒他们按实际问题选择数据格式，别一味追随潮流。

## [The role of developer skills in agentic coding](https://martinfowler.com/articles/exploring-gen-ai/13-role-of-developer-skills.html)

Thoughtworks 的 Birgitta Böckeler 总结了几个月来用 Cursor、Windsurf 和 Cline 的智能体模式修改现有项目的经验。她喜欢这些工具能自己跑测试、修复编译错误，还能上网查询。但即便在最顺利的会话中，她也仍需不断介入和引导。她把 AI 的错误按“影响半径”分成三类。第一类会拖慢一个 commit 的完成速度，比如代码跑不起来或误诊问题。一个例子是把问题归咎于 Docker 的架构配置，而实际原因是 `node_modules` 为错误的架构构建。第二类会妨碍整个团队的开发循环，比如一次做太多事而未分成小步、靠增加内存缓解症状却没找根因，或者让开发流程更混乱。第三类最危险，会降低长期可维护性，例如添加多余的测试、忽视复用或写出不必要的冗长代码。影响半径越大，发现问题所需的反馈周期就越长。

作者认为，想在一年内做到由 AI 独立编写 90% 的代码，仍有很长的路要走。以目前的情况，在一个约 15,000 行的小项目中，AI 能在约 80% 的情况下给她提供帮助。为降低风险，开发者应始终仔细审查 AI 生成的代码，感觉应付不过来时就结束会话，警惕来得过快的“够好”方案，并练习结对编程。团队也应持续用 SonarQube 或 CodeScene 等工具监测代码质量，在 pre-commit hook 阶段就进行检查，为 AI 助手制定定制规则，并培养相互信任、开放的文化，让成员无需迫于交付压力而抄近路。这篇文章为年轻开发者指出了 AI 时代仍然需要练习的技能。

## [CI/CD DevOps Pipeline Project: Deployment of Java Application on Kubernetes](https://dev.to/prodevopsguytech/cicd-devops-pipeline-project-deployment-of-java-application-on-kubernetes-4fi2)

DEV 社区上的这篇教程从零构建了一条完整的 CI/CD 流水线，用来把 Java 应用部署到 Kubernetes。目标是让软件交付的整个生命周期自动化，尽量减少手动操作。基础设施包括分别用于 Kubernetes 主节点、工作节点、Jenkins、SonarQube、Nexus 和监控服务器的 AWS EC2 虚拟机。作者详细说明了如何用 Kubeadm 搭建集群，包括关闭 swap、安装 CRI-O 运行时和 Kubernetes 软件包、初始化主节点，再加入工作节点。随后安装 Jenkins、Docker 和 Nexus，并创建私有 Git 仓库，使用个人访问令牌访问它来存放代码。

文章的重点是 Jenkinsfile。流水线会拉取代码，用 Maven 编译并运行测试，用 Trivy 扫描漏洞，用 SonarQube 分析代码质量，把构建产物打包并推送到 Nexus，构建和推送 Docker 镜像，再部署到 Kubernetes，最后发送运行状态通知。结尾用 Prometheus、Blackbox Exporter 和 Grafana 搭建监控，实时观察系统。想了解常见 DevOps 工具怎样串成一套完整流程的开发者，可以用这个项目练习。

## [Road to JDK 25: Over-Engineering Tic-Tac-Toe (Java 24)](https://briancorbinxyz.medium.com/road-to-jdk-25-over-engineering-tic-tac-toe-java-24-565c7f9b06d0)

在“Road to JDK 25”系列中，Brian Corbin 故意把一个简单的井字棋游戏“过度设计”，借此探索 Java 的新特性。这篇聚焦包含 24 个 JEP 的 JDK 24，重点介绍已正式推出、结束预览的特性。最突出的是 Stream Gatherers。使用 `Stream::gather(Gatherer)`，开发者可以为 Stream API 自定义一对一、一对多、多对一或多对多的中间操作，还可以保留状态。内置的 gatherer 包括 `fold`、`scan`、`windowFixed` 和 `windowSliding`。ZGC 如今只保留分代模式，以便更频繁、更高效地回收生命周期较短的对象。

其他特性还包括用于读取、生成和转换 class 文件的标准 Class-File API（为字节码分析工具打下基础），缩短启动时间的提前类加载和链接（Ahead-of-Time Class Loading & Linking），以及两种基于格的抗量子计算密码算法，用于密钥交换和数字签名。每项特性在游戏源代码中都有示例。作者还提到，下一个 LTS 版本 JDK 25 将在 2025 年 9 月发布。

## [Oracle reveals five new features coming to Java](https://www.infoworld.com/article/3848288/oracle-reveals-five-new-features-coming-to-java.html)

JDK 24 刚正式发布，Oracle 就预先介绍了正为后续 Java 版本准备的五项特性。它们都有对应的 JEP，但都还未发布，例如 JEP 402 仍是 Draft，JEP 468 是 Candidate。增强的基本类型装箱（Enhanced primitive boxing）让基本类型能更像引用类型那样使用，例如直接在基本类型的值上调用方法，或用基本类型作为类型参数。值类和值对象（Value classes and objects）引入了只有 `final` 字段、没有标识（identity）的对象，完全依靠字段值来区分。这让 JVM 能优化内存占用、访问局部性和垃圾收集效率。配套的禁止空值的值类类型（null-restricted value class types）允许声明不接受 `null` 的值类型变量，以实现更紧凑的存储。

派生记录创建（Derived record creation）让人们能简洁地根据已有 record 创建新 record，省去自己编写“wither”方法（setter 的不可变版本）。最后是 Stable Values，已确认将在 2025 年 9 月发布的 JDK 25 中作为预览特性提供。这类对象包含不可变数据，JVM 将它们视作常量，能获得类似 `final` 字段的性能优化，初始化时机却更灵活，从而缩短应用启动时间。整体来看，这些提案体现了 Java 仍在改进对象模型和性能。

## [Java bytecode hacking for fun and profit](https://cory.li/bytecode-hacking/)

作者分享了自己从 Battlecode 学到的 Java 字节码优化方法。Battlecode 是一项用 AI 控制虚拟机器人的编程比赛，每回合按执行的字节码指令数计量，上限约为 6,000 到 10,000 条，而不是按 CPU 时间计量。有了 JIT 编译器之后，这类技巧在 JVM 上已经很少用到，但在比赛中可能决定胜负。文章解释说，JVM 是基于栈（stack）的虚拟机，每条字节码都是类似汇编指令的原子指令。Battlecode 只计算指令条数，不在意指令的大小，所以 `iload_0` 和 `iload #5` 都算一条。

作者分析反编译后的代码，给出了几项具体技巧。手写 for-each 循环的等效写法，每次迭代可以少执行几条字节码指令。把成员变量复制到局部变量，因为每次访问字段都要多执行指令。优先和 0 比较，因为 JVM 为这种比较提供了专用指令。还可以结合 `break`、`continue` 和标签（label），让编译器生成 `goto` 指令，跳过循环体中不需要执行的部分。作者强调，应该先完成 AI 框架和主要算法，之后才考虑这一层的优化，因为代码正确和算法高效始终更重要。这些技巧在日常工作中很少直接使用，但可以借此了解 Java 底层是怎样运行的。

## [How to Write Blog Posts that Developers Read](https://refactoringenglish.com/chapters/write-blog-posts-developers-read/)

Michael Lynch 写了 9 年软件博客，每年有 30 万到 50 万读者。他在自己正在编写的开发者写作指南中，用一章分享了怎么让技术博客真正有人读。第一条原则是开门见山。标题和开头几句话就要告诉读者，这篇文章写给谁，读了能有什么收获。第二条是“把读者范围往外想一层”。只要补几句概念解释，或者用易懂的词替换专业术语，文章就可能触达多得多的读者。他还强调，要设计出一条实际可行的渠道，让文章抵达读者，比如通过 Hacker News、Reddit 或 Google 搜索，光是写得好然后等人来读还不够。

另外两条原则与呈现方式有关。配图是最有效的改动，可以用截图、图表或示意图，就算是用 MS Paint 画得很粗糙的图，也比 AI 生成的图更吸引人。最后，要照顾习惯浏览的读者。很多人只扫一眼各级标题和图片，就决定要不要细读。作者还提供了一个书签小工具（bookmarklet），可以用这种视角预览自己的文章。每条原则都配有他自己文章中的例子，也适用于技术文档或工作邮件。

## [The New Look and Feel of Apache Kafka 4.0](https://thenewstack.io/the-new-look-and-feel-of-apache-kafka-4-0/)

Apache Kafka 4.0 几乎升级了这个分布式事件流平台的每个部分。最大变化是只支持基于 Raft 的 KRaft 模式，完全移除了 ZooKeeper 模式。据 Confluent 的 Sandon Jacobs 介绍，迁移准备工作跨越了多个版本。如今，运维团队无需另行搭建和管理 ZooKeeper 集群，也不用在两个系统间配置 TLS，或为 ZooKeeper 单独分配计算资源。少一个组件就少一个故障点。这一版本也提供了 Queues for Kafka（KIP-932）的早期访问版，消费者的数量可以超过主题的分区数，用法类似 Amazon SQS 等传统队列。它无法保证处理顺序，所以在顺序重要的场景，仍应使用传统消费者组。

此外，KIP-848 提供了新的消费者组协议，避免在重新均衡时暂停整个组。在 Kafka 4.0 中，消费者端需要通过 `group.protocol=consumer` 主动启用。KIP-1112 支持声明一个处理器包装器（processor wrapper），应用于 Kafka Streams 拓扑中的所有处理器。审计日志等共用逻辑可以统一应用，省去手动在各处复制。最后，KIP-1076 和 KIP-1091 为客户端和 broker 增加了指标，可以通过 OpenTelemetry 传到 Datadog 等现有工具。对于处理流数据的开发者来说，这一版本大大简化了 Kafka 的运维。

## [Five Things AI Will Not Change](https://metastable.org/five/)

Jeff Bezos 建设 Amazon 时，把业务建立在客户一直想要的东西上（价格低、配送快、选择多），省去了猜测互联网未来的努力。受此启发，作者提出了即使强大的 AI 出现也不会改变的五件事。第一，AI 会有很多种。竞争激烈，没有谁能长期独占领先地位。第二，恶意或不受约束的 AI 将始终存在，是人们有意或无意造出来的，就像 2016 年美国大选期间操纵社交媒体的行动。第三，即使物资变得充裕，也不会平均分配。AI 无法创造更多土地或稀缺资源，仍需要用钱来分配它们。第四，政治依然会严重分裂，因为许多分歧来自价值观差异，光有更多信息无法消除。第五，人类在 AI 眼中不会变成“蚂蚁”，因为 AI 从人类文化中学习，会直接和我们讨论各种话题。

结尾，作者解释了为什么 2023 年呼吁暂停大型 AI 实验的倡议不会实现。人类仍面临癌症、阿尔茨海默病、传染病和贫困，而 AI 有希望帮助解决这些问题。他认为，对 AI 过度悲观和过度乐观的两派都错了。未来会很混乱，有时也会很阴暗，但同样会美好而令人振奋。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Object Oriented Programming Fundamentals](https://substack-post-media.s3.amazonaws.com/public/images/5321bec2-0079-47e2-92e9-1cd9950227c8_2250x2624.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

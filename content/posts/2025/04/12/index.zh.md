---
title: "Newsletter #11"
date: 2025-04-12
tags: ["AI-Assisted", "Newsletter", "Data Engineering", "Software Architecture", "Leadership", "Code Quality", "Java"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #11。*

## [Enabling near real-time data analytics on the data lake](https://engineering.grab.com/enabling-near-realtime-data-analytics)

Grab 分享了如何在几分钟内把数据送入数据湖（data lake），无需等待定时处理任务。原先基于 Hive 和 Parquet 格式的方案适合分析查询，但更新的开销很大，因为修改一条记录也要重新读写全部数据。Grab 转用 Apache Hudi，并按各个数据源的特点分别配置。对于 Kafka 事件等高流量数据源，他们使用 Merge On Read 表，由 Flink 快速写入 Avro 日志文件，再由 Spark 定期执行压实（compaction），将日志合并到 Parquet 文件中。对于低流量数据源，他们选择更简单的 Copy On Write，接受约 10 到 15 分钟的延迟。

文章还介绍了许多实现细节。Kafka 数据按事件时间分区，粒度为一小时，以加快写入并方便安排压实。用 Flink CDC 读取关系型数据库的 binlog。Bucket Index 易于使用，因此团队选用了它，尽管流量逐渐增加后很难扩充桶的数量。结果是，分析师能在运营仪表盘上使用更新的业务指标，反欺诈团队也能近乎实时地查询交易，同时不影响正在运行的系统。

## [The Ultimate Guide To Software Architecture Documentation](https://www.workingsoftware.dev/software-architecture-documentation-the-ultimate-guide/)

这篇文章全面介绍了如何编写、组织、可视化和管理软件架构文档。作者反驳了“代码本身就能说明系统”的看法。代码无法回答系统的目标是什么、有哪些非功能性需求，或者为什么做出某个架构决定。好的文档能让各方形成共识，帮助新成员上手，为开发团队实现新功能指明方向，也让与外部各方的沟通更有效。

在结构上，作者介绍了开源且不依赖特定流程的文档模板 arc42，建议在开发过程中逐步补充，无需一开始就写全。可视化方面，C4 模型从上下文、容器、组件和代码四个层级描述系统。文章也提倡通过 AsciiDoc、PlantUML 或 Structurizr 等工具采用“文档即代码”和“图表即代码”的做法，让文档可以和代码一起做版本管理、同步更新。

## [Beyond the Basics: Designing for a Million Users](https://javarevisited.substack.com/p/beyond-the-basics-designing-for-a)

这篇文章总结了 Alex Xu 的《System Design Interview》第一章，介绍了将应用从几个用户扩展到数百万用户所需的核心概念。起点是运行在单台服务器上的应用。访问量一增加，延迟就会陡升，一次故障就可能让整个系统宕机，基础设施成本难以控制，距离服务器较远的用户访问也会变慢。

扩容时优先选择横向扩展，并配合无状态设计（把用户会话存放在共享数据存储中）和负载均衡器，将请求分发给多台服务器。接着选择合适的数据库（SQL 或 NoSQL），采用复制和分片，对常用数据使用缓存，对静态内容使用 CDN，通过消息队列做异步处理，按全球用户所在位置进行路由，最后做好日志记录和监控。对正在准备系统设计面试的人来说，这是一份不错的入门材料。

## [Decision-Making Pitfalls for Technical Leaders](https://chelseatroy.com/2024/10/16/decision-making-pitfalls-for-technical-leaders/)

作者指出，软件行业经常把程序员提拔到技术领导岗位，却没有让他们提前做好准备。决策时有三个陷阱，对普通程序员危害不大，手中权力增加后却会变得危险。第一个是想当然地假定上下文。直接套用“最佳实践”，却不清楚它适用于什么情形，最终方案偏离问题，还没法向团队或上级解释。第二个是把每项指标都当成必须优化的目标，导致决定迟迟下不了，或不断被推翻重议，让依赖这些决定的团队难以开展工作。第三个是制造虚假的紧急状况，让团队为本可预见的问题持续承受时间压力。

作者建议，在项目的具体背景下弄清各个选项的取舍，分辨哪些标准需要优化、哪些达到门槛就够了，并主动为团队减压，因为人在压力下很少能做得更好。在作者看来，软件行业的大多数“紧急状况”其实都是领导工作的失误。

## [How I know I'm working with a strong engineer](https://www.seangoedecke.com/thoughts-about-engineers/)

作者分享了一种简单的办法，用来判断你是否在和一位优秀的工程师共事。留意合作时，有两种念头各出现多少次。第一个是“哦，这个发现真好，我之前没想到！”当对方帮你避开一个错误、改善用户体验或简化设计时，你会这样想，挑剔琐碎细节带不来这种感受。如果这个念头经常出现，也许可以让对方负责重要决定。

第二个念头是“很好，这个办法行得通”，也就是工程师提出的方案与你自己能想到的相似。这说明对方值得信赖，总能把事情办成。作者认为，这已经是很高的评价。工程师可以在不同方面表现出色，而这个凭直觉判断的办法出奇地可靠。

## [Ugly Code and Dumb Things](https://lucumr.pocoo.org/2025/2/20/ugly-code/)

Jinja 和 Werkzeug 的作者 Armin Ronacher 谈到了这个行业里两种经常冲突的热情，一种是为库编写优美、易复用的代码，另一种是为真实用户快速做出实用的方案。他举了 Flamework 的例子。这个框架重现了 Flickr 的工程理念，即“做能跑起来的最简单的事”。它的代码看着杂乱，自己拼接 SQL 语句，也使用全局变量，却抓住了数据分片、数据库复制和系统可观测性等重要问题。

作者认为，再完美的代码，如果不能为真实的人解决真实的问题，也无法保证项目成功。“难看”但能运行的代码，往往包含刚好够用的妥协，让团队能够快速迭代。两种思路都有道理，却很少能在同一项目中和谐共存。真正的挑战是知道什么时候该放下临时方案，换上扎实的基础，因为项目一旦成功就会继续扩大，届时需要重建。

## [Development Philosophy](https://develop.sentry.dev/getting-started/philosophy/)

这份文档介绍了 Sentry 从十多年经验中总结出的软件开发理念。Sentry 强调，代码是为客户解决问题的工具，无需把它当成艺术品。因此要在抽象和“胶带”式的临时办法之间做取舍，拿不准时可以请教有经验的人。追求绝对“正确”也可能掉进陷阱，比如在 Python 中强行推行严格的类型约束，可能降低生产力，带来的收益却不多。临时办法很适合做实验，但无法作为整个企业的根基。Sentry 愿意为持续多年的项目投入资源，例如从调用 llvm-symbolizer 转向自行开发 symbolicator 服务。

文档还列出了许多其他原则。避免写得过于“聪明”，否则后来的读者（包括几个月后的你自己）会很难理解。任何人都可以向任何代码库提交 pull request。主要语言限于 Python、Rust 和 TypeScript。避免依赖专有数据库，仔细权衡每个依赖库的成本，并始终保持主分支稳定。

## [AI is Stifling Tech Adoption](https://vale.rocks/posts/ai-is-stifling-tech-adoption)

作者认为，AI 正在阻碍新技术的采用，原因有两个。第一个是知识缺口。模型的训练数据有固定的截止日期（文章写作时，Anthropic 最新模型的训练数据仅到 2024 年 4 月），因此无法支持刚刚面世的框架。这会形成恶性循环，缺少 AI 支持，使用的人就少。使用的人少，文档就少。文档少，模型就更缺训练数据。第二个是系统提示词（system prompt）的影响。很多 AI 工具“偏爱”React 和 Tailwind。即使作者明确说过不要这样做，Claude 也曾把他的原生 HTML/CSS/JS 代码改写成 React。

作者试着让四个常见平台“随便做一个 Web 应用”。Claude 和 ChatGPT 总是选 React 搭配 Tailwind。Gemini 使用原生 HTML/CSS/JS，但还是推荐 React。DeepSeek 更灵活，却得提示好几次才会交付成品。因此，在 ChatGPT 推出前就已流行的技术将继续占主导，新人容易在不知不觉中按 AI 的建议选择技术。作者认为，AI 公司应更公开地说明这些偏好。

## [February - The Rest of the Story - JVM Weekly vol. 119](https://www.jvm-weekly.com/p/february-the-rest-of-the-story-jvm)

2025 年 2 月 27 日的 JVM Weekly 汇总了二月份没来得及放进前几期的消息。其中最值得关注的是，Scala 3 的下一个 LTS 版本预计在 2025 年第四季度发布，并将停止支持 JDK 8。Scala 团队考虑把最低要求定为 JDK 11 或 17，主要是因为 sun.misc.Unsafe 中的内存访问方法即将移除，迫使团队更改 lazy val 的实现。文章还介绍了 J.P. Morgan 的 Java Lead 岗位面试题、讨论 Kotlin 中 SOLID 原则的系列文章、一步生成 AOT 缓存的 JEP 草案，以及一个在字节码层面自动并行化循环的原型。在原作者的测试中，该原型的速度最高达到了原来的 9 倍。

此外，本期还介绍了用 Quarkus 构建 AI 智能体的系列文章第二篇，其中控制流完全交给 LLM。新发布的项目包括 KotlinPoet 2.0、Dokka 2.0、Ktor CLI、Pulumi Java 1.0 和 CheerpJ 3.1。CheerpJ 是运行在 WebAssembly 上的 Java 虚拟机。

## [Manager Antipatterns](https://blogs.newardassociates.com/blog/2024/management-antipatterns.html)

Ted Neward 总结了管理中的反模式（antipattern），也就是许多公司在挑选和安排管理者时反复犯的错误。清单包括经常缺席的人、想推倒一切重来的人、因为是高层的朋友而被安排带队的人、只会传达上级指示的人、用一个办法对付所有问题的人、不知所措而慌乱的人、彻底放任不管的人、从完全不同领域调来的人、完美主义者、被推上管理岗位的顶尖工程师、说话像猜谜一样的人，以及身兼管理者和程序员的人。

对每一种模式，作者都做了简要描述，并从三个角度提出应对建议。你是这位管理者的下属、这位管理者向你汇报，或者你自己就是这位管理者。无论你在哪个位置，这份资料都有助于及早发现问题。

## [Pause – Decision-Making Superpower](https://read.perspectiveship.com/p/pause)

作者认为，即使熟悉各种思维模型和决策框架，行动太匆忙也很难进步。他曾在和客户通话时当场给一个功能做了估算，后来为了按时交付熬了好几晚。由此他定了一条规矩，从不当场回答，约好会后再回复。暂时停一下，可以跳出蒙蔽判断的情绪，检查盲点，也能获得新视角。只要说明这是你的个人规则，别人很少会反对。Daniel Kahneman 也用过类似的规则，避免答应事后会后悔的事。

收到令人恼火的消息时，这条规则尤其有用，可以等几个小时或一天再回复。它也适用于紧张时刻遇到难以回答的问题，例如裁员刚刚结束的时候。如果还没有答案，就说明哪些事在掌控之中、哪些不在，再列出正在采取的行动，让大家看到你确实在关心这件事。

## [APOSD vs Clean Code](https://github.com/johnousterhout/aposd-vs-clean-code/blob/main/README.md)

这是 John Ousterhout 和 Robert “Uncle Bob” Martin 就软件设计观点分歧展开讨论的记录。前者著有《A Philosophy of Software Design》（APOSD），后者著有《Clean Code》。两人都认为目标是让系统容易理解和修改，但在三个问题上有分歧。关于方法长度，《Clean Code》建议函数只写几行。Ousterhout 则认为，拆得太细会产生“浅”接口，让方法彼此紧密耦合，读者不得不在许多地方来回跳转才能弄懂逻辑。

关于注释，《Clean Code》主张少写，让代码自己说明问题。APOSD 则认为，在描述接口和作者意图时，注释不可替代。关于测试驱动开发（TDD），Martin 主张分小步先写测试，Ousterhout 担心这样会让开发者把注意力放在测试上，忽略整体设计。这场讨论说明，两位作者有许多共同的价值观，只是取舍方式不同，值得一读，帮助形成自己的看法。

## [The Software Engineer Spectrum: Speed vs. Accuracy](https://benhowdle.im/software-engineer-spectrum)

根据从工程师到 CTO 的 15 年工作经历，作者发现，每位软件工程师都处在速度与准确性之间的某个位置。偏向速度的人奉行“先发布，再改进”，擅长快速迭代、做出最小可行产品，却容易留下技术债或遗漏边界情况。偏向准确性的人想“确保正确再上线”，擅长保障稳定性和可扩展性，却容易进展缓慢或做过多设计。没有哪一方更好，关键在于是否合适。

公司在不同阶段需要不同类型的人。初创公司刚成立时，需要用速度验证想法。扩张中的初创公司需要取得平衡，开始重视测试和架构。大型企业或受严格监管的行业优先考虑稳定性和合规。作者给出几个自我判断的问题，比如你是会对决定迟迟做不出来感到不耐烦，还是会对发布不够完善的东西感到不安。对领导者来说，最好的团队兼有这两类工程师，还允许他们随着时间调整在这条谱系上的位置。

## [LLM Ecosystem Predictions](https://www.moderndescartes.com/essays/llm_predictions/)

Databricks 的工程师 Brian Kihoon Lee 预测了未来 5 到 10 年的 LLM 生态。在质量相同的情况下，LLM 成本下降的速度是摩尔定律的三倍（每六个月减半）。硬件改进、工程优化和科学突破都在推动成本下降，而这三项对大公司都有利。因此，只有少数公司会提供基础模型服务，利润率也很薄。正如高级语言曾凭借迭代速度胜过 C/Java，简单的智能体也会胜过复杂框架。只要每 6 到 12 个月换用最新的 LLM，再配上可靠的评估，就能显著提高质量并降低成本。

作者还预测，市场将分为托管式 AI 服务和自行搭建两条路线。也会出现类似“面向 LLM 的 Excel”的工具，好让技术经验不多的人自己搭建流程。模型从 1 亿到 1 万亿参数都有，每次查询的成本会相差多个数量级，带来的价值差距还会更大。LLM 可以代替组织内部的信息传递、家教或呼叫中心服务等成本高昂的工作，全天候提供质量一致的服务。在作者看来，到 2030 年，世界的变化将不亚于移动电话和互联网曾带来的转折。

## [The Right Kind of Stubborn](https://www.paulgraham.com/persistence.html)

Paul Graham 区分了两种固执，坚持和执拗。两种人都很难被阻止，原因却不同。坚持的人像无法减速的船，执拗的人像无法转向的船。坚持的人认准目标，也愿意改变做法，甚至在遭到反驳时格外认真地听。执拗的人抓住最初设想的办法不放，而那通常是在掌握信息最少时想出来的。他们还会拒绝所有意见。执拗只对简单问题有效，其他时候能成功往往靠运气。

作者认为，坚持的内在组成复杂得多，需要五种品质。要有精力不断尝试，有想象力想出新办法，有韧性在失败后保持斗志，有根据期望值做出好判断的能力，还要有一个足够具体、能指引努力方向的目标。他建议经验不多的人从小目标开始，等有了进展再慢慢扩大。正因为需要同时具备这五种品质，这种恰到好处的固执要少见得多，却能带来出色的结果。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Data Consistency Strategies For Microservices](https://substack-post-media.s3.amazonaws.com/public/images/ae95d38c-41f8-4eb7-885e-f7fafa4ca45d_2250x2624.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #39"
date: 2025-07-29
tags: ["AI-Assisted", "Java", "Interview", "Prompt Engineering", "MCP", "PostgreSQL", "Refactoring"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #39。*

## [100+ Senior Java Developer Interview Questions and Answers – 2025 Edition](https://dev.to/haraf/100-senior-java-developer-interview-questions-and-answers-2025-edition-4f6n)

DEV Community 上的这篇文章汇总了 2025 年面向资深 Java 开发者岗位的 100 多道面试题及答案，分成五个主题。Java 基础部分有 25 道题，平均分布在多线程与并发处理（死锁、`volatile` 关键字）、集合及其内部实现、面向对象原则、内存管理（垃圾收集、堆的结构），以及从 Java 8 开始提供的函数式接口、Stream 和 `Optional` 等特性上。Spring Boot 和微服务部分也有 25 道题，涵盖自动配置机制、bean 的生命周期、服务之间的通信方式（REST、gRPC、消息队列）、JWT 和 OAuth2 安全机制、基于角色的授权、Sleuth、Zipkin 和 Prometheus 等监控工具，以及部署和故障恢复策略。

其余三部分分别是设计模式 20 题（Singleton、Factory、Strategy、Builder、Observer、Proxy、Adapter）、算法与数据结构 15 题（复杂度、排序、搜索、图遍历、Trie、LRU 缓存），以及 SQL 和数据库 15 题（JOIN、规范化、索引、ACID 特性、分布式系统中的一致性）。这些问题立足实际场景，超出了单纯的语法考查。对年轻开发者来说，这份清单可以帮助他们在准备应聘资深岗位前，弄清自己还有哪些知识缺口。

## [The Prompt Engineering Playbook for Programmers](https://addyo.substack.com/p/the-prompt-engineering-playbook-for)

Google 的 Addy Osmani 总结了与 AI 编程助手协作时写好提示词的七条原则。提供足够的上下文（语言、框架、报错信息和预期行为）。说明具体目标。拆分大任务。给出输入和输出示例（few-shot prompting）。为 AI 指定代码审查者或安全专家等角色。通过多轮对话不断调整。让自己的代码保持整洁，命名清晰。作者建议，始终假设 AI 只知道你提供的项目情况。调试时，可以用这样的句式描述问题，“代码收到输入 Z 时本来应该做 X，实际却做了 Y。”文中的示例把报错、样本数据和预期结果一并放进提示词，AI 很快就找到了循环中的差一错误。

重构时，要说明具体目标，例如让代码更易读、运行更快、消除重复，或者保留原有错误消息，简单说一句“重构这段代码”给的信息太少。做新功能时，可以先给出总体提纲，再一步步实现，例如先搭好组件骨架，再加入状态，最后接入 API。常见错误包括提示词太宽泛、一次塞入过多要求，或没有交代成功标准。Osmani 建议把 AI 当成一个非常专注的初级开发者，给出清晰指导，耐心迭代，并利用它的解释能力，一边解决问题，一边学习。

## [Why Your AI Coding Assistant Keeps Doing It Wrong, and How To Fix It](https://blog.thepete.net/blog/2025/05/22/why-your-ai-coding-assistant-keeps-doing-it-wrong-and-how-to-fix-it/)

Pete Hodgson 认为，与其争论“AI 能不能写好代码”，更值得问的是 AI 擅长哪类任务、哪些任务应该避免交给它。AI 助手有一种奇特的能力，能写出资深工程师水平的实现，却像新手一样做设计决定。它也始终像一个“刚上班一小时”的团队成员，对代码库、团队约定或业务背景一无所知。为了评估任务，作者提出了一个双轴矩阵。一个轴是解法空间，从只有一种明显做法的狭窄任务（如移除一个功能开关），到有多种合理做法的宽泛任务（如支持上传多张图片）。另一个轴是所需上下文能否明确提供，还是要依赖团队心照不宣的知识。当解法空间小、上下文充分时，AI 表现最好，因为合理做法一多，它就很难选中符合团队规范的那一种。

由此可以从两方面改进。要缩小解法空间，可以给出具体做法，减少交给 AI 自行规划的内容，并把问题拆成更小的步骤。要补足上下文，可以把相关信息明确写进提示词，使用工具的记忆或规则功能，让 AI 搜索代码库、阅读文档，或通过 MCP 服务器连接到数据库 schema 或工单管理系统。总的来说，应按 AI 的长处来安排任务，而不是指望 AI 自己去适应。

## [Why AI Agents Need a New Protocol](https://glama.ai/blog/2025-06-06-mcp-vs-api)

Glama.ai 的这篇文章解释了为什么 AI 智能体在传统 HTTP API 之外还需要 Model Context Protocol（MCP）。核心论点是，HTTP API 是为了服务人类开发者和浏览器应用发展起来的，而不是为了 AI 智能体。MCP 直接在协议层统一接口，而 OpenAPI 只是把原本各不相同的 API 描述出来。作者认为，写得更好的文档无法解决接口本身不一致的问题。文章据此按作者的论证列出五项差异。第一，MCP 可以在运行时查询服务器具备哪些能力，无需依赖静态文档。第二，使用 API 时，模型要自己构造 HTTP 请求，容易编出不存在的路径或错误的参数，而在 MCP 中，模型只要选工具，底层代码会按确定的方式执行。第三，双向通信是 MCP 的核心特性。第四，每个工具对应一项完整的用户任务，省去了跨多个端点拼接流程的工作。第五，MCP 可以通过 stdio 作为本地进程运行，无需网络层。

作者也指出了标准化的长期好处，模型只需掌握一种统一的模式，就能省下学习成千上万种 API 变体的工作。结论不是用 MCP 取代 API，而是两者并行使用，为开发者保留 API，再增加一层专供 AI 智能体使用的 MCP 集成。

## [Understanding logical replication in Postgres](https://www.springtail.io/blog/postgres-logical-replication)

Springtail 首席技术官 Garth Goodson 解释了 PostgreSQL 的逻辑复制（logical replication）机制。它复制逻辑层面的变更，无需逐个复制物理数据块。基础是预写日志（Write-Ahead Log，WAL）。所有变更都会在写入数据文件之前先记到日志里，每条记录都有唯一的日志序列号（Log Sequence Number，LSN）。源端用发布（publication）指定要复制的表或 schema，目标端创建订阅（subscription）来接收这些发布。复制槽（replication slot）跟踪哪些 WAL 记录已发出并得到确认。只有早于副本所确认位置的 WAL 才能释放，这有助于避免数据丢失，但也需要监控磁盘用量。最后，逻辑解码（logical decoding）和输出插件将 WAL 中的变更转换为便于使用的格式。默认插件 pgoutput 发出两种消息，XLogData 携带实际变更，KeepAlive 用来维持连接。

这一技术可用于高可用、分担读查询负载、故障恢复，以及在不影响主库的情况下运行分析查询。它也有需要留意的限制。它不会自动复制 schema 变更、索引或序列等 DDL 操作，数据量大时比物理复制慢，配置和运维工作也更多。要复制 UPDATE 和 DELETE，表还必须有主键或合适的 replica identity（可用 REPLICA IDENTITY FULL 作为后备方案）。

## [One Man Armies](https://quarter--mile.com/One-Man-Armies)

Quarter Mile 上的这篇短文开头指出，不同人的生产力差距大得难以置信。许多人觉得，某件事没有一整个团队和 500 万美元就做不成，但有时一个投入又勤奋的人就能做到。为说明这点，作者列出了一些（几乎）由一人完成的项目。Eric Barone 用了 4.5 年制作 Stardew Valley，每周工作 70 小时。Markus Persson 用两年写出 Minecraft。John Resig 创建了 jQuery。Chris Sawyer 做出了 Rollercoaster Tycoon。Chris Hunt 为角色扮演游戏 Kenshi 花了 12 年。Linus Torvalds 发起了 Linux。Donald Knuth 撰写的《The Art of Computer Programming》至今仍未完成。清单还延伸到软件之外，包括 Ada Lovelace 的第一个计算机程序、Einstein 的广义相对论、Antoni Gaudí 投入 40 多年心血的圣家堂、Marie Tharp 绘制的第一幅科学的大西洋海底地图，以及由 Karlheinz Stockhausen 的七部歌剧组成、总长近 30 小时的《Light》。

作者留给读者自己总结，只提示了一点。如果广义相对论、一座完整的教堂、长达 29 小时的歌剧，以及价值数十亿美元的游戏都可能出自一人之手，那么你那些宏大、看似不切实际的想法，也许并没有太过大胆。如果你足够在意它们，就值得一试。

## [What's the relationship between developer seniority and code refactoring?](https://rdel.substack.com/p/rdel-96-whats-the-relationship-between)

Lizzie Matusov 在 RDEL（Research-Driven Engineering Leadership）通讯中，总结了一项关于开发者资历与代码重构活动关系的研究。研究团队分析了 GitHub 上 800 个开源 Java 项目，从 111,884 个 commit 中提取了 700,000 多次重构操作，用每位开发者的提交比例（Developer Commit Ratio）衡量资历，并用机器学习模型对重构动机分类。结果显示，贡献最多的 5% 的人平均进行了 11.14 次重构，其余人为 3.57 次。前者使用的重构技术也更多样。多数重构是为了实现功能和修复 bug，单纯为了提高代码质量的较少。这一动机并不随资历而变化。值得留意的是，资历最高的人反而比经验较少的人更少记录重构工作。

文章据此为工程团队的负责人提出三条建议。第一，通过结对编程和共用的设计原则，鼓励各个职级的人都参与重构。第二，在回顾会议和晋升标准中认可重构工作，让它被看见。第三，通过在 commit message 中提供简短提示，并制定适用于所有人的审查指南，让不同资历的开发者都按共同的规范记录重构。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

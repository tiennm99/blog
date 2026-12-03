---
title: "Newsletter #12"
date: 2025-04-20
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Distributed Systems", "Java", "Networking", "System Design"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #12。*

## [Fundamental Techniques for Software Architects](https://www.workingsoftware.dev/fundamental-techniques-for-software-architects/)

Patrick Roos 按项目阶段整理了软件架构师应该掌握的约 30 种基础方法。在制定战略时，可以用 Impact Mapping 和 Wardley Mapping 把工作与业务目标联系起来。在构思方案和形成团队共识时，可以用 Domain Storytelling、Event Storming、Ubiquitous Language、Context Mapping、Bounded Context Canvas，以及 arc42 Q42 和 Quality Storming 等质量模型。决策部分介绍了架构原则和架构决策记录（Architecture Decision Records，ADR）。技术管理部分包括 Tech Stack Canvas 和 Technology Radar，风险管理部分则包括 Risk Storming、Technical Debt Records 和 Threat Modeling。

最后一组方法着重于可视化与文档化（C4 Model、arc42、Documentation as Code），以及度量与改进（DORA Metrics、aim42、Residuality Theory）。每一项都有简短说明，并附上示例或可参考的演讲，所以这篇文章适合随手查阅。从理解业务到与相关方沟通，可以按眼前的问题选择合适的工具，无需把所有方法都用一遍。

## [The End of Programming as We Know It](https://www.oreilly.com/radar/the-end-of-programming-as-we-know-it/)

Tim O'Reilly 反驳了 AI 会让程序员失业的说法。他回顾历史，从物理电路接线、汇编语言和编译型语言，到操作系统、Web 和云计算。每次有新工具“终结”一种编程方式，程序员的数量反而会增加，因为软件成本降低后，需求也会增长。根据 James Bessen 对工业革命的研究，他认为，劳动者只有“在实践中学习”并获得新技能，才能获得最大的收益。掌握 AI 工具的年轻程序员完全有可能超越经验更丰富却不愿改变的人。

文章援引 Sam Schillace、Bret Taylor、Addy Osmani 等多位专家的观点，指出我们正在围绕 AI 发明一种新的编程模式。人仍然需要提供上下文、深入理解业务流程，并把原型推到生产环境，而 AI 智能体之间如何协作还处在很早的阶段。作者认为，随着 AI 使生产力成倍提高，可以用编程解决的问题范围和用户的期望都会扩大，所以这并不是编程行业的终结，而是它的又一次新生。

## [In defense of simple architectures](https://danluu.com/simple-architectures/)

Dan Luu 分享了自己在 Wave 的经验。这家公司估值 17 亿美元，约有 70 名工程师，使用一套很简单的架构，由一个基于 PostgreSQL 的 Python 单体应用运行。作者还举了 Stack Overflow 的例子，说明单体系统也能扩展到流量排在前 100 名的网站规模。Wave 选择了同步 Python，避开问题较多的异步框架，并把耗时较长的任务放进队列。他们也坦承有些决定并不理想，比如数据库事务边界划分得比较宽松，以及使用 RabbitMQ、Celery 和 SQLAlchemy。团队对 GraphQL 和 Kubernetes 则比较满意，有一些具体原因，例如需要在各个国家就地部署数据中心。

作者的主要观点是，如今的计算机足够快，多数应用即使面对很大流量，也能在简单的架构上良好运行。这样的架构成本更低，也更容易维护。让应用架构尽可能简单，可以把团队的“复杂度预算”留给真正能带来业务价值的地方，比如与电信运营商对接。作者也批评一些会议几乎只讲复杂的微服务架构，导致不少小公司照搬根本用不着的技术。

## [The trouble with "good enough"](https://newsletter.weskao.com/p/the-trouble-with-good-enough)

Wes Kao 以画家 Josef Albers 的一句话开头。50 个人同时听到“红色”这个词，脑海里就会浮现 50 种不同的红色。同样，每个人对“够好”（good enough）的理解也不一样。大家都知道，再投入精力只能换来越来越少的收益时，就该停手。问题是，很多人以为自己已经到达那个点，实际上还差得很远，甚至没意识到自己的标准偏低。

作者举了两个例子。一项功能是否“够好”，要看它能不能真正给客户带来价值，经理点头同意发布还不足以说明这一点。一封邮件要算合格，得看内容是否有说服力，光是点击发送还不够。要提高质量，可以挑影响最大的工作，再把质量往上提一点，无需每件事都花 30 个小时。文章最后给出了几个可以问自己的问题，帮助你发现自己在哪些地方太早宣布“够好”，以及哪里该提高标准。

## [Should managers still code?](https://theengineeringmanager.substack.com/p/should-managers-still-code)

James Stanier 回答了一位读者的问题，工程经理（engineering manager）在日常工作中还应该写代码吗？他认为，要区分“参与代码相关工作”和“写代码”。所有工程经理都应该了解系统是怎么搭建的，审查代码和设计文档，调试生产环境中的故障，和团队成员结对编程，并对整个团队的代码质量负责。至于要不要亲自负责主要实现，则要看具体情况，因为管理者常被会议打断，容易成为瓶颈。文章还把问题放到低利率时代过后的“组织扁平化”背景下，此时不少管理者面临证明自身技术能力的压力。

对于还想写代码的管理者，作者给出几种做法。可以划出不受打扰的时间做开发，结对编程，在本地运行待审查的分支以深入检查代码，在做原型或处理故障时更多地参与，也可以花时间试验新技术，再把所学分享给团队。

## [What is Saga Pattern in Distributed Systems?](https://newsletter.scalablethread.com/p/what-is-saga-pattern-in-distributed)

在微服务系统中，下单之类的请求可能经过库存、支付、配送等多个服务，各个服务又有独立的数据库，因此传统 ACID 事务不再适用。Saga 模式把一个大事务拆成一串较小的本地事务。如果某一步失败，系统会运行补偿事务（compensating transaction），对之前已经完成的步骤做业务层面的补偿。

文章比较了两种实现方式。编排（Orchestration）由中央协调器掌握整个处理流程，出错时更容易处理，也更容易监控，但容易造成紧耦合。协同（Choreography）让服务通过事件直接通信，无需中央协调器，不过错误处理逻辑会分散开来，变得更复杂。作者还总结了这个模式的优点，包括数据一致性、可扩展性和灵活性，以及它的缺点，包括复杂度较高、错误难处理和额外的性能开销。

## [What would happen if we didn't use TCP or UDP?](https://github.com/Hawzen/hdp)

作者想知道，如果自行设计一个传输层协议来发送数据包，避开 TCP、UDP 和 ICMP，会发生什么。他设计了 HDP 协议，用 Rust 编写通过原始套接字（raw socket）通信的客户端和服务端，再通过 macOS 的环回接口试着发送数据包，逐个尝试 IP 包的 Protocol 字段取值。多数情况都成功了，不过取值为 1、2 和 6 的数据包还未到达服务端就被操作系统拦住了，属于 IPSec 的 50 和 51 则被拒绝发送，而 256 超过了 8 位字段的范围。在 Linux 上重试，结果完全不同，可见各操作系统处理原始套接字的方式各不相同。

在互联网上试验时，结果更“古怪”。发往 Digital Ocean 服务器的数据包只有第一个通过了，之后的都没了踪影。作者认为，这家服务商可能不支持非标准 IP 协议，而 NAT 设备又依赖端口号。从 Mac 发往 AWS 服务器时，也只有一个数据包通过。不过，两台位置相近的 AWS 主机之间能跑通 HDP，延迟与 UDP 相差无几。2025 年 3 月 1 日的更新显示，使用 IPv6（不经过 NAT）也能成功。技术上，在某些环境里确实可行，但作者仍建议使用 TCP 或 UDP，这也解释了 QUIC 等新协议为什么选在 UDP 之上运行。

## [Scoped Values in Java 24 - Inside Java Newscast #86](https://www.youtube.com/watch?v=7tfUJLUbZiM)

Inside Java Newscast #86 介绍了在 Java 24 中第四次预览的 Scoped Values API。它通过把值绑定到指定的执行作用域，让方法之间可以安全、简洁而高效地共享不可变数据。视频把这种方式和 ThreadLocal 作了比较，并解释了由 StructuredTaskScope 创建的子线程如何继承绑定，从而避免使用全局变量，让代码更容易维护。

## [Java 24 - Better Language, Better APIs, Better Runtime](https://www.youtube.com/watch?v=2NTyzL-9Bfo)

视频汇总了 Java 22 到 24 在语言、API 和运行时（runtime）三方面的重要改进。其中包括未命名模式（unnamed patterns）、模块导入（module imports）和 Foreign Function & Memory API，以及许多其他优化，让 Java 对今天的开发者来说更强大、更易用，也更高效。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![30 Free APIs for Developers](https://substack-post-media.s3.amazonaws.com/public/images/f112df94-df52-4140-98ec-873e5b74d988_1280x1601.gif)
![The Generative AI Learning Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/c3bf4776-744b-4e87-85f8-6dddd6d85597_1280x1566.gif)
![HTTP/1 -> HTTP/2 -> HTTP/3](https://substack-post-media.s3.amazonaws.com/public/images/c1dbb32e-8d1b-4c13-ae48-fe485ad92191_1280x1601.gif)
![Structure of URL](https://substack-post-media.s3.amazonaws.com/public/images/d864f35c-537c-4571-8644-ce20d1a0caa5_1280x1427.gif)

## Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[8 Most Important Tips for Designing Fault-Tolerant System](https://www.youtube.com/watch?v=3Lis4w4_bBc)

## Bonus 3：来自 [Redis.io](https://redis.io/) 的一些有趣资料

[Cache and Message Broker for Microservices](https://redis.io/resources/cache-and-message-broker-for-microservices-solution-brief.pdf)

[Caching at Scale With Redis](https://redis.io/wp-content/uploads/2021/12/caching-at-scale-with-redis-updated-2021-12-04.pdf)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

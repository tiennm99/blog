---
title: "Newsletter #55"
date: 2025-09-14
tags: ["AI-Assisted", "Performance", "CPU", "Durable-Queues", "Cognitive-Load", "Claude Code", "Hiring"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #55。*

## [%CPU Utilization Is A Lie](https://www.brendanlong.com/cpu-utilization-is-a-lie.html)

Brendan Long 指出，操作系统报告的 CPU 利用率往往低估了 CPU 实际承担的工作量。他在一台配备 Ryzen 9 5900X 的机器上运行 stress-ng（CPU 为 12 核、24 线程，已开启 Precision Boost Overdrive），分别把负载从 1% 调到 100%，把 worker 数量从 1 调到 24，然后测量完成的操作数。结果显示，系统报告 50% 利用率时，通用 CPU 任务实际已达到最大处理能力的约 62%，64 位整数运算达到 65% 到 85%，矩阵运算达到 80% 到 100%。Nginx 测试中，每秒处理的请求数也达到机器上限的约 80%。

主要原因有两个，SMT（Hyperthreading）和升频机制。worker 数量超过 12 个物理核心后，多个线程必须共用同一核心的资源，性能就不会线性增长。同时，许多核心同时忙碌时，时钟频率会下降约 15%，因此 CPU 忙碌时间的比例并不等于实际吞吐量占最大吞吐量的比例。与其依靠 CPU 百分比来预测还能扩展多少，作者建议直接测量服务器在出现错误或不可接受的延迟之前能承担的最大工作量，再跟踪当前处理的实际工作量，比较这两个数字。这对系统运维和服务器容量规划都有参考价值。

## [We only hire the trendiest](https://danluu.com/programmer-moneyball/)

Dan Luu 分析了科技行业一种常见的招聘习惯。许多公司只找履历“赶时髦”的候选人，比如毕业于名校或曾就职于知名企业，实际能力却没受到同等重视。他举了 Mike 的例子。Mike 是一位有 11 年经验的工程师，被 Microsoft 裁员后，一家化名 TrendCo 的公司多次拒绝了他，理由有三个。技术经验不相关（实际上是因为他用 .NET），经历太杂，以及做过合同工。作者认为这些只是借口。TrendCo 的典型员工年轻、经验不多、毕业于顶尖学校，因此公司不自觉地寻找和自己相像的人。
结果是，这些公司不得不高薪争抢一小批候选人，或者接受错过优秀人才。Dan Luu 受到棒球界 Billy Beane 的 Moneyball 故事启发，认为应该寻找被市场低估、实际工作表现却很好的人。这个思路公开讨论已久，真正采用的人却很少。他提出的做法包括采用 Moneyball 式招聘，认真投入培训和指导，并改进工具与流程，让每个人无论履历如何，都能把工作做好。招人者和求职者都值得读这篇文章。

## [How I solved a distributed queue problem after 15 years](https://www.dbos.dev/blog/durable-queues)

曾负责 Reddit 基础设施的 Jeremy Edberg 讲述了一个困扰他多年的问题。Reddit 的大多数操作（例如点赞）在写入数据库前，都要经过一套基于 RabbitMQ 的分布式任务队列。系统运行良好，却有一个严重缺陷。如果处理进程取出任务后、还没来得及执行就崩溃了，数据会彻底丢失，点赞、评论或帖子也会随之消失。RabbitMQ 本身支持手动确认，可以重新投递尚未确认的消息。应用仍需要处理副作用和重复投递。

他在 DBOS 找到的办法是持久化队列（durable queue）。这种方法把任务队列和持久化工作流结合起来，可靠地协调多个并行任务。队列用持久化数据库（通常是 PostgreSQL）来中转消息和保存结果，省去了 Redis 一类的内存缓冲。系统把每个任务连同输入一并记录，子任务也作为父任务的子项保存。发生故障后，可以从最后一个已完成的步骤继续。这样还能限制并发任务数，遵守外部 API 的频率限制，并用 SQL 查询整个历史来做监控和调试。主要取舍在于性能。基于 Redis 的队列吞吐量更高，持久化队列则适合数量较少、规模较大且对业务重要的任务。

## [Cognitive load is what matters](https://minds.md/zakirullin/cognitive)

Artem Zakirullin 认为，在各种流行术语和“最佳实践”中，真正值得关注的是认知负荷（cognitive load），也就是开发者为了理解和使用代码而付出的思考量。一般人的工作记忆同一时间只能容纳约四个信息块，例如变量值、控制流或函数调用链。超过这个限度，代码就很难读懂。内在负荷来自问题本身的难度，无法降低。外在负荷源于表达和设计方式，可以显著减少。

外在负荷的例子包括嵌套的 if（可以用含义明确的中间变量或提前返回改善）、多层继承树、过多功能不多但接口复杂的浅模块，以及划分过细、变成“分布式单体”的微服务。滥用 DRY 会让不相关的代码相互依赖（“少量复制胜过少量依赖”），过分依赖框架的“魔法”或采用多层抽象架构，也会让追踪函数调用变得费劲。连 HTTP 状态码都需要读者自己对照含义，而“jwt_has_expired”这样的自描述字符串比 401 更清楚（它补充的是上下文，状态码的语义仍然有用）。作者建议优先采用深模块，在简单接口之后提供强大的功能，就像 Unix 的五个 I/O 函数一样。他最后强调，简单胜过精巧。好代码应该让新人只花几个小时，就能理解并作出有价值的贡献。

## [Claude Code Framework Wars](https://shmck.substack.com/p/claude-code-framework-wars)

Shawn 认为，开发者应围绕 Claude 建立有明确结构的工作框架，超越单纯的聊天用法。Claude 负责写代码，人则把精力转到项目管理、设计和软件架构等更有价值的工作上。高效不是来自含糊的指令，而是来自清楚的规则、流程和上下文。

作者归纳了设计 Claude Code 工作流程时要考虑的八个问题。任务需求存在哪里，可以选 Markdown 待办清单、结构化规格或工单系统。怎样用命令库、编码标准和检查 hook 引导模型。怎样协调各有分工的智能体。怎样用 worktree 或容器并行运行多个会话，避免冲突。怎样通过 MCP 把 Claude 接到数据库、测试运行器和外部系统。把 PM、架构师、实施者或 QA 等哪些角色交给 Claude。交付的代码应有多大，从小型 pull request 到整个应用骨架都可以。怎样通过文档长期保存上下文。文章也介绍了 Agent OS、Backlog.md、Claude-Flow、Symphony、Roo Commander 和 Claudable 等代表性的开源项目。作者认为，给 AI 清楚的工作结构，它的表现最好。这些框架都朝同一个方向发展，在那里 AI 不是魔法盒，而是一组需要你管理的队友。投入越多精力建立结构，得到的回报就越多。

## [The Last Programmers](https://www.xipu.li/posts/the-last-programmers)

Xipu Li 认为，我们正是最后一代亲手把想法变成代码的人。他于 5 月离开 Amazon Q Developer 团队，加入初创公司 Icon，因为他觉得 Amazon 行动缓慢、缺乏产品愿景，还把内部指标放在用户体验前面。在 Icon，他有一位同事几乎不碰代码。这位同事用自然语言写设计文档，让 Claude Code 在多个终端窗口里并行实现，自己把大部分时间花在审查结果上。团队里形成了两派。一派不断用 AI 工具做试验，想减少手工编写的代码。另一派是“守门人”，认为深入理解代码是必需的。后者仍能发现 AI 生成的错误，但世界变化的速度已超过了他们把关的能力。

作者把软件比作巧克力。生产流程标准化后，谁都能做，竞争就转向品牌、分销和客户心理。技术实现变成商品后，还有三件事保有价值。通过行为了解人的真实需求，无需依赖问卷。知道什么该做、什么不该做。把产品送到合适的人手里。初学者还是应该学编程，但别把它当成唯一的技能。真正重要的始终是理解人、做出他们想要的东西，并把它交到他们手上，其余只是实现细节。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![A Guide to Rate Limiting Strategies](https://substack-post-media.s3.amazonaws.com/public/images/c8da4839-d519-43a9-bffb-2c81a2c153f4_2250x2624.png)
![9 Docker Best Practices You Should Know](https://substack-post-media.s3.amazonaws.com/public/images/94510aef-adee-4c78-84cf-05dfe5f9d6c0_3000x3900.png)
![Where Do We Cache Data?](https://substack-post-media.s3.amazonaws.com/public/images/a5e59510-28d9-423e-bdc4-986d24e58f91_2808x4096.jpeg)

## Bonus：一些有趣的视频

[All New Java Language Features Since Java 21 #RoadTo25](https://www.youtube.com/watch?v=X0-TGhktFnE)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #58"
date: 2025-10-01
tags: ["AI-Assisted", "Event-Driven", "Distributed Systems", "Security", "LLM", "Claude Code", "Career Development"]
categories: ["Newsletter"]
---

*~~今天我试着用 [Claude Code Router](https://github.com/musistudio/claude-code-router) 接入 `openai/gpt-oss-120b` 模型（运行在 [NVIDIA NIM](https://build.nvidia.com/) 上），但不知道哪里出了错，最后一点输出都没有。所以我们还是用 `qwen3-coder` 模型吧，它运行在 [iFlow Platform](https://platform.iflow.cn/docs/api-mode) 上。~~ 欢迎阅读 Newsletter #58。*

## [How Software Engineers Make Productive Decisions (without slowing the team down)](https://strategizeyourcareer.com/p/how-software-engineers-make-productive-decisions)

许多开发团队之所以进度缓慢，只是因为把每个决定都当成不可逆的。作者 Fran Soto 建议区分两类决定。一类是可以轻松反悔的「双向门」决定，例如给 API 响应添加一个还没人用的字段、通过功能开关启停某项功能，或更换内部库。另一类是难以或无法撤销的「单向门」决定，例如数据迁移、修改数据模式、涉及安全的变更，或可能导致数据丢失且客户能感知到的变更。文章给出了三个问题，帮助快速判断属于哪一类。做错了会没人察觉、造成不便，还是酿成灾难？撤销有多难，例如告警已经就绪的情况下，能否在十分钟左右回滚？能否通过金丝雀发布、功能开关或分阶段部署来缩小影响范围？

对于可逆的决定，作者建议把调研时间控制在 30–60 分钟，然后动手，并做好几层保护措施：功能开关默认关闭，保持拉取请求小而集中，测试开关的两种状态，检查金丝雀发布的结果，配齐告警，并准备能在十分钟内完成的回滚方案。真正难以回头的决定才需要格外谨慎。文章的核心观点是，风险小且变更可逆时，做好保护就可以发布，既能保持速度，也不至于草率行事。

## [Why are Event-Driven Systems Hard?](https://newsletter.scalablethread.com/p/why-event-driven-systems-are-hard)

事件驱动架构让各个服务解耦，更容易扩展，同时也带来五大挑战。第一是事件格式管理。一个服务在未与其他服务协调的情况下添加或修改字段，下游服务就可能无法读取事件。解决办法是遵循向后兼容和向前兼容的规则，并使用模式注册表作为事件格式的「中央字典」。第二是可观测性。处理流程分散在多个独立服务中，调试时很难看到全貌。可以使用带关联 ID 的分布式追踪来解决这个问题：在第一个事件上附加一个标识，在后续每个处理环节传递它，就能还原一条请求经过的路径。

第三是故障处理。采用至少一次投递机制，可以避免基础设施故障时丢失消息。死信队列（DLQ）则保留在有限次数重试后仍处理失败的消息，避免陷入无限重试，并留待后续排查。第四，至少一次投递意味着服务在确认处理完成之前崩溃，就可能重复收到同一条消息。因此服务必须具备幂等性：记录已处理事件的 ID，跳过重复事件，并将这一步与业务更新协调好，避免两者之间留下空档，防止出现重复扣款之类的问题。最后是最终一致性。数据在服务之间异步传播，因此界面和业务逻辑都要容许各系统暂时处于不一致的状态。

## [Dev Culture Is Dying: The Curious Developer Is Gone](https://dayvster.com/blog/dev-culture-is-dying-the-curious-developer-is-gone/)

作者认为，编程文化正在发生令人担忧的变化。VLC、Linux、Git 和 Docker 等如今已成为基础的工具，源于开发者的好奇心和解决问题的愿望，与利润或名气无关。作者回忆起 2000 年代，那时程序员会为了学点新东西而通宵钻研技术，并不指望商业回报或他人的认可。如今，关注点转到了 MRR、ARR、DAU、MAU、SEO 排名和转化率等指标。许多人追逐新框架，更多是因为觉得自己必须显得跟得上潮流，真正的兴趣反倒在其次。来自外界的认可逐渐取代了内在动力。

文章还指出了一场身份认同危机：程序员用工具定义自己，成了「Next.js 开发者」或「Rust 开发者」，淡忘了自己解决的是什么问题。作者将消费软件转向订阅制，与创作者把产品的主导权交给企业或增长指标相提并论，并问道，他们还关心自己做的软件吗，还是只关心营收？文章最后呼吁大家重新做一些出于好奇心的项目，即使做出来也卖不掉。享受动手的乐趣，再把成果分享出去，给别人一些启发。

## [Tool Calls Are Expensive And Finite](https://www.reillywood.com/blog/tool-calls-are-expensive-and-finite/)

赋予 LLM 使用工具的能力，可以构建出功能强大的智能体。不过，Reilly Wood 提醒读者，一次工具调用的成本比源代码里的一次普通函数调用高出好几个数量级，调用次数也有实际限制。工具调用本质上还是文本生成。模型生成一段结构化的文本（JSON 格式），写明工具名称和参数。系统解析文本、执行真正的函数，再将结果作为一条新消息插入对话历史，模型随后继续推理。每次调用都需要消耗 token 来生成调用内容，结果也留在上下文窗口里，占用更多空间。

作者以通过 `get_user_info()` 工具处理 1,000 个用户 ID 为例。程序员只需写一个循环，智能体却要单独调用 1,000 次，很可能在处理完之前就耗尽上下文窗口。文章提出了三个方向：选择无需多次调用工具的问题来设计智能体，构建更灵活的工具来提高单次调用能完成的工作量，或在采取适当安全措施的前提下，允许智能体自行编写并运行代码。

## [Keeping Secrets Out of Logs](https://allan.reyes.sh/posts/keeping-secrets-out-of-logs/)

Allan Reyes 分析了密码、令牌等机密信息为什么总会进入日志。他强调，这个问题没有一颗能一举解决问题的「银弹」，需要结合多颗「铅弹」，也就是各有局限、彼此互补的措施。常见原因有六种：调试后忘了删除日志语句，记录了配置或 HTTP 响应等整个大对象，调整全局日志级别后暴露了原本隐藏的信息，URL 中嵌有机密信息，错误监控工具采集了局部变量，以及用户误把密码填进用户名输入框。

作者列出的措施包括将日志汇入同一条处理管道，对敏感数据做最小化、掩码、加密或哈希处理，用领域原语（domain primitive）把机密信息封装在专用类型中以防误记入日志，用一次性读取对象（read-once object）在首次读取后锁定值，让日志格式化器自动识别并遮蔽危险字符串，让单元测试遇到敏感数据时失败，在日志写入后用工具扫描机密信息，在存储前用 Vector 等工具预处理日志，通过静态分析进行污点检查，以及开展人员培训。整体策略包括打好基础、掌握数据流、保护数据汇聚点、构建多层防线，并为泄露后的应对和恢复做好准备。作者认为，这项工作几乎没有尽头，因为新系统总有可能绕过现有的保护措施。

## [Things I Believe](https://leerob.com/beliefs)

Lee Robinson 分享了影响他工作方式的一些信念。首先，快速发布比策略完美更重要。速度是一种超能力，小团队发布得更快，产品能得到用户认可也比单纯把代码推上去更重要。职业发展没有天花板。坚持胜过天赋，每天进步一点，长期下来就会积少成多。做事要主动，也要乐于助人。他重视追根究底，接受令人不舒服的事实，形成明确的观点并随时准备修正，同时听取不同视角。

在他看来，沟通本身就是工作。清晰的写作反映清晰的思考，每个人都该练习写作，领导者也要把模糊之处说清楚，避免彼此预期不一致。领导力无须靠头衔，影响力比职位重要。优秀的领导者既亲自做事，也给他人充分的自主权。只要有热情，也有清晰的边界，工作可以是一种爱好，无须追求那种传说中的「工作与生活平衡」。招聘时要严格，只录用那些让你想说「一定要招」的候选人，并优先考虑成长潜力。最后，始终相信他人出于善意，以同理心带领团队，客观接受批评，并记住，一个跑得起来的演示比一份冗长的备忘录更有说服力。

## [How Claude Code is Built](https://newsletter.pragmaticengineer.com/p/how-claude-code-is-built)

Claude Code 源于 Boris Cherny 在 2024 年 9 月做的一个原型。他通过 AppleScript 让 Claude 控制终端，起初只想知道正在播放的是哪首歌。发现模型能自行探索文件系统后，团队意识到它有很大的产品潜力。Anthropic 于 2024 年 11 月开始在内部使用，仅过了五天，就有一半工程师用上了它。公司曾考虑把它留作竞争优势，但最终选择公开发布，以推动 AI 安全研究。团队选择 TypeScript、使用 Ink 框架的 React、Yoga 布局系统和 Bun，因为这些都是 Claude 熟悉且擅长的技术（「on distribution」），所以约 90% 的 Claude Code 源代码由 Claude Code 自己编写。

从架构上看，Claude Code 在模型外围只套了一层薄薄的外壳，业务逻辑很少，直接运行在用户机器上，无须虚拟化。最复杂的部分是权限系统。工具在执行无法撤销的操作前会征求用户同意，支持单次或长期授权，并可在项目、用户和公司三个层级配置权限。团队制作原型的速度也很快，开发待办事项列表功能时，短短两天就尝试了约 20 个不同的原型。工程团队规模翻倍时，完成的拉取请求数量仍增长了 67%。团队快速扩张时，这个指标通常会下降。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![How Java Works](https://substack-post-media.s3.amazonaws.com/public/images/1e27232c-d4f1-4f4b-94fa-7318d39f6f3e_2360x2960.png)
![How Gitflow Branching Works?](https://substack-post-media.s3.amazonaws.com/public/images/9bef6181-7eed-45a9-9c7e-abd6864cc62b_2360x2960.png)
![The Life of a Redis Query](https://substack-post-media.s3.amazonaws.com/public/images/9ffab5bc-5857-4544-8e25-2dbf795e6f85_3000x3900.png)
![Cookies vs Sessions](https://substack-post-media.s3.amazonaws.com/public/images/1c2bd03d-66f2-4eb9-8293-7a1d49b9b9b6_2360x2920.png)
![Access Control Clearly Explained](https://substack-post-media.s3.amazonaws.com/public/images/26b55058-17ae-453f-8463-4d4e717e489b_2360x2920.png)
![How Git Reset Works?](https://substack-post-media.s3.amazonaws.com/public/images/00912640-ad5f-4ec7-aefa-e5eecf67dab0_3000x3900.png)
![Apache Kafka Explained (At the high level)](https://substack-post-media.s3.amazonaws.com/public/images/43b73739-a975-42af-999d-8676b1605ed2_3000x3900.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

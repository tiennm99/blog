---
title: "Newsletter #157"
date: 2026-12-25
tags: ["AI-Assisted", "AI Agents", "Software Engineering", "SaaS", "Testing", "Security", "SRE"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #157。*

## [AI handles incidents, engineers lose touch with their systems](https://www.sylvainkalache.com/blog/ai-handles-incidents-engineers-lose-touch-with-their-systems)

Rootly AI Labs 负责人、前 LinkedIn SRE 工程师 Sylvain Kalache 警示了 AI 故障响应工具普及带来的悖论。这些工具能自动检查告警、提出假设、查询监控数据、关联近期部署并自行修复故障。然而，把日常故障全部交给 AI 会让工程师失去培养系统运行与故障直觉的机会。基于 Lisanne Bainbridge 1983 年的论文 *The Ironies of Automation*，作者预测常规故障的平均恢复时间会下降，但 AI 束手无策的复杂故障处理时间将大幅飙升，因为人类已与系统脱节。

为弥补这一认知鸿沟，作者借鉴航空业的经验：尽管自动驾驶完成了大部分飞行，飞行员仍须每六个月在模拟器中训练一次。在软件行业，团队需要将故障模拟纳入值班准备流程，例如 Rootly Academy 与 Uptime Labs 合作的项目，让工程师在模拟宕机中担任故障指挥官，并在 Slack 上与由 LLM 扮演的相关方协作。作者强调，光听 AI 解释诊断过程远远不够，工程师必须在压力下亲自动手演练，才能保持应对重大故障的能力。

## [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)

Hatchery 的 Arjun Kumar 将 Richard Sutton 的 *The Bitter Lesson* 应用于 AI Agent 记忆问题。作者没有像 Mem0、Supermemory 或 Mastra 那样构建复杂的专用记忆系统来预先提取或压缩信息，而是测试了一种极简架构：在 SQLite 中保留不可变的事件日志，让 Agent 在查询时直接用 SQL 和 FTS5 检索。在 DolphinBench、LongMemEval V1、LongMemEval V2、BEAM 和 Continual Learning Bench 五大基准测试中，直接查询原始日志达到或超越了当前最优水平，且成本低数倍，例如在 DolphinBench 上以 4.73 美元取得 85.7%，而 Mem0 以 96.21 美元仅得 70.7%。

研究还表明，查询原始日志的能力随模型智能水平提升而增强，尤其是在历史记录扩展到 1000 万 token 时。值得注意的是，空闲时反思并整理 wiki 仅对中小型模型带来明显增益，而对 Opus 5.5 或 GPT-6.1 Terra 等最强模型几乎没有提升，因为它们直接从原始日志中重建上下文更准确。从信息论和主动推理视角出发，作者提出三层记忆架构：存放高频数据的 L0 热缓存、提供快速搜索线索的 L1 索引，以及作为完整真相来源的不可变 L2 事件日志。

## [Has evaluating engineering performance changed in 2026?](https://lethain.com/eval-eng-perf-2026/)

Will Larson 分享了 Imprint 技术管理团队关于 2026 年如何评估软件工程师绩效的讨论，同时回答了在 AI 接管大量传统工作后，初级工程师该如何培养独立技术判断力的问题。随着 AI 让执行速度飙升，且绩效评估本身也容易沦为 AI 生成的空洞套话，衡量优秀工程师的标准变得更加模糊。他的团队围绕三大支柱达成共识：对齐、判断力与规模化影响力。

在对齐方面，方向偏离的高速执行会伤害整个团队；初级工程师应主动拟定优先级清单并征求反馈，而不是被动发问。在判断力方面，作者建议通过三种方式练习：撰写 RFC 设计草稿以获取坦诚反馈、长期深耕某一领域以掌握现实边界情况，以及长期维护几个个人项目以从运维痛点中学习。最后，规模化并非加班加点，而是构建自动化机制或选择高杠杆问题，但初级工程师在夯实前两大支柱前切勿直接跳到这一步。

## [LLMs Won’t Kill SaaS. Or Developers](https://blog.luap.info/llms-wont-kill-saas-or-developers.html)

一家 SaaS 创业公司的 CTO Paul 反驳了 LLM 将淘汰 SaaS 软件和开发者的流行观点。他认为 LLM 只改变了人们使用软件的方式，并未改变企业为软件付费的原因。写代码从来不是核心价值：开发者的价值在于架构判断、理解上下文和承担责任，而 SaaS 的价值在于权限、安全、业务规则和审计日志等一致的结构。近期的裁员只是疫情期间过度招聘后的回调，美国软件岗位增长中仍有 71% 来自高级工程师职位。

在 SaaS 方面，对话界面可以取代传统屏幕，但无法取代后端处理层，因为企业不希望 LLM 每次请求都临时编造新流程。未来的方向是由软件供应商拥有并嵌入对话中的业务微件，就像 MCP Apps 或 ChatGPT 中的 Salesforce 应用一样。按席位计费仍会延续，因为企业付费购买的是每位用户的身份与权限。作者以 Duolingo 的用户增长作为佐证，并列出四项足以证伪自己的具体条件，但目前尚未出现任何迹象。

## [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)

Addy Osmani 指出，提升 AI 编程 Agent 能力最有效的方法是赋予它们自我验证工作成果的机制。有了自动化验证循环，Agent 就能通过失败信息自行发现并修复错误，无需人工介入，使开发者能够同时运行多个 Agent 而非逐一审查每次改动。面向 Agent 的优质检查应能通过单条命令运行、给出明确的通过或失败结果、提供有用的错误信息、保持确定性且不偶发抖动，并足够快以支持高频运行，应从类型检查、静态分析和构建开始。

文章剖析了各层测试的互补作用。单元测试运行快，但如果不提供明确输入输出，Agent 很容易让代码和测试同步写错。集成测试应尽量使用容器中的真实 PostgreSQL 等服务而非模拟，以捕获交互问题。端到端测试是 Agent 最难作弊的契约，前提是投入预置数据、稳定选择器和隔离环境以消除不稳定因素。针对复杂问题，作者介绍了基于属性的测试和用于并发系统的 TLA+ 形式化规约，并给出了用 Claude Code 搭建端到端测试套件并配合自动钩子保护测试文件的流程。

## [How to influence your coworker’s agents](https://sitong.dev/writing/how-to-influence-your-coworkers-agents)

作者 Sitong 提出了一个工程团队的现实难题：你可以通过提示词或人工审查轻松管教自己的 AI Agent，但当全员的 Agent 每天都向同一个代码库提交代码时，该如何引导同事的 Agent？作者认为，`AGENTS.md` 里的规则往往陷入两个极端：低效的微管理，或是让上下文膨胀并逐渐失效。与其靠提示词强行约束，更具扩展性的解法是让正确的选择成为 Agent 最容易做出的选择。

受 Lauren Tan 演讲启发，作者将代码库中的架构范式与 CI 中的静态分析结合起来。由于 AI Agent 倾向于照搬附近已有模式以快速完成任务，代码库需要充斥优质示例并彻底清除反例。同时，自定义静态分析规则运行迅速、结果确定，并在发现违规时直接指引推荐替代方案。作者以清理 TypeScript 测试中 24,000 处类型断言（且每月新增 3,000 处）的项目为例：团队先构建强类型 mock 库，用基线文件冻结历史违规，配置静态规则引导 Agent 使用新库，并在一周内清零了旧债。

## [FreshBooks Incident](https://status.freshbooks.com/incidents/dt5v35rvyq3f)

FreshBooks 状态页记录了 2026 年 12 月中旬一场持续数日的严重服务中断，恰逢小企业年底业务高峰期。故障最初被通报为紧急维护，导致核心服务大面积瘫痪，包括 FreshBooks 平台、自动费用导入、FreshBooks Payments、Android 与 iOS 移动应用、免费发票生成器、薪资系统、账单升级以及客户支持。突发断网让众多企业主在关键时期无法开具发票、收款或追踪现金流。

在初步调查更新后，FreshBooks 确认于 2026 年 12 月 17 日发现针对其系统的安全威胁。公司决定采取预防性措施主动隔离整个系统，导致 12 月 18 日和 19 日服务完全不可用，技术团队则全天候逐步验证恢复流程。周末期间，FreshBooks 恢复了核心服务正常运行，发布了客户常见问题页面，并表示根据截至通报时的核查结果，尚无迹象表明用户账户数据受到影响，不过调查仍在继续。

## [Google's Workspace MCP now lets AI agents kick people out of Chat spaces](https://maccus.fr/en/workspace-mcp-chat-tasks/)

Marc Winer 报道称，Google 于 2026 年 12 月 18 日更新了 Workspace MCP 服务器，允许 Claude Desktop、Google Antigravity 等第三方 AI Agent 代表用户在 Google Chat 和 Google Tasks 上执行多项写入操作。Google Chat 新增五项工具，包括创建会话、添加或移除成员、更改角色以及添加表情回应；Google Tasks 新增三项工具，包括创建、重命名清单和移动任务。所有新操作也同步加入 Workspace CLI，并标注读写属性。这些 MCP 服务器在标准层级每日提供 5,000 次免费请求，扩展层级则将于 2027 年 4 月起计费。

由于 Agent 如今可修改内部聊天空间的成员，Google 在 Workspace Studio 中新增两个管理页面，供用户查看审批记录并提前撤销原本 90 天后自动过期的“始终允许”权限。默认情况下，Chat 写入命令仅通过带交互确认弹窗的 `/mcp/v1` 端点执行，管理员也可关闭保存权限选项以强制每次确认。文章提醒了若干安全细节：在 Google 账号中断开应用不会清除 Studio 中保存的权限，反之在 Studio 中移除权限也不会吊销 OAuth 2.0 令牌，且确认弹窗仅在运行 Agent 的应用本身可信时才安全。

## [Meta launches Muse Network, letting users' personal AI agents work together](https://www.engadget.com/2353546/meta-launches-muse-network-letting-users-personal-ai-agents-work-together/)

Engadget 报道称，Meta 推出了 Muse Network，允许互相信任的用户的个人 AI Agent Muse 直接沟通并代主人协作完成任务。用户不必亲自来回发消息协调日程，Muse 可以代表家庭成员、好友群或工作团队处理核对时间表、调整接送孩子计划或修改出行安排等行政事务。获得授权后，这些 Agent 还能访问熟人共享的数据空间以交换更多必要信息。

此举延续了 Meta 年底对 Muse 生态的密集更新，此前已将 Muse 引入智能眼镜并利用用户兴趣个性化广告。然而，让两个 AI Agent 自主交换数据立刻引发了新的隐私与信息安全担忧。此前在 10 月，研究人员发现漏洞会泄露用户私密信息，Meta 不得不临时关闭 Muse 聊天分享功能。Meta 表示已发布技术文章解释底层的控制与保护机制；目前 Muse Network 已上线 Muse 应用，未来也将登陆 WhatsApp，但具体时间尚未公布。

## [Security Saves SaaS?](https://tomtunguz.com/security-saves-saas)

Tomasz Tunguz 分析了 AI 时代安全成本带来的深远经济影响，文章从 Satya Nadella 的提议切入：若 AI 实验室发布足以发掘新漏洞的强模型，应按零利润的算力成本向全行业提供网络安全防御模型。AI 安全开销正急剧飙升：Goldman Sachs 调研的一家大型金融机构一年内将 AI 安全预算扩大了 10 倍，占其 AI 总支出的 50%，主要用于 token 费用。2026 年公开市场上，安全厂商市值大增 4670 亿美元，应用软件板块却下跌 3920 亿美元。美国网络保险理赔激增，而 Principal Financial Group 遭遇疑似涉及 AI 的攻击，导致服务 8400 万客户的系统瘫痪长达 12 天。

作者认为，这种防御成本压力反而可能在 2027 年拯救打包式 SaaS。虽然低价算力短期利好 Microsoft 和安全创业公司，但更大的问题在企业买方一侧：对大多数中小企业而言，为大量定制内部应用自行维护安全太过昂贵。只有体量最大的企业才负担得起专职内部安全团队，其余多数企业将回归打包式 AI SaaS，因为供应商只需保护单一代码库，即可将成本分摊给数万家客户。

### Bonus

**图片：**
![Top AI Lab Model Families](https://substackcdn.com/image/fetch/$s_!9V7f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F23d067f7-c459-4425-9604-94c19b699991_1198x1536.jpeg)
![How Do Companies Ship Agents to Production?](https://substackcdn.com/image/fetch/$s_!TPIm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa212f67b-6f4c-48de-b63f-5b43a751df94_1270x1536.jpeg)

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

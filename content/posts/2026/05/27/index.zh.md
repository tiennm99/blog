---
title: "Newsletter #105"
date: 2026-05-27
tags: ["AI-Assisted", "Newsletter", "AI Agents", "AI Coding", "Software Architecture", "Programming Languages", "Systems Programming"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #105。*

## [Virtual Memory: A Deep Dive into Page Tables, TLBs, and Linux Internals](https://blog.codingconfessions.com/p/virtual-memory)

Abhinav Upadhyay 在 Confessions of a Code Addict 博客上写了一篇约 25,000 字的长文，从基本原理讲到 Linux x86-64 内核中虚拟内存（virtual memory）的实现细节。文章写成名为“Alloca”的进程与“Kernel”之间的对话。Alloca 每问一个问题，就引出一个新概念，读者由此自然地从“为什么需要虚拟内存”（隔离进程、保护内存，以及让进程感觉有充足的内存）读到其内部机制。每个进程在 48 位虚拟地址空间中拥有 128 TiB 的用户空间半区，分为 text、data、BSS、堆、映射区和栈。

文章的重点是地址转换过程。CR3 寄存器指向由 PGD、PUD、PMD 和 PTE 组成的四级页表，每一级使用地址中的 9 位，最后 12 位表示在 4 KB 页面中的偏移。每次访问都遍历四级页表开销太大，因此快表 TLB（Translation Lookaside Buffer）会缓存地址转换结果，TLB 命中率直接影响程序性能。接下来，作者讲到按需分页（第一次访问才分配物理页框，次缺页无需 I/O，主缺页则需要读盘），`fork()` 之后的写时复制（父子进程共享只读页框，发生写入时才复制），`mmap()` 如何通过页缓存映射文件，省去 `read()` 中多余的复制，以及 MMU 如何用页表位实施访问权限，其中包括用于落实 W^X 原则的 NX 位。

## [Orchestrating AI Code Review at scale](https://blog.cloudflare.com/ai-code-review/)

Cloudflare 分享了如何在整个工程组织的 CI 中引入 AI 代码审查，用 OpenCode 协调多个专门的智能体，避免把所有审查都交给一个大模型。每个合并请求最多由七个智能体从不同领域审查，例如安全、性能、代码质量、文档、发布管理和合规。另有一个协调智能体汇总结果、去重并作出最终决定。每个智能体的提示词都限定了范围，并明确列出“哪些情况不应发出告警”，以减少噪声。通过 `ReviewPlugin` 接口实现的插件架构把版本控制系统、AI 供应商和内部标准分开，避免依赖单一供应商。

为平衡成本与质量，系统按模型能力分层。顶尖模型（Claude Opus 4.7、GPT-5.4）只负责协调，标准模型（Claude Sonnet 4.6、GPT-5.3）承担主要审查工作，轻量模型处理文档等以文本为主的任务。合并请求按风险分为 trivial、lite 和 full，小改动无须运行全部七个智能体，涉及安全的敏感文件则始终接受完整审查。熔断器、时间限制和运行在 Cloudflare Workers 上的控制平面，提高了系统的容错能力。头 30 天，系统完成了 131,246 次审查，平均每次花费 1.19 美元，缓存命中率为 85.7%。

## [The 8 Levels of Agentic Engineering](https://www.bassimeledath.com/blog/levels-of-agentic-engineering)

Bassim Eledath 提出了一个八级框架，描述开发团队如何逐步提高用 AI 编程的成效。他的出发点是，“AI 的编程能力正在超过我们利用它的能力”。第 1 和第 2 级分别是自动补全和 Cursor 等以 AI 为核心的 IDE。第 3 级是上下文工程，优化送入模型的每个 token。第 4 级是复利工程（compounding engineering），通过规划、委派、评估和记录经验的循环，让下一次会话做得更好。第 5 级使用 MCP 和技能连接数据库、API 和 CI。第 6 级是运行框架工程（harness engineering），搭建带自动反馈循环的环境，让智能体能自行修正错误。第 7 级是异步运行的后台智能体。第 8 级是可以直接协作的自治智能体团队，无需中央协调。这一方向还处在早期，面临不少挑战。

作者强调了贯穿各级的几条经验。“多人协作”效应意味着，个人的生产率很大程度上取决于队友所处的级别。如果同事还在第 2 级手动审查 PR，处于第 7 级的开发者仍会被卡住。给智能体规定约束比列出指令清单更有效，因为智能体容易死守每个步骤，忽略没有说出来的要求。最后，让不同模型承担不同角色，整体结果会更好。为避免偏见，负责实现的模型应把审查留给另一个模型。

## [Hexagonal Architecture is Not a Layered Architecture: Topology, Safety, and When to Walk Away](https://dev.to/bing_yu/hexagonal-architecture-is-not-a-layered-architecture-topology-safety-and-when-to-walk-away-4dln)

文章指出，六边形架构与分层架构的根本差别在于依赖方向，与架构的复杂程度无关。分层架构的依赖沿 controller、service、repository 的顺序垂直传递。六边形架构的依赖则指向中心，适配器依赖端口，端口属于领域，业务逻辑无需知道由谁实现出站端口。Alistair Cockburn 于 2005 年提出的原始模型将端口分为入站和出站两类，允许根据交互目的设置多个端口。许多现代实现受整洁架构（Clean Architecture）影响，增加了内层的环。每多一环，就多出一层原始设计里没有的数据映射开销。

端口的归属也很重要。在作者选择的组织方式中，入站端口（Port In）属于应用层，出站端口（Port Out）属于领域层。弄清归属，有助于判断一个改动是业务需求发生了变化，还是只是换一种实现。适配器负责转换协议并验证格式，比如 JSON 语法或字段类型。领域负责验证业务约束等语义。如果换了底层技术，一条规则仍然成立，它就属于领域。作者也指出，部署隔离、输入验证和安全加固仍需要单独解决。对于只有 3 个 controller、5 个 service 和 2 张表的系统，六边形架构带来的间接调用是看得见的成本，换来的好处却很抽象。随着复杂度提升，好处才会增加。

## [Spec-Driven Development: How AI Coding Moves Beyond Vibe Coding](https://www.vitaliihonchar.com/insights/spec-driven-development)

Vitalii Honchar 将规范驱动开发（spec-driven development）介绍为“vibe coding”之后的下一步。开发者从一开始就写好详细的技术规范，让 AI 按规范自行实现，省去在每项小改动中不断引导的工夫。流程依次分为四步：与 AI 一起用 Markdown 编写需求规范，让 AI 根据规范生成实施计划，把计划拆成便于管理的小任务，最后让 AI 执行全部任务，人工介入很少。作者用 GitHub Spec Kit 按这套流程初始化项目。

与 vibe coding 相比，这种方法能让 AI 更贴合已定义的需求，从第一天起就有文档，开发者也能在 AI 实现时去做别的事。实际例子是 AgentD，一项在本地调度并运行 AI 智能体的服务。作者没有亲自写代码，花了约五小时就完成了，而手工开发需要几周。他认为，软件工程师应把重点转向架构思考、需求定义和质量验证，而不是与 AI 比拼编码速度。

## [Go vs Java: The Minimalist vs The Enterprise Veteran](https://dev.to/adamthedeveloper/go-vs-java-the-minimalist-vs-the-enterprise-veteran-1gg3)

文章比较了两门设计理念相反的语言。Go 走极简路线，没有类和继承，直到 2022 年才加入泛型。Java 则提供泛型、继承、接口和注解等丰富的工具。作者认为，Go 的简洁让新人第一天就能读懂代码。性能方面，Go 编译成原生二进制文件，启动时间以毫秒计，很适合在容器中运行的工作负载。Java 跑在 JVM 上，启动较慢，但服务运行一段时间后，JIT 会逐步优化代码。

并发方面的差距已显著缩小。Go 的 goroutine 和 channel 本来就很轻量、简洁，而 Java 21 的虚拟线程也采用 M:N 调度，沿用熟悉的线程 API，尽管机制和限制仍与 goroutine 不同。生态方面，Java 有数百万个成熟的库，Spring 占据主导地位。Go 更重质量，标准库足以应付大部分任务。Go 适合做基础设施、CLI、微服务和云原生应用，Java 适合复杂的企业系统。作者的结论是，没有哪门语言绝对占优，选择取决于项目要求和团队能力。

## [The ultimate guide to /goal](https://x.com/Saboo_Shubham_/status/2054988166541770782)

Shubham Saboo 认为，`/goal` 正从一项功能发展为编程智能体的基础构件（primitive），就像 HTTP 或 JSON。用常规提示词时，每一轮都由你引导：阅读回复、作出判断，再让智能体继续下一步。`/goal` 把顺序反过来。你描述“完成”是什么样子，发送一次，智能体就自行工作，直到达到目标。例如，“按 SPEC.md 构建应用，完成意味着测试通过、构建通过、README 准确、git status 干净”。工作方式由逐步下指令，变成了交付一个明确目标。值得注意的是，OpenAI Codex CLI、Claude Code 和编排工具 Hermes Agent 这三个不同阵营都采用了相同的命令格式，从而可以结合使用。

作者描述了三个不随工具变化而改变的角色。编排者负责协调、选择执行者、管理看板并做最后验证（Hermes）。构建者接收规范并生成代码（Codex 的长处）。审查者在看起来正确的代码中找出问题（Claude Code 的长处）。核心规则是独立验证。Hermes 会自行运行 `npm test` 和 `npm run build` 验证 Codex 的报告，正是这一步把 `/goal` 从承诺变成了可验证的约定。多个目标可以并行运行，但每个文件应只让一个智能体写入，以免冲突。

## [The AI-Native Developer](https://newsletter.getdx.com/p/the-ai-native-developer)

Brian Houck 介绍了一项关于 AI 如何重塑开发者角色的研究，依据是对 1,300 多名开发者的问卷调查，以及对 22 名从业者的访谈。工作被分为三类。编写代码、调试和测试等核心任务在各方面的评分都很高，是 AI 最大的机会。开发者希望 AI 在跨组件调试和环境配置方面提供更深入的帮助，但现有工具还达不到要求。与利益相关者沟通等人际工作则处于“低优先级”区域，开发者希望保留自己的表达和最终责任。

研究划分了四个 AI 熟练阶段。怀疑者（Skeptic）只在竞争压力下才开始采用 AI。探索者（Explorer）通过一次次小成功积累信心。协作者（Collaborator）会在流程更早的阶段引入 AI。策略家（Strategist）并行协调多个智能体，从写代码的人变成“意图的架构师”。此外，还有三个尚未解决的矛盾：学习悖论（是真的在提高技术，还是只会写更好的提示词）、初级开发者技能退化的风险，以及验证标准跟不上速度时出现的责任空白。作者描绘了三种可能的未来：以 AI 的速度保持工程技艺，专注于协调和判断，或沦为“文书式程序员”（Clerical Coder），只给代码盖章批准，却没有真正看懂。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

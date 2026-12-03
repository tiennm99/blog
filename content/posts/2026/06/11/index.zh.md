---
title: "Newsletter #111"
date: 2026-06-11
tags: ["AI-Assisted", "Newsletter", "Rust", "PostgreSQL", "LLMs", "AI Agents", "Infrastructure"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #111。*

## [Learnings from 100K Lines of Rust with AI](https://zfhuang99.github.io/rust/claude%20code/codex/contracts/spec-driven%20development/2025/12/01/rust-with-ai.html)

Cheng Huang 回顾了如何借助 Claude Code、Codex CLI 和 Copilot 等 AI 智能体，用 Rust 对 Azure 的 Replicated State Library（RSL）进行现代化改造。RSL 是一个多 Paxos（multi-Paxos）共识引擎。项目最终达到约 13 万行代码，包含 1,300 多个测试。为了让 AI 正确实现这样复杂的分布式系统，作者采用了“代码契约”（code contracts）。AI 自行为关键函数编写前置条件、后置条件和不变量，在测试时将它们用作 `assert`，也据此生成有针对性的测试和基于属性的测试。借助这些契约，一个违反 Paxos 安全性的隐蔽缺陷在上线前就被找了出来。

第二项技术是轻量的规范驱动开发。作者用 spec-kit 的 `/specify` 命令生成带验收标准的用户故事，再用 `/clarify` 让 AI 自行检视，省去维护一套僵化的需求和设计文档。每个用户故事大小适中，可以作为一项工作交给智能体。第三项技术是性能优化。在约三周内，AI 添加了延迟测量、运行基准测试、分析瓶颈，并提出减少内存分配、使用零拷贝和降低锁争用等改进。吞吐量从每秒约 23,000 次操作提升到 300,000 次，Rust 仍然保证内存安全。作者最后希望，AI 不久就能独立完成整个用户故事、自动化执行契约流程，并在更大的代码库里自行优化性能。架构仍需要人来监督。

## [Always Be Blaming](https://matklad.github.io/2026/05/18/always-be-blaming.html)

matklad 提出，可以从不同“维度”阅读和理解代码。二维阅读是先设想一种解法，再与实际代码对照，找出不寻常之处。三维阅读是追踪代码随时间变化的过程，因为大多数实际代码都有马尔可夫性质：今天的样子既取决于要解决的问题，也取决于昨天的样子。第四个维度也是最高目标，是还原原作者的理由和思路，把“心智理论”（theory of mind）应用于代码阅读。

为此，作者把 Git 历史视为首要的调查工具。在 GitHub 上，按 `y` 将链接固定到某个提交，打开 blame 视图，反复选择“blame prior to change”，并在新标签页打开相关提交，查看那个时间点的周边文件。本地工作时，他使用自定义快捷键：`,b l` 检出引入当前行的提交，`,b p` 回到父提交，`,b u` 回到之前的调查位置，`,b w` 复制 GitHub 链接。这样“原地做 blame”，LSP、测试命令和 `rg` 等搜索工具仍能正常使用。文章也指出，代码审查意见是很宝贵的信息，却被锁在外部服务的数据库里，留不到 Git 仓库中。

## [Scaling PostgreSQL to power 800 million ChatGPT users](https://openai.com/index/scaling-postgresql/)

Bohan Zhang 分享了 OpenAI 如何扩展 PostgreSQL，为约 8 亿用户提供 ChatGPT 和 API 服务。短短一年，PostgreSQL 的负载就增长到原来的 10 倍以上，但系统仍用 Azure 上的一个主库接收全部写入，并在多个区域分布近 50 个只读副本。最大的弱点是写入量。PostgreSQL 的 MVCC 机制每次更新都会复制整行，造成写放大和读放大，也使表和索引膨胀。因此，OpenAI 尽量减轻主库负担，把写入密集、容易产生碎片的工作负载转移到 Azure Cosmos DB，停止向现有 PostgreSQL 集群添加新表，也暂缓分片，因为那需要修改数百个端点。

大多数过载事故都沿着同一条路径发展。上游问题先导致延迟上升，例如大量缓存未命中、开销高的连接查询，或新功能上线时的集中写入。随后请求超时，重试又进一步放大负载，形成恶性循环。为了打断这个过程，OpenAI 优化查询，用 PgBouncer 池化连接，采用缓存锁来防止缓存未命中风暴，按优先级隔离工作负载，在多层实施限流，规定数据模式变更最多运行 5 秒，并对数据回填加以控制。他们也在与 Azure 一起试验级联复制，增加副本数，同时避免给主库增加发送 WAL 的工作。最终，PostgreSQL 每秒能处理数百万次查询，客户端 p99 延迟保持在几十毫秒，可用性达到五个 9。

## [Scaling Managed Agents: Decoupling the brain from the hands](https://www.anthropic.com/engineering/managed-agents)

Anthropic 解释了 Claude Managed Agents 背后的架构。这是由 Anthropic 托管的长期运行 AI 智能体服务。设计的出发点是，运行框架（harness）往往包含对模型能力局限的假设，而模型变强后，这些假设很快就会过时。原本可以把模型、运行框架、沙箱和会话都放进同一个容器。Anthropic 改用接口稳定的三个组件，类似操作系统对硬件做虚拟化。会话是只追加的事件日志，运行框架是协调 Claude 和工具调用的循环，沙箱则是执行代码的环境。组件之间通过 `execute()`、`emitEvent()`、`getSession()` 和 `getEvents()` 等函数交互。

这种拆分把容器从需要人工照看的“宠物”变成可替换资源。沙箱出故障时，只会导致一次工具调用失败，沙箱可以重新创建。运行框架无状态，重启后可以从事件日志恢复工作。一个运行框架能使用多个沙箱，也能连入客户的 VPC，无须进行网络对等连接。安全方面，运行不可信代码的沙箱中始终没有凭据。令牌在初始化时就绑定到资源，或者保存在凭据库中，通过代理使用，因此更难被提示注入窃取。推理可以立即开始，无须等待容器创建，延迟也明显改善。首个 token 的等待时间在 p50 降低约 60%，在 p95 降低超过 90%。

### Bonus

**图片：**
![How does Claude Code keep long sessions from running out of context?](https://substackcdn.com/image/fetch/$s_!fap_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc111a2c6-71bd-45a7-8938-e8bb4f772cbc_1378x1390.png)
![How does a request actually travel through Claude Code?](https://substackcdn.com/image/fetch/$s_!VfjL!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F38f19060-e838-440a-971d-bdc1f2d3a167_1280x1546.jpeg)
![Forward Proxy, Reverse Proxy, and API Gateway Explained](https://substackcdn.com/image/fetch/$s_!cqW0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e0de719-d0ac-497e-8f9c-b9c841422db8_2484x3002.png)
![RAGs vs Agents](https://substackcdn.com/image/fetch/$s_!eLEi!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F52ccd4c2-dc53-4b9a-95b9-d87d6c353f88_2484x3002.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

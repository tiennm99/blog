---
title: "Newsletter #110"
date: 2026-06-07
tags: ["AI-Assisted", "Newsletter", "LLMs", "Go", "System Design", "Infrastructure", "Engineering Culture"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #110。*

## [go podcast() | 086: Just use postgres, man](https://share.transistor.fm/s/5159e8a9)

这期播客里，Dominic St-Pierre 和 Morten Vistisen 围绕一个熟悉的问题展开讨论：遥测数据应该放在 ClickHouse，还是继续用 PostgreSQL？Morten 想试试 ClickHouse，Dominic 的选择更务实。数据量低于约 1,000 万行时，PostgreSQL 的性能差不了多少，而规模很少一夜之间暴涨，真有需要时再迁移也来得及。Morten 还说，他不得不重写 DeployQuad 的一个组件，因为早期原型中 LLM 生成的代码没有按预期运行。这让他更看重是否真正理解自己产出的代码。

Dominic 介绍了 StaticBackend v1.7.0。它支持多个用户账号，并扩展了基于 Goja（用 Go 编写的 JavaScript 运行时）的服务端函数。他也抱怨，发布时要更新多个 NPM 包，很费工夫。相比之下，Go 打个标签推上去就够了。节目最后，两人都对过度依赖 AI 生成代码表示怀疑：它会打断编程时深度专注的状态，让技能退化，净收益也未必存在。他们相信编程技能仍然有价值。

## [That one time I used Go panics for flow control](https://noncrab.net/posts/panic-as-flow-control/)

作者讲了一个用 Go 编写的内存数据存储服务过载的案例。查询量一旦超出处理能力，原本 1～2 秒完成的查询就拖到将近一分钟，上游服务又自动重试，使负载进一步堆积。问题在于 Go 标准库里的排序函数不接收 `context`，也不返回错误。即使调用方已经超时并放弃，系统还是继续消耗 CPU 给结果排序。这种设计平时很合理，因为排序通常发生在批处理任务中，或者数据量很小，耗时可忽略不计。

团队没有重写整套排序逻辑，而是用 `panic` 和 `recover` 发出提前退出的信号。比较函数先检查 `context` 是否已取消，取消时就用一个专用的标记值调用 `panic`。在排序外层用 `defer` 注册的函数会捕获这个 `panic`，把它转成普通错误；其他 `panic` 继续向外抛出，以免掩盖真正的错误。系统因此可以跳过无用的排序。作者自己也承认，这是「用一个难看的办法解决一个难看的问题」，只适合严格控制的小范围。

## [The last six months in LLMs in five minutes](https://simonwillison.net/2026/May/19/5-minute-llms/)

这是 Simon Willison 在 PyCon US 2026 所做闪电演讲的注释版，回顾了 2025 年 11 月至 2026 年 5 月的大语言模型（LLM）进展。最显著的趋势是，编程智能体跨过了一道质量门槛。OpenAI 和 Anthropic 在整个 2025 年都采用了基于可验证奖励的强化学习，智能体从「多数时候能用」进步到「几乎总能用」，如今已成日常工具。仅在 11 月，「最佳模型」的头衔就在 Anthropic、OpenAI 和 Google 之间换手五次。作者仍然用一个趣味测试比较它们：画一张鹈鹕骑自行车的 SVG 图。

第二个趋势是能在本地运行的开放权重模型远超预期，比如 Google 的 Gemma 4 系列、中国的 GLM-5.1，以及体积只有约 21 GB、普通笔记本也能跑的 Qwen3.6-35B-A3B。文章还提到个人 AI 助手项目 OpenClaw。它火到「Claws」成了这类智能体的通称，而人们为了在家运行它们，甚至买空了 Mac mini。

## [Prompts are technical debt too](https://www.seangoedecke.com/prompts-are-technical-debt-too/)

Sean Goedecke 认为，提示词也是技术债，包括 `AGENTS.md` 或 `CLAUDE.md` 里的提示，甚至比源码更糟。代码不改，行为通常也不会变，出了问题往往有明确的错误信息。提示词却可能在每次模型升级时悄悄退化。为旧模型精心调好的提示，换到新模型上可能没用甚至适得其反，却没人察觉。按作者的经验，围绕旧模型打磨了大量提示的智能体框架，几乎总会输给使用新模型的精简框架。

因此作者提出几条具体建议：优先使用 Claude Code、Cursor 或 Copilot 等常见编程工具的默认配置，让工具团队替你持续优化提示；MCP 服务器和技能只在确有需要时才加；如果必须写 `AGENTS.md`，只记录关于项目的关键事实，别试图控制模型的行为，也别把未经审阅的模型产出放进去。最后，定期删掉一部分自定义提示，减轻维护负担。

## [We see something that works, and then we understand it](https://lemire.me/blog/2025/12/04/we-see-something-that-works-and-then-we-understand-it/)

Daniel Lemire 反驳了「线性创新理论」，也就是先有理解、才有进步的观念。他借用 Kevin Kelly 的「thinkism」，指那种以为想得够久就能解决一切问题的错觉。在按既定规则运行的学校和行政机构里，这种思维很常见：学生先学概念，然后做只需要用到刚学概念的题。但现实往往是反过来的。比如摆钟在 1656 年就已经能运行，比 Newton 和 Hooke 建立解释其原理的力与运动理论还早。

作者认为，研究与开发总是在人们尚未完全理解问题时展开。在实际工程中要不断试验和观察，所以人工作一年学到的东西，往往比整个大学阶段还多。文章得出两点：想取得突破，应优先动手试验，而不是抽象思考；也别指望 AI 凭知识解决所有复杂问题，因为现实比我们已知的一切都更复杂。

## [How Vercel Cut Build Wait Times From 90 Seconds To 5](https://blog.bytebytego.com/p/how-vercel-cut-build-wait-times-from)

文章分析了 Vercel 如何用名为 Hive 的内部平台，把等待分配构建环境的时间从 90 秒降到 5 秒，提速 18 倍。难点是它需要在同一套硬件上运行几千家客户的不可信代码，每段代码都得视为可能有恶意。普通容器共享 Linux 内核，一个内核漏洞就可能影响其他客户，隔离强度不够。因此 Vercel 没有用 Kubernetes，而是基于 AWS 的轻量虚拟化技术 Firecracker 搭建 Hive。每次构建都在一个名为「cell」的微型虚拟机中运行，有独立的内核，约 125 毫秒即可启动。系统由各地区的集群组成，每台物理机（「box」）运行多个 cell，另有控制平面统一调度。

速度来自三项叠加的优化。缓存容器镜像并为磁盘创建快照，将冷启动由约 50 秒缩短到 5 秒。预先启动一组等待任务的 cell，使大部分构建几乎不用等。Firecracker 的毫秒级启动，又让维持这组待命 cell 成为可能。维持待命资源有成本，而且出于安全原因，每个 cell 只能构建一次，随后就销毁。自主掌控基础设施也让 Vercel 有机会为产品开发更多功能。


## [The Anatomy of an AI-Native Org](https://ajeygore.in/content/the-anatomy-of-an-ai-native-org)

Ajey Gore 认为，AI 正通过移除「翻译层」重塑组织。三十年来，企业大致按三层运作：领导层决定「为什么做」，产品团队决定「做什么」，工程师把这些决定变成代码，也就是「怎么做」。这套模式里的大部分工作，是在已定义清楚的输入和输出之间转换。作者认为，AI 瞄准的是这种转换工作本身，例如把需求变成代码、把规格变成界面组件。它不会特意取代某个职位，而会让这类工作便宜许多，两端的战略工作则依旧很难。

AI 原生（AI-Native）组织因此会有新的形态：「为什么做」这一层保持精简；「做什么」这一层变大，因为要给 AI 指方向，判断力和审美更重要；「怎么做」这一层大幅收缩，但任务更难，重点是架构、安全，以及让 AI 结果可信的机制。日常转换工作则由 AI 智能体在人类监督下承担。管理者不能只协调，还要亲自贡献成果。工程师也该多花力气定义问题，少在写代码这一步与 AI 竞争。

## [How to Stay Resilient in a Difficult Job](https://andiroberts.com/executive-coaching/how-to-stay-resilient-in-a-difficult-job)

作者提出七种有科学依据的做法，帮助人们在遇到管理不善、不规律的轮班或长期压力等困难工作环境时保持心理韧性。这里说的韧性是保存精力，尽量客观看待情况，并对自己还能掌控的部分保持主动，从而把工作做好、保护健康，也为今后的选择留出余地。强迫自己积极，或假装工作有趣，都无助于此。

这些做法包括：当天一开始就做好心理准备，上班前通过光照、喝水和活动调整状态；把注意力放在自己能掌控的事上，即使周围做事松散，也维持自己的工作标准；给情绪设界限，别把压力带回家；找至少一位信赖的同事聊聊；持续迈出小步，逐渐走向一份更好的工作。

## [What's Easy Now? What's Hard Now?](https://brooker.co.za/blog/2026/05/18/whats-easy-whats-hard.html)

Marc Brooker 提出「反馈循环假说」：长远来看，有明确、可测量反馈的任务，对 AI 编程智能体而言会比较容易；缺乏有效反馈的任务依然难做。反馈将是决定智能体能力的关键因素。他先举了电子工程的例子，说明反馈可以有多强大：即使是简单、甚至有缺陷的元件，也能在反馈机制下产生出色的结果。

借此，他颠倒了「做网页容易、写系统软件难」的惯常看法。RocksDB 这样的数据库存储引擎有相对简单的规格，包括编程接口、安全性和活性等性质，可以自动验证。网页开发反而缺少类似的自动反馈，要依赖缓慢且不一致的人工评价。眼下的实践也能看到，基准测试做得好，智能体就能有效优化性能；遇到带有主观判断的架构决策，它们就容易卡住。Rust 等语言则能靠清晰的错误信息引导智能体写出正确代码。规格语言、编译期检查工具、测试框架因此会越来越重要。

## [Making User-Sequence Data More Cost-Efficient, Faster, and Easier to Use](https://medium.com/pinterest-engineering/making-user-sequence-data-more-cost-efficient-faster-and-easier-to-use-2a56a928cae1)

Pinterest 工程团队分享了重做用户行为序列数据平台的过程。所谓用户行为序列，是一个用户近期事件的有序列表，另带嵌入向量、设备上下文或国家等信号。这些数据支撑主页信息流、相关 Pin 和搜索结果的排序、检索、推荐模型，同时用于训练、离线分析和实时推理。数据既要新鲜又要完整，训练和线上服务时要一致，模式还得稳定，因此它往往是数据基础设施里最昂贵、最脆弱的部分之一。

新设计的核心原则是「定义一次，多处运行」。每种信号只定义一次，就能同时用于实时索引、批处理回填历史数据和在线服务，因为流式和批式处理共用一套执行引擎。这避免了训练数据和线上服务数据逐渐偏离。再结合能兼顾时效与完整性的 Lambda 架构、列式存储和按时间分区，Pinterest 大幅降低了存储和网络带宽成本。如今新增事件或信号类型，大多只需改配置。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

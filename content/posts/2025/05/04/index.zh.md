---
title: "Newsletter #17"
date: 2025-05-04
tags: [ "AI-Assisted", "Microservices", "Software Architecture", "Domain-Driven Design", "Vibe Coding", "JVM", "Career" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #17。*

## [To fork or not to fork?](https://www.augmentcode.com/blog/to-fork-or-not-to-fork)

Augment Code 首席执行官、前 Pure Storage 首席执行官 Scott Dietzen 讨论了 AI 编程助手面临的一项重要架构决策。是以插件形式在标准 IDE 里运行，还是直接 fork VS Code？GitHub Copilot 和 Augment 选择了前者，在 VS Code、JetBrains 或 Vim 中以插件形式运行。Cursor 和 Windsurf（Codeium 旗下）选择了后者，直接修改 VS Code 的源代码，把 AI 集成得更深入。

作者认为，fork 能带来短期优势，但用户要付出代价。他们得离开熟悉的 IDE，对 JetBrains 用户尤其不利。他们也不再得到微软支持，Python、C++、Docker 和 Jupyter 等官方插件可能出问题，还会失去访问 VS Code 扩展市场的权限。新功能也得等 fork 的维护方移植过来。出于对客户长期利益的考虑，Augment 选择了插件路线，专注于支持代码量大、结构复杂的项目，这也是它擅长的领域。作者还说，用户试用 Augment 时，Cursor 是他们选择次数第三多的 IDE，说明两款产品可以互补。

## [Why I'm No Longer Talking to Architects About Microservices](https://blog.container-solutions.com/why-im-no-longer-talking-to-architects-about-microservices)

Ian Miell 解释了自己为什么不再想和软件架构师谈微服务。第一个问题是，大家对微服务的定义没有共识。有人用代码行数衡量，有人把它和团队结构联系起来，还有人认为它就是通过容器部署的方式。和 DevOps、Agile 一样，这个术语因为被用得太多，逐渐失去了原本的含义。

第二个问题是，讨论往往很抽象，脱离业务目标。关于可扩展性、灵活性或降低认知负担的承诺，很少得到验证。第三个问题是，微服务只有在组织也随之改变时才能发挥作用。这需要跨职能团队、分散的决策权和成熟的 DevOps 文化，而调整组织结构比改架构难得多。就连 Sam Newman 也建议，大多数组织如果没有充分理由，就别采用微服务。作者建议从具体问题入手，例如缩短开发周期、提高可靠性或消除瓶颈，再判断微服务能否解决问题。

## [Not all AI-assisted programming is vibe coding (but vibe coding rocks)](https://simonwillison.net/2025/Mar/19/vibe-coding/)

Simon Willison 认为，Andrej Karpathy 于 2025 年 2 月提出的“vibe coding”一词，正被误用来指代所有 AI 辅助编程。按最初的定义，vibe coding 是“忘掉代码的存在”，直接接受大型语言模型（LLM）生成的所有改动，完全不回头检查。负责任地使用 AI 辅助编程，仍然需要审查和测试代码，并弄清实现的每个细节。作者的黄金法则是，如果无法向别人准确解释一段代码是做什么的，就别把它放进代码库。

即便如此，Simon 依然支持 vibe coding。它降低了新手的门槛，让他们能亲手做出有用的工具，也能逐渐对 LLM 的能力和局限形成直觉。重要的是，只将它用于风险低、用完可以丢弃的项目，最好在 Claude Artifacts 这样的隔离环境（sandbox）中运行，避开涉及安全、隐私或财务支出的场景。他也希望有更多安全的工具，让新手可以放心试验，避免造成损害。

## [Career advice in 2025.](https://lethain.com/career-advice-2025)

Will Larson 回顾了 2025 年的科技就业市场，指出四个显著变化。第一，2010 到 2020 年间，靠擅长招聘和激励团队获得晋升的管理者，如今需要满足新的要求。他们得深入细节、加快进度，并领导向 AI 的转型。第二，基础模型的兴起让许多以往的做法不再奏效。产品应支持逐步验证，让人核查关键数据（human-in-the-loop），并做好两手准备，应对模型突飞猛进或停滞不前的情况。

第三，没做 AI 的公司更难融资，晋升和加薪机会随之减少，而 AI 公司的股权也未必能带来收益。第四，企业为了寻求增长，正要求现有团队做更多事，许多原本轻松的岗位也变得压力重重。现在，很难同时拥有好同事、声望和学习机会。他建议，别在一旁等市场好转，要想办法让现在的工作更有价值。也要记得，大家都在面对这些困难，它们无法说明个人能力如何。

## [Tips For Better Interactions](https://staysaasy.com/saas/2025/03/17/interactions.html)

Stay SaaSy 提出了六条建议，让职场会议和沟通更有效。有人说你“很烦躁”时，可以重新说明你是在把问题向上反映，或是需要更多信息，避免被贴上情绪化的标签。开会时可以主动记笔记。这能体现谦逊，帮助你引导讨论，也能为自己留出保持冷静的片刻，让大家知道他们的意见被记录下来了。反驳时，避免用“让大家自己选肯定会乱套”之类的极端假设。这等于暗示对方考虑不周，也浪费时间。

别只是为了纠正无关紧要的细节就打断别人。有需要的话，可以事后私下沟通。重要会议要选合适的时间，避开周一、周五、午饭时间和一天快结束的时候，同时保留每周固定的一对一会议。最后，按优先级安排会议议程。深入讨论两个问题，好过匆匆过完五个问题却没有得出结论。

## [Code is the new no-code](https://lumberjack.so/code-is-the-new-no-code/)

David Szabo-Stuban 和 GenSX 首席执行官 Evan Boyle 认为，无代码（no-code）运动的承诺正以一种出人意料的方式兑现，靠的就是代码本身。可视化编程工具起初好用，但复杂度上升得很快。营销团队在 n8n 里的一个自动化工作流，就可能膨胀到 47 个节点，连线像蜘蛛网一样交错。抽象层也无法把技术细节全藏起来，用户还是得学习技术概念，熟练的用户最后往往会转去写代码。

作者认为，Claude、ChatGPT、GitHub Copilot 等 AI 编程助手改变了局面。用户用文字描述目标，AI 生成能运行的代码并逐一解释，于是用户可以慢慢学，少一些一再“碰壁”的经历。再结合 React 等工具中熟悉的组件（component）模型，代码甚至比节点式编辑器更直观。文章用 GenSX 举例，把从 CRM 取数据、筛选再生成报告的流程，写成易读的 JavaScript 组件。作者也认为，大多数工作流是按顺序进行的，因此代码的树形结构比图结构更容易理解。

## [How to Improve JVM-Based Application Startup Time?](https://softwaremill.com/how-to-improve-jvm-based-application-startup-time/)

SoftwareMill 的 Michał Zyga 比较了五种缩短 JVM 应用启动时间的方法，这对于 serverless 和微服务很重要。JVM 启动慢，是因为要加载、验证和初始化大量的类。类数据共享（Class Data Sharing，CDS）预先保存 JDK 核心类，从 JDK 12 起默认启用。应用类数据共享（Application Class Data Sharing，AppCDS）把同一机制扩展到应用自身的类，从 JDK 19 起更容易使用。GraalVM 通过提前编译（AOT）生成原生可执行文件。CRaC 借助 CRIU（仅在 Linux 上运行）拍下 JVM 进程状态的快照，以便需要时恢复。Project Leyden 是 JDK 新的改进方向，会额外保存优化数据。

作者用一个 Netty 示例应用在两台机器上做了测试，分别是个人的 Intel i5 机器和 Google Cloud 上的 Xeon 机器，每种配置运行 50 次。结果显示，AppCDS 的启动速度是默认配置的两倍多，CRaC 和 GraalVM 最快，Project Leyden 位于中间，而且还在继续开发。作者建议按实际场景选择。AppCDS 容易采用，收益适中。CRaC 适合长期运行的服务，因为它仍能利用运行时的 JIT 优化。GraalVM 则适合需要极快启动的短生命周期应用。

## [Domain Driven Design](https://dev.to/lovestaco/domain-driven-design-3i2j)

Athreya（Maneshwar）介绍了领域驱动设计（Domain Driven Design，DDD）。这种软件设计方法把业务领域（domain）放在中心，技术围绕业务展开。文章解释了领域和子域等核心概念。限界上下文（Bounded Context）划定清晰的边界，让各个模型彼此独立。实体（Entity）有自己的标识，值对象（Value Object）不可变，由属性定义。聚合（Aggregate）把相关对象放在一起，由聚合根（Aggregate Root）管理。领域事件（Domain Event）可以减少系统各部分之间的依赖。仓储（Repository）、服务（Service）和工厂（Factory）分别负责存储、处理和创建对象。最后还有通用语言（Ubiquitous Language），供开发者和业务专家共同使用。

文章用一个电子商务平台来说明这些概念，其中订单管理和商品目录彼此独立。TypeScript 示例里，Order 类管理状态，OrderRepository 负责存储。作者指出，DDD 适合需要开发团队和业务方紧密配合的复杂长期项目，但对简单的 CRUD 应用，容易造成过度设计。要用好 DDD，需要熟练掌握设计模式和面向对象原则。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Monolith vs Microservices vs Modular Monoliths](https://substack-post-media.s3.amazonaws.com/public/images/66d12ddc-2abe-4a98-82d5-ee177e80487c_1470x1600.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

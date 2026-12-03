---
title: "Newsletter #104"
date: 2026-05-24
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Software Design", "Go", "GitHub", "Engineering Productivity"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #104。*

## [Designing the AI-native engineering organization](https://newsletter.getdx.com/p/designing-the-ai-native-engineering)

在 DX Annual 大会的一场讨论中，Microsoft、1Password 和 Atlassian 的工程负责人分享了 AI 如何重塑软件开发生命周期（SDLC）。过去，工程团队约有 80% 的时间花在运维上。在效率最高的团队中，这一比例正在倒转。AI 缩短了代码生成和运维所需的时间，规划和验证开始占据大部分时间，因为这两个环节最需要人的判断。与会者建议，暂时别把验证或安全工作交给 AI。

这三家公司都保留了原来的组织架构，改变的是内部的工作方式。Atlassian 为从零起步的项目组建 3–4 人小队，Microsoft 由小型 v-team 按八周周期开展工作，以加快学习，1Password 则把规划周期从 12–18 个月缩短到一个季度。三家都采取自愿使用 AI 的方式，把投入放在培训、培养更多内部推广者，以及分享具体的成功案例上。token 成本也像云基础设施成本一样受到严格管理。1Password 开发了内部工具，把支出对应到各个代码仓库和项目。未来的工程师要有“动手创造”的心态、广博的知识和产品直觉，还要敢于自己做决定。设计师和客户体验团队等非工程人员现在也会提交拉取请求，但只有团队已经有可靠的测试套件和部署检查流程时，这样做才安全。

## [10 Lessons for Agentic Coding](https://www.dbreunig.com/2026/05/04/10-lessons-for-agentic-coding.html)

Drew Breunig 总结了开发者与 Claude Code、Codex 或 Pi 等 AI 智能体协作时的十条经验，围绕一个问题：代码变便宜之后，应该怎么做？作者认为，编写代码会暴露规范未预见的决策，因此要通过动手实现来学习，也要敢于反复重写，尝试大胆的想法。配套的端到端测试应衡量产品行为，让我们可以自由重写代码，而无须让测试依赖实现细节。测试和代码都不会记录背后的理由，所以应把意图和代码一起保存，并随开发更新规范，避免一开始就把规范定死。

容易的工作可以交给 AI 快速处理，真正的价值在难的部分：视觉设计、性能、安全、容错性和系统架构。作者建议把容易的工作都自动化，腾出时间做难事，同时磨练自己的“品味”。当代码生成速度超过获取反馈的速度，对业务领域和用户的理解，就成了唯一跟得上的反馈来源。AI 智能体也会放大经验的作用。熟悉技术的人知道用什么术语、怎么提出问题、细节要说到什么程度，因此能省去很多轮来回。最后一条经验是，代码便宜了，维护、支持和安全仍然昂贵。

## [Just Fucking Use Go](https://blainsmith.com/articles/just-fucking-use-go/)

Blain Smith 故意用尖锐的口吻写道，Go 已经等了十多年，就等开发者别再把后端搞得那么复杂。Go 的乏味是有意为之：没有装饰器、宏或元类，只有结构体、函数、接口、goroutine 和 channel。新人进组就能读懂前辈两年前写的代码，连格式也只有 `gofmt` 规定的一套，不用再为风格争论。标准库本身就是框架。`net/http`、`database/sql`、`encoding/json`、`html/template` 配上 `embed`，足以做出带数据库的完整 Web 应用，无须外部库。`io.Reader`、`io.Writer` 和 `context.Context` 让组件可以顺利组合，也能沿途传递请求取消信号。goroutine 初始化只需约 2 KB，channel 负责同步。

最大的优势在运维。`go build` 产出一个静态二进制文件，只需复制到服务器，再用 systemd 重启服务，省去 Dockerfile、Kubernetes 和服务网格。依赖管理集中在 `go.mod` 和 `go.sum` 中，测试、竞态检测、基准测试和性能分析工具也随编译器一起提供。作者批评 Rails、Django、Express 和 Next.js 的部署步骤繁琐，约定又不断变化，并建议用一个 Go 二进制文件搭配一个 PostgreSQL 数据库来做单体应用，省去追逐微服务的工夫。连 `if err != nil` 这种错误处理方式也被视为一种特性，因为它迫使我们在每个可能出错的地方决定如何处理。

## [Symptoms of Bad Software Design](https://newsletter.optimistengineer.com/p/symptoms-of-bad-software-design)

Marcos F. Lobo 指出了四种软件设计不佳的迹象，并给了解决办法。**Rigidity**（僵化）是一个模块里的小改动引发一连串依赖模块的修改，让原本估计两天的工作拖成两周。原因通常是耦合过紧。例如，一个订单处理类用巨大的 switch 语句计算各家承运商的运费，可以采用策略模式（开闭原则），给每家承运商独立的类，新增承运商时便无须改动旧代码。**Fragility**（脆弱）是改动一处却弄坏了无关的地方，例如改变全局配置单例中的日期格式，导致薪资模块无法运行。解决办法是封装并拆分接口，让每个模块只看到它需要的配置。

**Immobility**（难以复用）出现在业务逻辑和界面、数据库、框架绑得太紧，以至于分离比重写还费力的时候。可以采用分层架构（Clean Architecture），把算法拆成一个纯粹的组件，并按依赖倒置原则通过接口访问数据库。**Viscosity**（黏滞）指的是走正确的流程比走捷径还难，原因可能是软件设计本身，也可能是开发环境太慢，结果开发者会选临时补丁。解决办法是自动化、改进基础设施，并用工具减少重复代码，让正确的做法也能跟捷径差不多快。识别这四个迹象，是逐步重构的第一步。

## [Claude Code is Not Making Your Product Better](https://ethanding.substack.com/p/claude-code-is-not-making-your-product)

Ethan Ding 质疑 AI 编程智能体能改善产品的说法，尽管生成的代码量已经增加。提交大小的图表显示，生产率呈 K 形分化。2023 年以来，资深工程师的产出明显提升，初级工程师则几乎没有增长，甚至有所下降。dax（opencode）、Karri Saarinen（Linear）和 David Cramer（Sentry）都很难看到智能体让产品改进得更快。作者说，如果 Claude Code 真能带来不断累积的优势，Anthropic 在独占数月后，本该远远甩开对手。但 Codex 较晚上线，仍能与之并驾齐驱。这说明编写代码从来就不是产品质量的瓶颈。

最好的工程文化把每行代码都视为成本，因为每一行都可能成为出错和累积复杂度的地方。tinychat 甚至会在代码库超过一定规模时触发告警，也会庆祝删除代码。Linear 投入的工程工作量远少于 Jira，质量却更高。差异来自创意愿景和克制，也就是决定少做一些，而不是来自 token 生成速度。作者认为，编程智能体能让产品更快从零做到还不错，也会让通用软件便宜很多，却无法让领先团队造出更出色的产品，留下的则是迟早得有人清理的大量技术债务。

## [The Pulse: AI load breaks GitHub – why not other vendors?](https://blog.pragmaticengineer.com/the-pulse-ai-load-breaks-github/)

Gergely Orosz 分析了 GitHub 近期的一系列严重故障。4 月 23 日，当合并组包含多个 PR 时，经合并队列进行压缩合并的拉取请求会因故障而生成错误的提交，导致 2,092 个拉取请求的提交“丢失”。这破坏了最重要的数据完整性承诺，客户不得不手动恢复。随后还有一连串其他问题。Elasticsearch 集群过载，让拉取请求和 issue 从界面中消失了 6 小时。GitHub Actions 出现故障，Wiz 还披露了一个严重的远程代码执行（RCE）漏洞。一个非官方的第三方跟踪站点记录到，可用率只有约 86%（按没有任何组件报告故障的时间计算），也就是“一个 9 都没有”。Ghostty 的创建者 Mitchell Hashimoto 宣布，在使用 18 年后离开 GitHub，因为故障几乎每天都妨碍他工作。

GitHub 的 CTO 把问题归咎于超出预期的 AI 智能体负载。两年里，负载增至约 3.5 倍，增量大多集中在最近几个月。GitHub 到 2025 年 10 月才开始筹划把容量扩到 10 倍，比 Google 晚了几个月，2026 年 2 月又不得不把目标调到 30 倍。同时，公司正在从自有数据中心迁到 Azure，使各种问题更容易演变成事故。为什么 Vercel、Linear、GitLab 和 Bitbucket 都能顶住类似的负载？作者认为，GitHub 的问题很大程度上是自身造成的。系统保存了大量状态，难以横向扩展，18 年的技术债务需要消化，约 4,000 名员工需要协调，同时还不能打断客户现有的工作流程。

## [You Need AI That Reduces Maintenance Costs](https://www.jamesshore.com/v2/blog/2026/you-need-ai-that-reduces-your-maintenance-costs)

James Shore 直截了当地指出，编程智能体必须降低维护成本，降低的幅度还得与编码提速相称。每行代码都会带来长期维护工作，例如修复问题、清理代码和升级依赖。他根据一种“群体智慧”式的估算，假设每个月写出的代码，第一年大约要花 10 天维护，之后每年要花 5 天。电子表格模型显示，约两年半后，团队就会把一半以上的时间用于维护，十年后几乎腾不出手做其他事情。这与他做顾问时在发展后期的初创公司看到的情况一致。

把这个模型用于 AI，假如智能体让代码产量翻倍，但代码难维护的程度也翻倍，收益约五个月后就会耗尽，长期生产率甚至低于使用 AI 之前。即使 AI 生成的代码和手写代码一样好维护，收益也只能持续约 19 个月。更糟的是，将来如果因为成本太高而停用智能体，收益会消失，已生成代码的维护成本却保留下来，成了某种“永久劳役”。作者的结论是，维护成本应随产量反向变化，产量翻倍，维护成本就要减半。所以，在降低维护成本上投入的精力，要与追求编码速度时一样多。

## [Cognitive Surrender](https://addyosmani.com/blog/cognitive-surrender/)

Addy Osmani 介绍了沃顿商学院 Steven Shaw 和 Gideon Nave 研究中的“认知投降”（cognitive surrender）。它与“认知卸载”（cognitive offloading）有区别。卸载是把“怎么做”交给 AI，自己仍判断结果。投降则是停止自己推敲答案，直接把 AI 的输出当作自己的答案。在涉及 1,372 人的三项实验中，当 AI 给出错误答案时，参与者在 73% 的情况下接受了错误答案。即使其中一半的答案被故意设置为错误，参与者的信心反而上升。对开发者来说，这可能表现为仅凭测试通过就批准一个 600 行的 PR，让智能体修复自己没弄清的问题，或者把设计决策也交给智能体。

软件工程师尤其容易受到影响，因为生成代码能编译、能通过 linter，表面上看起来是对的。生产率指标只统计已合并的 PR，模型的语气也总是很肯定。每一次投降都像借了一笔小债，逐渐累积成“理解债务”（comprehension debt），也就是已有代码的规模与人真正理解的代码规模之间的差距。作者建议先独立形成预期，再看结果，像看初级工程师写的代码一样看 diff，让模型主动反驳自己的方案，留意疲劳，保持 PR 小而集中，并把验证证据作为完成任务的必要条件。如果代码不断交付，而你对系统的理解不断萎缩，就正在积累认知债务。

### Bonus

**图片：**
![Claude Code vs. OpenClaw: 5 Design Dimensions](https://substackcdn.com/image/fetch/$s_!oEvb!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F49df56c9-1f92-4f88-bd16-8cd59dab407c_2484x3002.jpeg)
![Why Does Git Revert Cause Conflicts?](https://substackcdn.com/image/fetch/$s_!6UGD!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F265133fd-d0f8-48c0-b170-73f6e6a49fec_1280x1605.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #67"
date: 2025-12-10
tags: ["AI-Assisted", "Build Systems", "Bazel", "Agentic Coding", "AI Development", "Refactoring", "Software Engineering"]
categories: ["Newsletter"]
---

*~~这篇文章我试着又改进了一下 AGENTS.md。效果怎么样，我会在文末自己评一评。~~ 欢迎阅读 Newsletter #67。*

## [Build better software to build software better](https://slack.engineering/build-better-software-to-build-software-better/)

Slack 的工程团队回顾了他们如何把 Quip 和 Canvas 的构建时间从 60 分钟缩短到约 10–30 分钟。他们的主要观点是，软件工程原则不仅适用于应用代码，也适用于构建系统。和优化代码性能一样，构建提速也靠两种技术：利用缓存减少工作量，通过并行化分摊负载。Bazel 原生支持两者，输入不变时会自动复用结果，也能把构建步骤分配到多个 CPU 核心上。即便工具得力，依赖图一团乱也很难提速。

核心问题在于前端依赖整个编译后的后端，因此每次修改 Python 代码都会让缓存失效，迫使前端重新构建，平均每次约耗时 35 分钟。团队耐心梳理各个步骤的实际需求，拆开前端和后端、Python 和 TypeScript 基础设施，以及构建系统和应用代码，还将构建进一步拆细，让每个包（bundle）和 CSS 文件都能独立缓存。他们也纠正了职责分层的问题，让前端构建工具专注于业务逻辑，把调度和并行化交给 Bazel。最终，构建速度最高达到了原来的 6 倍，最快 10 分钟，平均约 12 分钟，最慢 30 分钟。

## ~~[Things I Don't Like in Configuration Languages](https://medv.io/blog/things-i-dont-like-in-configuration-languages/)~~

~~Anton Medvedev 分析了多种配置语言的问题，并解释了自己为何决定创建 MAML（Minimal And Markup Language）。文章深入介绍了 YAML、JSON 以及一些较新的配置语言各自的优缺点。~~

~~**要点：**~~
~~- YAML 的规范过于复杂，有许多不必要的功能~~
~~- JSON 已经成为通用的数据交换格式，但还有几个细节值得改进~~
~~- TOML 缺少 null 值，表数组的语法也难以理解~~
~~- Pkl、CUE、Dhall 等许多语言其实已经具备完整的编程语言功能，超出了标记语言的范畴~~
~~- 作者以 JSON 为基础创建了 MAML，为它制定了严格的规范，也起了一个别具一格的名字~~
~~- MAML 保留了 JSON 的可读性，并增加了注释和多行字符串~~

## [Here's What's Next in Agentic Coding](https://seconds0.substack.com/p/heres-whats-next-in-agentic-coding/)

文章预测了使用 AI 智能体编程（agentic coding）的下一步发展，核心观点是上下文管理起决定性作用。好的控制框架（harness）要把所需的信息放进上下文，同时去掉干扰内容。作者认为，规划模式（Plan Mode）将变得精细得多，投入规划与执行的精力之比会从 20:80 变为 80:20，让 AI 能在一次运行中做完一项功能。代码库搜索会结合 grep 和语义嵌入，参考文档（如通过 Context7 MCP 获取的文档）会在需要时检索，规则和技能也会按条件加载，以免污染上下文。

在多智能体协调方面，作者预期会用到 Best of N 采样、用较贵的模型规划并用较便宜的模型执行，以及通过子智能体并行处理任务、隔离上下文。主智能体负责统一协调，以减轻用户的负担。自我批评和自我评估机制将提高输出质量，控制框架会主动提出改进配置的建议，记忆系统则会在上下文窗口之外保存用户和代码库的信息。作者认为，目前的变化速度前所未有。

## ~~[Why agents DO NOT write most of our code - a reality check](https://octomind.dev/blog/why-agents-do-not-write-most-of-our-code-a-reality-check/)~~

尽管 Octomind 团队自己也在开发 AI 智能体，他们表示，公司大部分代码仍由人编写。用了几个月的 Cursor、Claude Code 和 Windsurf 后，没人观察到明显的生产力提升（20% 或以上）。为了验证这一点，两位工程师花了一周时间，完全用 AI 开发一项功能，为每个分支各建一份测试场景副本。第一次尝试时，即使写了详细的需求并更新了规则文件，智能体还是在基本操作上犯错。它修改数据库模式后忘了重新生成 Prisma client，创建了界面组件却没有接入任何地方，还写出了低效的查询，最后仍自信地报告已经完成。结果是一份 2,000 行的 PR，几乎每处都要审查和修改。第二次把任务拆小，仅实现其中一部分就生成了 1,200 行代码，还在事务处理上出了错。

在作者看来，最严重的问题是 AI 不断带来成千上万行改动，让开发者逐渐失去对代码库的心智模型。每次要亲自处理一个难缠的故障时，都像刚换了一家公司。第二个问题是，AI 不知道自己的能力边界，总是自信地觉得能做，而实习生还知道说“我以前没做过这件事”。AI 仍然适合用来集思广益、调试、提供代码补全建议、编写单元测试，以及重构小段代码。在狭窄范围内工作的专用智能体也有实际价值。

## [Clarifying the Rule of Three in Refactoring](https://blog.jbrains.ca/permalink/clarifying-the-rule-of-three-in-refactoring/)

J.B. Rainsberger 解释了代码重构中的“三次法则”（Rule of Three）。这条争议颇多的经验法则建议，重复代码出现第三次时，再把它合并成一个共用的抽象。作者说，它主要面向已有一定经验的初学者（Advanced Beginner），帮助他们避免机械地消除重复。他区分了两种情境。正在通过重构学习设计时，大胆消除重复，再体会后悔的感觉，正是锻炼判断力的方法。注重工作效率时，则可以先缓一缓，免得日后的设计又必须引入重复，徒增返工。因此，“三次法则”是一种教学工具，帮助人在学习和实际工作之间找到平衡，而不是绝对的定律。

作者自己喜欢尽早消除重复，因为发现提取代码的决定有误时，他愿意把代码内联回去，并把这视为学习过程中自然会发生的事。消除重复也能让设计中原本隐藏的有用抽象显现出来。他建议开发者练习从容地撤销一次重构。如果采用“三次法则”，也要有明确的理由，别让模糊的担忧替自己做决定。

### Bonus

**图片：**
![Top Strategies to Share Data Between Services](https://substackcdn.com/image/fetch/$s_!9vpY!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff5f41f86-4bf2-4b21-85aa-69659c039111_2250x2624.png)
![Scalability Patterns for Modern Distributed Systems](https://substackcdn.com/image/fetch/$s_!aRQC!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa760cf81-6245-4051-be41-f867616e0faf_2250x2862.png)

**视频：**
[Design a Web Crawler: FAANG Interview Question](https://www.youtube.com/watch?v=6u25GckPhLU)

**评价：** *处理 URL 的效果还行，英文少了，但又冒出来一点……中文 :| Bonus 部分处理得有些磕磕绊绊，主要是把 URL 发给 AI 之后，它很难找到合适的标题，有时写得完全不着边。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

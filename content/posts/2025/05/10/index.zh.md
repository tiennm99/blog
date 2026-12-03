---
title: "Newsletter #23"
date: 2025-05-10
tags: [ "AI-Assisted", "Java", "Software Engineering", "AI", "Career Development", "Performance", "Database" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #23。*

## [LLMs: An Operator's View](https://theengineeringmanager.substack.com/p/llms-an-operators-view)

James Stanier 从技术组织管理者的角度看待大型语言模型（LLM）。在他看来，开发者的整体生产力正在提高。即使持怀疑态度的人也承认，Copilot 或 Cursor 等工具能加快原型搭建、提供代码建议，并自动生成测试。因此，管理者应主动为团队购买付费套餐，有计划地推广。先调查使用情况，挑选先行者分享经验，再持续跟踪实际成效。生产力提高后，组织用更少的人也可以做更多事。因此，在增员前，应先用工具和培训提升现有团队的能力，因为这样比招聘一位高级工程师便宜得多。

另一方面，代码生成得快，质量未必就高。Stanier 建议收紧审查流程，例如要求多人批准，并定期带团队复习安全知识。面试也受到影响。候选人在远程面试中使用 LLM，会干扰评估。公司应明确规定，要么允许使用并重点考查批判性思维，要么完全禁止，还应提前告知候选人。总体而言，采用 LLM 如今已经成了必需的基础设施投资，也需要配套的管理机制来保证代码质量和招聘质量。

## [The Reality of Tech Interviews in 2025](https://newsletter.pragmaticengineer.com/p/the-reality-of-tech-interviews)

Gergely Orosz 与前 Meta Staff Engineer Evan King、曾在 Amazon 和 Meta 担任 Engineering Manager 的 Stefan Mai 一起，描述了一个正在复苏却也更严格的招聘市场。大型科技公司的招聘岗位同比增加约 40%。科技招聘信息总量从 2023 年低点的 163,000 条回升至约 230,000 条，但仍远低于 2020 到 2022 年的峰值。复苏并不均衡。AI 基础设施和 ML 运维岗位薪酬很高，而刚毕业的工程师求职难度很大。有人联系了 100 家公司，只得到 4 次面试机会，找了半年也没有收到聘用通知。中级岗位的招聘流程也变长了，有候选人经历了十一轮面试才拿到 offer。

数据结构、算法和系统设计面试的难度也明显上升了。招聘方期待完整的方案，包括错误处理和输入校验。有两个趋势值得留意。一是“降级录用”（downleveling），Staff 级候选人经过长时间求职后，接受了 Senior 级岗位。二是团队匹配（team matching）变成了额外的筛选环节，有时会让整个流程多拖几个月。作者建议，无论应聘哪个级别，都应认真准备技术面试和行为面试，尤其要准备好专业领域的内容。也可以利用其他有竞争力的 offer，避免卡在团队匹配阶段。

## [Senior Developer Skills in the AI Age: Leveraging Experience for Better Results](https://manuel.kiessling.net/2025/03/31/how-seasoned-developers-can-achieve-great-results-with-ai-coding-agents/)

Manuel Kießling 认为，Cursor 等 AI 编程智能体不会让资深工程师的经验失去价值，反而会放大它。AI 模型掌握广泛的编程知识，却几乎不了解具体项目的架构，因此结果取决于人的引导。根据在 Joboo 与团队合作的经历，他提出了三种办法。第一，给出结构清楚的需求，明确交代数据关系、系统架构和工作范围，免得 AI 偏离方向。第二，利用工具建立约束。linter、静态分析和测试套件持续提供反馈，检查失败时，AI 可以自行修正。第三，用文件做“关键帧”（keyframing）。开发者预先创建空的骨架文件，用正确的命名空间和命名约定，引导 AI 按项目现有结构编写代码，避免随意创建文件。

用上这些办法后，他的团队只花了几分钟，就完成了一项横跨多个应用和代码库的合同管理功能，原本需要几个小时。虽然自己的 Python 使用经验不多，他甚至让 AI 在几小时内从零搭建了一个 Python 监控应用，靠的是详尽的需求文档和适当的约束。经验是，规划比以往任何时候都重要。AI 几乎什么都能做，资深工程师要确保它做的是该做的事。

## [JEP 483: Ahead-of-Time Class Loading & Linking](https://www.morling.dev/blog/jep-483-aot-class-loading-linking/)

Gunnar Morling 试用了 JEP 483。这项 Project Leyden 特性在 Java 24 中推出，无需修改代码就能缩短 Java 应用的启动时间。它建立在现有的应用类数据共享（AppCDS）机制之上，把类的加载和链接从运行时移到构建时。要生成 AOT 缓存，需要进行一次包含两个步骤的训练运行。先把加载过的类记录到配置文件中，再从文件生成缓存。训练运行和实际运行的 classpath 必须一致。

在 Apache Kafka 4.0 上，缓存文件约为 66 MB，启动时间从 690 毫秒降到 285 毫秒，缩短了 59%。大部分收益来自省去读取和解析类的步骤。对于 Apache Flink，收到首条消息的时间从 1.875 秒降到 0.913 秒，缩短了 51%。这项特性仍有限制。它还不支持自定义类加载器，需要修改 JVM 启动参数，把训练步骤加入容器镜像构建流程也可能比较复杂。GraalVM 的原生编译可以在几毫秒内启动，内存占用也更低，但需要修改应用，并采用不允许动态加载类的“闭世界”假设。Project Leyden 寻求折中的办法，对需要快速启动的云原生服务很有用。

## [Specifications in Jakarta Data](https://in.relation.to/2025/03/28/repository-specifications/)

Hibernate 的 Gavin King 介绍了如何在 Jakarta Data 中自行实现 Spring Data 中常见的 specification 模式。使用 specification，可以借助 JPA Criteria API 灵活地为查询添加过滤条件，无需写大量繁琐代码。Jakarta Data 还未内置这一功能，但作者展示了怎样用一个共用的父接口 `JpaRepository<T>` 来实现。这个接口有两个方法，`session()` 返回 Hibernate 的 `StatelessSession`，`entityClass()` 返回实体类。在此基础上，`find()` 和 `count()` 接收一个类型为 `BiFunction<CriteriaBuilder, Root<T>, Predicate>` 的 specification，再构建对应的 Criteria 查询。

借助 JPA 静态元模型，这种做法具备类型安全性（type-safe），属性名或类型错误在编译时就能发现。作者还提供了辅助函数 `compose()` 来组合多个 specification，并透露 Jakarta Data 1.1 正在准备一套“有趣得多”的方案。下面两个示例分别按标题统计图书数量，以及按标题和作者名查找图书。

```java
library.count((builder, book) ->
    builder.like(book.get(Book_.title), "%" + title + "%"));
```

```java
library.find((builder, book) ->
    builder.and(
        builder.like(book.get(Book_.title), "%" + title + "%"),
        builder.lower(book.join(Book_.authors).get(Author_.name))
            .equalTo(authorName.toLowerCase())
    ));
```

## [There is no Vibe Engineering](https://serce.me/posts/2025-03-31-there-is-no-vibe-engineering)

Sergey Tselovalnikov（SerCe）区分了“vibe coding”和实际的工程工作。Andrej Karpathy 提出的 vibe coding，指的是主要靠提示词让 AI 编程，少与代码直接打交道。文章的核心论点是，“软件工程是随时间积累起来的编程”。vibe coding 只能应付眼前，而实际系统必须经得住真实环境的考验，能按需扩展、抵御安全威胁、迁移用户数据，还能适应新需求。AI 很快就能做出原型，但这些问题很难用提示词讲清楚，也很难仅凭最终结果加以验证。工程实践一向尽量把问题提早，在修复成本还低时处理。vibe coding 却把问题往后推，拖到成本已经很高时才处理。

作者设想未来可能会有“vibe engineering”。系统由 AI 生成且严密封装的组件拼装而成，并配有严格测试、性能分析（profiling）、追踪（tracing）、金丝雀部署和协议兼容性检查。届时，工程师的角色会更接近架构师与平台工程师的结合体，写更少的代码，花更多时间做设计。即便如此，这仍是使用新工具的传统软件工程。作者认为，真正的转折点要等到工程师有信心为完全由 AI 编写的服务承担 on-call 值班职责，而现在很少有人敢这么做。

## [Refining Var-Handles in Valhalla](https://cr.openjdk.org/~jrose/values/atomic-value-access-api.html)

OpenJDK 的 John Rose 在这份技术文档中讨论了如何调整 var-handle，以支持 Project Valhalla 的值类型（value type）。var-handle 是 Java 访问堆上变量的机制，支持类似 getfield 和 putfield 的操作，也支持 CAS 等原子操作。核心挑战是，同一个变量可能有多种内存布局，要确保解释器、JIT 编译器和 JNI 以一致的方式访问内存。枚举 `LayoutKind` 列出了六种类型。`REFERENCE` 是可空的传统托管指针，`ATOMIC_FLAT` 用于能装进 64 位的值，`NON_ATOMIC_FLAT` 用于超过 64 位的多字段值，带空值标记的对应变体是 `NULLABLE_ATOMIC_FLAT` 和 `NULLABLE_NON_ATOMIC_FLAT`，还有用于只读副本的 `BUFFERED`。

Rose 建议移除功能不足的现有 `getValue` 方法，改用三项元数据查询和一项新操作。`isFlat()` 区分扁平化的值和普通引用。`isConsistent()` 表示值的访问是否具有严格的原子性。`isPortableAtomic()` 表示是否支持 CAS 等高级原子操作。`copyConsistentValue()` 则按对应布局的协议，对堆上的一个机器字进行原子复制。设计分为两层。新的内建函数（intrinsic）负责底层原子复制，现有的 Unsafe 方法则在每个线程私有的缓冲区（具体是一个单元素数组）上操作，拆分和组合值的字段。这样，var-handle 的逻辑就无需处理 GC 和内存布局的复杂细节。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

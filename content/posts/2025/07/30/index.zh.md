---
title: "Newsletter #40"
date: 2025-07-30
tags: ["AI-Assisted", "Java", "Concurrency", "Testing", "AI Agents", "Performance", "Database"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #40。*

## [A new way to test multi-threaded and concurrent Java](https://vmlens.com/blog/new-way-to-test-multi-threaded-concurrent-java/)

测试多线程 Java 代码的难点是，每次测试只会经历一种线程交错顺序（interleaving）。靠一遍遍重跑来碰齐所有情况，只对非常小的代码单元有效，因为每次访问字段都可能产生新的交错顺序。VMLens 的方法是探索同步操作（`volatile`、`synchronized`、锁）处的交错顺序，再从测试运行中寻找数据竞争（data race）。这个办法基于这样一个前提，没有数据竞争的程序具有简单的交错语义，因此只需要关注同步点。

技术上，VMLens 作为 Java agent 运行，通过修改字节码记录字段访问和同步事件，再异步分析这些记录，省去在执行时直接检查错误的开销。对于每一对不可交换顺序的同步操作，工具会尝试两种执行顺序，再组合起来覆盖不同场景。文章用 `volatile` 字段和 `ReentrantLock` 举例，并强调 VMLens 假定 Java 的并发库已经正确，只检查应用代码是否用对了它们。随着 CPU 核心数不断增加（2025 年已达到 288 核），这种工具可以填补测试的缺口，让开发者更有信心地使用并发工具。

## [Feature Freeze for JDK 25: What Will the New Edition Bring?](https://www.jvm-weekly.com/p/feature-freeze-for-jdk-25-what-will)

JVM Weekly 回顾了 JDK 25 于 2025 年 6 月 5 日进入功能冻结阶段后，这一版本将带来哪些变化。这是一个 LTS 版本，于 2025 年 9 月 16 日正式发布，Oracle 将提供至少 5 年的 Premier 支持。许多特性正式定型。Scoped Values（JEP 506）让线程之间可以安全传递不可变的上下文。Module Import Declarations（JEP 511）允许用 `import module M;` 导入一个模块的全部 API。Compact Source Files（JEP 512）支持简洁的 `void main()`，减少新手要写的样板代码。Flexible Constructor Bodies（JEP 513）允许在调用 `super()` 或 `this()` 之前放置语句。密码学方面还有密钥派生函数 API（JEP 510）。

性能和虚拟机方面，Compact Object Headers（JEP 519）降低了每个对象的内存开销，Generational Shenandoah（JEP 521）正式可用于生产环境，32 位 x86 移植版本已被移除，AOT 缓存及方法剖析数据收集的改进（JEP 514/515）则加快了启动。JFR 新增了 Linux 上实验性的 CPU 时间测量（JEP 509），以及跟踪方法和测量方法耗时的事件（JEP 520）。预览和孵化特性包括 Stable Values、PEM 编码、Structured Concurrency（第 5 次预览，API 经过重新设计）、`instanceof` 和 `switch` 中的基本类型模式，以及 Vector API（第 10 次孵化）。作为 LTS 版本，JDK 25 是企业项目规划升级时值得考虑的一个版本。

## [If Virtual Threads are the solution, what is the problem?](https://webtide.com/if-virtual-threads-are-the-solution-what-is-the-problem/)

Jetty 背后的团队 Webtide 提出了一个反过来的问题。如果虚拟线程是解法，真正的问题是什么？作者认为，当应用因等待“可扩展的资源”而阻塞时，虚拟线程能发挥作用。这些资源虽然有延迟，但处理能力仍能随请求增加而提升，例如远程数据库和微服务、速度较慢的客户端网络，或本地文件系统。虚拟线程的创建开销很低，所以在多数线程只能等待的情况下，可以用它们同时处理更多操作。

不过，虚拟线程无法自动提高可扩展性。应用如果卡在 CPU、连接池或锁等容量有限的资源上，多加线程就像靠增加车辆来解决拥堵。等待中的线程也有成本。一个在多层代码深处阻塞的请求，仍然持有输入输出缓冲区、会话对象、深层调用栈和堆上的许多对象，即使用的是虚拟线程，等待的开销仍然可观。如果不设限制，缺乏背压（back pressure）就可能导致资源接连耗尽，系统在负载高峰时崩溃。作者建议使用 Jetty 等异步服务器，先异步读取请求、准备好内容，再给应用逻辑分配线程。这样既能保留易懂的阻塞式写法，也能避免资源堆积。开发者应先分析应用真正的瓶颈，再决定是否用虚拟线程来扩展系统。

## [Agentic Coding Recommendations](https://lucumr.pocoo.org/2025/6/12/agentic-coding/)

Flask 的作者 Armin Ronacher 分享了自己怎样与 AI 智能体共事。他用 Claude Code 搭配 Sonnet 模型，关闭权限询问，并用 Docker 隔离来控制风险。他只在少数地方用 MCP，其他时候更偏向简单的 shell 脚本。对于后端项目，他建议用 Go。Go 的 context 机制让数据流清晰，便于增量运行测试，结构化接口对语言模型来说也不容易产生意外。生态稳定，智能体较少生成过时的代码。相比之下，Python 的 fixture 等“魔法”机制、复杂的异步编程和启动慢的解释器，都让智能体更难使用它。

在工具上，最重要的是速度快、错误信息清楚、能防止误用，而且便于观察。他把关键命令放进 Makefile，还加上保护机制，比如防止服务被重复启动和记录完整日志。写代码时，他建议做“能跑起来的最简单的东西”。优先用名称较长、描述清楚的函数，少用类，避免继承和复杂的设计模式。直接写 SQL，方便智能体对照日志，并把权限检查放在代码附近，别藏到配置文件里。智能体还可以并行运行多个会话，把文件系统作为共享状态，并通过容器做隔离。他认为，要用好智能体编程，需要保持简单、稳定、可观测，并适时重构。

## [AI Changes Everything](https://lucumr.pocoo.org/2025/6/4/changes/)

在这篇随想中，Armin Ronacher 认为，AI 是一次不可逆转的变化，影响足以和印刷机或蒸汽机相比。他呼吁带着好奇心、责任感和对未来的信心迎接它。现在，他的大部分工作都交给 Claude Code，过去则是在 Cursor 里自己编程。写代码的速度没有加快，但他每天多出约 30% 的时间，因为 AI 负责实际执行，他则转去管理、审查和分派任务。

Ronacher 认为，AI 的普及速度远超过去的技术浪潮，甚至超过智能手机。咖啡师、理发师和家长们都已经每天使用这些工具。过去，各国主要使用美国的基础设施。而 AI 像蒸汽机一样，是各国无法绕开、也会竞相掌握的技术，因此每个国家都会想拥有自己的模型和控制权。他把 AI 归入会重塑文明的技术，与搜索引擎或社交媒体这类平台区别开来。最后，他建议把 AI 看成让人能做更多事的进步，而不是一种威胁。这个十年可能会像历史上那些新技术从根本上改变社会运转方式的时期。

## [How I program with Agents](https://crawshaw.io/blog/programming-with-agents)

David Crawshaw 对智能体的定义很简短，“基本上就是在一个 for 循环里调用 LLM”。语言模型运行命令、观察结果，然后继续执行，无需人在各轮之间介入。这比只生成静态代码、充当“虚拟白板”强得多。智能体用开发者熟悉的工具，例如 bash 命令、文件补丁工具、网页浏览和代码审查，在代码库里查找所需内容，编译、运行测试，并反复迭代，直到找到解法。环境反馈缩小了出错空间。查阅文档能更准确地使用 API，编译器能减少语法错误，测试能改善代码，而且只读取相关文件，就能处理大型代码库。

作者认为，最大的好处是在枯燥的集成工作中保持进度，把精力留给困难的设计问题。不过，智能体仍会消耗大量时间和资源。一次请求可能产生几万个中间 token，每轮可能耗时几分钟。目前成本仍高，尽管预计会下降。智能体也仍然难以做细致的架构决定，或管理复杂的依赖。展望未来，Crawshaw 预测，智能体会在容器中运行，以实现隔离和并行。IDE 会发生根本改变，支持可编辑的 diff、SSH 访问和代码审查式反馈。代码审查与团队协作流程也需要重新设计。

## [Performance Best Practise No. 1: Optimize Database Operations](https://foojay.io/today/performance-best-practise-no-1-optimize-database-operations/)

Foojay 的性能实践系列从最重要的主题开始，即优化 Java 应用里的数据库操作。建立连接的开销较大，因此连接池是基础技术。文章以 GlassFish 为例，可以通过管理界面、命令行，或者用 XML 或注解定义 datasource 来配置连接池。关键参数包括与数据库限制相符的最大池大小、比数据库端超时时间更短的空闲超时时间（以免留下失效连接），以及语句缓存的大小。

语句缓存会把常用 SQL 语句（`Statement`、`PreparedStatement`、`CallableStatement`）留着复用，避免重复解析。即便 JDBC 驱动不支持这一机制，GlassFish 也能提供。JDBC 批处理用 `addBatch()` 收集多条语句，再通过 `executeBatch()` 一次发送，减少网络往返。在 JPA 中，EclipseLink 通过配置项 `eclipselink.jdbc.batch-writing`（取值为 `jdbc` 或 `buffered`）和批次大小来支持批处理，也能按需用 hint 为特定查询关闭批处理。最后，作者建议密切跟踪连接用量和查询执行时间，并在部署前用真实负载测试配置。

## [Agent Rules - A collection of rules and knowledge for AI coding assistants](https://github.com/steipete/agent-rules)

PSPDFKit 创始人 Peter Steinberger 汇总了一个面向 AI 编程助手的规则和知识库，希望用统一格式，让内容能在不同工具间复用。Cursor 规则写成 `.mdc` 文件（带配置的 Markdown），其中的 Markdown 内容也可以通过 `CLAUDE.md` 在 Claude Code 中复用。代码库分三部分。项目规则为开发流程、代码质量检查、解决问题、文档编写和自动化提供具体指导。参考资料包括迁移到 Swift 6 的指南，以及构建 MCP 服务器的良好实践。全局规则则包含可在多个项目间共享的配置脚本。

使用方法很简单。对于 Cursor，把 `.mdc` 文件复制到 `.cursor/rules/` 目录。对于 Claude Code，把规则导入 `CLAUDE.md`。规则写得清楚，能直接执行，也容易带到别的项目。作者认为，统一格式能让同一份规则文件用于两种工具，方便社区分享经验，并逐步、有系统地改进与 AI 编程助手协作的做法。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #61"
date: 2025-11-25
tags: ["AI-Assisted", "Open Table Formats", "Spec-Driven Development", "Agentic Engineering", "JIT", "Compilers", "PostgreSQL"]
categories: ["Newsletter"]
---

*“潜水”了一阵子，今天才又冒泡。欢迎阅读 Newsletter #61。*

## [Beyond Indexes: How Open Table Formats Optimize Query Performance](https://jack-vanlightly.com/blog/2025/10/8/beyond-indexes-how-open-table-formats-optimize-query-performance/)

Jack Vanlightly 曾做过 SQL Server 性能优化，现在专注于数据系统。他反对 Apache Iceberg 或 Delta Lake 等开放表格式（OTF）像关系数据库一样添加二级索引。在面向 OLTP 的关系数据库管理系统中，B-tree 聚簇索引和二级索引可以快速找到一行或少量几行数据，代价是写入成本更高。分析查询的情况截然不同。它们要扫描数百万行数据，数据按列存储在 S3 等对象存储中，且不可变。在这种情况下，沿着二级索引的指针逐级查找几乎没有收益。

OTF 通过跳过数据（data skipping）来加速查询，在读取之前直接排除无关文件。这项技术依赖数据的物理布局（分区、排序和文件合并）、manifest 和数据文件中的最小值与最大值统计信息、系统支持时可用的文件级或行组级布隆过滤器，以及物化视图等辅助手段。作者用一句“布局为王”概括自己的看法。性能来自数据的组织方式，分区要与过滤条件匹配，相近的值要存得更近。物化视图最接近二级索引。作者认为，未来可以沿用标准表格式规范，让各查询引擎在其上自行实现优化，使 OTF 规范免于纳入复杂索引。

## [What's The Deal With GitHub Spec Kit](https://den.dev/blog/github-spec-kit/)

Den Delimarsky 认为，LLM 对编程很有帮助，但输出波动很大。同一个需求，不同的提示词会生成不同的代码。他提出的解决办法是规范驱动开发（SDD）。规范明确描述功能要做什么、为什么做，并有意略去技术细节。GitHub Spec Kit 是一套实验性的开源工具，通过一系列斜杠命令落实这种做法。/constitution 确立核心原则，/specify 编写规范，/clarify 澄清含糊之处，/plan 制定技术计划，/tasks 拆分任务，/analyze 在动手实现前检查一致性。

在作者看来，LLM 就像一位热情过头的初级工程师，需要明确的要求和引导。这样一来，规范就成了可执行的文档，代码则成了容易替换的产物，可以重新生成，再按要求检查。让规范独立于具体技术，也方便比较不同实现。他用不到两小时做了一个工具，把莫纳克亚山上的摄像头拍到的照片汇总起来，以此说明这套做法。同时，他强调规范并不是灵丹妙药，仍需要人持续监督和调整。随着模型能力提升，瓶颈转向如何准确传达程序员的意图，而好的规范正能解决这个问题。


## [Just Talk To It - the no-bs Way of Agentic Engineering](https://steipete.me/posts/just-talk-to-it)

Peter Steinberger 分享了自己的智能体工程实践。他的项目里几乎所有代码都由 AI 编写。他的主张是“直接和它聊”：找一个足够强的模型直接协作，多用它来培养直觉，让工作流程尽量简单，省去复杂的框架。他更偏爱 GPT-5-Codex，认为它比 Claude Code 更善于利用上下文，速度更快，支持消息排队，并会在动手前阅读许多文件。提示词通常只有一两句，再附上一张截图，指出确切的修改位置。他看重“影响范围”（blast radius），先估算改动涉及多少文件，据此合理拆分任务，再在不同终端窗格中并行运行多个智能体，分小批次提交代码。

为了节省上下文，他在 CLI 和 MCP 之间优先选择 CLI。他会在同一会话里做完一项功能就马上写测试，并花约 20% 的时间让智能体重构代码。他认为 RAG、子智能体、“plan mode”和繁琐的智能体指令用处有限。他的工具包括 Codex CLI、用于语音输入的 Wispr Flow、用于后台任务的 tmux 和用于检查代码的 ast-grep，另外还有一个约 800 行的 Agents.md 文件。他的结论是，写出好软件依然很难，所需技能类似于管理经验丰富的工程师，而且现在对架构和用户体验的要求都更高了。

## [JIT: so you want to be faster than an interpreter on modern CPUs](https://www.pinaraf.info/2025/10/jit-so-you-want-to-be-faster-than-an-interpreter-on-modern-cpus/)

Pinaraf 正在为 PostgreSQL 开发 JIT 编译器。他解释了为什么在现代 CPU 上，JIT 并不天然比解释器快。如今的 CPU 采用超标量架构，支持乱序执行和分支预测，所以可以并行执行多条指令，有效掩盖延迟。传统解释器用 switch 语句分派操作码，会产生难以预测的分支。PostgreSQL 改用 computed goto，直接跳到各个操作码对应的处理代码，CPU 的预测准确率随之大幅提高。因此，写得好的解释器在性能上出人意料地能与编译后的代码一较高下。

作者以在一张有 1,000 万行的表上执行查询 `SELECT a FROM table WHERE a = 42` 为例。查询会被转换成一串操作码，例如 SCAN_FETCHSOME、SCAN_VAR、FUNCEXPR_STRICT_2（检查 null 后调用 int4eq）、QUAL 和 DONE_RETURN。去掉对常量多余的 null 检查可以提速 7.9%，去掉全部 null 检查可以提速 9.5%，内联 int4eq 函数可以提速 10.3%。他的实验性 JIT 则达到了 23% 的提速，指令数减少 11%，周期数减少 20%，分支数减少 13%。这些优化同时适用于解释器和 JIT，因此缩小了 JIT 原有的优势。要明显超越解释器，还需要更深入的优化，作者答应在后续文章中介绍。

*这篇文章我用了 CCR，配的模型是 `x-ai/grok-4.1-fast:free`。效果似乎还不太好，很多地方还留着未经处理的英文。我会努力改进。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

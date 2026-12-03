---
title: "Newsletter #53"
date: 2025-09-09
tags: ["AI-Assisted", "Security", "Gaming", "Algorithms", "Kafka", "Distributed Systems", "Vibe Coding"]
categories: ["Newsletter"]
---

*~~这篇我试着把之前所有的编程智能体规则合并成一份 AGENTS.md，再让 CLAUDE.md 指向它。~~ 欢迎阅读 Newsletter #53。*

## [Anti-cheat, Secure Boot & TPM](https://andrewmoore.ca/blog/post/anticheat-secure-boot-tpm/)

Andrew Moore 解释了为什么《Battlefield 6》的反作弊系统和 Riot 的 Vanguard 开始要求玩家开启 Secure Boot 和 TPM 2.0，也反驳了这只是收集玩家数据的借口这一说法。Secure Boot 依靠一套分层的密钥和签名数据库，包括平台密钥（Platform Key）、密钥交换密钥（Key Exchange Key）、记录允许签名的数据库 DB 和记录禁止签名的数据库 DBX，以确保固件只运行签名有效的启动映像。再加上 Windows 只加载带 Microsoft 签名的内核驱动，作弊软件编写者如果没有可利用的未修补漏洞，就很难把代码放进内核。

但反作弊系统不能只凭操作系统的报告认定 Secure Boot 已开启，这正是 TPM 发挥关键作用的地方。AMD 和 Intel CPU 中内置的 fTPM 具有唯一的背书密钥（Endorsement Key），由制造商的证书认证，可用于验证不可伪造的硬件身份。因此，按硬件封禁会迫使作弊者购买新的 CPU。此外，PCR 寄存器保存启动过程中所有事件的哈希链。反作弊服务商可以用 `TPM2_Quote` 命令进行远程证明，核实启动环境未经篡改。作者认为，这套方案无法完全杜绝作弊，尤其是借助硬件的作弊，但会大幅提高绕过封禁的成本，也不会影响隐私，是多层防御中的重要一环。

## [Left to Right Programming](https://graic.net/p/left-to-right-programming)

作者认为，程序在输入过程中应该始终有效，让编辑器能在每一步都给出补全和错误提示。一个典型例子是 Python 的列表推导式。写 `words_on_lines = [line.split() for line in text.splitlines()]` 时，变量 `line` 在声明之前就被使用，编辑器还不知道它的类型，也就没法推荐方法。Rust（`let words_on_lines = text.lines().map(|line| line.split_whitespace());`）和 JavaScript 则可以从左到右构造程序。先声明变量，敲下句点时，编辑器就能推荐合适的方法。

文章把这一点与“渐进式披露”（progressive disclosure）设计原则联系起来，即用户真正需要时，复杂性才应该呈现出来。C 不能给 struct 添加方法，所以你得提前知道 `fread` 或 `fclose` 等函数名，没法在敲出 `file.` 时从补全建议里发现它们。Python 的 `len` 和 `map` 等全局函数也有类似问题。逻辑复杂起来后，一行里嵌套多个 `filter`、`lambda` 和推导式的 Python 代码，比可以从左到右顺着读的 JavaScript 方法链难懂得多。作者给语言和库设计者的建议很简短，设计容易发现用法的 API。

## [Big O Notation](https://samwho.dev/big-o/)

samwho.dev 上的这篇文章用许多浏览器内的互动示例直观介绍了大 O 表示法（Big O notation）。它描述的是执行时间如何随输入规模增加而增长，与实测的经过时间（wall-clock time）是两回事。作者介绍了四类常见的复杂度。用循环计算 1 到 n 的和是 O(n)（线性），用公式 `(n*(n+1))/2` 则是 O(1)（常数）。O(1) 表示耗时与输入规模无关，即使操作需要一段时间也是如此。冒泡排序是 O(n²)（平方）的例子。在 1 到 100 中用二分查找猜数，每次排除一半可能性，则说明了 O(log n)（对数）。大 O 描述渐近上界，通常只保留增长最快的项，把 O(2n) 简写为 O(n)。复杂度可按最好、平均或最坏情况分析，本文侧重最坏情况。

最后，作者给出一些实际的优化方法。用基于哈希表的 `Set` 取代数组遍历，查找的平均复杂度是 O(1)，不过创建 `Set` 要花 O(n) 的时间。避免在循环里调用 `.indexOf`，否则整个函数会变成 O(n²)。还可以缓存阶乘等函数的中间结果，省去重复计算，代价是多用内存。他最看重的是在改动代码之前和之后都测量性能。网上读到的说法也要用数据验证。

## [Personal AI Evaluations August 2025](https://darkcoding.net/software/personal-ai-evals-aug-2025/)

Graham King 按个人需要评估大型语言模型（LLM），而不是依赖排行榜。他从 bash 历史里的 130 条提示词中选出 12 个问题，分为四组，包括编程、系统管理、技术解释，以及常识和创作。随后通过 OpenRouter 在 11 个模型上运行这些问题，包括 Claude Sonnet 4、DeepSeek、Gemini 2.5 Flash 和 Pro、Kimi K2、GPT-OSS-120B、Qwen3 和 GLM 4.5。他用 Rust 编写工具，在评分时隐藏回答来自哪个模型，同时记录各模型的成本、延迟和吞吐量。

主要结论是，多数模型的答案都不错，因此成本和延迟才是决定因素。Gemini 2.5 Pro 和 Claude Sonnet 等闭源模型毫无优势，甚至经常表现比开放模型差，价格却高得多。Gemini 2.5 Flash 最快。Kimi K2、Qwen3 和 DeepSeek 属于最便宜的一组。两款 DeepSeek 和两款 Qwen3 模型的平均准确率最高。推理模式（reasoning）很少有帮助，写诗是个例外。整个测试只记录到一次“幻觉”，即 GPT-OSS-120B 编造了一部不存在的电影。为此，作者用 tmux 同时问多个模型，日常问题用 DeepSeek，需要第二种意见时加上 Gemini Flash 和 Qwen3，问题难时则用推理模型。

## [How to Keep Services Running During Failures](https://newsletter.scalablethread.com/p/how-to-keep-services-running-during)

The Scalable Thread 的这篇文章介绍了优雅降级（graceful degradation），即在系统局部故障时保住核心功能，避免整体宕机。例如，视频平台的推荐服务出故障时，网站仍可以显示热门视频列表，播放功能也能正常运行。第一组策略侧重控制流量。限流（rate limiting）在大型促销或拒绝服务攻击期间限制请求数。合并请求（request coalescing）把成千上万条相同查询合成一条，减轻数据库压力。负载削减（load shedding）主动丢弃记录点击等次要请求，优先处理购买交易。重试时加入抖动（jitter），也就是随机延迟，可以避免服务刚恢复就遭遇请求惊群（thundering herd problem）。

第二组策略处理故障，并提高系统的可观测性。熔断器（circuit breaker）就像电路断路器。支付服务连续报错时，订单服务会断开调用，并在一段时间内（例如 60 秒）立即返回错误，之后再放行少量请求，看看支付服务是否已经恢复。请求超时可以防止上游服务因为等待慢速服务而用完线程或连接。最后，根据错误率、延迟和消息代理队列长度等指标设置监控和告警，可以帮助工程师在故障扩大前发现并处理它。

## [Why Was Apache Kafka Created?](https://bigdata.2minutestreaming.com/p/why-was-apache-kafka-created)

2 Minute Streaming 的这篇文章解释了 Kafka 为什么会诞生。2012 年前后，LinkedIn 把用户活动数据用于多项核心功能，却运行着两条彼此独立的数据管道。一套系统每小时做一次批处理，通过 HTTP 服务器发送 XML 消息，再载入 Oracle 和 Hadoop 数据仓库。另一套是运行在 Zenoss 上的近实时监控指标系统。两套系统都需要大量手动运维，有大量积压，彼此之间也无法集成，只是点对点管道。具体问题包括要解析数百个 XML schema、很难修改 schema 而不中断下游系统、延迟长达数小时，而且只有数据仓库里的数据是干净的。

Kafka 用带复制的分布式架构解决了这些问题，通过分区实现横向扩展，用日志结构支持多方同时读取，并将数据写到磁盘，使读写双方解耦。LinkedIn 也从 XML 迁移到体积约为原来七分之一的 Avro，构建了管理 schema 版本、检查向后兼容性的服务，也就是后来 Schema Registry 的前身。他们采用“写入时应用 schema”（schema on write），让数据一进入 Kafka 就被清理，并把定义 schema 的责任交回数据生产团队，要求走审核流程。令作者意外的是，早在 13 年多以前，原始资料就强调了 schema 的重要性。他认为，缺乏原生 schema 支持是 Kafka 最大的错误。

## [How We Vibe Code at a FAANG](https://www.reddit.com/r/vibecoding/comments/1myakhd/how_we_vibe_code_at_a_faang/)

一位 Reddit 用户自称是有十多年经验的 AI 工程师，其中约一半时间在 FAANG 或类似公司工作。他分享了团队如何把 AI 纳入生产软件的开发流程，以反驳 AI 辅助编程无法用于实际产品的说法。流程仍从技术设计文档开始。提案先要得到相关方同意，再针对架构和跨团队集成做完整的系统设计，随后由资深工程师在设计评审中逐项“拆解”。作者把这叫作把难题放到前面解决。接下来，他们为各个子系统编写文档、列出任务，并与 PM 和 TPM 一起规划 sprint。

到了写代码的阶段，AI 才成为提高生产力的“倍增器”。团队采用测试驱动开发（Test Driven Development），让 AI 智能体先写测试，再实现功能。代码在合并前要由两位开发者批准（AI 也开始辅助审查），随后在预发布环境测试，最后才正式上线。据发帖人说，从提出功能到部署上线的过程快了约 30%。不少评论认为，这属于在成熟企业流程中进行的 AI 辅助编程，称作“vibe coding”并不准确。发帖人也认同这个说法。

*AGENTS.md 的效果还不太好，英文还是有点多。我会在接下来的文章里努力改进。下次见。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

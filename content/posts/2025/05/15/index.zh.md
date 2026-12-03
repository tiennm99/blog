---
title: "Newsletter #28"
date: 2025-05-15
tags: [ "AI-Assisted", "Java", "JDK 24", "Garbage Collection", "Project Reactor", "Machine Learning", "Build Automation" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #28。*

## [How Airbnb Measures Listing Lifetime Value](https://medium.com/airbnb-engineering/how-airbnb-measures-listing-lifetime-value-a603bf05142c)

Airbnb 的数据科学团队介绍了一个用于衡量房源生命周期价值（Listing Lifetime Value，LTV）的框架，适用于买卖双方各有大量参与者的双边平台。框架包含三个指标。基础 LTV 是房源预计在未来 365 天内收到的预订总数。团队用机器学习根据可预订日期、价格、位置、房东资历等特征来估算，再折算为现值。增量 LTV 则从基础 LTV 中扣除从其他房源“蚕食”的部分，也就是即使这个房源不存在，仍会发生的那些预订。最后，营销增量 LTV 衡量内部营销活动实际带来的额外价值。

落地时有三个挑战。第一，训练标签要等 365 天才有，遇到新冠疫情期间那样的市场波动，模型很容易出现偏差。团队缩短了训练窗口，加入更细致的地理数据，并改用 LightGBM。第二，增量的“真实值”永远无法直接观测，因此团队估算了一个生产函数，用来描述各细分市场的总供给和总需求如何产生预订。需求高、供给少的细分市场，每增加一个房源，就能带来更多增量价值。第三，为应对不确定性，团队每天根据实际收到的预订调整预测。

## [Six JDK 24 Features You Should Know About](https://foojay.io/today/six-jdk-24-features-you-should-know-about/)

Azul 的 Simon Ritter 介绍了 JDK 24 最值得关注的六项特性。这一版本于 2025 年 3 月 18 日发布，包含 24 项 JEP，是 Java 改为每六个月发布一次以来最多的一次。Project Leyden 的 JEP 483 建立在应用类数据共享（Application Class Data Sharing）之上，让应用的类在 JVM 启动时已处于加载和链接完成的状态，从而缩短启动时间。JEP 485（Stream Gatherers）新增了 Gatherer 接口，让开发者可以为 Stream 自定义中间操作，类似 Collector 为终止操作提供的能力。JEP 491 移除了虚拟线程的一项重要限制。过去，虚拟线程在 synchronized 块中阻塞时，仍会“固定”载体线程，因为监视器与载体线程绑定。现在，监视器与虚拟线程本身绑定。

其余三项 JEP 主要是清理工作。JEP 486 永久禁用了 Security Manager。它从 JDK 17 起已被标记为弃用，也几乎不再用来保护服务端代码，仍依赖它的应用升级时可能需要调整架构。JEP 498 让 JVM 在首次调用 sun.misc.Unsafe 的内存访问方法时发出警告，鼓励开发者转向 VarHandle 和 Foreign Function & Memory API。JEP 501 将 32 位 x86 移植版本标为将来移除的对象。目前只剩 Linux 版本，Windows 版本已在 JDK 21 中移除。这份简短的总结有助于为升级到下一个长期支持版本 JDK 25 做准备。

## [JavaOne 2025: Function and Memory Access in Pure Java](https://www.infoq.com/news/2025/04/foreign-function-minborg/)

InfoQ 报道了 Oracle 的 Per-Åke Minborg 在 JavaOne 2025 上关于 Foreign Function & Memory API（FFM，JEP 454）的演讲。这项 API 作为 Project Panama 的一部分，在 JDK 22 中正式推出，旨在取代 JNI。Minborg 指出，JNI 迫使开发者以容易出问题的方式结合 Java 和 C，维护和部署成本高，数据传递也很笨重。它只支持基本类型和 Java 对象，无法主动释放内存，用 ByteBuffer 也只能寻址约 2 GB。JNA、JNR 或 JavaCPP 等库曾试图解决这些问题，但没有获得广泛采用。

在内存方面，`MemorySegment` 表示一段带 64 位地址的连续内存，可防止越界访问、释放后访问，以及未经许可的线程访问。内存区域的生命周期由 `Arena` 管理，有 Global、Auto、Confined 和 Shared 四种类型。`ValueLayout` 和 `MemoryLayout` 描述数据结构，可以据此获取 `VarHandle`，省去手动计算偏移量。把 `VarHandle` 声明为 `final` 对获得最佳性能很重要。在函数方面，`jextract` 可以从原生库的头文件自动生成 Java 绑定，例如在 Java 中直接调用 C 的 `qsort` 函数。FFM 可以用纯 Java 代码安全、高效地访问原生内存并调用原生函数，无需编写和维护 C 代码。

## [Ultimate Guide to Project Reactor, Thread-Locals and Context Propagation](https://4comprehension.com/ultimate-guide-to-project-reactor-thread-locals-and-context-propagation/)

Grzegorz Piwowarek 解释了为什么上下文传播（context propagation）在 Project Reactor 中一直是个难题。`ThreadLocal<X>` 本质上类似 `Map<Thread, X>`。响应式链却可以通过 `publishOn()` 等操作符切换线程，让 ThreadLocal 的值在中途丢失。基本办法是使用 Reactor 的 Context，用 `contextWrite()` 写入值，再把 `map()` 改成 `flatMap()`，配合 `Mono.deferContextual()` 读出值。作者也提醒，如果进入响应式链之前就能取得这个值，直接用普通变量更简单。

更难的是集成依赖 ThreadLocal 的工具，比如用 MDC 记录日志。每个 lambda 执行前都要把值恢复到 MDC，可以用 execute-around 模式，把重复的部分封装成辅助方法 `withMDC`。`doOnNext()` 无法访问 Context，可以改用 `doOnEach()`，检查 `onNext` 信号，再从 `Signal` 对象里取出上下文。最后是自动传播上下文。加入 `io.micrometer:context-propagation` 库，调用 `Hooks.enableAutomaticContextPropagation()`，再注册一个 `ThreadLocalAccessor`，Reactor 就会在每一步自动恢复这些值。这很方便，但可能比手动处理开销更高。因为设置在整个 JVM 范围内生效，进程里的所有 Reactor 链都会受到影响，需要按实际情况权衡。

## [JDK 24 G1/Parallel/Serial GC Changes](https://tschatzl.github.io/2025/04/01/jdk24-g1-serial-parallel-gc-changes.html)

Oracle 的 Thomas Schatzl 总结了 JDK 24 中全停顿（stop-the-world）垃圾收集器的变化。Parallel GC 移除了对象转移循环中一些不必要的同步操作（JDK-8269870）。Serial GC 继续进行清理和重构。最明显的变化发生在 G1。为达到暂停时间目标，G1 会预测内存复制和引用更新等成本。但初始值是很久以前在一台旧 SPARC 机器上测出来的，非常保守，因此 G1 要经过大约 30 次收集才能适应实际情况。JDK-8343189 用第一次实测值直接覆盖默认值，让 G1 更快适应，代价是头几次收集可能超过暂停时间目标。此外，G1 现在把整个年轻代的记忆集（remembered set）作为一个单元管理（JDK-8336086），减少重复，节省原生内存。

作者也透露了 JDK 25 的进展。为老年代区域合并记忆集的改动（JDK-8343782）已集成，G1 的写屏障（write barrier）则完全重做，预计能将吞吐量提高最多 10%，缩短暂停时间，并改善生成的代码，代价是需要一块约占堆大小 0.2% 的额外静态内存。此外，Microsoft 和 Google 也参与讨论如何将类似 ZGC 的 Automatic Heap Sizing 引入这些收集器。还有一种设想是在资源有限的环境中，用 G1 取代 Serial GC，真正让 G1 成为默认收集器。

## [Making Makefiles for fun and profit](https://dev.to/aws/making-makefiles-for-fun-and-profit-kl6)

AWS 的 Darko Mesaroš 回顾了已有 48 年历史的构建自动化工具 `make`。Stuart Feldman 创建它，是为了让程序员不再忘记重新编译刚改过的文件。`build.sh` 脚本可能会重新编译所有内容，而 `make` 只重新构建有改动的部分。作者拆解了一个 C 项目的 Makefile，介绍了变量（make 称之为宏）、默认运行的 `all` 目标、使用内置宏 `$@` 和 `$^` 的链接规则、用于逐个编译文件的模式规则 `%.o: %.c`、清理用的 `clean` 目标，以及如何用 `.PHONY` 避免目录里存在同名文件时发生冲突。

后半部分展示了 `make` 在 C 之外的用途。可以用它自动化 Terraform，识别操作系统，并在执行 `terraform destroy` 前给出明确警告。也可以用 Docker 为 Rust 项目搭建包含 Postgres 和 Redis 的本地开发环境，或管理用 TypeScript 和 Rust 编写的 AWS CDK 项目，提供安装、构建、局部或完整部署，以及使用 DynamoDB Local 进行本地测试的命令。还可以将静态网站部署到 S3，并配合使用 AWS Amplify。为应对难读的语法，作者用 Amazon Q Developer CLI 自动生成 Makefile，包括动态查找 Amplify 应用的标识。文章提醒读者，老工具仍然值得用，尤其是有 AI 助手降低入门门槛时。

## [Improving Pinterest Search Relevance Using Large Language Models](https://medium.com/pinterest-engineering/improving-pinterest-search-relevance-using-large-language-models-4cd938d4e892)

Pinterest 的工程团队分享了如何用大型语言模型（LLM）提高搜索结果的相关性，衡量 Pin 对查询需求的实际满足程度，减少对历史互动量的依赖。“教师”模型是一个把查询与 Pin 的描述文本一起读入的 cross-encoder，用人工标注数据按多分类任务进行微调。团队从多个来源丰富 Pin 文本，包括标题和描述、由 BLIP 模型生成的图片说明、互动最多的查询、用户保存 Pin 的图板名，以及所链接页面的标题。实验中，用 qLoRA 微调的 Llama-3-8B 在准确率上比多语言 BERT 高 12.5%，比基线模型高 19.7%。

LLM 直接提供服务的速度太慢，成本也太高，因此 Pinterest 采用了知识蒸馏。教师模型每天为包含数十亿行的数据集打标签，再据此训练轻量的“学生”模型。学生模型使用 SearchSAGE、PinSAGE 和图像 embedding 等向量，以及 BM25 等文本匹配特征。由于教师模型支持多种语言，系统也能很好地泛化到没有标注数据的语言和国家。A/B 测试表明，按 nDCG@20 衡量的相关性提高了 2.18%，搜索完成率提高了 1.5% 以上。接下来的方向包括让 LLM 直接提供服务、使用视觉语言模型，以及采用主动学习。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

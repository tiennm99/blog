---
title: "Newsletter #33"
date: 2025-07-22
tags: ["AI-Assisted", "Java", "Garbage Collection", "JavaScript", "AI Agents", "Refactoring", "UX"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #33。*

## [How ZGC allocates memory for the Java heap](https://joelsiks.com/posts/zgc-heap-memory-allocation/)

ZGC 是 Java 的低延迟垃圾收集器，这篇文章详细介绍了它如何为堆分配内存。ZGC 把堆分成三种逻辑“页”。2 MB 的小页用于大多数对象，中等页的大小动态计算，在 4 到 32 MB 之间，大页则只容纳一个对象。特别之处在于，ZGC 将物理内存与虚拟内存分开，并主动预留最多相当于堆大小上限 16 倍的虚拟地址空间（NUMA 系统上为 32 倍），以便更容易找到连续的地址区间，减少碎片。

空闲内存留在一个用红黑树组织的映射缓存内。需要分配时，ZGC 会依次尝试从缓存取现成的连续区间（最快）、分配更多物理内存、通过重新映射把多个不连续的区间“收割”成一个连续区间，或将后两种方法结合起来。只有全都失败时，才会触发垃圾收集或抛出 OutOfMemoryError。在 NUMA 系统上，堆被均分为与各节点关联的分区，优先从本地内存分配。文章也指出了实际取舍。把最小堆大小设为与最大值相同，会在启动时一次性分配所有内存，而在运行时动态分配则会增加延迟。

## [Optimizing the Garbage Collector when Migrating Cloud Workloads](https://foojay.io/today/optimizing-the-garbage-collector-when-migrating-cloud-workloads/)

“一次编写，到处运行”的原则让 Java 应用能较顺利地从 x86 机器迁到使用 Arm 芯片的云服务器，例如 AWS Graviton 或 Azure Cobalt。不过，要在 Arm Neoverse 架构上取得最佳性能，仍需调优垃圾收集器（GC）。文章建议使用 Java 11 或更高版本的 OpenJDK，利用为较新 Arm 平台做的专门优化。由于 G1 能很好地兼顾吞吐量和延迟，大多数服务器应用可以稳妥地从 G1 起步。对延迟敏感且堆较大的应用，可以考虑 ZGC 或 Shenandoah（Java 17 及以上）。

配置方面，作者建议用 `-XX:MaxGCPauseMillis` 设定暂停时间目标，让 JVM 自行调整。可以开启 `-XX:+UseAdaptiveSizePolicy`，让 JVM 按实际负载改变堆和各代的大小，同时谨慎选择堆大小，在收集频率与暂停时间之间取得平衡。最后，用 `-Xlog:gc` 开启 GC 日志，并用 Java Flight Recorder 监控 GC 活动。只有用真实工作负载试验，才能知道哪套配置能达到你的性能目标。

## [How JavaScript Works Behind the Scenes](https://www.deepintodev.com/blog/how-javascript-works-behind-the-scenes)

JavaScript 是单线程语言，怎么能处理异步任务又不“卡住”？文章从 JavaScript 引擎（如 Chrome 和 Node.js 使用的 V8）内部讲起。引擎主要分为两部分。堆是存放对象和变量的内存区域，而调用栈（call stack）管理程序的执行，反映了 JavaScript 的单线程执行模型。每次调用函数，都会把新的执行上下文压入栈中，其中包含局部变量、参数、`this` 的值以及对外部作用域的引用。上下文按顺序执行，因此计算量很大的循环会阻塞之后的所有代码。

为避免阻塞，耗时任务会交给浏览器 Web API，比如 `fetch`、`setTimeout` 或地理定位。任务完成后，回调进入任务队列（task queue）。基于 Promise 的操作（`.then`、`.catch`、`async/await`）则进入微任务队列（microtask queue）。事件循环不断检查调用栈。栈为空时，它总会先清空微任务队列，再取普通任务。这就是为什么 Promise 的回调通常会先于 `setTimeout` 的回调运行。JavaScript 也因此无需增加执行线程就能保持非阻塞，不过计算量大的循环仍可能让界面失去响应。

## [Why embedding models should match + Advice for starting a blog](https://foojay.io/today/breaktime-tech-talks-ep39-why-embedding-models-should-match-advice-for-starting-a-blog/)

在这期 Breaktime Tech Talks 中，Jennifer Reif 用一次亲身经历解释了嵌入模型（embedding model）为什么必须匹配。她用 OpenAI 的两个不同模型（text-embedding-ada-002 和 text-embedding-3-small）在 Pinecone 和 Neo4j 中创建向量，然后用不匹配的模型从应用发起查询。即使是同一系列的模型，生成的向量表示也可能相差很大，以至于相似度搜索返回毫无意义的结果，甚至没有结果。解决办法是，对存进数据库的数据和应用发出的查询使用同一个模型。即使模型匹配，不同向量数据库的相似度搜索实现各异，结果仍可能略有不同，构建 RAG 系统时需要留意。

节目后半段给想开始写技术博客的人提了一些建议。先为自己写，记录学习过程和解决问题的方法，方便日后查阅。语气自然些，就像在聊天。可以用已经完成的项目作为现成的提纲，适度编辑，无需太讲究。读者可以只看自己需要的部分，不妨利用这一点。优先写那些你曾经费劲上网找答案的问题，因为别人也在找这些答案。

## [HULA: Human-in-the-loop LLM-based agents for software development](https://www.atlassian.com/blog/atlassian-engineering/hula-blog-autodev-paper-human-in-the-loop-software-development-agents)

Atlassian 介绍了 HULA，这是一个由人参与流程（human-in-the-loop）的 LLM 智能体框架，可以自动化日常开发任务，同时由工程师保留决策权。研究被 ICSE 2025 的 SEIP 分会接收。流程分四步。工程师先从 Jira 中选一项任务并补充上下文。HULA 制定计划，明确要改哪些文件、改什么，交给工程师批准或要求调整。接着，HULA 生成代码，根据编译器和 linter 的反馈修正，直到代码通过检查，再等待工程师批准。最后，按团队平时的流程把代码提交为 pull request。报告发布时，Atlassian 表示，HULA 创建的 pull request 已有约 900 个被合并。

在 2024 年 9 月对 SWE-bench Verified 的评估中，HULA 在 31% 的问题上通过了测试。基于 GPT 的评估指标则认为，45% 的案例中，HULA 的代码与人写的版本非常相似。在两个月内处理的 663 项任务中，HULA 能为 79% 的任务制定计划（其中 82% 获得工程师批准），为 87% 已获批准的计划生成代码，25% 进入创建 pull request 的环节，而 59% 的 pull request 得到合并。对 109 名工程师的调查显示，62% 同意 HULA 找对了要改的文件，61% 认为代码易懂，但只有 33% 认为代码真正解决了任务。工程师认可它节约时间、改善文档，但仍需要手动调整功能，也希望用户体验能有改进。

## [Refactoring Gone Wild: Avoiding Code Smells and Cleaning Up the Mess](https://techhub.iodigital.com/articles/refactoring-gone-wild-avoiding-code-smells-and-cleaning-up-the-mess)

重构是一项重要技能，做好重构的第一步是识别“代码坏味道”（code smell）。文章用 Kotlin 的示例分析了十多种常见坏味道，比如厄运金字塔（条件嵌套过深）、命名不一致、含义不明的参数、过大的函数、成堆的空值检查、难懂的布尔表达式、混乱的错误处理、滥用可变集合、重复的校验逻辑，以及协程使用不当。这些问题都会让代码难读、难维护，也使它变得过于复杂。

针对每种坏味道，作者都给出了具体的修复办法。用卫语句（guard clause）减少嵌套，统一命名约定，把相关参数放进 data class，将大函数拆成易于测试的小函数，用安全调用和 Elvis 运算符处理空值，用辅助函数给布尔表达式命名，集中处理错误和校验，优先保证不可变性，采用结构化并发，并利用 `groupBy`、`takeIf`、`runCatching` 等标准库函数。文章最后指出，“每次前进一小步，也能带来大变化”。逐步改进就能让代码更易读、更易维护，无需一次全面翻修。

## [How to write error messages that actually help users rather than frustrate them](https://piccalil.li/blog/how-to-write-error-messages-that-actually-help-users-rather-than-frustrate-them/)

错误提示恰恰出现在用户遇到麻烦的时候，措辞却常常很生硬。文章给出了一套写出真正能帮到用户的提示的方法。首先，检查所有可能出错的地方，比如表单错误、数据校验失败、404 或 500 页面、搜索没有结果，以及网络断开。然后，像在指导坐在身边的人一样写提示。与其说“输入无效”，可以写“请输入我们通过电子邮件发送的 6 位验证码”。遇到“未检测到 WiFi 连接”的情况，可以说明“你似乎掉线了，请连接 WiFi 后再试”。

作者建议避免开玩笑或刻意卖萌，因为用户正心烦时，这只会让他们觉得问题被轻视了。文章提到，有位用户因为输错内容时被叫了声“小傻瓜”（silly sausage），索性放弃了购物车。用主动语态讲明发生了什么、为什么发生，例如“我们无法处理这份资料，因为文件格式不受支持，请重新附上 JPEG 文件”。如果用户可以自己修复，就明确告诉他们该怎么做。如果无法自行修复，可以提供替代办法，比如重试、联系支持，或明确告知数据不会丢失。最后，为常见情况记录提示模板，让整个产品的措辞保持一致。

## [The difficulty in big tech](https://www.seangoedecke.com/difficulty-in-big-tech/)

许多人认为，大型科技公司进展缓慢是因为流程差或工程师懒。Sean Goedecke 认为，实际原因是功能不断累积带来的复杂性。每项新功能都可能与所有已有功能相互影响，产品越大，需要考虑的相互作用就越多。还有些棘手的功能会影响整个系统。例如，新增一种用户类型，会让工程师不得不重新检查每项现有功能的访问权限，而且以后也得一直记着这件事。认知负担大到“做成任何事都真的非常、非常难”，工程师甚至容易漏掉显而易见的问题。

那为什么企业还在不停加功能？因为这能带来收入。正如 Dan Luu 所说，看起来不起眼的功能也可能贡献几个百分点的营收，而 Google Ads 或 AWS S3 这类产品的 1% 营收已经是一笔巨款。作者认为，大公司的缓慢并不说明组织混乱，而是一种有意为之的取舍。企业接受较慢的开发速度，以换取功能丰富的产品带来的收入。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

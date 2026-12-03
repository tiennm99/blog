---
title: "Newsletter #81"
date: 2026-02-18
tags: ["AI-Assisted", "Newsletter", "Java", "Go", "Performance", "AI Agents", "Code Quality"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #81。*

## [Java Interview Question - Why you should not use static initializers?](https://javabulletin.substack.com/p/java-interview-question-why-you-should)

文章解释了为什么应尽量避免 Java 的静态初始化块（`static { ... }`），尽管初始化复杂的静态数据时看上去很方便。这段代码会在 JVM 初始化类时执行，例如首次创建对象、调用静态方法，或访问非常量的静态字段。它若抛出异常，JVM 会报 `ExceptionInInitializerError`，之后这个类也无法正常使用，依赖它的类还可能接连失败，调试起来很难。此外，静态块会在开发者不易控制的时机静默执行，可能产生不易察觉的副作用。多个类的静态块互相依赖时，初始化按类被使用的先后进行，不一定符合应用的逻辑顺序，容易埋下难以发现的问题。

作者建议采用惰性初始化，或在构造方法里初始化，让工作在确实需要时才发生。这样能妥善处理异常，不至于为了一个还没用到的类让整个应用无法启动，也更好测试，代码更清晰、更容易维护。

## [How to Write High-Performance Code](https://blog.bytebytego.com/p/how-to-write-high-performance-code)

ByteByteGo 介绍了无需深入专业知识就能用上的高性能编程原则。首先要培养判断力，明白性能真正重要的地方通常只占代码约 3%。写之前可以估一下成本。访问 CPU 缓存以纳秒计，RAM 慢约 100 倍，读取 SSD 慢约 4 万倍，网络调用还要更慢。例如，处理 100 万条记录，若每条都调用一次耗时 50 毫秒的数据库，约要 14 小时。改成每次一批 1,000 条，只要约 50 秒。最重要的是先测量再优化，因为对瓶颈的直觉常常不准。应使用性能分析器，测真实的工作负载。

改进算法带来的提升最大，能快 10 到 100 倍。两个各有 1,000 个元素的列表，嵌套循环找交集需要比较 100 万次（O(N²)），把其中一个列表转成哈希表后，只需建表和约 1,000 次查找（O(N)）。内存布局同样重要。经常一起访问的数据应放在一起，所以数组通常比链表快，能更有效利用每条缓存行。文章最后建议减少内存分配次数、预留容器容量、复用对象、为常见情况设置快速路径，并彻底去掉不必要的计算。

## [Introducing Moltworker: a self-hosted personal AI agent, minus the minis](https://blog.cloudflare.com/moltworker-self-hosted-ai-agent/)

Cloudflare 推出了 Moltworker，让用户在其基础设施上运行开源个人 AI 助手 Moltbot（2026 年 1 月改名为 OpenClaw），省去另买 Mac mini 的开销。系统使用一个中间 Worker，为 API 和经过调整的脚本提供路由和代理，由 Cloudflare Access 保护。底层的 Sandbox SDK 提供隔离容器，运行 Moltbot 的原生运行时，并提供简单的命令执行和生命周期管理 API。Browser Rendering 提供无头 Chromium，通过轻量的 Chrome DevTools Protocol 代理访问，让智能体浏览网页、填写表单和截图。R2 保存会话记忆与聊天记录，挂载为文件系统的一部分，临时容器销毁后数据也不会丢失。

AI Gateway 在智能体和模型提供商之间转发请求，支持自带密钥（BYOK）或统一计费，还能集中查看费用和日志。Zero Trust Access 使用自定义身份验证策略保护 API 和管理界面，自动签发 JWT 以验证每个请求。Workers 现在与 Node.js 的兼容性较好。Cloudflare 测试了 1,000 个 npm 包，排除构建工具、命令行工具和仅适用于浏览器的包后，有 15 个包无法运行。大部分逻辑因此可以直接跑在 Workers 上。源码已在 GitHub 公开。Cloudflare 强调，这只是概念验证，用来展示其平台能运行复杂的 AI 应用。

## [Building a High-Performance Rotating Bloom Filter in Java](https://medium.com/@udaysagar.2177/building-a-high-performance-rotating-bloom-filter-in-java-a9e75de993bf)

文章介绍了作者在一个 Java 开源库中实现的轮换布隆过滤器。它用固定内存，在无界数据流中判断一个元素最近是否出现过。固定容量的过滤器越满，假阳性率越高。轮换过滤器按时间窗口划分数据并自动过期，从首次插入计时，而非按 LRU 淘汰，适合去重。为实现不以互斥锁保护每次置位的并发写入，线程在 `AtomicLongArray` 上做比较并交换，冲突则重试。位分散在数百万个位置，冲突很少见，吞吐量是加锁方案的 3 到 4 倍。窗口过期后，将活动过滤器复制到不可变的 `long[]` 数组以加快读取，组成 `[ReadOnly-1, ReadOnly-2, ReadOnly-3, Active]` 这样的序列。只写 Active，查询则从新到旧检查。

为避免线程写入刚冻结的过滤器而丢失数据，写入路径持有读写锁的读锁，轮换时持有写锁，查询则完全无锁。各窗口彼此独立时，累积假阳性率约为 `1 - (1 - p)^N`。五个窗口各有 1% 的假阳性率，合起来就接近 5%，因此应给各窗口设更低的比率，在保留时间和准确率之间取舍。结合双重哈希与 xxHash，该库达到每秒数百万次操作。

## [What Every Java Developer Should Know About Thread Pools](https://dev.to/realnamehidden1_61/what-every-java-developer-should-know-about-thread-pools-4jam)

文章讲解 Java 线程池的基础知识。作者把每来一个任务就创建线程，比作每接一份披萨订单就招聘、培训再解雇一名员工。这会消耗内存和 CPU，线程数激增时还可能拖垮服务器。通过 `ExecutorService` 维持并复用一组工作线程，可以限制最大线程数，也因为线程已就绪而降低延迟，并能方便地调度延迟或定期任务。常见的四种方式是用于可预测负载的固定线程池、按需建线程并复用来处理许多短任务的缓存线程池、用于延迟和重复任务的调度线程池，以及 Java 21 起支持的虚拟线程，能以很低的开销同时运行数百万项任务。

实践中，应始终用 try-with-resources 正确关闭线程池，忘记关闭 `ExecutorService` 是常见的内存泄漏原因。CPU 密集型任务可以把池大小设为处理器核心数。数据库或 API 调用等 I/O 密集型任务宜使用虚拟线程。用 `ThreadFactory` 给线程取有意义的名字便于调试，也应避免在公开 API 中用 `newCachedThreadPool()`，因为流量激增时可能创建大量线程。

## [Goodbye Java, Hello Go!](https://wso2.com/library/blogs/goodbye-java-hello-go)

WSO2 是一家拥有 20 年历史的企业中间件公司，约 95% 的服务端代码用 Java 编写。它宣布下一代产品将改用 Go，主要因为基础设施的使用方式变了。容器时代的服务器不再一跑几个月，而是启动、处理任务、随后销毁。中间件也变成与业务逻辑位于同一进程中的库。Java 在启动后的 JIT 优化在这种模式下作用较小，启动时间以秒而非毫秒计，大型生态又抬高内存和 CPU 用量，推高基础设施成本。WSO2 认为，GraalVM native image 和 Project Loom 只是给另一个时代设计的语言与运行时打补丁。

WSO2 也考虑了 Rust，但认为没必要。Rust 适合操作系统、浏览器和贴近硬件的软件，而它开发的 API 网关和身份网关位于更高层。Go 在内存管理效率、足够用的并发机制、交叉编译为机器码之间取得了平衡，经过 Kubernetes、Docker 验证，库和工程人才也都充足。公司用了近十年 Go，例如 OpenChoreo、重写后的 Ballerina 编译器和身份平台 Thunder。现有 Java 产品仍将得到无限期支持。

## [TBM 399: 10 Prioritization Traps](https://cutlefish.substack.com/p/tbm-399-10-prioritization-traps)

John Cutler 用歌曲名概括产品团队排优先级时常掉进的十个陷阱。目标是作出够好的决定，避免大错。“Burning Down the House”是总追着紧急但低价值的事跑，应预留 10% 到 20% 的能力来预防问题。“Too Much Time on My Hands”是在中等价值的事上打磨太久，没抓住二八关系，应确定 2 到 4 周内能交付的最小版本。“Everybody Wants to Rule the World”是人人都说某件事排第一，却没人愿意放下其他任务，应明确一件可以搁置的事。“Just Enough Is Never Enough”是交付虽快，却只拿到 20% 的价值，应事先批准后续投入。“Running on Empty”是项目一直拖着，却没有偏航信号，应设定检查点，要求各方重新确认承诺。

“Dreamer”是创新缺乏约束，可加上截止日期或集成要求等压力。“Slow Ride”是忽视内部摩擦，应把浪费的时间视为延误成本并加以衡量。“Someday Never Comes”是缺乏信心，致使潜在机会一再推迟，可跑低成本、允许失败的实验。“The Logical Song”是忽略提高把握所需的代价，要多问一句“怎样花最少的成本提高把握？”最后，“Takin' Care of Business”是团队遇到阻塞就临时发明任务，应维护一个规模小、条目清楚的待办队列。

## [Assessing internal quality while coding with an agent](https://martinfowler.com/articles/exploring-gen-ai/ccmenu-quality.html)

Erik Doernenburg 在 Martin Fowler 的网站上，记录了使用 AI 智能体为 CCMenu 加上 GitLab 支持的过程。CCMenu 是用 Swift 写的 macOS 应用，在菜单栏展示 CI/CD 构建状态。他先试了 Windsurf 和 Sonnet 3.5，之后用了 Claude Code 和 Sonnet 4.5，重点看一个较少被讨论的问题，生成代码的内部质量。最明显的是，智能体在 API 包装函数里用 `String` 强制要求 token，底层 `makeRequest` 实际接收的却是 `String?`。调用方需要传可选 token 时，AI 没有修正声明，而是用 `apiToken ?? ""` 打补丁，既不符合 Swift 的习惯，也抹掉了类型系统本该表达的“token 可能不存在”。此外，它还建议了不必要的缓存，没看出 GitHub 和 GitLab API 设计的区别，为不存在的问题写了复杂逻辑，重复写 URL 构造逻辑而没用现有函数，并在本应从独立端点读取头像 URL 的任务上耗了很久。

作者认为，AI 智能体容易积累技术债，给此后的开发增加负担，无论接手的是人还是智能体。Windsurf 配 Sonnet 3.5 需要过多监督，不值得用。Claude Code 配 Sonnet 4.5 明显更好，需要的指导更少，值得他经常使用。内部质量依然是长期开发能持续下去的关键。

## [A "Pure Go" Linux environment, ported by Claude, inspired by Fabrice Bellard](https://www.jtolio.com/2026/01/tinyemu-go/)

作者请 Claude 把 Fabrice Bellard 的 RISC-V 模拟器 TinyEMU 从 C 移植到 Go，得到一个支持 VirtIO 设备、文件系统挂载和网络的纯 Go Linux 环境。只需 `go run` 就能在模拟机内部以 root 身份运行 Linux，无需宿主机特权或容器，凡是 Go 能运行的平台都能用。Claude 很快写出了基础设施，开头让人兴奋，最后 20% 却很折磨。Linux 能启动，initrd 却无法挂载，项目停滞数周，作者又因为没亲自写代码而缺少上下文。Claude 常常偏离要求，擅自加入“更好”的错误处理，或忽略保持 C 版行为的指令。作者于是按批审查函数，并明确要求与原版对照。他还批评任务管理工具 Beads 太臃肿（29.4 万行 Go、128 MB 仓库），建议改用 Ticket。

经验包括尽量拆出小而具体的任务，明确提交标准和测试覆盖率，经常清理会话以换用新的上下文，要求智能体为所有额外工作和偏离开工单，以及不要指望多次会话后自动出现一致的 API。这个项目令作者对与 LLM 一起编程既兴奋又谨慎。亲手写更少受挫，质量更高，产出却较慢。想做好，需要把 Claude 当成需要严密监督的初级开发者。

### Bonus

**图片：**

![How to Scale An API](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F36412c2b-8782-476e-9db4-aaf794629b74_2250x2624.png)
![HTTP/2 over TCP vs HTTP/3 over QUIC](https://substackcdn.com/image/fetch/$s_!4V7B!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9589feb-6f59-4971-9da4-26712d1a2ca1_2360x2960.png)
![How Git Really Stores Your Data](https://substackcdn.com/image/fetch/$s_!ihnd!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffe954900-e8d8-40d0-a4b1-2f8e14068882_2360x2960.png)
![How NAT Works](https://substackcdn.com/image/fetch/$s_!5SHy!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcbddfb5f-a652-4749-b0b9-210102774f4f_2360x2960.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

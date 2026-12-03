---
title: "Newsletter #126"
date: 2026-07-23
tags: ["AI-Assisted", "Go", "Performance", "Backend", "Concurrency", "Security", "Databases"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #126。*

## [2. Portable Executables](https://anteiku.fun/papers/an-introduction-to-modern-malware-development-for-red-teams/02_portable_executables/)

这是面向红队的现代恶意软件开发入门资料的第二章，聚焦可移植可执行文件（PE），即 Windows 可执行文件、动态链接库和驱动程序共用的格式。作者依次介绍 DOS Header、DOS Stub、PE Header、Optional Header、节表，以及 `.text`、`.data`、`.rdata`、`.rsrc` 和 `.reloc` 等常见节。PE 同时描述文件在磁盘上的布局和 Windows 加载器把它映射进内存的方式。文件头中的字段记录架构、执行入口点、对齐要求、映像大小和重要数据表的位置；各节的属性则决定其内容以及运行时的读、写、执行权限。

后半部分转向安全产品如何分析尚未运行的文件，也就是静态分析。常见的检查项包括哈希、数字签名、数据熵、异常的入口点、具有 `RWX` 权限的节、磁盘大小和内存大小的显著差异、异常的节名、过于稀疏的导入表和可疑的 API 组合。对初学者来说，这篇文章说明了理解 PE 结构为何既是分析恶意软件的基础，也是检测加壳或混淆文件的基础。

## [How 4 bytes of padding make array clearing 49% faster](https://blog.andr2i.com/posts/2026-06-22-optimization-catalog-how-4-bytes-of-padding-make-array-clearing-49-faster)

这是「Optimization catalog」系列的一篇，分析 Go 中的内存对齐问题。`uint32` 数组相对 8 字节边界偏移 4 字节时，清空数组会明显变慢。在测试使用的 Intel 处理器上，只需加 4 字节填充使数组按 8 字节对齐，吞吐量就提高约 49%。AMD 上只提高约 9%，ARM 机器几乎不受影响。汇编显示，整个清空过程由一条 `REP STOSQ` 指令完成。作者根据性能计数器推测，Intel 的快速路径能写满整条缓存行，无需先读取。数组偏移 4 字节时，每逢 64 字节边界，就有一次 8 字节写入跨过边界，因而没有一条缓存行被完整覆盖，快速路径也无法触发。

进一步测量显示，无论用 Go 的实验性内建函数还是手写汇编，SIMD 都没有明显胜过 `STOSQ`。直接写内存的变体有时更快，但结果波动很大，因为它取决于内核分配的是连续页还是离散页。文章也建议，为每个元素加上代次编号，就很少需要真的清空数组。不过，代次标签让数组变大，数据可能因此放不进缓存。优化是否有效取决于处理器、机器指令和数据规模，必须在实际硬件上测量。

## ~~[Engineering High-Performance Parsers with Data-Oriented Design](https://www.arshad.fyi/writings/engineering-high-performance-parsers)~~

文章介绍了 Yuku 的设计原则。Yuku 是用 Zig 编写的 JavaScript 和 TypeScript 解析器。作者认为，语法处理正确之后，速度几乎由语法树在内存中的表示方式决定，解析算法反而影响不大。单独分配节点再用指针连接，会导致数万次分配和难以预测的内存访问。Yuku 把节点放在一个扁平数组里，用 `u32` 索引引用它们。索引只有指针的一半大，整棵树可以一次释放，原来的递归算法也依然适用。

同样的思路还用在许多地方：有效载荷和源码位置分列存储，每次遍历只接触需要的数据；用起始位置与长度描述可变长的子节点列表；递归调用之间重用临时缓冲区；用源码里的字节范围表示字符串；把运算符信息塞进标签位；通过消除重复模式压缩 Unicode 表。大小和布局约束在编译期检查，以防意外退化。由于树里只存索引和偏移，内存表示本身就能作为传输格式。向 JavaScript 传整棵树时，只需传一块连续缓冲区，不必序列化为 JSON。

## [How To Learn Go Fast: A Practical Roadmap For Senior Backend Developers](https://dev.to/nazar-boyko/how-to-learn-go-fast-a-practical-roadmap-for-senior-backend-developers-18l5)

文章为有经验的后端开发者安排了一条 Go 学习路线，尤其适合从 PHP、Laravel 或 Symfony 转来的读者。作者认为，API、数据库、队列的基础知识可以直接沿用。重点是理解 Go 如何组织程序：代码清晰直白，错误是值，小接口以隐式方式满足，依赖显式连接，通常优先考虑标准库，而非大而全的框架。

路线从语法、类型、包和错误处理开始，很快进入命令行工具、HTTP 服务和并发任务系统。及早写小项目，比只看语法教程更容易理解语言。12 周计划从基础进阶到 PostgreSQL、集成测试、数据竞争检测、上下文取消、性能测量和可观测性，最后完成一个能放进作品集的项目。测试、错误处理和运行维护贯穿其中。文章也给了一个几天内上手的缩短版，同时强调生产习惯：为网络调用设截止时间、让服务正常关闭、阅读真实代码、在优化前先测量。作者认为，高阶 Go 能力体现在能构建、部署、诊断并维护实际系统。

## [How To Prepare For A Golang Interview: A Practical Guide For Mid & Senior Engineers](https://dev.to/nazar-boyko/how-to-prepare-for-a-golang-interview-a-practical-guide-for-mid-senior-engineers-200p)

这是一份面向 Go 中高级面试的复习地图。招聘方看重的是推理和设计能力，而非只会背语法。内容从零值、包、切片、映射、指针和接口，到错误处理、`defer`、`panic` 和常见的内存陷阱。文章详解了能区分候选人水平、也很容易在实际工作中踩坑的主题，例如切片共用底层数组、接口持有空指针却本身不为 nil、关闭 channel 的规则，以及何时选互斥锁、何时选 channel。

资深候选人部分还涵盖 G-M-P 调度器、内存模型、逃逸分析、垃圾回收器、goroutine 泄漏、上下文取消、数据竞争检测和使用 `pprof` 测量。文章也讨论测试、数据库、HTTP、服务的优雅关闭、系统设计以及语言之外的运维常识。作者认为，好答案应说清选择、取舍和验证方法，后者可以是测试或测量。末尾列出常见失误、工作池、限流、重试等限时练习，以及一份清单，供候选人自查能否写出正确的代码、应对生产问题。

## [Shard your locks: benchmarking 6 Go cache designs](https://strebkov.dev/posts/shard-your-locks/)

文章只用 Go 标准库对比了六种并发 `string → string` 缓存：无锁映射（基线）、单个 `Mutex`、单个 `RWMutex`、`sync.Map`、256 分片映射和写时复制。测试覆盖不同读写比例，并从单核扩展到八核。结果显示，单把锁无法随着核心数扩展。八核下，使用 `Mutex` 的纯读负载甚至比单核还慢。读操作争用时常下意识选 `RWMutex`，但它的速度提高约一倍就停住了，因为读者计数器成了新的争用点。在写入较多时，它甚至比 `Mutex` 慢。

分片设计让每片有自己的映射和锁，是唯一在各种负载下都接近榜首的方式。不同键上的操作可以并行，速度最多达到单锁的八倍。写时复制在纯读负载下领先，但一旦有写入，速度几乎跌到零，因为每次写都要复制整个映射。因此只适合很少更新的数据。偏斜的键分布能靠缓存局部性加快读取，却会在写入时把争用集中到少数分片。256 只是这次测试的平衡点，并非通用常数。选择并发结构前，应使用实际的键分布、硬件和负载做测量。

## [The .join() That Should Be a Bug](https://kronotop.com/blog/the-join-that-should-be-a-bug/)

文章解释了 Kronotop 如何处理数千条连接，同时几乎每个命令都要等待 FoundationDB 网络调用或文件系统读写。作者对比两种常见模式：Redis 用一个线程处理所有连接，可以维持很多连接，但不能有任何命令阻塞；PostgreSQL 为每条连接分配一个进程，可以写顺序执行的阻塞代码，但连接数一高就会消耗大量资源。Kronotop 采用第三种方式，将维持连接与可能阻塞的工作拆开，结合两者的优点。

少量 Netty 事件循环线程接收数据、解析命令并发送响应，整个过程从不阻塞。磁盘读取或网络调用交给 Java 虚拟线程。异步代码里常被视为错误的 `.join()`，在这里可以按顺序等待，而不独占底层操作系统线程。结果出来后，始终回到拥有该连接的 Netty 事件循环写响应，保持并发规则清晰。每条连接也是一个会话，保存认证状态、命名空间和未结束的事务。连接关闭或重置时，事务及相关资源会被安全中止并清理。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

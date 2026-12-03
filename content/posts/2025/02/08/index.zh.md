---
title: "Newsletter #1"
date: 2025-02-08
tags: ["AI-Assisted", "Newsletter", "Databases", "Java", "JVM", "Performance", "Concurrency"]
categories: [ "Newsletter" ]
---

*大家好，偷懒了一阵子，我又回来写博客啦 :D*

*我发现了一个问题，却一直懒得改。我读了不少博客，也折腾了不少工具，但没有哪一样是我真正认真钻研过、能写成一篇好博客文章的。就算有什么特别的心得，我也懒得把它写下来。*

*所以我想试试另一种形式，把过去一周里找到并读过的好文章整理成一份每周简报。希望大家多多支持。*

*不绕弯子了，下面就是我的 Newsletter #1。*

## [Seconds Since the Epoch](https://aphyr.com/posts/378-seconds-since-the-epoch)

很多人仍然认为，POSIX 时间（也叫 Unix 时间）就是自 1970 年 1 月 1 日 00:00:00 起经过的秒数。作者指出，这种说法并不完全准确。IEEE 1003.1 标准以 UTC 为基础定义 POSIX 时间，并假定每一天都恰好有 86,400 秒。实际上，一天的长度会随时间变化，因此天文学家会定期在 UTC 中插入闰秒，让 UTC 与太阳日保持大致同步。结果是，在文章写成时（2024 年底），POSIX 时间值比实际经过的秒数少了 27 秒。POSIX 时钟每隔几年就会向后跳一次，曾造成多起严重的互联网故障。

文章引用了标准的附录，说明起草小组清楚这一偏差，却为了简化计算而有意忽略了它。作者建议，只需在单台机器上测量时间间隔时，使用 `CLOCK_MONOTONIC` 或 `CLOCK_BOOTTIME`。无需与其他系统交换时间戳时，可以用 TAI 或 GPS。如果仍需兼容使用 POSIX 时间的系统，可以把闰秒的调整分摊到一段更长的时间内。文章最后提到，彻底取消闰秒的工作预计将在 2035 年完成。

## [B-Trees: More Than I Thought I'd Want to Know](https://benjamincongdon.me/blog/2021/08/17/B-Trees-More-Than-I-Thought-Id-Want-to-Know/)

作者以 Alex Petrov 的 *Database Internals* 一书为基础，把课堂上枯燥的公式放到一边，从实际应用的角度讲解 B 树（B-Tree）。问题很直接：当一组键值对已经放不进内存时，怎样设计适合磁盘存储的数据结构？磁盘读写比 RAM 慢得多，而且每次都要按整页操作。因此，存放在磁盘上的二叉搜索树（BST）几乎每比较一次键就要访问一次磁盘。B 树通过在一个节点中集中存放数百个键（即采用较高的分支因子）来解决这个问题，这样每读一次磁盘就能比较更多的键。

接着，作者介绍了一些实现细节。槽式页（slotted page）由页头、数据槽和指针数组组成，可以重新排列键而无需移动数据。缩短内部节点中的分隔键，可以在同一节点里容纳更多键。使用溢出页时，长键的前缀保留在主页上，避免大多数查询多读一次。兄弟节点指针则支持直接进行范围扫描，无需回到父节点。文章最后介绍了惰性 B 树、FD-Tree 和 Bw-Tree 等变体，并指出，虽然这些实现层面的优化不会改变 Big-O 复杂度，但会显著影响数据库的实际性能。

## [SQL NULLs are Weird!](http://raymondtukpe.com/sql-nulls-are-weird.html)

作者分享了在使用 Convoy 和 LiteQueue 时遇到的一个出人意料的现象。在 SQL 中，`NULL = NULL` 的结果是 NULL，因为 NULL 代表未知值。这样一来，UNIQUE 约束会把每个 NULL 值视为不同的值。因此，即使对某列或一组列设置了唯一约束（如 `UNIQUE(email, deleted_at)`），只要其中有 NULL，仍可能出现多条“重复”的记录。作者在 SQLite、PostgreSQL 和 MySQL 中验证了这种行为。SQLite 的文档也承认这里并不一致：UNIQUE 把 NULL 值视为不同，SELECT DISTINCT 和 UNION 却把它们视为相同。

为保证唯一性，文章提出两种办法。第一种是添加一个自动生成的列，用 `COALESCE` 把 NULL 替换为某个固定值。这样会让表变宽，而且两条记录的电子邮件地址和删除时间都相同时，仍然会发生冲突。第二种是作者推荐的做法：在 `email` 列上创建一个条件为 `deleted_at IS NULL` 的部分唯一索引。它只约束尚未删除的记录，因此更节省存储空间，也更不容易出错。此外，现代数据库管理系统还支持用 `IS [NOT] DISTINCT FROM` 明确地比较 NULL 值。

## [Understanding JVM Garbage Collector Performance](https://mill-build.org/blog/6-garbage-collector-perf.html)

Li Haoyi 在 Mill 博客上的这篇文章，从理论基础到实测数据，带你了解 JVM 的垃圾收集器（GC）。作者先介绍一个简单的复制式 GC。它从根出发沿引用找出仍然存活的对象（live-set），把这些对象复制到堆中空闲的另一半，再清空原来使用的那一半。作者也将它与引用计数比较，后者无法压缩堆，也无法回收循环引用的对象。从这一模型可以得出几个重要结论。分配内存的开销很低。暂停时间与存活对象集合的大小成正比，和垃圾的数量无关。堆相对于存活对象集合越大，GC 的开销就越低。

作者在 Java 23 上对 G1（默认 GC）和 ZGC 进行测量，结果验证了这些判断。增加内存可以提高吞吐量，暂停时间则不会缩短。得益于分代优化，短生命周期的对象回收得快得多。如果你愿意把分配的内存增加到原来的约两倍，ZGC 可以把暂停时间降到几毫秒（当堆至少为存活对象集合的四倍时，暂停时间就只剩几毫秒）。总结部分给出了一些实用建议。可以把大块数据放到进程外（SQLite、Redis、Memcached），以缩小存活对象集合。对放在进程内的 LRU 缓存要谨慎。把多个小进程合并成一个大进程，也可能导致暂停时间变长。

## [A Deep Dive into JVM Start-Up](https://www.youtube.com/watch?v=ED1oc7gn5uY)

在执行那行熟悉的 `System.out.println("Hello World")` 之前，JVM 已经在幕后做了大量工作。这段来自 Java 官方 YouTube 频道的演讲带你走完整个 JVM 启动流程，从解析参数、检查系统资源和设置环境，到加载、链接和初始化类。这些是 JVM 为你的应用“创造宇宙”所做的工作。

视频最后介绍了 Project Leyden 即将带来的变化，有望显著缩短 JVM 的启动时间并提升其性能。对于想深入了解自己每天使用的核心平台的 Java 开发者，这是一份有帮助的参考资料。

## [Parallel processing with Virtual Threads - A comparative analysis](https://www.dhaval-shah.com/parallel-processing-virtual-threads-reactor-vs-jdk/)

作者此前比较了 Spring Core Reactor 和 JDK 21 的并行处理方式，这次评估两种方式在虚拟线程（virtual thread）上的表现。文章回顾了操作系统线程的局限：占用资源多、并发线程数有限、阻塞操作会削弱可扩展性，而且上下文切换成本高。Project Loom 的虚拟线程由 JVM 管理，创建和阻塞的成本都很低，可以创建多达数百万个，尤其适合 I/O 密集型任务。作者给出了两个版本的源代码。一个将 `CompletableFuture` 与 JDK 的虚拟线程执行器一起使用，另一个在同一个执行器上运行 Reactor 的 `Flux` 和 `Mono`。

使用包含 100,000、250,000 和 500,000 个对象的列表进行测量后，结果显示 JDK 版本比 Reactor 快得多，而且对象越多，差距越大。另一方面，JDK 版本占用的老年代（Old Gen）内存明显更多，GC 暂停时间更长，GC 消耗的 CPU 时间也更多。不过作者认为，这些差异对应用的延迟没有显著影响。文章的结论是，使用虚拟线程时，JDK 显然是更好的选择。使用传统平台线程时，Spring Core Reactor 则略快一些。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![A Cheatsheet On Message Queues](https://substack-post-media.s3.amazonaws.com/public/images/2ae8b491-b794-446b-8ca5-25ac552161be_1417x1600.png)
![From Monolith to Microservices: Key Transition Patterns](https://substack-post-media.s3.amazonaws.com/public/images/015e9750-7334-424b-b0c4-9c39bc5dd2d2_1600x1596.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

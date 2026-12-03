---
title: "Newsletter #139"
date: 2026-10-07
tags: ["AI-Assisted", "PostgreSQL", "Go", "Performance", "Distributed Systems", "Database", "Networking"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #139。*

## [What Go Taught Us About Java Garbage Collection](https://dev.to/codenameone/what-go-taught-us-about-java-garbage-collection-25ha)

作者将 ParparVM（Codename One 的虚拟机，把 Java 转译为 C 并进行 AOT 编译）和 Go 作了比较。起初作者以为 Go 的速度来自栈分配，后来发现 Go 运行时在选择垃圾回收时机和分摊 GC 工作方面也有不同。第一步是降低原本为 24 MB 的最低分配阈值，吞吐量和 p99 几乎没变，但 RSS 从 98 MB 降到了 38 MB。团队试过让阈值随着存活对象集合变化，但计数器没有完整计入存活对象，包括未填满的页、mutator 持有的页和大对象，所以他们最后只把这个下限做成了构建选项。在 `GcPause` 基准测试中，单个标记线程的最坏停顿时间为 2.2–3.3 秒，使用四个标记线程后降到 0.3–0.9 秒，Go 则约为 20 ms。团队还加入了 mutator 协助机制，分配内存的线程进度过快时会自行标记一批对象，无需等待。

第二项改进涉及图片缓存。此前，ParparVM 的 `WeakReference` 像普通字段一样持有被引用对象，实际上是强引用。iOS 则使用一张强引用表，收到内存警告就把整张表清空。新的 PR 把被引用对象移到 `Reference` 中，让转译器生成用于发现引用的代码，而不是像强引用边那样进行追踪，回收器自行决定保留还是清除软引用的对象。危险的情况是，线程在标记过程中调用 `get()`，可能拿到指向已释放对象的指针，所以团队通过起始快照（snapshot-at-the-beginning）屏障记录读取操作。过滤掉已标记的对象后，终止阶段的轮数从 32 降至 1。每次 `get()` 都会更新对象的“新鲜度”，让常用图片留得更久。在 160 MB 的上限下，命中率从 87.99% 升至 97.44%，内存占用还从 91 MB 降到了 82.1 MB。

## [How We Built a Real-Time Stock Pricing System at Scale](https://itnext.io/how-we-built-real-time-stock-pricing-at-mofid-brokerage-031015ce1301)

伊朗最大的证券经纪公司 Mofid 需要实时展示股票和基金价格。团队用 C++ 从交易所核心系统读取数据，再以 Protobuf 格式推入 Kafka。通常每秒约有 1900 条消息，行情波动大时可达到三倍。后续分发采用 Redis Pub/Sub，因为价格数据可以被新值替代，漏掉一次更新还有下一次，至多一次的投递语义已经够用。Redpanda Connect 把数据从 Kafka 转到 Redis，省去了编写中间服务的工作。客户端采用 SSE，因为只需要单向推送，普通 HTTP 就能运行，而且浏览器原生支持。团队用 `eventsource` 包发送身份验证请求头，批量处理更新以避免界面频繁重绘，离开页面时关闭连接，并在应用变更流之前先通过 API 获取价格快照。

在 .NET 后端，每个 Redis 频道都由一个托管服务写入有界的 `System.Threading.Channels`，容量为 10 万条消息，满时丢弃最旧的一条。协调器为每个用户创建单独的频道，根据当前打开的页面，只发送用户需要的数据。团队通过 Unleash 的功能开关逐步发布，将覆盖范围从 30% 扩大到 100%。最终由六个 pod 支撑数万条并发连接，每个 pod 在高峰期约占用 55 MB RAM 和 20% CPU，最拥挤的队列也只有 15 条消息。团队的经验包括使用 `X-Accel-Buffering: no` 关闭代理缓冲，在客户端断开时释放频道以防内存泄漏，以及每 20 秒发一次心跳来维持连接。

## [Saving another 100TB of RAM with math (and Rust)](https://blog.cloudflare.com/saving-100-tb-of-ram-with-math/)

Cloudflare 缩减了 `pingora-ketama` 的内存开销，又腾出了超过 100 TB 的 RAM。这是一致性哈希库，Pingora Backend Router 用它按 URL 路由请求。问题出在哈希环上。由于合规要求和缓存功能的需要，每种功能组合都需要独立的环，有些进程为此占用多达 6 GB 内存。第一步是缩小环上的每个点。旧结构体由 `hash: u32` 和 `index: u32` 组成，共 8 字节。把 `index` 改为 `u16` 没有用，因为 Rust 的对齐规则仍会将结构体填充到最大字段大小的整数倍。因此，团队改用 `[u8; 6]` 数组配上读取函数，减少了 25% 的内存用量。

第二步是减少点数。团队推导出了每台服务器有 k 个点时负载偏差的精确公式，发现收益递减得很快。有 100 台服务器时，NGINX 默认的 160 个点已经把偏差从约 99% 降到 8%。到了 10 万个点，最后 9 万个点只让误差再降低 0.7%。点太多时，32 位哈希碰撞甚至会让误差重新上升。最终，点数减少了 90%，误差几乎没变。更换哈希环会让大部分缓存失效，把负载推回源站，所以团队把新旧两个环都留在内存中，按每个请求的哈希选择用哪个环，再逐步提高切换的流量比例、扩大到更多数据中心组，整个过程中都可以回退。文章的经验是，规模足够大时，几字节就能累积成几百 TB，看似理所当然的默认设置也值得用数据重新验证。

## [Postgres DELETE Can Actualy Scale](https://www.dbos.dev/blog/scaling-deletions-in-postgres)

PostgreSQL 的 `DELETE` 通常被认为很慢，所以不少高性能系统改用 `TRUNCATE` 或直接删除整个分区。DBOS 团队需要 `DELETE` 提供的灵活性。他们的持久化工作流引擎每秒运行数万个工作流和步骤，还必须根据数据保留策略删除数据。`DELETE` 之所以开销大，原因在于 MVCC。被删除的行不会立即消失，只会用删除事务的 ID 加以标记，留下等 autovacuum 清理的死元组。索引没有删除标记，所以每次扫描索引仍要访问表，确认对应的行是否已经失效。

最初的设计使用带 `ON DELETE CASCADE` 的外键。这能保证数据完整性，但一个工作流的步骤分散在不同时间，每次删除都会访问另一个数据页，以至于删工作流比运行它们还慢。团队移除了外键，先从工作流表删除数据，再按创建顺序分批清理附属表，利用缓存的局部性。用 `NOT EXISTS` 做反连接，可以保证只删除已删除工作流的数据，避免影响仍在长时间运行的工作流。接下来的问题是，基于 `created_at` 索引查找截止点有时要花约 20 分钟。autovacuum 一旦跟不上，数百万个死元组就会堆在索引开头。在每轮删除前后手动运行 `VACUUM`，解决了这个问题。这些改动合起来让删除速度提升到原来的约十倍。代价是应用要自行维护各表之间的一致性，但仍可以为不同类型的工作流设置不同的保留期限。

## [Where PostgreSQL stores row locks](https://boringsql.com/posts/row-locks-on-the-page/)

PostgreSQL 没有专门存放行锁的内存表。行锁直接写进元组头部。原本存放删除事务的 `t_xmax` 字段也存放持有行锁的事务，而 `t_infomask` 中的标志位表示锁模式，以及 `t_xmax` 是否只代表锁。因此每次加行锁都要写入数据页。提交时也不会清除锁标记，事务结束后它便失效，之后会由 VACUUM 或下一个加锁者覆盖。行锁有四种级别。检查外键时获取 `FOR KEY SHARE`，不改动键列的 `UPDATE` 获取 `FOR NO KEY UPDATE`，`DELETE` 和更新键列则获取 `FOR UPDATE`，与其他所有级别冲突。因此，在父行上使用 `FOR UPDATE` 会阻止所有插入引用该行的子行的语句，`FOR NO KEY UPDATE` 往往更合适。

等待的会话会等待持锁事务的 `transactionid` 锁，并另外获取一个 `tuple` 锁来排队。`pg_locks` 只能看到这些等待项，看不到谁持有行锁。两个事务同时锁定一行时，`t_xmax` 会存放一个 MultiXactId，指向 `pg_multixact` 目录中的成员列表。文章举了一个例子，一个长事务在父行上持有锁，同时 5000 条自动提交的插入语句产生了 5000 个单独的 multixact。每个成员约占五字节，2^32 个成员的上限相当于约 20 GB，用尽时会报错 `multixact "members" limit exceeded`。即使没有死元组，数据库也可能碰到 multixact 的防回绕阈值。文章建议监控 `mxid_age()`、`relminmxid` 和 `next_multi_offset`。

## [A 40ms Go GC pause caused by swap](https://frn.sh/go-gc/)

作者启用 swap 来应对突发的内存用量增长，却发现 Go 的垃圾回收器（GC）有时会让整个程序停顿（stop-the-world）长达 40 ms，而中位数只有约 51 µs，最坏情况约为中位数的 800 倍。系统里有一个 cgroup，包含两个进程。一个 Go 进程用 `io.ReadAll` 读取数据，再用 `proto.Unmarshal` 解码，另一个是几乎处于空闲状态的 HTTP 服务器。作者原先以为内核按 cgroup 回收内存，所以两个进程会同时被换出到 swap，GC 和 swap 应该很难互相干扰。结果这个假设是错的。

作者用 BPF 统计程序停顿期间的缺页异常，发现最严重的一次停顿持续了 39,902 µs，出现 228 次缺页，仅处理这些异常就用了 39,013 µs。用 `addr2line` 转换地址后，发现缺页发生在 `runtime.(*spanSet).reset` 和 `runtime.nextMarkBitArenaEpoch` 中，处于清扫结束、GC 开始新一轮回收的阶段。原因是 Go 运行时把 GC 管理用的元数据保存在堆外，这些区域会重复使用，却很少被访问。内核按页面的老化程度回收内存，于是把它们换出到 swap。GC 暂停所有 goroutine 再读取这片区域时，每次缺页都得等磁盘读取。此时别的 goroutine 都已停下，因此延迟会影响整个程序。分配内存也变慢了。构建一条 511 KiB 的消息通常用 3–5 ms，使用 NVMe 时却会升至 105 ms，使用网络磁盘时则升至 903 ms。作者的结论是，swap 本身没有问题，只是和这类负载下的 GC 配合不佳。

## [How to optimize when you can’t do anything!](https://hdombrovskaya.wordpress.com/2026/08/25/how-to-optimize-when-you-cant-do-anything/)

Hettie Dombrovskaya 讲述了一次 PostgreSQL 查询优化，惯用的方法全都行不通。目标表没有分区，大小为 750 GB，有 160 亿行。一条生产查询突然开始变慢，有时几秒，有时几分钟。它查找从 `start_date` 到 `end_date` 的区间内包含指定日期的记录，外加三个等值条件。给日期区间建 GiST 索引本是理想选择，但在 160 亿行上建立索引要花超过 24 小时。现有最好的索引是 `(a, start_date, end_date)`，偏偏 `a` 是选择性最差的列，而目标日期较近时，`start_date` 上的条件会匹配几乎所有行。

作者试着给 `start_date` 加下界，但客户需要所有记录，范围不能仅限于近期。取 `start_date` 按 `a` 列分组后的最小值也没用，因为这个值可能非常早。为客户列出的组合建部分索引后，查询耗时降到 100 ms 以内，但只对那组组合有效。解决办法来自客户的电子表格，其中记录了每种 `(a, b, c)` 组合首次出现的日期。作者把这份 2000 多行的清单导入映射表，再用该日期作为 `start_date` 的精确下界。查询在 100 ms 内完成。由于清单位于另一个数据库中，最终版本改用只读外部表，速度依然很快。经验是，无法建立新索引时，可以用一张小表来充当“索引”。了解真实数据和查询目的，才是最有力的优化工具。

## [Four ways to do super fast packet processing in Go](https://toonk.io/packetio/)

Andree Toonk 认为，用 Go 处理数据包很容易，难的是在网卡和程序之间快速传递数据包。不同机制有各自的工作方式，所以他写了一个叫 packetio 的 Go 库，用同一套 API 封装四种后端。AF_PACKET 是 tcpdump 使用的套接字，易于设置，几乎到处都能运行，但数据包要经过内核的大部分处理路径。AF_XDP 在驱动里尽早截获数据包并送入与应用共享的内存，网卡仍由 Linux 管理，所以 SSH 和 ARP 仍能正常工作。DPDK 是历史较长的用户态框架，学习难度较高。mlx5 Direct Verbs 则让应用直接与 NVIDIA ConnectX 网卡的硬件队列通信。切换后端主要只需更改 `Open` 调用。

测试使用两台装有 ConnectX-6 Dx 100G 网卡的 AMD EPYC 机器，数据包为 64 字节，对应每秒约 1.488 亿包。CPU 用量按整台机器测量，包括内核处理 softirq 的时间。接收方面，AF_PACKET 用了 52.8 个核心，每秒却只能处理 230 万包。AF_XDP 用 11.4 个核心达到每秒 1.465 亿包。Direct Verbs 和 DPDK 都达到了每秒 1.486 亿包，分别占用 10 个和 8 个核心。发送方面，DPDK 只需 3 个核心，AF_XDP 则需要 20 个。转发时 Direct Verbs 领先，用 12 个核心达到每秒 1.474 亿包。值得注意的是，AF_XDP 的 softirq 消耗了大量 CPU，只测 Go 进程时很容易漏掉这部分。作者建议在 ConnectX 网卡上使用 Direct Verbs，在常见的 Linux 硬件上用 AF_XDP，需要广泛的驱动支持时用 DPDK，只在观察数据包时用 AF_PACKET。

## [How Uber Protects Against Retry Storms](https://www.uber.com/us/en/blog/protecting-against-retry-storms/)

在 Uber，重试策略是一律统一应用的。服务只能控制重试次数，判断不了何时应该重试，因为很难区分故障是服务本身造成的，还是从下游传上来的。遇到短暂故障时这没什么问题，但一个服务过载时，重试会进一步加重它的负担，而且每过一层调用都可能继续放大。在一条由七个服务组成的调用链上，每层重试一次，最深一层的负载就会变成原来的八倍。10% 的重试预算会把这个数字压到约 1.33 倍，但仍无法反映服务之间的放大效应。只有故障彼此独立且随机发生时，重试才有用。

Uber 的解决办法是给错误确定归属。如果一个服务的错误源自失败的下游调用，那只是症状。真正引发错误的服务才拥有这个错误。Service Dependency Analysis 组件对照传入和传出的错误，添加 `x-uber-error-claim` 头字段。只有调用错误归属服务的那一跳才会重试。向上游传递错误时会移除归属标记，避免更上层继续重试。这个机制内置于共享的重试中间件，服务无需编写额外代码就能获得保护。2025 年 11 月 18 日发生故障时，一个在调用链中深度超过五层的核心服务大量报错。如果只使用重试预算，发往它的流量会增加 46–135%，但系统拦下了 950 万个多余请求。重试风暴波及的最大范围从 25 层降到 3 层，平均范围则从 20 层降到 2 层。

## [The Real Cost of a Single Insert in Postgres](https://www.tigerdata.com/blog/real-cost-of-single-insert-in-postgres)

文章测量了 PostgreSQL 16 中一条 `INSERT` 实际写入的字节数，再与发出的数据量相比，得到写放大系数。实验表有三个索引，每行约 40 字节。单看存储，每个元组为 MVCC 附带 23 字节的头部，对齐填充后占 24 字节，再加上数据页上 4 字节的行指针，所以一行占 68 字节，是实际数据的 1.7 倍。所有索引都在同一个事务里同步更新。三个索引意味着遍历三次 B 树、修改三个叶页。递增的时间键让所有插入都集中在最右侧的叶页，而键值种类较多的索引会让插入分布在整棵树上，所需的页很少已经在缓存中。每次向堆表和各个索引插入，都会分别生成一条 WAL 记录，因此每行共生成四条。

实验插入 10 万行，用 `pg_current_wal_lsn()` 和 `pg_stat_wal` 测量。检查点刚过时，写放大系数为 10.74，因为页第一次被修改时必须把整页写入 WAL。没有检查点时系数为 8.73，移除全部索引后则只剩 2.44，意味着约 70% 的 WAL 来自索引维护。在稳定状态下，每行 40 字节的数据约需 345 字节的 WAL，每秒插入 5 万行就会产生 17 MB/s 的日志。作者按风险从低到高给出建议，先用 `COPY` 或多行 `INSERT` 合并写入，再删除未使用的索引（查看 `idx_scan`）、启用 `wal_compression`，最后调高 `max_wal_size` 和 `checkpoint_timeout`。文末，Tiger Data 介绍了自己的列式存储引擎。

---
title: "Newsletter #134"
date: 2026-10-02
tags: ["AI-Assisted", "PostgreSQL", "Database", "Performance", "Security", "Linux", "AI Agents"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #134。*

## [The startup's Postgres survival guide](https://hatchet.run/blog/postgres-survival-guide)

Hatchet 的 CEO Alexander Belanger 把大约两年的生产 Postgres 运维经验整理成一份实用手册，处理故障时比官方手册更方便查阅。模式设计上，建议用标识列或 UUID 做主键，始终使用 `timestamptz`，而规范化拖慢查询时可以考虑 `jsonb`。读查询应尽量通过主键连接，`ON` 中的列和 `WHERE` 中的列一样需要索引，复合索引则将 `ORDER BY` 的列放在末尾并匹配排序方向。写查询要保持事务简短，事务里别调用外部服务，大表用 `CREATE INDEX CONCURRENTLY`，迁移以添加为主，新增检查约束时用 `NOT VALID`。连接成本很高，应使用连接池，优先考虑 PgBouncer 或 `pgxpool`。查询规划器是个会泄漏底层细节的抽象，决策依赖 `pg_stats` 里的统计信息。排查时用 `EXPLAIN (ANALYZE, BUFFERS)`，再到 explain.dalibo.com 可视化，并避免过度做微小优化。

进阶部分谈到批量写入，例如用 `pgx` 的 `SendBatch`，可将吞吐量提升到约 10 倍。还可以通过 `pg_stat_activity` 监测 autovacuum，并留意事务 ID 回卷。表膨胀优先用 `pg_repack`，避免 `VACUUM FULL`；索引膨胀用 `REINDEX INDEX CONCURRENTLY`。Hatchet 用 `FOR UPDATE SKIP LOCKED` 实现任务队列，并管理不同实例间的租约。分区能让 autovacuum 分别处理每一部分，也能近乎瞬时地删除旧数据，很适合时序数据。迁移超大表时，可以用触发器复制新写入，在事务外分批回填，并靠唯一性约束避免重复。

## [What is Orasort? understanding Oracle’s Sorting Aglorithm In Simple Terms](https://deepsystemstuff.com/how-oracles-secret-column-sorting-technique-became-public-after-its-patent-expired-making-sorting-5x-faster/)

Nadeem Shaikh 介绍了 Orasort，这是一种由 Oracle 申请专利、署名为 Mark Callaghan 的排序技术。据文章说，这项专利的 20 年期限在 2024 年结束，技术已进入公有领域，能让数据库排序最多快 5 倍。传统的字符串比较逐字符进行，所以同一域名的邮箱等拥有较长公共前缀的值，需要做许多次比较。Orasort 一次取每个值的 8 字节，转成正好能放进 CPU 寄存器的 64 位整数，然后比较一次。如果这 8 字节已经分出先后就停止，相同才继续看下一组。

排序还结合了其他做法。数据库只把键和记录 ID 装进内存缓冲区，省去整行数据。数据量相对内存太大时，例如有数百万行，就将其切成多块放在磁盘上，逐块装入处理。已排序的结果在排序继续时异步写回磁盘，最后再合并各块。作者认为 MySQL、PostgreSQL 等开源数据库已经整合或正在试验这个思路，云供应商也可以通过节省 CPU 周期来降低成本。不过，文章没有为提速 5 倍、专利或采用情况提供出处，更适合把它当作对思路的直观介绍，而不是准确的参考资料。

## [Fornax's Guide To Ridiculously Fast Ethernet](https://docs.pixeldrain.com/posts/2024-03-07_network_optimizations/)

文件分享服务 pixeldrain 的运营者 Fornax 租下一台配备 100 GbE 的服务器，以为马上就能用，结果只跑到约 20 Gbit/s 就崩溃了。他用一年多时间读网卡手册和内核代码，做性能剖析，甚至打了内核补丁，最终达到 100 Gbit/s，并总结了完整配置。sysctl 方面，将 BBR 与队列规则 `fq` 搭配，因为 BBR 不会在丢包时骤降吞吐量。开启 Cloudflare 开发、从 Linux 6.5 起提供的 `tcp_shrink_window`，让 TCP 缓冲区的内存用量降低约 80%。此前，1 TB 内存的服务器在高峰期也会耗尽内存。按带宽时延积把单个连接的缓冲区上限提高到 1 GiB，并将 `tcp_mem` 从默认约 5% 调到内存的 40～60%。

硬件方面，ConnectX-5/6 网卡表现最好，内核自带驱动就够用。用 ethtool 将通道数与核心数对齐，把环形缓冲区设为最大，并关闭自适应中断合并，改用固定的 100 µs。在 BIOS 里设为 NUMA NPS1，并对 128 核及以上的机器关闭 SMT。影响最大的是关闭 IOMMU，让网卡在负载下稳定运行。作者也撤掉 nginx、Caddy 等反向代理，因为每个请求会多次跨越内核边界，改由 Go 的 HTTP 服务器直接处理，并借助 `SO_REUSEPORT` 做无停机重启。HTTP/2 优先，HTTP/3 的吞吐量不到其一半，因此没有采用。最后，系统改用精简的 Debian 和当时最新的内核，因为 6.8 和 6.19 对 TCP 性能都有明显改善。

## [Parity before cutover](https://alexocallaghan.com/parity-before-cutover)

Alex O'Callaghan 讲了一个许多团队依赖的服务，同时存在两个版本。生产版用 Python 2 跑在本地服务器上，现代化的 Python 3 版则留在独立分支，等着迁到云上替换旧版。这种一次性升级，无论是重写还是长期维护分支，都会把风险集中到最后一次切换，也让反馈来得太晚。紧急修复要先给旧版做一遍，再移植到新版，不然就容易忘记。新旧行为的差异只有切换后才暴露，很难追溯。

作者没有直奔云上的新版本，而是建议「先退一步再前进」：先在旧基础设施上跑现代化版本。旧服务器的操作系统最高只支持 Python 3.6，团队没有设法绕过，而是把服务从 3.7 降到 3.6，再在运行时按环境选择配置，让同一个代码库既能部署到旧服务器，也能部署到 Kubernetes。此后每次发布都进入两套环境，差异在小步迭代中立即露出，旧基础设施仍可作为后备。等两边代码完全一样，上云切换就只变动基础设施，一次只改一个变量。变更拖了数月或一直在等别的团队，可能说明它同时做了太多事。可以找出能立刻发布的中间状态，即使它看起来像倒退。

## [The new Go JSON API: twice as fast, or 1.5x slower?](https://lemire.me/blog/2026/08/29/the-new-go-json-api-twice-as-fast-or-1-5x-slower/)

从 Go 1.27 起，标准库默认提供 `encoding/json/v2`。它的 `Marshal` 和 `Unmarshal` 看上去与旧 API 几乎一样，但 Unicode 校验、大小写敏感性等行为不同，不能直接替换。旧 API 也已基于新引擎重写。Daniel Lemire 比较了三种配置：原版 `encoding/json`（用 `GOEXPERIMENT=nojsonv2` 构建）、基于 Go 1.27 新引擎的旧 API，以及直接使用 `json/v2`。基准使用 simdjson 的 `twitter.json`、`canada.json` 和 `citm_catalog.json`，将数据解析为 `any`，在 Apple M4 Max 和 Intel Xeon Emerald Rapids 上以单核运行。

只升级到 Go 1.27、不改代码，旧 API 的序列化速度就最高接近翻倍。例如，`twitter.json` 从 198 提升到 374 MB/s。两个文件的反序列化也变快了，但 `canada.json` 从 128 降到了 106 MB/s。与原版相比，`json/v2` 的反序列化快 1.5～2.3 倍，序列化快 1.2～3 倍。不过，在对 10,000 个固定模式的小结构体进行往返测试时，`json/v2` 仍然更快地反序列化，但序列化比原版慢约 1.5 倍。而 Go 1.27 的发布说明称其序列化性能与原版相当。作者的结论是，新 API 的反序列化在各用例中都更快，序列化则取决于数据类型。迁到 `json/v2` 前应测试实际负载，尤其是结构体序列化。

## [A deep dive into DeepSec](https://flaviocopes.com/deepsec/)

Flavio Copes 研究了 Vercel 的开源 AI 安全扫描工具 DeepSec（Apache 2.0）。与只审查拉取请求中改动的工具不同，它会扫描整个仓库，包括从未审查过的旧代码。第一步是在本地运行快速、免费的模式扫描，将文件路径匹配与正则表达式结合。随后 Codex 或 Claude Code 阅读被标记的文件，追踪数据流，识别现有防护，记录发现的问题、严重性、置信度和修复方法。第二轮由另一个智能体逐条核实，之后用成本更低的分流步骤分配 P0 至 P2 优先级。所有状态保存在 `.deepsec/`，方便继续运行。

Copes 通过 ChatGPT 套餐使用 Codex 扫描 flaviocopes.com，共检查 729 个文件，得到 504 条发现，其中 1 条严重、16 条高危。不过，其中 462 条集中在站点的浏览器端工具。作者让 Codex 按根因归并，并把真正的生产风险与脚本、示例区分开，最终将范围缩小到支付、课程恢复和公开表单流程。DeepSec 无法证明仓库安全，仍会误报，也会把代码交给模型提供商。原始发现数量容易误导，应先看不可信输入在哪里触及身份认证、私人数据、资金或基础设施。

## [imthenachoman/How-To-Secure-A-Linux-Server: An evolving how-to guide for securing a Linux server.](https://github.com/imthenachoman/How-To-Secure-A-Linux-Server)

这是一份开源的 Linux 服务器安全指南，使用 CC BY-SA 4.0 许可，获得了超过 31,000 个 star。它来自作者自己搭建 Debian 机器时的笔记。相关知识散落在许多文章中，而大多数人不会天天装 Linux，容易忘掉基础步骤。服务器一上线就可能成为目标，攻击者可能悄悄复制数据，或把机器变成 DDoS 攻击的一个节点，而你毫不知情。作者建议先读这份指南，再读 CIS Benchmarks，并以 CIS 的建议为准。

SSH 部分介绍公私钥、用 `AllowGroups` 限定登录人员、收紧 `sshd_config`、移除过短的 Diffie-Hellman 密钥和启用双因素认证。基础部分包括限制 `sudo` 和 `su` 的使用者，用 FireJail 在沙箱里运行应用，保护 `/proc`，要求强密码并自动更新安全补丁。网络部分用 UFW 做防火墙，并讨论 Docker 绕过 UFW 的修正方法。PSAD 可根据 iptables 日志发现攻击，Fail2Ban 和 CrowdSec 可阻止应用遭受异常访问。检查部分介绍 AIDE、ClamAV、Rkhunter、logwatch、Lynis 和 OSSEC。最后的「危险区」列出需要谨慎考虑的改动，如加固内核 sysctl、给 GRUB 设置密码或禁用 root 登录。社区也提供了自动执行这些步骤的 Ansible playbook。

## [Postgres 19: How Our Advice Has Changed Since We Wrote It](https://www.crunchydata.com/blog/postgres-19-how-our-advice-has-changed-since-we-wrote-it)

Crunchy Data 的 Christopher Winslett 重读了有关数据导入、存储、索引和分区的旧文，其中大部分针对 Postgres 10 或 11。他根据 Postgres 19 测试版检查哪些建议仍然适用。18 引入的异步 I/O 加速了顺序扫描、位图堆扫描和清理；19 加入 I/O worker 自动伸缩、`EXPLAIN (ANALYZE, IO)` 和并行 autovacuum，并默认关闭 JIT。`COPY` 也越来越强，可用 SIMD 解析 CSV、支持 `ON_ERROR set_null`、跳过多行表头、直接输出 JSON，并在分区表上执行 `COPY TO`。LZ4 成了默认的 TOAST 压缩算法，不过旧数据保留原来的压缩方式。内置 `REPACK`（带 `CONCURRENTLY`）可以取代 `VACUUM FULL` 和 `CLUSTER`。

索引方面，BRIN 增加了适用于排序不完美的数据的 `minmax_multi` 运算符类，以及适用于 UUID 等值查询的 bloom 类。18 起的 B-tree 跳跃扫描，在首列不同值较少时，也能用复合索引处理按后续列筛选的查询，因此有时能删掉多余的单列索引。分区增加了 `MERGE PARTITIONS` 和 `SPLIT PARTITION`，两者都会持有 `ACCESS EXCLUSIVE` 锁，应留在维护时段运行。核心建议依旧有效：批量导入用 `COPY`，存 JSON 用 `jsonb`，分区首先服务于数据生命周期管理。Postgres 19 让这些做法更容易执行。思路可以保留，更新命令和设置，并在升级后用 `EXPLAIN (ANALYZE, BUFFERS, IO)` 核查结果。

## [How we saved 100 terabytes of memory by optimizing 1.1.1.1’s DNS cache](https://blog.cloudflare.com/dns-cache-memory-optimization-1111/)

Big Pineapple 是用 Rust 编写的平台，为 Cloudflare 的 1.1.1.1 等 DNS 服务提供支持，缓存里有超过 2,500 亿条记录。到了这个规模，每条多浪费一字节，全系统就多用 250 GB 以上。条目写入后不会再改，但字段仍使用带容量和额外分配的 `Vec` 与 `String`。此外，每条记录都占用与最大 DNS 记录类型相同的大小，A 和 AAAA 有大量填充。团队用模拟实际流量的基准和自定义分配器跟踪每条记录的内存，也测了吞吐量和延迟，避免拖慢系统。

团队做了五项修改：将 `Vec` 和 `String` 改为 `Box<[T]>` 和 `Box<str>`；把三张记录列表合并，用 `u16` 偏移量标记各部分；当所有者名称与查询名相同时省略它；将 TXT、NAPTR 等较大的枚举变体放在 `Box` 后面；最后，把所有记录以紧凑的网络传输格式字节存入一次分配。于是 A、AAAA、TXT 等记录可以直接复制到响应，不必解析。测试中，每条记录从 953 降到 420 字节，下降 56%；插入吞吐量增加 43%，查询延迟降低 19%。生产环境的 p99 常驻内存从 9.3 GB 降到 5.3 GB，总共节省约 100 TB，相当于约 130 台服务器的内存。Cloudflare 计划用省下的内存扩大缓存，提高命中率，减少上游查询。

## [Agentic Code Quality](https://addyo.substack.com/p/agentic-code-quality)

Addy Osmani 认为，传统代码审查赶不上智能体生成的代码量，质量控制应进入智能体周围的执行框架、环境和系统。软件质量越来越取决于这些约束。它们包括单元测试、属性测试、验收测试，以及用来检验测试能否抓住刻意植入缺陷的变异测试，也包括圈复杂度等指标。可以略过多少代码阅读取决于风险。原型或一次性代码可以少读，重要代码需要人工查看或非常严格的约束。目标是让环境提供可信的反馈，同时让智能体的失败少造成损害。

约束应当在三个时点生效：开始前、工作中的反馈阶段和进入生产环境的边界。每层检查各自负责类型安全、性能或安全扫描等具体事项。编译器、失败的测试、安全策略和 CI 尽早形成「背压」，无需把问题全压在最后的审查上。改动多到超出验证能力时，团队可以增强验证体系、降低代码生成速度，或降低质量标准。最后一种是作者最不愿选的。人的注意力有限，应留给意图、审美和架构方面的细微判断，只在自动防线失效时再让人介入。

### Bonus

**视频：**
[How the JVM Really Works](https://www.youtube.com/watch?v=bF28LFPjFsI)
> ByteByteGo 的视频解释了 Java 虚拟机内部怎样工作，从 Java 代码编译成字节码，一直讲到机器执行。

**图片：**
![MCP vs RAG vs AI Agents](https://substackcdn.com/image/fetch/$s_!tsAw!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb0fa724e-feb3-4ec6-9c53-50437d9cf884_2484x3002.png)
![9 Distributed Systems Patterns You Should Know](https://substackcdn.com/image/fetch/$s_!aJjm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F79e409f6-979a-4756-9366-de84824ab9d8_2484x3002.png)

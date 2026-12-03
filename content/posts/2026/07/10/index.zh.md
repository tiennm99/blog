---
title: "Newsletter #122"
date: 2026-07-10
tags: ["AI-Assisted", "Newsletter", "PostgreSQL", "Database", "System Design", "High Availability", "Infrastructure"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #122。*

## [The worst take in tech: new grad hiring](https://www.scottkennedy.us/new-grads)

Scott Kennedy 反驳了一种日渐流行的说法：既然 AI 会自动完成大部分入门工作，公司就该停止招聘应届毕业生。这种观点认为，新人本来靠简单任务入行，如今这些任务交给了 AI，他们就难以磨练判断力，而预算又得拿来买 token。Kennedy 认为这种想法错了。过去一年，他看到了十多年招聘生涯中最强的一批应届候选人，Replit 还把应届工程师的招聘名额翻了一番，以把握机会。充满热情、好奇心强且能力出众的人，只要得到良好指导并被委以难题，短短几年就可能超过经验更丰富的人。因为担心 AI 而错过他们，是不负责任的选择。

作者还指出了「AI 原生一代」的优势。他们和新工具一起成长，不必纠正旧习惯，因此能熟练使用 AI 编程工具。这是他在面试中经常见到的。不过，新人取得进步的方法依然如故：保持好奇，弄懂底层机制并学会深入排错；坚持从失败中学习；卡住时主动求助；寻找有挑战的环境。AI 改变了工作方式，学习能力、努力和判断力依然宝贵。

## [Parsing Gigabytes of JSON per Second](https://arxiv.org/pdf/1902.08318)

这项研究介绍了 `simdjson`，第一个既遵守标准，又能在通用处理器的单个核心上以每秒数 GB 的速度处理数据的 JSON 解析器。出发点是，JSON 在 Web 上无处不在。尽管解析早已被广泛研究，系统要接收大量文档时，它仍容易成为性能瓶颈。

`simdjson` 与其他会验证输入的解析器的区别，在于它充分使用了 SIMD 指令，让处理器用一条指令操作多份数据。因此，它只需领先的解析器 RapidJSON 大约四分之一、甚至更少的指令，同时仍完整验证 JSON 的合法性。研究团队以宽松的开源许可证发布了软件，方便他人验证结果，也方便社区采用。

## [Six SQL patterns I use to catch transaction fraud](https://analytics.fixelsmith.com/posts/sql-fraud-patterns/)

文章介绍了如何把 SQL 作为发现异常交易迹象的起点。六种模式可用于信用卡、电商和医疗支付。频次模式按时间窗口聚合交易，发现持卡人短时间内集中消费的情况。采用不同长度的窗口，既能发现几秒内的试卡行为，也能发现持续数小时的交易序列。「不可能的移动」模式通过 `LAG` 和地理距离公式，识别同一张卡在短得不合理的时间内出现在相距很远的两地。金额模式查找试卡常见的小额整数交易，或紧贴控制阈值下方的金额。可疑商户模式将每个销售点的活动与自身基线比较，以发现可能被入侵的支付终端。

异常时段模式将交易与持卡人的消费习惯比较，因此只有账户历史足够长时才可靠。最后一种模式用窗口函数预先生成距上笔交易的时间、24 小时内的总金额等派生列，把组合信号简化为几个筛选条件。任何一种模式单独使用都不够准确。同时触发三四种模式的交易极有可能是欺诈。系统仍需妥善处理 `NULL`、安排人工复核误报，并在执行窗口函数前筛选时间范围，以控制成本。

## [We replaced Redis with MySQL for inventory reservations—and it scaled (2026)](https://shopify.engineering/scaling-inventory-reservations)

Shopify 把库存预留系统从 Redis 迁到 MySQL，让预留记录与库存账本处在同一个 ACID 事务里。分别更新两套系统无法保证原子性，可能导致超卖或错误预留。新设计每件库存占一行，而不是用一个数量字段。每个商品与地点的组合按最多 1,000 行分组，以控制表的增长，让高库存的查询仍然够快。MySQL 8 的 `SKIP LOCKED` 让事务跳过锁定的行，无需等待，显著减少多人同时结账时的争用。复合主键减少每行需要的锁，`READ COMMITTED` 隔离级别避免间隙锁阻塞补货事务，一致的加锁顺序也降低死锁风险。

真正的瓶颈是连接耗尽。CPU 使用率很低，请求却在排队。团队给业务流程加标签，并在代理层测量，发现其他结账操作占用连接太久。清理并调整配置后，主库读取减少 50%，事务数量减少 33%，即使限时抢购期间，写入实例的 CPU 使用率也不到 50%。为安全迁移，Shopify 保留 Redis 作为主要数据源，同时向 Redis 和 MySQL 双写，在真实流量下对比结果，再分批切换主要数据源，全程保留回滚能力。

## [Cell-Based Architecture for Resilient Payment Systems](https://americanexpress.io/cell-based-architecture-for-resilient-payment-systems/)

American Express 把核心支付平台分成多个独立单元，每个单元都有自己的服务、数据库和配套基础设施。单元由故障边界定义，与使用哪种基础设施无关。一个单元可以出故障、接受维护或从处理流程中移除，而不影响其他单元。汇率等很少变化的参考数据会提前复制到所有单元，避免同步查询。对于经常变化的数据，交易按确定规则路由至保存正确状态的单元。全局交易路由器控制跨单元流量，阻止一个单元里的服务直接调用另一个单元。有时这意味着得复制服务，但隔离性得以维持，延迟也更低。

故障发生后，交易会用原始数据在健康单元里从头执行，避免在别处接续半途停下的工作。唯一的交易 ID 保障幂等性，使下游能够识别重复交易。流量逐步按比例切换，无需一次转移全部。平台还通过异步记录日志和加载配置来减少辅助依赖，允许非关键功能降级，以免阻塞支付流程。韧性来自清晰的故障边界和严格的架构约束，监控和重试只是其中一部分。

## [When failover isn’t safe: Building high-availability PostgreSQL on Kubernetes](https://www.datadoghq.com/blog/engineering/postgresql-ha-kubernetes/)

在模拟区域故障的演练中，Datadog 发现 Kubernetes 上的 PostgreSQL 集群无法安全地进行故障转移。网络延迟飙升后，主库继续写入并异步复制，而备用库落后得越来越多。由于延迟超过 `maximum_lag_on_failover` 的阈值，Patroni 拒绝将它们提升为主库。这避免了数据丢失，却让集群卡住，无法自行恢复写入。首要教训是，如果没有安全的故障转移候选实例，表面的高可用性就没有意义。

Datadog 后来改用混合方式。候选组里的备用库使用同步复制，只读副本维持异步，避免不必要的开销。Patroni 启用 `synchronous_mode`、`synchronous_mode_strict` 和 `synchronous_commit = remote_apply`，事务要等数据已在备用库应用后才确认。最高持久性设置下的基准测试显示，平均延迟增加 53%，吞吐量下降 34%。不过，数据中心逐步上线且留出观察期后，应用端的实际影响仍可接受。没有同步备用库可用时，系统阻止写入，避免无声地丢数据。应用收到明确错误后可以重试或排队。要平衡持久性与性能，需要监测 `SyncRep` 等待时间和同步备用库的状态。

## [From Christmas Outage to #1 App Store Ranking: An Aura Frames Postgres Scaling Retrospective](https://andyatkinson.com/postgresql-rds-scaling-aws-christmas-day-peak)

2024 年圣诞节，Aura Frames 的 PostgreSQL 数据库停机三小时。原因是 WAL 无限制增长，占满了专用日志盘。RDS PostgreSQL 14.1 默认对副本使用复制槽，要求主库在副本接收完毕前保留 WAL。副本一慢，WAL 就会堆积到耗尽空间。团队用 `max_slot_wal_keep_size` 给复制槽保留的 WAL 设了上限。`wal_keep_size` 是最低保留量，并非上限。团队宁可让落后的副本失效，也不能让主库停摆。

为准备 2025 年高峰，Aura 不再继续升级单台服务器，而是按整张表分散负载。写入最密集的十张表迁到了七个新主库，共计八个数据库。还不必对最大的表按行分片时，这个办法更务实。Ruby on Rails 应用保持单体，通过 Active Record Multiple Databases 路由查询。物理复制让迁移能够可靠完成，只中断 5～10 分钟。总 CPU 和内存资源增至约 4.7 倍。2025 年圣诞节，系统峰值达到每秒 226,000 笔事务，在十小时内维持每秒超过 100,000 笔，平均查询耗时 25 微秒。持续测试、试发布和负载测试降低了修改数据访问层的风险。对于可预见的高峰，可以临时多分配一些资源，事后用 AWS Blue/Green 缩减容量，恢复成本效率。

## [.gitignore Isn’t the Only Way To Ignore Files in Git](https://nelson.cloud/.gitignore-isnt-the-only-way-to-ignore-files-in-git/)

Git 支持三个范围的忽略规则，各有各的用途。`.gitignore` 会纳入源代码库，适合团队共享的规则。`.git/info/exclude` 在仓库的 Git 目录里，不受版本跟踪，只对本机这份仓库有效，适合私人笔记或工具等不宜放进共享 `.gitignore` 的例外。`~/.config/git/ignore` 是适用于本机所有仓库的全局忽略文件，适合操作系统或编辑器反复生成的文件，比如 macOS 上的 `.DS_Store`。

可以用 `git config --global core.excludesFile ~/.gitignore_global` 更改全局忽略文件的位置，用 `git config --global --unset core.excludesFile` 恢复默认。不清楚某个文件为什么被忽略时，`git check-ignore -v <文件>` 可以快速追溯。它会显示规则所在的配置文件、行号和匹配的模式。如果没有输出，就没有忽略规则匹配该文件。

## [The only scalable delete in Postgres is DROP TABLE](https://planetscale.com/blog/the-only-scalable-delete)

在 PostgreSQL 中，对大量行执行 `DELETE` 并不会立即释放资源，还会增加数据库的工作量。MVCC 保留已失效的行版本，让正在运行的事务仍能看到正确的数据。autovacuum 主要腾出空间供重用，通常不会缩小文件，只有尾部有空页等情况例外。索引和查询仍需检查这些失效的行。删除也会产生 WAL，且 WAL 要复制到副本，因而增加写入延迟、待清理数据和副本延迟。通过外键级联删除时，还可能意外删掉数 GB 数据。`VACUUM FULL` 能收回磁盘空间，但代价是重量级的表锁。

`DROP TABLE` 和 `TRUNCATE` 都需要独占的 `AccessExclusiveLock`，但开销几乎不随数据量增长。它们直接移除物理文件，不留下失效的行或清理负担。因此，可设计数据模式，把大批量删除变成删表。对于长期数据保留策略，按时间分区可把频繁的删除改为偶尔丢弃一个分区。一次性清理时，可以把要保留的数据复制到临时表，`TRUNCATE` 原表后再插回。这样能省去逐行删除的 WAL，但结构操作和重新插入仍有 WAL。如果不能长时间持锁，可以先同步到新表再交换，同时处理依赖、锁和并发写入。要保留的数据远多于要删除的数据时，小批量删除仍然实际，因为事务较短，autovacuum 也有时间跟上。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

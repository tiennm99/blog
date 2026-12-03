---
title: "Newsletter #71"
date: 2025-12-14
tags: ["AI-Assisted", "Newsletter", "SQL", "Algorithms", "Go", "API Design", "Code Review"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #71。*

## [A modern guide to SQL JOINs](https://kb.databasedesignbook.com/posts/sql-joins/)

Alexey Makhotkin 写了一篇详尽的 SQL JOIN 指南，采用了与常见教程截然不同的顺序。先讲 LEFT JOIN，再讲 INNER JOIN。ON 条件中只用等号比较两个 ID，其余过滤条件都放到 WHERE 中。作者将连接分为三种情况。N:1 连接的 ON 条件右侧是主键，最实用，因为结果行数始终不会超过左表的行数。1:N 连接不太自然，建议避免。M:N 连接则容易引入各种不易察觉的错误。所有示例都用一个很小的数据库，其中只有员工表和付款表，查询可直接在 dbfiddle.uk 上运行。

后半部分把 INNER JOIN 解释为过滤后的笛卡尔积，介绍如何通过自连接处理上下级关系等层级数据，还说明维恩图容易误导读者，因为它无法表现连接后行数成倍增加的情况。作者也认为 RIGHT JOIN 是多余的，并详细分析了串联多个 LEFT JOIN 后再做 GROUP BY 所引起的重复计数问题，以及怎样改写查询，让结果正确、执行也快。贯穿全文的观点是，SQL 太宽容，简单的错误也很容易放过去，所以写查询时要给自己定好规矩。

## [Punycode: My New Favorite Algorithm](https://www.iankduncan.com/engineering/2025-12-01-punycode)

Ian Duncan 回顾了自己用 Haskell 实现 Punycode 的经历。这个算法让 `bücher-café.de` 或 `北京-旅游.cn` 等国际化域名能在只接受 ASCII 字母、数字和连字符的 DNS 上使用。基本思路很简洁。保留 ASCII 字符，加一个连字符作为分隔，再按 Unicode 码点从小到大的顺序对其余字符编码。每个字符用相对于前一个字符的差值（delta）和插入位置来表示，编码为变长的 36 进制数。同一书写系统的字符在 Unicode 表中挨得较近，所以差值通常很小。按码点排序后，重复字符的差值为 0，只占一位数字。

作者用大部分篇幅解释 RFC 3492 中直接规定、却没有阐明原因的设计选择。36 是 DNS 允许的最大不区分大小写的进制。偏置参数 bias 在每个字符之后都会自适应调整，使编码阈值既适合德语，也适合中文。阻尼机制和偏斜常量 skew 则避免 bias 波动太大。文章还比较了几种固定编码，展示它们的效率为何较低，最后附上一个可视化工具，可以逐步查看不同书写系统的编码过程。

## [Evolution and Scale of Uber's Delivery Search Platform](https://www.uber.com/in/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/)

Uber Eats 团队介绍了如何构建语义搜索系统，让用户即使用了同义词、拼错单词或混用多种语言，也能找到商家、菜品和杂货商品。模型以 Qwen 大语言模型为基础，采用双塔架构。查询向量实时计算，文档向量则为数十亿候选项批量计算，再在 Apache Lucene Plus 中建立索引。为平衡质量和成本，团队测试了三个因素：每个分片取出的近邻数 k、int7 量化与 float32 的对比，以及通过套娃表征学习（MRL，Matryoshka Representation Learning）调整向量长度。把 k 从 1,200 降到约 200，延迟下降 34%，CPU 用量下降 17%。int7 量化则让延迟下降一半以上，同时保持召回率高于 0.95。系统会先按地区和文档类型过滤，以缩小候选集。

在可靠性方面，系统每两周自动重新训练模型、重建索引。每个索引有 blue 和 green 两列向量，由配置指定哪列对外服务，以便安全更新或回滚。每次刷新都要通过三项检查：文档数量是否齐全，正在服务的列是否连一个字节都没有改变，以及测试环境的召回率是否至少达到当前版本的水平。对外提供服务时，还会核对生成查询向量的模型标识与索引中记录的模型标识，及时发现配置错误。

## [16 API Gateway Concepts Every Software Engineer Should Know](https://designgurus.substack.com/p/16-api-gateway-concepts-every-software)

Arslan Ahmad 解释了 API 网关的 16 个重要概念。网关是进入微服务系统的单一入口。客户端只调用网关，由网关根据路径、方法或请求头路由，无须知道各服务的地址。网关也适合处理各服务共通的需求，包括身份验证（校验 JWT，无效则返回 401）、授权（缺少所需角色则返回 403）、限流（超过阈值则返回 429），以及按服务套餐或系统负载灵活调节流量。每个概念都配有一个具体示例，适合初学者和准备系统设计面试的人。

其余概念包括分配流量以逐步上线新版本（金丝雀发布）、转换请求和响应以兼容旧应用、缓存、负载均衡、用熔断器防止故障扩散、超时、重试、日志和监控。作者认为，API 网关也许是分布式系统中最具战略意义的组件，因为安全、韧性、性能和可观测性都汇集于此。

## [How Reddit Migrated Comments Functionality from Python to Go](https://blog.bytebytego.com/p/how-reddit-migrated-comments-functionality)

ByteByteGo 的文章回顾了 Reddit 在 2024 年如何把评论功能从单体 Python 服务迁移到用 Go 编写的微服务。评论是规模最大、写入流量最高的数据集，所以被选为第一个迁移的功能。对于读操作，团队采用“tap compare”技术。少量流量进入 Go 服务，由它额外调用旧的 Python 端点，对比两个结果并记录差异，用户仍收到 Python 的结果。写操作难得多，因为每次写入都要同时更新 Postgres、Memcached 和 Redis（其中保存的 CDC 事件必须 100% 送达）。而评论 ID 具有唯一性，不能重复写入真实的数据库。团队采用了“sister datastores”方案，单独为 Go 服务准备三套数据存储，再将写入结果与 Python 写入的真实数据进行比较。

迁移遇到了不少障碍。两种语言的序列化方式不同。Python ORM 有一些隐式优化，导致用 Go 手写的查询给 Postgres 带来意料之外的压力。两个人同时编辑一条评论时，还会因竞态条件在对比日志中产生虚假差异。最终结果不错，三个写入端点的 p99 延迟都减半，原先有时会飙到 15 秒，现在稳定在 100 毫秒以下。Reddit 在用 Python 拆分微服务和改用 Go 之间选了 Go，因为它的并发处理更好，而且已经广泛用于现有基础设施。

## [On Idempotency Keys](https://www.morling.dev/blog/on-idempotency-keys/)

Gunnar Morling 讨论了幂等键（idempotency key）。分布式系统无法保证消息恰好投递一次，幂等键却能帮助实现恰好处理一次。接收方把新消息的键与处理过的键比较，跳过重复项。处理消息和保存键必须在一个原子操作中完成，通常放在同一个数据库事务里。作者分析了三种生成键的方式。UUIDv4 简单，但接收方必须保存见过的每个键。UUIDv7 或 ULID 带有时间戳，因此可以清理旧键。使用单调递增的序列号，接收方只需要记住最大的值，但多个请求并发时，发送方必须串行分配序号，容易形成瓶颈。

第三种方式是从发送方数据库的事务日志推导出键。这是发件箱模式（outbox pattern）的一个变体，可用 Debezium 等 CDC 工具实现。比如在 Postgres 中，WAL 中的 LSN 位置单调递增，只要能分辨同一个事务中的不同事件，就可以用它作为键。作者认为，每种做法都有取舍。给 UUID 设置保留期限，通常足以应付许多情况。消息量越大，使用事务日志生成单调递增序列的做法就越有吸引力，代价是运维更复杂。

## [No code reviews by default](https://www.raycast.com/blog/no-code-reviews-by-default)

Raycast 联合创始人 Thomas Paul Mann 分享了公司的工程文化：代码审查是可选的。工程师直接把改动推到 main 分支，只在觉得需要时才请求审查。作者认为，本该建立在信任上的团队，会因为拉取请求而减少彼此的信任。审查不能真正挡住错误，因为很多问题需要用上一段时间才会显现。它也会拖慢进度，因为审查很少被优先处理。Raycast 让工程师对自己的功能全权负责，从构思一直管到维护。

实际工作中，持续集成系统会构建和测试每次提交。团队每天发布内部版本，方便大家及早试用和反馈。质量尚未达标的功能用功能开关隐藏。遇到不熟悉的代码时，他们仍然会开拉取请求，例如第一次添加数据库迁移时，或者提交后直接发消息请队友看一下。作者最后建议，根据团队的实际情况制定规则，避免教条式地套用“最佳实践”。

## [Estimates – a necessary evil?](https://thorsell.io/2025/12/07/estimates.html)

Erik Thorsell 做过开发者和产品负责人（PO）。他分析了为什么工期估算总让双方关系紧张。PO 需要借助估算为待办事项排优先级，并在发布日期已经公布时，权衡是做一个备受期待的大功能，还是做几个小功能。多个 PO 要为同一产品协调时，情况就更复杂。开发者则讨厌估算，因为他们还得预测那些无法预料的问题。作者认为，技术债务是冲突的主要来源。原本估计只要两天的活，一碰到旧代码就可能拖成几周，而技术背景较弱的 PO 很难看清忽略债务的代价。

估算被当成最后期限时，问题会更严重。作者的团队在这种情况下会格外谨慎，总会留出缓冲时间。估算成了抵挡不合理期望的“护栏”，免得工作未如期交付就被追责。不过，很多期限确实有正当的商业理由，因此大家都得接受估算这套玩法。DevOps 中的流动（flow）概念虽无法直接化解这一矛盾，但有助于降低软件交付风险。作者最后指出，PO 同样承受压力，持续更新进度、及时说明遇到的障碍，就是帮助他们最好的方式。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #2"
date: 2025-02-16
tags: ["AI-Assisted", "Newsletter", "Databases", "Redis", "Rate Limiting", "Cloudflare", "LLMs"]
categories: [ "Newsletter" ]
---

*大家好，又到了见面的时候，这是我的 Newsletter #2。这个周末我去了 Xuyên Mộc 玩，今天刚回来，所以现在才发文。*

*好了，不绕弯子了，这就开始读 MiTi 的 Newsletter #2 吧。*

## [Some things to expect in 2025](https://lwn.net/Articles/1003780/)

按照年初的惯例，LWN.net 的 Jonathan Corbet 为 Linux 和自由软件社区提出了一系列关于 2025 年的预测。Sched-ext 是一种以 BPF 程序的形式从用户空间加载 CPU 调度器的机制。它将进入更多发行版，让一批新的调度思路能在真实系统上迅速得到验证。进入 Linux 内核的 Rust 代码会越来越多，这次新增的代码会真正运行在用户的系统上，即便用户自己可能察觉不到。作者认为，还会有一起类似 XZ 的后门植入事件曝光，而只有一名维护者的项目会被视为有风险，既有安全方面的考量，也有维护者过劳的隐患。

有个大型项目可能会发现，自己合并了许多由 AI 生成、贡献者却看不懂的代码，最后不得不回滚。与此同时，也有人在努力开发真正自由的生成式 AI。为自由软件提供资助的各类基金会将继续面临困难，但也可能出现专门资助维护者的基金。许多依赖云端的设备会随着厂商破产而“变砖”，给 Home Assistant 这样的自由软件方案带来机会。OpenWrt One 等开放硬件将更普及，手机上的替代发行版也会重新受到关注。最后，作者担心全球紧张局势会波及社区，并呼吁继续为所有人构建系统，欢迎任何人参与贡献。

## [Why you should use compact table columns](https://vladmihalcea.com/compact-table-columns/)

Vlad Mihalcea 解释了为什么设计数据库模式时，应为列选择占用空间较小的数据类型。关系型数据库管理系统会把从磁盘读取的数据页保留在缓冲池（Buffer Pool）中，比如 PostgreSQL 的 shared buffers。RAM 比 SSD 快得多，因此列占用的空间越小，每页就能放下越多记录和索引条目，查询也越容易直接从内存命中。StackOverflow 就是一个例子。他们只有一个处于活动状态的 SQL Server 节点，每秒却能处理约 11,000 次查询。这得益于为 2.8 TB 的数据库配备的 1.5 TB RAM，以及节约空间的数据库模式。主键和外键都省去了 16 字节的 UUID。大多数主键采用 int（4 字节）或 tinyint（1 字节），省下了 bigint 所需的空间。枚举只占 1 字节，VARCHAR 列也设有长度上限。

作者用实测数据说明了差异。在 MySQL 中，对于包含 500 万条记录的 customer 表，一个带索引的外键使用 tinyint 代替 smallint，可节省约 71.59 MB。如果一张 1 亿条记录的表有 10 个这样的列，差距可达约 14.3 GB。PostgreSQL 没有 tinyint，还会进行数据对齐（data alignment），所以需要用“Column Tetris”的方式安排列的顺序，避免填充字节浪费空间。在这种情况下，用 smallint 替代 int 可以让 customer 表缩小 38 MB。StackOverflow 经过 15 年多的实践证明，选择刚好够用的数据类型是一种有效的性能优化策略。

## [Rate limiting with Redis: An essential guide](https://foojay.io/today/rate-limiting-with-redis-an-essential-guide/)

Raphael De Lio 从一些常见的限流（rate limiting）经历说起，比如遇到“429 Too Many Requests”错误，或者付费套餐设有请求配额。限流可以防止滥用、保证公平访问、调节负载、降低成本并避免服务中断。Figma 曾借助基于 Redis 的限流器拦住一场批量发送邀请邮件的攻击。Stripe 则需要用限流来防止配置错误引发的问题，以及恶意用户过度占用资源。Redis 凭借速度、可靠性、原子操作、持久化存储和 Lua 脚本支持受到青睐。GitHub 也已切换到基于 Redis 的方案，在客户端进行分片。

文章比较了五种常见算法。漏桶（Leaky Bucket）以恒定速率处理请求，适合流量稳定的场景，但扛不住流量突增。令牌桶（Token Bucket）只要还有令牌，就能容纳短时突发流量。固定窗口计数器（Fixed Window Counter）实现简单，但在相邻时间窗口的边界容易出现请求集中、突破限额的情况。滑动窗口日志（Sliding Window Log）最精确，但大规模使用时会消耗较多内存和 CPU。滑动窗口计数器（Sliding Window Counter）兼顾精度和效率。选择算法时，要考虑流量特征、所需精度、资源限制和用户体验。作者认为，设定阈值只是限流的一部分，设计的目标是让系统高效、公平且易用。后续文章将每周发布，逐一介绍如何用 Java 和 Redis 实现这些算法。

## [Why does Cloudflare Pages have such a generous Free tier?](https://mattsayar.com/why-does-cloudflare-pages-have-such-a-generous-free-tier/)

Matt Sayar 把个人网站托管在 Cloudflare Pages 上。他想知道，为什么现在会有这么多优质的免费托管服务。最让人担心的是带宽上限，因为一篇文章意外走红，就可能带来高额账单，或者让网站宕机。他比较了几家服务。GitHub Pages 每月的软上限是 100 GB，Netlify 和 AWS S3 约为 100 GB，GitLab Pages 按每分钟请求数设限，而 Cloudflare Pages 完全没有带宽限制。

作者给出了三个实际原因。第一，静态网站很轻量，他自己的网站只有约 2.2 MB。借助 Cloudflare 覆盖广泛的网络、缓存和各种优化技术，提供这类网站访问的成本几乎可以忽略。第二，Cloudflare 能从更快、更安全的互联网中受益。上网的人越多，把服务搬到网上的企业就越多，需要购买安全产品的企业也就越多，而这正是 Cloudflare 所卖的产品。DNS 服务 1.1.1.1 和免费的 DDoS 防护功能也体现了同样的思路。第三是免费增值模式。用户免费试用后留下好印象，将来公司有需要时，可能会推荐或提议购买付费产品。起初作者没有找到任何关于带宽的官方说法，后来 Hacker News 社区有人指出，Cloudflare 发过一篇文章，承诺保留免费套餐。即便如此，他还是把网站的一部分留在 GitHub 上，以防政策变化。

## [How I program with LLMs](https://crawshaw.io/blog/programming-with-llms)

David Crawshaw 总结了自己一年来主动使用大型语言模型（LLM）编程的经验，认为它们明显提高了生产力。他有三种用法，分别是自动补全代码、代替搜索引擎，以及通过聊天界面编程。最后一种最难，也最有价值。当你知道要写什么，却没精力新建文件、查找库时，聊天就很有用。LLM 给出的初稿有不错的思路，依赖齐全，也有几个错误，而改错比从头开始容易。可以像出考题一样分配任务，给出具体目标和充足的上下文，并确保结果容易验证。仔细读代码前，务必先编译并运行测试。

他的示例是用 Go 编写一个通过蓄水池抽样估算四分位数的采样器。LLM 生成的包结构合理，接口也设计得不错，但最初的代码因为有个变量没用到而无法编译，测试里的预期值也是凭空编出来的。按要求，它又写了一个供对照的参考实现和一个模糊测试（fuzz test），但模糊测试的参数类型用错了。把报错信息贴给模型，它就能自行修正。据作者说，工具报告的错误中，超过 80% 能由 LLM 自行处理。他认为，LLM 改变了过去熟悉的取舍。可以把包拆得更小，把测试写得更全面，也可以更灵活地看待 DRY 原则。比如，自己写一个 200 行的封装，只覆盖真正用到的 API，省去引入臃肿的官方库。他正在 sketch.dev 中把这些经验变成自动化流程。

## Bonus

这周有不少来自不同来源的 Bonus

### Bonus #1：我找到的几本电子书

- [Designing Distributed Systems](https://info.microsoft.com/rs/157-GQE-382/images/EN-CNTNT-eBook-DesigningDistributedSystems.pdf)
- [Quastor Summaries](https://drive.google.com/file/d/1U7EchvgzCjTtF5JzGVVCFgjXC-qw7lIG/view)

### Bonus #2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Cookies Vs Sessions Vs JWT Vs PASETO](https://substack-post-media.s3.amazonaws.com/public/images/11b53f30-8dba-4520-9b1a-425b54b9b84a_1280x1585.gif)
![Algorithms you should know before taking System Design Interviews](https://substack-post-media.s3.amazonaws.com/public/images/fdbcc119-8f5d-4d27-9a4b-2c8bde82b537_4026x8030.jpeg)
![Top 6 Load Balancing Algorithms](https://substack-post-media.s3.amazonaws.com/public/images/12dffcce-f231-48cc-915f-d53c0f8bce0c_3735x3573.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

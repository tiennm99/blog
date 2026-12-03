---
title: "Newsletter #74"
date: 2025-12-27
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Databases", "Cloud Cost", "Performance", "API Design"]
categories: ["Newsletter"]
---

*好久没给 AI 相关的东西花钱了，上次还是订阅 Claude 来试用 Claude Code。今天买了 [Z.ai](https://z.ai) 的 [GLM Coding Plan](https://z.ai/subscribe) 试试。这套餐目前可以用 Z.ai 最新的 GLM-4.7。接下来我要多用 [Claude Code](https://claude.com/product/claude-code) 配 [Z.ai API](https://z.ai/model-api)，把钱用回本 ^^。欢迎阅读 Newsletter #74。*

## [Goodbye Microservices: From 100s of problem children to 1 superstar](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices)

Twilio Segment 讲述了他们为何放弃将事件转发至服务器端目的地的微服务架构。最初，所有事件共用一个队列。只要一个目的地变慢或出错，重试就会堵住整个系统，造成队头阻塞。为隔离故障，团队给每个目的地单独设了服务和队列，代码也拆成独立仓库。起初很有效，但目的地增加到 140 多个后，各仓库的共享库版本开始分化，各服务的负载特征不同，自动扩缩容变得难以配置，三位工程师大部分时间都在维持系统运行。

解决办法是合并到同一个仓库里的单一服务，为 120 个依赖库统一版本，并开发 Traffic Recorder，在测试中录制和回放 HTTP 流量。140 多个目的地的测试从数小时缩短到几毫秒。开发明显加快，一年内改进共享库 46 次，此前为 32 次。扩缩容也容易了，突发负载再也不会把人半夜叫醒。代价是故障更难隔离，进程内缓存效率降低，一次升级可能同时影响多个目的地。教训是，要回归单体，就得有足够可靠的测试，并明确接受这些取舍。

## [5 engineering dogmas it's time to retire](https://newsletter.manager.dev/p/5-engineering-dogmas-its-time-to)

Anton Zaides 建议重新审视软件行业五条常见的“真理”。第一，“不要重复造轮子，去找个库”。过度依赖外部库会扩大安全风险，还得不停跟进更新。例如，只有约 11 行代码的 left-pad 被从 npm 撤下后，Facebook、Spotify 和 Netflix 的构建都出了问题。第二，“每个 PR 都必须审查”。审查确实有价值，但僵硬的强制流程会拖慢团队。Pylon 的工程师自己合并，需要反馈、改动风险较高或刚入队时才请人审查，结对编程也是可行的替代方式。第三，“2 到 4 周的迭代是现代做法”。Shape Up 采用 6 周周期，安排一到两周暂离项目，表明 Scrum 和 Kanban 之外还有别的组织方式。

第四，“所有变更都应放在功能开关后面”。滥用时，数百个启用的开关会让代码复杂、难以测试，还会带来虚假的安全感。有些变更在预发布环境充分测试后即可发布。第五，“需要注释就说明代码太复杂”。两种极端都不合理，一两行注释可能替后来的人省下几小时。作者认为，这五种观点各有道理，但好的技术管理者会结合团队实际情况拿捏分寸。

## [What Does a Database for SSDs Look Like?](https://brooker.co.za/blog/2025/12/15/database-for-ssd.html)

Marc Brooker 设想，如果在 2025 年从头设计一款面向 SSD 的关系型数据库，它会是什么样？Postgres 和 MySQL 诞生于机械硬盘时代，现在的 NVMe SSD 在吞吐量和延迟上约有千倍优势。按如今的 EC2 价格重新套用 Jim Gray 的“五分钟法则”，将预计 30 秒内会再次读取的页留在缓存中，成本更合算。传输块大于约 32 kB 时，SSD 主要受吞吐量限制，小块则受 IOPS 限制，所以平均传输大小不宜远小于 32 kB。写入本地 SSD 只在单机上持久，因此现代数据库应同步复制到另一个可用区（AZ），只在提交时承担跨区延迟，并用高质量的硬件时钟实现可扩展的强一致性读取。

在 WAL 方面，作者认为往一台机器的磁盘写入既无必要，也不够可靠。应把事务提交到分布式日志，在多台机器和多个可用区保证持久性，并能在任意副本上通过回放日志恢复。结论是保留关系模型、SQL、原子性、隔离性（默认应为 SNAPSHOT）和强一致性，把持久性、读写扩展和高可用性交给分布式设计，同时去掉大部分面向本地持久性和恢复的优化。

## [The Economics of System Design: FinOps, Auto-Scaling, and Spot Instances](https://designgurus.substack.com/p/cloud-cost-optimization-101-5-strategies)

文章指出，系统设计往往忽略成本，而据估算，云支出约有 30% 因资源用不满而浪费。多跑一次查询或闲置一台服务器，在只有 100 名用户时可能无关紧要，到了数百万用户却会变成大笔开销。因此，成本应该从设计之初就受到重视，因为给一个本身就昂贵的架构事后补上成本考虑要困难得多。

作者给出五项策略。第一，从一开始就追求效率，衡量微服务的取舍，优先考虑简单方案。第二，为资源选合适的规格，使用自动扩缩容和按用量计费的无服务器服务。第三，用 Redis 等缓存，优化查询，只取必要数据并建立恰当索引，以减轻数据库负载。第四，定期找出并关闭闲置资源，如被遗忘的测试环境，并安排非生产系统夜间自动关闭。第五，监控并设置费用告警，建立让工程师把成本当作性能指标的 FinOps 文化。良好的设计既能扩展、跑得快，也要省钱。

## [The Big-O Complexity of Vibe Coders](https://www.shiveesh.com/thoughts-and-ideas/the-big-o-complexity-of-vibe-coders)

目前大家主要看氛围编程（和 LLM 对话来编程）出结果有多快。作者预计，企业越来越多地使用 LLM 后，问题会变成成本如何随用量增长，就像用大 O 分析算法复杂度一样。完全不用会拖慢团队，过度使用，尤其只写一次指令就不断重试，可能带来大额 token 账单，却不知道钱花在哪儿。每次提示和修改都会消耗 token，快速反复迭代的流程，其复杂度可能接近 O(n²) 而非 O(n)。含糊的提示会放大解空间、引发多次修改。一开始就说清约束，更容易收敛。

作者认为，最擅长氛围编程的人不是迭代最快的人，而是让每项实际投入使用的成果所需 token 的“大 O”最低的人。氛围编程能让个人更快，节省 token 的做法才能推广到整个团队。不过，这种视角不适用于头脑风暴、探索走不通的方向等创意或探索性工作。这类工作本来就不省 token，却仍然有价值。没必要让一切都服从成本优化。

## [Design is more than code](https://linear.app/now/design-is-more-than-code)

Linear 联合创始人 Karri Saarinen 认为，“设计师是否应该写代码”这个争论范围太窄。更大的问题是，有了 AI 和新工具，设计师的角色会怎样变化？如果一味让他们直接用代码做设计，又会失去什么？设计会随领域、客户和参与者而变。工程师也时常离开代码，画架构图或权衡得失。他认为第一步是“设计问题”，追问问题是否真实、是谁定义的，避免将其当作既定事实。设计项目拖延或失败，最常见的原因是问题没说清，各方想的并非同一件事。

接下来是“设计解决方案”，分为两个阶段。概念阶段要确定整体形态，例如 Linear 把项目看成独立实体，而非归拢工单的标签。执行阶段才将构想放上屏幕，这时需要真实的材料和代码。他把前面的工作比作给智能体准备目标、上下文和提示词。作者忧虑的不是工具，而是一旦直接在产品里构建成了默认选择，仔细思考就可能减少。对他来说，设计一直关乎找到正确的问题、意图和愿景。

## [How we saved 70% CPU and 60% memory in Refinery](https://www.honeycomb.io/blog/how-we-saved-70-cpu-60-memory-refinery)

Honeycomb 分享了用 Go 编写的尾部采样工具 Refinery 3.0 如何将内部集群的 CPU 使用量降低 70%、内存用量降低 60%，足以把 72 个节点减半。性能分析发现，每个 span 都被完整反序列化为一个数百字段的 `map[string]any`。约 50% 的 CPU 时间用来分配内存，近四分之一用来做垃圾回收，实际采样逻辑只占约 12%，多数 span 随后还会被丢弃。

解决办法是不再反序列化。Refinery 只从 MessagePack 数据中读取少数必要字段，其余部分保持序列化，比完整映射紧凑得多。基准测试中，选择性读取耗时约 17 ns，无内存分配。解码到映射则约为 296 ns，分配 9 次。JSON、OTLP 等其他输入格式直接转码成 MessagePack。团队还优化了指标采集，用池复用大缓冲区，并行处理采样决策循环。代码更长、更复杂了，但无需高深算法，也不用改写成 Rust。只要重新确定进程需要做什么，并专注于这些工作。

## [From Junior to Senior: 7 API Design Patterns That Scale](https://designgurus.substack.com/p/from-junior-to-senior-7-api-design)

这篇文章介绍了七项让 API 易于扩展的架构决策，也说明了初级开发者多关注逻辑、资深开发者更关注系统之间如何通信。第一，面向资源来设计。用 `/users` 这样的名词代替 `POST /updateUserEmail` 这样的 RPC 式端点，并让 HTTP 方法（GET、POST、PUT、PATCH、DELETE）表达动作，让 API 容易预测。第二，返回正确的 HTTP 状态码，避免始终返回 `200 OK` 再把错误塞进响应体，因为监控、负载均衡和缓存都依赖状态码。区分 4xx 客户端错误和 5xx 服务端错误对排查尤其重要。第三，分页。偏移分页在数据量大时会变慢，因为数据库还要读取被跳过的行。基于索引的游标分页可以保持速度稳定。

第四，幂等键可以防止一个请求被处理两遍，例如网络没响应时，用户重发也不会被扣两次钱。第五，限流可以保护系统免于过载。第六，为 API 设版本，避免破坏现有客户端。第七，用 OpenAPI/Swagger 提供完整文档。好的 API 设计为业务增长打下可靠基础，设计不当会成为瓶颈。

## Bonus

### 图片

![Evolution of HTTP](https://substackcdn.com/image/fetch/$s_!3GQA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F82f1e76a-8fbf-4e8f-b030-e20037c66f70_3000x3900.png)
![System Performance Metrics Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!Zyn0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F063ae714-8714-4695-8b0e-16a765c5c1a8_2360x2960.png)
![Why Is Nginx So Popular?](https://substackcdn.com/image/fetch/$s_!ta7a!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe42382d5-9be5-443a-9f75-56ecfa22569c_2360x2960.png)
![Network Debugging Commands Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!sXIK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa25e1401-cc6f-49f1-9ed1-6f093a01ac6c_2360x2664.png)
![Hub, Switch, & Router Explained](https://substackcdn.com/image/fetch/$s_!BXWB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F09a8b52f-2b80-4762-92cd-c5d18d5a7a3c_2360x2960.png)

**评价：** *Z.ai 处理单个 URL 挺快，我起初觉得不错。但网址越多，结果似乎越长，英语也用得太多。我还得让它缩短一点。希望以后能改好，毕竟买都买了，也不给退款，呜呜。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

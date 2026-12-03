---
title: "Newsletter #136"
date: 2026-10-04
tags: ["AI-Assisted", "AI Agents", "Software Engineering", "Performance", "Algorithms", "PostgreSQL", "Claude Code"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #136。*

## [Fast and Hard Code](https://lucumr.pocoo.org/2026/8/22/fast-hard-code/)

Armin Ronacher 认为，「编程已经解决」这个梗无论有几分真，熟不熟悉某门语言已经没那么重要了。对人造成的阻力拦不住智能体，所以有了 LLM 后，语言选择的后果远没有从前那么大。不喜欢就用另一门语言重写，哪怕自己从没学过。人们也因此更容易按照一门语言的形象和宣传来选。他看到不少以前不会选 Rust 的人已经在发布 Rust 代码。他把这部分归因于两个近来的趋势：人们更常讨论软件速度，也发现 LLM 很擅长在维持原有行为的前提下优化代码。

Mitchell Hashimoto、Charlie Marsh、Jarred Sumner 和 Daniel Lemire 一向看重性能，也都乐于让智能体写代码。有了 autoresearch 一类工具，其他人也能把优化工作交给智能体。越来越多追求快和小的项目选用「难写的语言」。受益的不只是 Rust，连核心社区对 AI 颇为抵触的 Zig 也一样。Cloudflare 的 Artifacts 服务用完全由 Zig 编写的 Git 协议引擎，编译成约 100 KB 的 WebAssembly；Vercel 则推出了 Zig 编写的编程智能体 fx。还有人用 DWARF、eBPF、自写网络驱动、密码学和非常老的硬件做出了令人印象深刻的东西，这些领域以前常常遥不可及。世界也许会多出一些粗制滥造的产物，但想把软件做得又快又小的开发者也会更多。

## [Shipping Video Calling on Facebook](https://molochinations.substack.com/p/shipping-video-calling-on-facebook)

Philip Su 回忆了 16 年前的经历。他在 Microsoft 工作 12 年后，成了 Facebook 西雅图办公室的第二名工程师。那时 Facebook 只有约 500 名工程师，前景还不明朗，他选择成为首个视频通话功能唯一的全职工程师，后来 Denise Noyes 和 Vijaye Raji 等人也加入了。团队小到能直接与 Mark Zuckerberg 审查产品。当时 WebRTC 尚未普及，Facebook 与 Skype 签约，用其客户端二进制文件，用户必须先安装才能通话。Su 对 Skype 的代码不客气：呼叫建立成功率仅 82%。他问 Skype 自己的统计，得到的回答是「我们没有这个数字」，因为对方只看用户自报的满意度。另一方面，用 Messenger 的数据通道建立呼叫，也暴露了 Facebook 自己的消息丢失率，迫使公司改进基础设施。

上线后的六周是他职业生涯最拼的一段时间。紧急修复一个接一个，他每天从早上 8 点工作到午夜，光吃零食，却仍瘦了 10 多磅。一个有趣的小细节是，呼叫铃声用的是 F-A-C-E 四个音符。走过那段时期，连接稳定性改善了，他也第一次用视频和父母说话。经历 COVID-19，加上 WebRTC 普及，视频通话如今已成日常。

## [AI is removing the middle class of software engineering](https://blog.florianherrengt.com/ai-removing-middle-class-software-engineering.html)

Florian Herrengt 以一个 2026 年常见的画面开篇。周一早晨，资深工程师打开电脑，发现七个待审 PR，第一个就有 24,000 多行，描述也是 AI 写的。一个古怪的缺陷第四次出现时，写功能的人解释不了数据从哪儿来，只能再问 Claude。作者认为，AI 移除了速度限制，让工程文化薄弱的项目更快失败。可悲的是，在缺少经验的人看来，一切似乎仍在正常运行。坏决定也很难撤回，例如 LLM 花十分钟加一张表，等真实数据进来再删表，就需要周密的迁移计划。

能力不足的工程师一直都有，变化在于速度，就像以每小时 30 公里撞车和以每小时 200 公里撞车的区别。代码审查、测试和 CI 还在，但它们是为不可能一下生成海量改动的时代设计的。一天出十个 PR 的人，或许只是把工作甩给团队里最难替代的人。作者预测 AI 将拉大薪资差距：优秀工程师借 AI 提速后更值钱，而缺乏判断力、无法评估 LLM 建议的人更难获聘。他自己每天都用 AI，问题在于有人用它代替理解，而非帮助自己建立理解。

## [The fastest double-to-string algorithm you’ve never heard of](https://vitaut.net/posts/2026/yy-dtoa/)

Żmij 的作者 Victor Zverovich 介绍了一种几乎没人听过、但速度名列前茅的 `dtoa` 算法，也就是把 `double` 转成字符串的算法。它在 ibireme 编写的 yyjson 库的 `yy_double.c` 中，没有论文，除文件名外也没有正式名称，所以作者简称它为「yy」。Żmij 原来是 Schubfach 的优化移植版，后来换成了 yy 内核。算法仍属于 Schubfach 家族：通过选择舍入区间内存在候选点的最粗十进制网格，找到能回读成原浮点值的最短十进制表示。

yy 的主要区别是只需与预计算的 10 的幂相乘一次，而传统 Schubfach 需要两到三次 192 位乘法。对每个数，yy 用 log10(2) 的定点近似确定十进制指数，再考虑四个候选值：两个来自细网格，另两个来自由 10 的倍数组成的粗网格。三个判定条件决定结果，只要粗网格上更短的候选值能往返还原，就优先采用。半个 ulp 的宽度用移位得出，无须再乘一次；恰好平分时检查有效数最低位，按就近舍入、平分取偶规则处理。文章配了一个交互式 E4M3 八位浮点工具说明边界情况。比如借助校正项，192 会被输出为「2e2」而非「19e1」。作者感慨，藏在 JSON 库里的算法很少像发表了论文的算法那样受到承认。

## [Quake Shareware, a CD-ROM just a little too full](https://fabiensanglard.net/quake_shareware_cd/index.html)

Fabien Sanglard 回顾了 Quake 1996 年的共享软件光盘。1990 年代中期，640 MiB 的 CD-ROM 远比开发团队制作的游戏素材大。Quake 共享版只占 22 MiB，于是 id Software 用剩余空间装下自家全套游戏的加密版本。玩家花 9.95 美元买光盘，拨打 1-800-ID-GAMES，向接线员报出 CHALLENGE 码，付款后收到用于解锁的 SERIAL 码。CHALLENGE 码每次运行都会变化，以防重放攻击。TestDrive Corp 提供的加锁工具会“改造”EXE 文件：覆盖开头的 32 KiB，并把原始头部加密成单独的文件。光盘上架仅 39 天，黑客组织 GNOMON 就发布了 QCRACK.EXE，能根据 CHALLENGE 为盘上所有游戏自动生成 SERIAL。《Masters of Doom》记载，id 最后有近 15 万张光盘滞销在仓库里。

漏洞在于 SERIAL 不含任何秘密，它只是已付款的凭证。光盘上的解锁程序 FLOW.EXE 自己就能根据 CHALLENGE 算出 SERIAL，再与用户输入的值比较，因此整套保护只能依靠隐匿式安全（security by obscurity）。作者还发现了其他疏漏：SKU.17 中「Final」的大小写写错，导致 Final DOOM 无法通过热线解锁；这份加密文件的明文副本 SKU.TXT 就在光盘上。他用「Fab 剃刀」解释：凡能归因于时间压力的，就别归咎于愚蠢。

## [How Instacart Built a Modern Search Infrastructure on Postgres](https://tech.instacart.com/how-instacart-built-a-modern-search-infrastructure-on-postgres-c528fa601d54)

Instacart 团队回顾了怎样给数千家零售商的数十亿件商品打造搜索基础设施。价格、库存和促销不断变化，每天有数百万次搜索和数十亿次写入。最初全文搜索跑在 Elasticsearch 上，但反规范化数据模型加上大量局部更新，使集群过载，修正错误数据有时要好几天。团队改用分片的 Postgres 实例、充分规范化的数据、GIN 索引和定制的 `ts_rank`。写入量降至原来的十分之一，数百 GB 的机器学习特征可在独立表中索引并用 SQL 连接。计算下沉到靠近 NVMe 数据的位置，免得把数据拉到应用层，搜索也快了两倍。

2021 年，他们加入了语义搜索。独立的近似最近邻服务用 FAISS 和 MiniLM 生成的嵌入向量，应用层再合并两路结果。这样必须多取候选项再过滤，两种召回方式难以共同优化，保持两套系统同步也很费力。最终方案是在 Postgres 内用 pgvector 做混合搜索，把实时库存作为预过滤条件。团队用按零售商特征合并的索引取代数百个逐商家的 HNSW 索引，增加并行 worker，并内联存储嵌入向量而非交给 TOAST。大型零售商的 pgvector 查询比 FAISS 略慢，召回率却更好。A/B 测试发现无结果搜索减少了 6%，营收也明显增加。

## [curl performance](https://daniel.haxx.se/blog/2026/08/14/curl-performance-2/)

Daniel Stenberg 讲起 curl 终于在 curl.se/perf 有了公开性能测试。此前这件事因太难、无人接手而搁置多年。他觉得 Grafana 太复杂，于是不让追求完美挡住能做的事，从熟悉的技术起步。共享云基础设施不够稳定，他就在自己的多核开发机上跑。一段 shell 脚本从 Git 更新源码、构建并执行测试，例如从 localhost 下载 100 GB 文件的速度，以及 HTTP 下载中内存分配的次数和大小。第二段脚本分析日志并绘图，第三段每 20 分钟由 crontab 定时运行，结果自动发布到网站。数据公开才几小时，就有开发者提交改善数据的改动，透明度很快起了作用。

每个提交构建多次，图表保留最大值、中位数和最小值。硬件、库版本等测试条件会改变，因此数据主要用来在短期内发现意外性能回退。为了捕捉长期缓慢变化，他为每项测试手工设定基准阈值，结合 LTTB 对长期图表降采样，并用 Mann–Kendall 和 Sen's Slope 识别趋势。早期就遇到一个取舍：减少内存分配次数，却让一个主要结构体大得超出预期。目前有 24 项测试，每轮约 6 分钟。

## [Compression is prediction](https://ngrok.com/blog/compression-is-prediction)

ngrok 的 Annie Sexton 用一组交互演示讲解数据压缩，最后得出结论：压缩就是预测，而 LLM 也是压缩器。压缩靠的是利用重复和冗余，例如游程编码用「字符和重复次数」替代一串相同字符。压缩器有三部分：变换负责准备数据，模型给每个符号分配概率，熵编码器把概率变成比特流。算术编码按每个符号的概率逐步缩小 0 到 1 的区间，整条消息最终变成一个数。熵是概率的 −log₂ 的平均值，也是无损压缩的理论下限。gzip 和 Brotli 使用的 Huffman 编码给常见符号较短的代码，但只能使用整数长度的比特。

考虑上下文后，概率会更准。「U」在英语里很少见，但在「Q」之后几乎必然出现。LLM 同样会预测下一 token 的概率分布。编码实际出现的 token 需要 −log₂ 概率个比特，因此猜得准且有把握时成本低，自信地猜错就很贵。拿狄更斯的一段文本来说，一阶模型压到原来的 24%，GPT-2 加算术编码只需 10%。日常压缩不使用 LLM，因为两端都需要数 GB 权重。无损压缩技术本身已基本成熟，剩下的问题是怎样改善预测器。训练 LLM 降低交叉熵，也就是在训练压缩器。

## [How Anthropic Builds And How Engineering Will Change Soon](https://www.developing.dev/p/how-anthropic-builds-and-how-engineering)

Ryan Peterman 与 Claude Code 团队的工程师 Thariq Shihipar 聊了聊 Anthropic 如何在开发中使用模型。入门时，先把 Claude 当成一起思考的同事，给足背景，再尝试把工作提升一个抽象层次：构建能构建系统的系统，而不只是构建产品。Thariq 认为，执行框架只会越来越重要，而不是变得不重要：模型能力越强、运行越久，就越需要 Auto mode、沙箱或 Artifacts 等复杂软件来保证安全工作并呈现成果。他用 Fable 做规划、头脑风暴和详细规格，再用 Claude Opus 5 实现。只要有好的技能和验证流程，建立系统自动向 Claude 发出指令的循环工程，能让团队跟进以前顾不过来的 issue。

他的写作规则是，只有愿意把提示词也给人看时，才把模型产出发出去。数据报告可以让 Claude 写，建议内部发展方向的长文几乎总是人写。维护代码时，命名和风格没以前重要了，更需要简化代码的技能，也需要约 100 倍于以前的测试代码。为了减少故障，Anthropic 希望有一个能重放请求、到处做混沌测试的理想环境。学习写代码仍然值得，因为只有懂技术的人才能评价软件的好坏。「编程已经解决」只意味着编程不像过去那样难以预测。

## [A faster way to convert a timestamp ➜ Hour, Min, Sec](https://www.benjoffe.com/fast-time-of-day)

继上一期介绍星期计算之后，Ben Joffe 研究了如何把一天中的秒数（0 到 86,399）拆成时、分、秒。他说多数日期库要花约 16 个 CPU 周期，其实可以缩到约两次乘法的延迟。传统做法是先除出小时数，再取余数继续除，依赖链很长。V8、Boost 和 musl 采用第二种方法，独立计算各字段。文章以 Cassio Neri 2020 年的方法为基准，它用 64 位乘法并重用乘积的高半部分和低半部分。Joffe 的 V1 并行计算 `time / 60` 和 `time / 3600`，再用减法得出秒和分，打断依赖链。

V2 使用定点算术：乘以 2³²/3600 + 1，用高 32 位求小时，再把低位乘以 60 求分，秒数同理。V3 沿用上一篇的取模技巧，根据 60 = 64 − 4 用 `(time + 4*tmin) % 64` 求秒。此外还有处理毫秒、闰秒、ARM NEON SIMD 的版本，以及 Consroe 的 SWAR 变体。Apple M4 Pro 上，V1、V2、V3 分别花费 Neri 版本的 0.65、0.64 和 0.60 倍时间。Ryzen 9 9950X3D 配合 Clang 时，V2 和 V3 只需 0.49 倍时间。这些技巧已用于 Java 的 ITU 库和 Elixir。快速变体只在有限的输入范围内正确，性能也因平台而异。作者推荐大多数库选各方面最均衡的 V2。

### Bonus

**视频：**
[HTTP vs HTTPS Explained](https://www.youtube.com/watch?v=WvSVSbGo0wI)
> ByteByteGo 的视频比较了 HTTP 和 HTTPS，解释 HTTPS 如何用 TLS 加密数据并验证服务器，让浏览器与网站之间的连接更安全。

**图片：**
![Top 12 Agent Skills You Should Know](https://substackcdn.com/image/fetch/$s_!6j7M!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2d0d1c6c-a864-4b20-b1fc-2d86c8ad2fab_2484x3002.png)
![9 Types of API Testing](https://substackcdn.com/image/fetch/$s_!m1c9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8b053abe-404e-4bca-8e49-52a47392ab83_2484x3002.png)
![Forward Proxy, Reverse Proxy, and API Gateway Explained](https://substackcdn.com/image/fetch/$s_!4xag!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fac1ed471-18f6-45dd-ad5f-02bc6d96d375_2484x3002.png)

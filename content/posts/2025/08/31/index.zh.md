---
title: "Newsletter #51"
date: 2025-08-31
tags: ["AI-Assisted", "Algorithms", "Data Structures", "Performance", "Claude Code", "HTTP", "Search Engine"]
categories: ["Newsletter"]
---

*大家好，我又到了容易偷懒的那段时间（其实前阵子也勤快了一阵，攒下还没写的内容不多了），所以接下来大概每周写 1 到 2 篇，随兴更新。上周我的偶像 ✨🌙 还推荐了 ~~[Tìm mình trong thế giới hậu tuổi thơ](https://nhanam.vn/tim-minh-trong-the-gioi-hau-tuoi-tho-nha-nam)~~ 这本书，挺好看的，感兴趣的话可以找来读读。现在，欢迎阅读 Newsletter #51。*

## [p-fast trie: lexically ordered hash map](https://dotat.at/@/2025-08-04-p-fast-trie.html)

Tony Finch 勾勒了一种连他自己也不确定好不好的数据结构，叫“p-fast trie”，是一种能保留键的字典序的哈希映射。qp-trie 会维护一棵树和内部指针，p-fast trie 则把每个键的所有较短前缀都存入分层的哈希映射，每个前缀对应一个内部节点。键被视为每 6 位一组的位串。每个内部节点用一个 64 位位图标记哪些后续位组存在，还带有一个借助 popcount 压缩的数组，指向前方最近的叶节点。叶节点按顺序连成循环链表，因此找到前驱就能马上找到后继。这样，精确查找只需一次 O(1) 哈希查询，查找前驱或后继则可以对前缀长度做二分搜索，达到 O(log k)，而 qp-trie 需要 O(k)（k 为键的长度）。

作者也直言这种结构有几个缺点。p-fast trie 需要大量内部节点，内存占用高得多。插入和删除必须同时更新多个前缀，难以在多线程环境中保证安全。在不同长度的前缀之间来回跳转，也会让 CPU 缓存效率低于 qp-trie。它还有一个优势，查找前驱或后继只需要遍历一次，省去第二次遍历。这篇文章很短，适合想看看工程师如何权衡数据结构设计的人。

## [Big O vs Hardware: Better Complexity ≠ Better Performance](https://blog.codingconfessions.com/p/big-o-vs-hardware)

Abhinav Upadhyay 指出，算法复杂度更低，实际在硬件上跑起来未必更快。他依据的是性能“铁律”（Iron Law）。运行时间取决于需要执行的指令数和 CPU 每周期完成的指令数（IPC）。文章比较了三种求最大公约数（GCD）的算法，即复杂度为 O(max(a, b)) 的欧几里得减法版、复杂度为 O(log(max(a, b))) 的欧几里得取余版，以及 Stein 的二进制算法。输入非常大时，取余版比减法版快约 10,000 倍。但当 a = 130000、b = 13 时，减法版虽然循环了将近 10,000 次，却比只做一步的取余版更早结束。原因是，在 Intel Skylake 上，加减法的延迟为 1 个周期，每周期可执行 4 条，而整数除法的延迟为 42 到 95 个周期。

Stein 算法更适合硬件。它用位移和统计末尾连续零位的指令代替除法，指令少，也能保持较高的 IPC。作者用 [1, 100000) 范围内按步长 5 选取的数字对进行测量，结果 Stein 最快。取余版执行的指令最少（130 亿条），但 IPC 只有 0.15，因而最慢。减法版执行了多达 970 亿条指令，仍比取余版早 1.5 秒结束。数据量大时，大 O 复杂度依然重要。要让程序真正变快，还要理解每条指令在 CPU 上的开销，用 perf 等工具测量，并考虑按输入规模组合不同算法。

## [Claude Code Is All You Need](https://dwyer.co.za/static/claude-code-is-all-you-need.html)

习惯用 vim 做所有事的 Gareth Dwyer，讲述了自己使用 Anthropic 的终端 AI 编程工具 Claude Code 几周后的三点体会。第一，可以给它更多自主权（他即使在实际服务器上也会使用跳过权限确认的模式）。第二，要提供大量输入，因为输出质量随上下文增加而提高。第三，它的界面设计好得出乎意料。一个例子是 SmartSplit，一个 SplitWise 的仿制应用，基于约 500 词的规格文件，通过一条命令生成。但模型的表现仍不稳定，一份粗略的规格就会生成完全不能用的应用。他发现模型很会写 PHP，认为框架主要是为人服务的，而不是为 AI。

作者认为，Claude Code 的能力来自一个简单循环，在循环里持续调用模型。他试着把这个循环延伸成 VPS 上一家“自己运转的初创公司”。Claude 自己写提示词、选点子，搭建了带 Nginx 和证书的完整 Web 应用，尽管选中的点子其实不合理。最后，这个实验因违反使用政策被拦截。在实际工作中，Claude Code 帮他把一个不熟悉的 Laravel/MySQL 应用迁到便宜的 VPS，估计省下了 16 到 32 小时，不过仍需要他监督。他还用它做了 HackerNews 评论评分插件、海报工具，以及银行对账单分类。至于这篇文章，几乎全是他自己写的，因为他觉得模型更擅长整理内容，创造力则没那么强。

## [HTTP is not simple](https://daniel.haxx.se/blog/2025/08/08/http-is-not-simple/)

curl 的作者 Daniel Stenberg 写了将近三十年的客户端 HTTP 代码，也参与了 IETF 的 HTTP 规范编写。他反驳了“HTTP 是简单协议”的看法。HTTP/1 采用可读文本，谁都可以用 telnet 连到服务器，手敲一个 GET 命令，因此看起来很容易，但底层机制一点也不简单。头字段按行排列，规范没有限制行长，行尾用 CRLF，有时却只有 LF。头字段由八位字节组成，编码并非 UTF-8。空白有时必填，有时可省，token 也可能带引号，也可能没有。判断消息体何时结束至少有三种办法（Content-Length、分块传输编码、Connection: close），这是许多安全漏洞的根源。解析文本数字时，还要考虑溢出、正负号和前导零。头字段也可能被合并，或“折叠”到下一行。

此外，规范里有流水线处理、100 响应码等很少能用的特性。GET 携带消息体也缺乏广泛的兼容性，由此产生了 QUERY 方法的提议。浏览器经常试图猜测用户意图，省去报错，其他软件就不得不模仿浏览器的行为，而不是遵循规范。至少有 40 份 RFC 提到“HTTP/1.1”，仅 RFC 9110 到 9112 就有 95,740 词，连续读下来要七个多小时。作者认为，复杂性或许是成功的代价。DNS 和 SMTP 最初也很简单，后来逐步变得复杂，HTTP 还会继续变复杂。

## [Building a web search engine from scratch in two months with 3 billion neural embeddings](https://blog.wilsonl.in/search-engine/)

Wilson Lin 回顾了自己用两个月从零搭建网页搜索引擎的经历。他从两个观察出发，搜索结果里混入了越来越多的 SEO 垃圾内容，而基于 transformer 的文本嵌入模型已经很善于理解自然语言。目标是理解整条查询的意图，超越关键词匹配。他对网页做规范化处理，去掉菜单、页脚和评论区，只保留有语义的文本，再用 spaCy 的模型分句。每句话都补充小节标题或列表前的引导句等上下文，以免间接引用的句子失去原意。

大规模运行时，200 块 GPU 构成的集群生成了 30 亿个 SBERT 嵌入向量，数百个爬虫的峰值速度达到每秒 50,000 个页面，并为 2.8 亿个页面建立了索引。RocksDB 和 HNSW 分片部署，合计使用 200 个 CPU 核心、4 TB RAM 和 82 TB SSD，端到端查询延迟约为 500 毫秒。文章还解释了为何先放弃对象存储、随后放弃 PostgreSQL，最终转用 RocksDB，以及选择 Hetzner、Oracle Cloud 和 Runpod 后，成本降到了 AWS 的几十分之一。作者的两个主要体会是，数量本身就是质量，因为找不到的内容毫无用处，而爬取和过滤内容才是最难的部分。接下来的方向包括利用 Common Crawl、使用静态嵌入模型、用 Rust 重写爬虫，以及建立专注高质量内容的索引。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![What is the SOLID Principle?](https://substack-post-media.s3.amazonaws.com/public/images/7136a64a-5300-4eed-852f-cdaf6cf73c6a_3000x3900.png)
![Common HTTP Status Codes](https://substack-post-media.s3.amazonaws.com/public/images/fe53c806-a56f-4004-97e8-bbc6b5b9eb3d_3000x3900.jpeg)
![How Clean Architecture Works?](https://substack-post-media.s3.amazonaws.com/public/images/db0481bd-807d-419c-a71e-913a13cb855e_1280x808.jpeg)
![How does Docker Work?](https://substack-post-media.s3.amazonaws.com/public/images/ba21dab1-a39e-4c3a-a815-08d8be09de49_2360x2492.png)
![A Guide to Top Caching Strategies](https://substack-post-media.s3.amazonaws.com/public/images/7f891bc7-8657-47ff-8974-efcfcc0f0bb1_2250x2624.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

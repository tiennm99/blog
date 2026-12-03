---
title: "Newsletter #14"
date: 2025-04-30
tags: ["AI-Assisted", "Newsletter", "Algorithms", "Data Structures", "Performance", "AI Inference", "Git"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #14。*

## [Bloom Filter: A Deep Dive](https://www.kirupa.com/data_structures_algorithms/bloom_filter.htm)

Kirupa Chinnathambi 用一个常见的例子讲解布隆过滤器（Bloom filter）。在拥有数百万成员的社交网络上注册账号时，需要检查用户名是否已经存在。扫描整个数据库太慢，用哈希表又太占内存。布隆过滤器放在请求和数据库之间，作为一层优化。它把数据的“指纹”存成位数组里的若干位，省去了存储原始数据的需要。每个元素都会经过 k 个哈希函数。每个函数返回数组中的一个位置，对应的位会被设为 1。查询时，只要有一位是 0，就能确定元素不存在。如果所有位都是 1，元素只是“可能”存在，仍需查数据库，因为别的元素可能碰巧把这些位设成了 1，造成假阳性。

文章接着介绍计算最优位数组大小 m 和哈希函数数量 k 的公式，依据是元素数 n 和期望的假阳性率 p。对于 1,000 万个用户名，取 p = 1%，需要约 9,585 万位（约 12 MB）的位数组和 7 个哈希函数。等效的哈希表则需要 160 MB 到 240 MB，是它的 13 到 20 倍。作为代价，布隆过滤器会接受少量误判。这篇文章通俗易懂，适合想掌握这种概率型数据结构的开发者。

## [Rethinking LLM inference: Why developer AI needs a different approach](https://www.augmentcode.com/blog/rethinking-llm-inference-why-developer-ai-needs-a-different-approach)

Augment Code 认为，编程助手需要整个代码库的上下文。上下文长度远超 10,000 个 token 后，建议的质量仍会继续提高。聊天应用通常只有约 100 个输入 token，输出却有数百个。编程应用往往要处理数千个上下文 token，但只输出几十个，而 vLLM 和 TensorRT-LLM 针对的是前一种场景。因此，团队把上下文处理速度放在首位。文章分析了为什么逐 token 解码时，GPU 使用的算力不到 1%，随后介绍如何在 token 层面进行批处理。解码步骤可以“搭便车”，并入其他请求的上下文处理批次（学术界称为 chunked prefill）。批次大小选在瓶颈由内存带宽转向 FLOPS 的临界点附近。

文章也讨论了生产系统的要求，例如用户持续敲键时要能可靠地取消请求，以及团队采用的具体优化。CUDA Graphs 让 GPU 无需等待 CPU，其他手段包括 FP8 量化、FlashAttention-3，以及用自写的 CUDA kernel 合并多个 kernel。结果是，使用 Llama3 70B 处理 10,000 个输入 token 时，首个 token 的延迟低于 300 毫秒，速度提升到原来的 3 倍，8 块 H100 GPU 每秒可以处理将近 10 个请求。这篇文章解释了为什么 LLM 推理优化必须贴合具体应用的特点。

## [Floyd’s Cycle Algorithm: Fraud Detection in Java Systems](https://dzone.com/articles/floyds-cycle-algorithm-fraud-detection-java-systems)

文章演示了如何用 Floyd 判环算法（又叫“龟兔赛跑”）检测银行系统中的欺诈行为。账户被建模为有向图中的顶点，转账指令则是有向边。A → B → C → D → B 这样的路径形成了环，是洗钱活动试图掩盖资金来源的典型信号。算法使用两个指针，慢指针每次走一步，快指针每次走两步，两者相遇就说明有环。Java 实现包括一个用 HashMap 中的邻接表保存转账图的类、一个检测环的类，以及一个使用样本数据的测试类。

这个方法简单、快速，几乎不需要额外内存，适合实时监控交易。不过，Floyd 算法从每个顶点只能沿一条后继边前进。对于有多条出边、多个环相互交织的图，每个起点只能检查一条分支，可能漏掉其他分支里的环，因此深度优先搜索（DFS）更合适。转账环本身也只是一个需要进一步分析的信号，单凭它无法证明欺诈。文章还简要介绍了其他可能的用途，如检测网络路由环路、分析 DNA 模式，以及在 AI/ML 和区块链中的应用。

## [Succinct data structures](https://blog.startifact.com/posts/succinct/)

Martijn Faassen 介绍了简洁数据结构（succinct data structures），这是他刚接触时感到惊讶的一类数据结构。它们像压缩技术一样把信息存得很紧凑，同时支持直接查询紧凑形式的数据，省去了查询前解压缩的步骤。其基础是支持 rank 和 select 两种操作的位向量。rank 统计某个位置之前有多少个 1，select 查找第 n 个 1 所在的位置。两者都可以在常数时间内完成，额外的内存开销也很低。Wavelet matrix 把 rank 和 select 扩展到含有两个以上符号的字母表，例如 DNA 序列或使用 256 种字节值的文本。FM-index 可以紧凑地存储文本，同时高效统计和定位子模式，在生物信息学中很有用。平衡括号结构用每个节点 2 位来表示一棵树，省去大量指针，也仍然能移到父节点、子节点和兄弟节点。

作者用 XML 处理来举例，把平衡括号树和稀疏位向量结合起来，可以直接跳到包含特定标签的节点。他也设想了用这种方式存储编译器中的 AST。文章介绍了几个 Rust 库，包括 `vers`（性能高、额外开销很低）、`sucds`（含稀疏实现）和 `fm-index`。作者认为，这些数据结构还不太普及，但潜力很大，因为节省内存通常也能提高性能。

## [The art of engineering team focus: less is more](https://github.com/resources/insights/engineering-team-focus)

GitHub Resources 上的这篇文章提出了一个反直觉的观点。工程团队想交付更多，就要减少同时开展的工作。作者认为，只有已经发布并有人使用的东西才有价值。但管理者往往很难说“不”，于是把人分散到许多并行事项上，以为每件事都在推进。解决办法是公开团队的所有工作，看清实际产能，主动暂停一部分事项。把工作切成一到两周的小周期，可以保持动力、方便代码审查、降低部署风险，也更容易调整方向。同时应限制进行中的事项数量，因为每次切换上下文，最多可能要 23 分钟才能恢复专注，还会带来更多错误和更低的士气。

作者还建议尽可能集中人手。把能安排的开发者都投入最高优先级的事项，直到再加人就会相互妨碍，然后才转向下一项工作。最后，预留约 20% 的产能来应对计划外的工作，就像一条满负荷运行的道路，最后只能变成停车场。留有余力的团队通常更有创造力、更有韧性，也更高效。文章适合想了解为什么专注能提高生产力的开发者和团队负责人。

## [Performance optimization, and how to do it wrong](https://genna.win/blog/convolution-simd/)

作者是用 Rust 编写的机器学习库 burn 的贡献者。他讲述了如何用 SIMD 指令优化 CPU 上的直接卷积。按照一篇论文采用了最优循环顺序和寄存器分块技术后，新版本耗时却是原来的两倍多。cargo-flamegraph、samply 和 AMD μProf 等性能分析工具都没能找出原因，作者只好逐步精简代码来缩小排查范围。问题来自寄存器溢出（x86 CPU 通常只有 16 个 SIMD 寄存器），再加上热循环中有太多分支指令。修复方法是拆成两个循环，让无分支的循环处理多数像素，另一个专门处理边界像素。同时在编译期使用单态化，消除不需要填充或步幅为 1 等常见情形中的分支。

最大的意外来自编译器。加上分支后，最外层函数超出了 Rust 的内联大小限制，导致 SIMD 指令不再内联，性能再次下滑。解决办法很简单，给最顶层的函数也加上 `#[inline(always)]`。这个案例说明，性能优化需要仔细测量、理解硬件，有时还得跟编译器“争一争”。

## [Supercharging Discord Mobile: Our Journey to a Faster App](https://discord.com/blog/supercharging-discord-mobile-our-journey-to-a-faster-app)

Discord 分享了对 React Native 移动应用的一系列性能改进，尤其面向加入了大量服务器的用户。服务器列表按虚拟化方式重写，内存只保留当前显示的条目。对于加入了超过 100 个服务器的用户，启动时的内存占用减少了 14%，启动时间缩短了 10%。消息列表本来就是原生组件，团队通过复用组件、延迟加载少用的部分，以及预先把常见条目放进复用池来优化它，慢帧最多减少 60%，内存占用减少约 12%。在 Android 上，表情选择器完全用原生代码重写，以消除低配置设备滚动时的空白帧，动态表情也由 GIF 改为 WebP，以达到每秒 60 帧。

频道列表改回使用团队自己开发的 FastList。Shopify 的 FlashList 在低价 Android 设备上容易出现内容空白。团队还基于 Android 原生的 RecyclerView 做了 FastestList。在 iOS 上，照片选择器在等待更清晰的图片时先显示低质量缩略图，并把预览尺寸改为 256×256，以利用 PhotoKit 的缓存，省去了 4.5 秒等待时间。Discord 计划在 2025 年启用 React Native 的 New Architecture，试用 static Hermes，并把核心逻辑移到 Rust。

## [Git without a forge](https://www.chiark.greenend.org.uk/~sgtatham/quasiblog/git-no-forge/)

PuTTY 的作者 Simon Tatham 解释了自己为何用私人服务器上的裸 Git 仓库存放项目，省去 GitHub 或 GitLab 之类的代码协作平台（forge）。相比管理层可能更换的大公司，他更信任熟人运维的服务器。他不想花力气运维 forge，也不喜欢由平台预先规定缺陷跟踪和 pull request 的流程，更不愿意让贡献者再创建一个账号。他还担心被平台锁定，难以在保留讨论记录的情况下迁走。作者也直言，部分原因只是习惯。

文章按从好到坏的顺序列出几种提交补丁的方式。发送代码库 URL 和分支名（效果类似 pull request，无需 forge），发送只包含新 commit 的 git bundle，发送用 `git format-patch` 生成的文件，发送缺少 commit 信息的纯 diff，最后是用 `git send-email` 发邮件，让维护者自己逐封收集。作者承认 forge 确实有好处，例如公开的贡献记录有助于新人判断项目文化，但这些好处还不足以让他迁移。他也愿意考虑去中心化、轻量的方案，把讨论和 Git 仓库清楚地分开。

## [40 Thoughts On Turning 40](https://newsletter.pathlesspath.com/p/40-thoughts-on-turning-40-287)

《The Pathless Path》的作者 Paul Millerd 记录了刚满 40 岁时的 40 点感想，涉及变化、工作、金钱、人际关系、当父亲和幸福。他认为，三十多岁时最重要的选择，是离开成功的职业道路，走上一条充满不确定性的路。他强调，真正的改变往往缓慢又混乱，很少来自某个决定性的“瞬间”。谈到工作，他认为，为了财务自由而逃离工作是个错误。我们无法躲开工作，只能通过找到“好工作”来超越它。所谓好工作，做的时候感到满足，回头看也感到满足。他还建议大家至少尝试一年自主创业或自由职业。辞职后收入大幅下降，让他看清了自己真正重视什么。

谈到生活，他说自己很幸运能遇到伴侣，也劝仍在寻找的人别放弃。他坦言，当父亲是这辈子最让他懂得谦卑的经历。最后几条感想提醒读者，关注时事不会让人更快乐，深度休息是一种需要练习的技能，“少做一点”是被低估的破局方式，而写作是最有力量的行动之一，尽管它可能暴露你真正的渴望。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![A Cheatsheet on Comparing Key-Value Stores](https://substack-post-media.s3.amazonaws.com/public/images/f7fc4f19-ebd8-45a0-9398-469805bb4a26_1280x1532.gif)
![A Handy Cheatsheet for the Most Popular Cloud Services](https://substack-post-media.s3.amazonaws.com/public/images/16fe4308-ed47-451f-a852-c476ecfb4167_1280x1977.jpeg)
![Which Database Should I Use on AWS?](https://substack-post-media.s3.amazonaws.com/public/images/89a09e07-6548-4c12-87c6-0486c6177ea7_1308x1536.jpeg)

## Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[What Is the Most Popular Open-Source AI Stack?](https://www.youtube.com/watch?v=hFURlsMwU7c)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

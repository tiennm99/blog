---
title: "Newsletter #64"
date: 2025-12-06
tags: ["AI-Assisted", "Caching", "Consistent Hashing", "Linux", "Java", "Performance", "Career"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #64。 ~~本文由 [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[iFlow Open Platform](https://platform.iflow.cn) 和 Qwen3-Coder-Plus[^qwen3-coder-plus] 共同完成~~*

[^qwen3-coder-plus]: ~~Qwen3-Coder-480B-A35B-Instruct~~

## [Caching](https://planetscale.com/blog/caching)

文章从核心原理讲解缓存。把少量速度快但价格高的存储与大量速度慢但价格低的存储搭配起来，让经常访问的数据留在速度较快的一层。最重要的指标是命中率，也就是在缓存中找到所需数据的次数占总请求数的比例。命中率越高，需要访问慢速存储的次数就越少。常见例子包括 CPU 的 L1、L2、L3 级缓存，充当磁盘缓存的 RAM，以及把新帖子留在快速内存中、把旧帖子移到较慢存储中的社交网络。

作者分析了两种局部性。时间局部性指刚访问过的数据很快还会再次被访问，因此可以缓存最近 48 小时的帖子。空间局部性指访问一个元素后，很快也会用到附近的元素，例如照片应用会预先加载相邻的照片。CDN 将数据副本放在离用户更近的地方，解决了地理距离的问题。缓存满了就需要淘汰策略。FIFO 简单但效率较低，LRU 淘汰最久未使用的元素，更符合实际访问习惯，带过期时间的 LRU 则会自动删除旧数据。最后，PostgreSQL 将 shared_buffers 与操作系统的页缓存结合起来，MySQL 则使用缓冲池，以此形成多层缓存，同时继续保证 ACID。

## [Consistent Hashing](https://eli.thegreenplace.net/2025/consistent-hashing/)

用简单的 `hash % N` 将数据分配到 N 个节点，只要节点数保持不变就很好用。一旦增加或移除一个节点，几乎所有元素都会被分配到新位置，恰恰在系统负载很高时引发大量缓存未命中。一致性哈希用同一个哈希函数将节点和元素映射到一个环上，再把每个元素分配给沿顺时针方向遇到的第一个节点。这样，节点发生变动时，只需迁移约 M/N 个元素，而不是全部元素，其中 M 是元素总数，N 是节点数，并假定分布均衡。

在实现上，作者将离散环上各节点的位置保存在一个排序数组中。查找负责某个元素的节点只需做一次二分查找，既快又对缓存友好。剩下的问题是，随机分配位置会让相邻节点之间的间距差异很大。在有 20 个节点时，有的节点分到的元素大约是另一个节点的 40 倍。解决办法是引入虚拟节点，把每个实际节点映射到环上的多个位置。实验中，每个实际节点对应 10 个虚拟节点后，分布明显均匀了许多。这项技术在 MIT 诞生，最初用于解决 Web 缓存问题，后来成为 Akamai 的基础，也影响了 AWS 的 Dynamo 存储系统。

## [How to stop Linux threads cleanly](https://mazzo.li/posts/stopping-linux-threads.html)

文章讨论了一个比创建线程难得多的问题：在 Linux 中停止一个线程，同时仍给它机会执行清理操作。最简单的办法是使用准忙循环（quasi-busy loop）。只要每轮工作结束得够快，线程就可以在每轮结束时检查一个原子标志。这种做法容易理解，但需要重新组织代码。`pthread_cancel()` 乍看很有吸引力，却有严重的问题。在 glibc/libstdc++ 中，取消操作采用强制栈展开。展开过程如果跨过 `noexcept` 边界，例如在析构函数内部被取消，程序就可能终止。事务执行到一半被取消也会破坏数据一致性。

使用 SIGUSR1 等信号并控制信号掩码，可以中断阻塞中的系统调用，但仍有竞态条件，因为检查标志和发起系统调用很难合成一个原子操作。对于 `ppoll`、`pselect` 和 `epoll_pwait` 这类可以接收信号掩码的系统调用变体，问题很容易处理。对于其余系统调用，作者介绍了一种利用 rseq（可重启序列，从 Linux 4.18 起可用）的技巧，将检查标志和发起系统调用合并成一个原子区段。如果线程在区段中途被中断，内核就会中止该区段。结论是，没有完美的方案。循环检查标志足以应付大多数应用，信号适合 I/O 密集的代码，rseq 则需要内联汇编，只适用于特殊情况。

## [Advice for New Principal Tech ICs (i.e., Notes to Myself)](https://eugeneyan.com/writing/principal/)

Eugene Yan 从观察前辈的工作中总结了 31 条建议，写给刚晋升到 principal 级别的工程师和科学家。首先，以前帮助你在较低职级取得成绩的工作，现在退居其次。亲自写代码未必是时间的最佳用法，平时仍要紧跟技术工作，以保持可信度并了解实际情况。Principal 有不同类型，有人深耕技术，有人擅长在组织内部横向施加影响。这个角色往往还要分担部分 PM、设计师和团队文化建设者的工作。光有正确的判断还不够，你得说服别人关注并采取行动。一位导师说，每 10 份提案里，大约只有 3 份会真正落实。

作者建议挑选少了自己就不会发生的事，让自己的长处填补组织的空白，同时按三种角色分配时间：主导（约 50%）、出面支持（20%）和给出建议（30%）。要扩大影响力，就得帮助别人做出与你会做的决定相同的判断，每周留出固定时间辅导同事，也包括实习生。开会时多提问，给别人留出发言空间，并说明哪些是你知道的，哪些只是你在琢磨，免得无意间把想法说成了命令。更大的自由伴随更大的责任。你需要给思考留出时间，并努力让组织摆脱对你个人的依赖。

## [How fast is java? Teaching an old dog new tricks](https://dgerrells.com/blog/how-fast-is-java-teaching-an-old-dog-new-tricks)

作者用一个采用新 Vector API 执行 SIMD 运算的粒子模拟，检验 Java 是否已经足够现代化，可以与 Rust 一较高下。这个 API 用“species”概念抽象不同 CPU 的向量指令，让代码写一次就能在多种架构上运行。为了优化性能，作者将物理计算移出界面的事件处理线程，手动管理工作线程以取代并行流，并先给每个工作线程单独分配像素缓冲区，最后再合并，避免多个线程同时写入时争用缓存。

在 M1 Air 上，Rust 在大多数规模下仍快约一倍。例如，模拟 1 亿个粒子时，Rust 每帧约耗时 69 ms，Java 则约为 119 ms。Java 还因为在堆上分配内存而有更高的基础开销，Rust 的内存分配速度则快得多。作者承认，lambda 和 Vector API 让 Java 进步了很多，但生态系统依旧是短板。仅为了引入几个小型库，配置构建系统就很麻烦。结论是，老狗仍能学会新把戏，但依然受老旧基础设施的束缚。

## [50 things I know](https://usefulfictions.substack.com/p/50-things-i-know)

Cate Hall 分享了自己在人际关系、决策和个人成长方面领悟到的 50 件事。谈到人与人的关系，她认为，你完全可以在乎一个不会回应你的人。爱一个人而不求回报的能力，本身就是无私。她还区分了仰慕、迷恋、一时心动和真正的爱，并指出，报复很少有用，因为每个人本身就是对自己的惩罚。很多社交现象看似矛盾：有些举动从自己的角度看显得软弱，坦然去做而不道歉，别人反而会觉得那是一种力量。

谈到决策，她反对用“努力乘以时间”来推算结果，强调要意识到后果可能不对称，往一个方向犯错的代价可能比另一个方向大。她建议总是把预计的时间和预算都翻倍，因为规划谬误无法完全抵消。想形成更好的观点，可以先试着少持一些观点。知道何时该放弃是一项宝贵的技能。她也避免接受试图解释一切的意识形态，因为没有哪套道德理论能经得起所有例外。文章最后提醒读者，为他人服务是唯一能让我们长久感觉更好的事。十年后回头看，你会发现现在的自己有多棒，何不从现在就这样想呢？

## [Programming Languages That Blew My Mind](https://yoric.github.io/post/programming-languages-that-blew-my-mind/)

David Teller 回顾了改变他对编程看法的语言。最先是 Basic，让他认识了数组以及用 GOTO/GOSUB 控制流程。Turbo Pascal 带来了 IDE、调试器、结构化编程和模块。x86 汇编让他理解内存地址、寄存器，以及如何直接与硬件打交道。HyperCard 让他接触到可视化编程、近似自然语言的脚本语言和垃圾回收机制。OCaml 的参数多态、类型推断、模式匹配和高阶函数让他意识到自己还不够成熟。Prolog 则教会他声明式编程，你不写算法，而是教程序如何思考。

在工业应用方面，Java 的完备标准库、优质文档和 JVM 给他留下了深刻印象。Erlang 带来了“让它失败”（let it fail）的理念，以及面向分布式系统的 actor 模型。Coq 把规约变成类型，把程序变成经过形式化验证的证明。Opalang 尝试跨层编译，自动将源代码拆分到客户端、服务端和数据库。Rust 则结合了函数式语言提供的保证与系统编程的性能。作者强调，研究型语言中的许多想法正在逐渐进入主流软件，而他仍在等待下一种真正具有突破性的编程模型。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Docker vs Kubernetes](https://substack-post-media.s3.amazonaws.com/public/images/9cfa2d94-1602-47c2-8942-b585c1d8d285_2252x2752.jpeg)
![Batch vs Stream Processing](https://substackcdn.com/image/fetch/$s_!P-gB!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8c9090b5-77c7-4f04-88bc-481df27de32d.tif)
![What are Modular Monoliths?](https://substackcdn.com/image/fetch/$s_!f0s-!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb6d1ef48-faea-4d57-b2ea-f8411efc8334_2360x2770.png)
![What is the difference between Process and Thread?](https://substackcdn.com/image/fetch/$s_!MDHC!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7cf3f3a0-726f-47a3-94e4-755fa9aa8036_2196x2319.jpeg)
![How to Debug a Slow API?](https://substackcdn.com/image/fetch/$s_!-jEP!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7885eb0-3b6d-4be3-bbb7-332b3f9fc0e0_2360x2920.jpeg)
![Top Service-to-Service Communication Patterns](https://substackcdn.com/image/fetch/$s_!uW-M!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd7494e44-82ec-43fc-bd7f-eabea7776dd1_2250x2624.png)

*评价：总的来说，这篇文章的质量还是不错的。不过摘要有点长，还需要改进。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #68"
date: 2025-12-11
tags: ["AI-Assisted", "Debugging", "Open Source", "system-performance", "Networking", "JavaScript", "Algorithms"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #68。 ~~本文由 [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[iFlow Open Platform](https://platform.iflow.cn) 和 GLM-4.6 共同完成（这篇我配置了 CCR，使用 iFlow Platform 上的多个模型）~~*

## [Conscious Debugging: 10 Effective Strategies That Actually Work 🐛](https://thetshaped.dev/p/conscious-debugging-10-effective-debugging-strategies-debug-like-pro)

Petar Ivanov 认为，调试靠的是可以练习的技能，光碰运气行不通。掌握它能节约时间、精力和金钱，也能减少压力。文章把 10 种策略分为三组。第一组是做好准备：用明确的步骤稳定复现故障，缩短每次复现所需的时间，以便验证更多假设，并在一头扎进源代码之前，从日志、会话记录或用户反馈中收集足够的上下文。在微服务架构中，画出一条请求经过各个服务的路径，有助于看清系统是怎么运转的。

第二组是主动调试的技巧。可以像二分查找那样缩小范围，暂时禁用一半可疑代码，看看故障是否还会出现。也可以用调试器设置断点、观察变量，或者对着“橡皮鸭”或同事逐行解释代码。像科学家一样工作，先提出假设，再实验、观察、修复并验证。卡住时，记下已经试过的方法，有意识地休息一下，并给 AI 提供足够的上下文。别指望 AI 创造奇迹，但信息充分时，它能成为得力助手。

## [The fate of "small" open source](https://nolanlawson.com/2025/11/16/the-fate-of-small-open-source/)

Nolan Lawson 回顾了自己大约 10 年前编写的小型 npm 库 `blob-util`。这个库现在每周仍有超过 500 万次下载。如今约有 80% 的开发者已在工作中使用 AI，LLM 可以按需生成这类工具。他试着让 Claude 写一个把 `Blob` 转成 `ArrayBuffer` 的函数，结果和自己写的版本几乎一样。许多人认为这是进步，因为依赖更少，也能规避性能、维护和供应链方面的风险。但作者觉得有些东西也随之消失了。`blob-util` 是带着教人的心态编写的，附有指南，帮助用户理解怎样高效使用 JavaScript。当即时答案比学习和理解更受重视，编写工具库和解释问题的动力也会随之减弱。

他认为，小型、低价值的库已经过了它们的时代。在 Node.js 和浏览器陆续内置相关功能时，这些库就已经开始式微，LLM 则是“钉进棺材的最后一颗钉子”。不过，开源在规模更大、更有创造性，或 LLM 训练数据尚未涵盖的小众项目中仍有一席之地。例如他自己用来查找内存泄漏的工具 `fuite`，以及 Dominic Gannaway 的 Ripple.js 框架，都需要新的研究和有创造性的技术手段。

## [Programming Languages in the Age of AI Agents](https://alexn.org/blog/2025/11/16/programming-languages-in-the-age-of-ai-agents/)

Alexandru Nedelcu 问，当代码由 AI 智能体编写时，选择哪门编程语言还重要吗？大家会不会集中使用少数最流行的语言，因为 AI 在这些语言上接受的训练更多？他承认这种循环确实存在，Python 越流行，AI 就越擅长写 Python，也会让 Python 变得更流行。但他给出了两个值得乐观的理由。首先，Scala、Haskell、Rust 等语言的编译器借助表达能力丰富的静态类型系统，能比单元测试更快地给 AI 反馈，使它反复修正并逐渐找到正确解法，减少“幻觉”。比如，即使公开的示例代码很少，AI 仍能不断根据编译错误修正代码，写出 Scala 3 宏。

其次，人仍然需要审查和理解 AI 生成的代码。只跑一次、看看结果，检查得太浅。作者提醒读者注意“理解债务”（comprehension debt），也就是团队已无人明白系统如何运行。他引用 Peter Naur 的观点，编程是开发者建立关于问题的“理论”的过程。源代码始终是真相的来源，所以好的代码要清楚表达设计意图和不变量。高级语言有助于保全规约中的信息。因此，在与 AI 协作时，演绎推理和函数式编程中的“等式推理”更有价值。

## ["Numbers Everyone Should Know" from Jeff Dean](https://brenocon.com/dean_perf.html)

这个页面汇总了 Google 的 Jeff Dean 所列出的“人人都该知道的数字”，也就是计算机基本操作的参考延迟。这些是用于理解量级的历史估算值，而不是对当今硬件的测量。访问 L1 缓存约需 0.5 ns，访问 L2 约需 7 ns，分支预测失败的开销约为 5 ns，互斥锁的加锁和解锁，以及访问主存的开销均约为 100 ns。用 Zippy 压缩 1 KB 数据，或通过 1 Gbps 网络发送 1 KB 数据，约需 10,000 ns（0.01 ms）。从内存顺序读取 1 MB 需要 0.25 ms，而在同一个数据中心内往返一次需要 0.5 ms。磁盘寻道一次需要 10 ms，从磁盘顺序读取 1 MB 需要 30 ms，从加州发一个数据包到荷兰再返回需要 150 ms。

整张表的价值主要在于各操作之间的数量级差别，而不是绝对数值。主存大约比 L1 慢 200 倍，磁盘寻道一次则比访问 L1 慢数千万倍。年轻开发者了解这些差距，就能在设计阶段快速估算性能，明白为什么要充分利用缓存并减少不必要的 I/O，也能避免构建分布式系统或处理大规模数据时常见的“性能陷阱”。

## [The Internet is Cool. Thank you, TCP](https://cefboud.com/posts/tcp-deep-dive-internals/)

Moncef Abboud 解释了 TCP 为什么是互联网的“主力”，也是 HTTP、SMTP 和 SSH 等协议的基础。网络本身并不可靠，数据包可能丢失、损坏、重复或乱序到达。IP 只负责把数据包送到正确的计算机，传输层再根据端口把它交给正确的进程，就像先找到楼的地址，再找到门牌号。TCP 在连接两端处理重传、校验和等机制，让中间的路由器保持简单，也省去开发者自行处理的工夫。此外，流量控制通过 window 字段告知发送方接收缓冲区还剩多少空间。拥塞控制则诞生于 1986 年的“拥塞崩溃”之后，当时一条受到研究的链路吞吐量降到了每秒 40 比特。

实作部分先用 C 编写一个原样返回客户端所发内容的 TCP 服务器，再编写一个足以骗过 `curl` 的“模拟” HTTP 服务器，以演示 Berkeley socket API 中的 `socket`、`bind`、`listen`、`accept`、`send` 和 `recv`。作者还分析了 TCP 报文段的结构。每条连接由五元组标识，包含协议、源 IP 和端口，以及目的 IP 和端口。连接通过 SYN → SYN-ACK → ACK 三次握手建立，用 FIN 或 RST 标志关闭。序列号和确认号则保证数据完整并按顺序交付。

## [Myths Programmers Believe about CPU Caches](https://software.rajivprab.com/2018/04/29/myths-programmers-believe-about-cpu-caches/)

作者曾在 Intel 和 Sun 从事缓存相关工作。他澄清了一种常见误解，即并发编程之所以困难，是因为“每个 CPU 核心可能在自己的缓存中保留不同的过时值”，而 Java 的 `volatile` 关键字会强制直接读写主存。实际上，现代 x86 CPU 的硬件通过 MESI 等缓存一致性协议保持各缓存同步，每条缓存行都有 Modified、Exclusive、Shared 或 Invalid 四种状态中的一种。如果每次访问 `volatile` 都真的要走到 RAM，就会慢约 200 倍。实际上，读取一次 `volatile` 的开销可能低到与访问一次 L1 相当。

为什么还需要 `volatile` 和原子操作？因为 CPU 寄存器中的数据不会同步，编译器可能假定程序以单线程运行，把值留在寄存器里，或重新排列指令。Java 中对 `volatile` 变量的写入，与随后对同一变量的读取之间存在 happens-before 关系。这个保证涉及编译器和内存顺序。单条缓存行的一致性本身无法保证各线程以相同顺序看到所有变量。误解这一点会导致糟糕的设计，例如以为单核系统就不会出现竞态条件。作者还认为，缓存一致性的原理可以直接应用于分布式系统和数据库隔离级别。

## [Why NaN !== NaN in JavaScript (and the IEEE 754 story behind it)](https://pzarycki.com/en/posts/js-nan/)

在 JavaScript 中，`typeof NaN` 返回 `"number"`。加法、减法和 `Math.max` 等许多运算都会传播 `NaN`，但并非所有运算都如此。作者追踪 Firefox 和 V8 的源代码，发现两者都使用 C++ 标准库的 `std::isnan`，这表明 `NaN` 并不是 JavaScript 自己发明的，而是源自 1985 年的 IEEE 754 浮点数标准。用 C 重写示例，结果完全一样。`x != x` 在 `x` 为 `NaN` 时成立。查看汇编代码可知，在 x86 上，这个比较由 CPU 通过 `ucomisd` 指令完成。换言之，`NaN !== NaN` 是硬件层面有意设计的行为，而不是语言的缺陷。

在 IEEE 754 之前，各硬件厂商处理算术错误的方式不一，`0/0` 之类的运算经常会让程序突然停止，也让代码很难移植到其他平台。想象一下，假如这种情况发生在飞机控制系统中会怎样。`NaN` 通过在计算链中“传播”来解决这个问题，让开发者只需在最后检查一次错误，省去每步检查。检测这个值的可靠方法是用 `Number.isNaN()`，或判断 `x !== x` 是否成立。

## [Towards interplanetary QUIC traffic](https://ochagavia.nl/blog/towards-interplanetary-quic-traffic/)

Adolfo Ochagavía 讲述了一个咨询项目，旨在证明 QUIC 能在深空运行，例如用于地球与火星车之间的通信。QUIC 是一种可靠传输协议，通常用来替代 TCP。这里的挑战很大，信号单程要走 3 至 23 分钟，还得靠绕行星运行的卫星中继，所以连接经常中断。按默认配置，QUIC 等不到连接建立就会超时。但问题出在面向地面互联网设计的配置，而不在协议本身。QUIC 可以细调初始往返时间估计、空闲超时和拥塞控制算法等参数，而 TCP 已被评估为不适用。

在模拟真实延迟的虚拟机网络上测试非常慢，因为到火星往返一次可能要 46 分钟。作者让客户端和服务器在同一进程内运行，通过自写的模拟网络通信，并启用 Tokio 运行时自动推进虚拟时钟的功能。借助 Quinn 的模块化设计，各部分很顺利地组合了起来。Quinn 是 Rust 中最流行的 QUIC 库。这样一来，测试几乎瞬间完成，结果也是确定的，同样的参数总会产生同样的结果。通信双方会把数据包写入 `.pcap` 文件，供 Wireshark 分析。目前，来自火星的图像仍通过 CFDP 协议传输，几年后可能就会改用 QUIC。

## [Bloom filters: the niche trick behind a 16× faster API](https://incident.io/blog/bloom-filters)

incident.io 团队分享了他们如何将一个告警筛选 API 的 P95 延迟从 5 秒降至 0.3 秒。告警存储在 PostgreSQL 中，客户自定义的“team”“feature”等属性放在 JSONB 列中。旧算法每批取 500 行，将 JSONB 反序列化为 Go 结构体，再在内存中进行筛选，重复这个过程，直到凑满一页结果。对拥有数百万条告警的大客户，这会迫使系统扫描并解码大量数据。团队考虑了两种方案。一种是 GIN 索引，也就是 Postgres 处理 `jsonb` 的“标准”方案。另一种是布隆过滤器，一种概率数据结构，能告诉你某个元素在集合中“肯定不存在”或“可能存在”。

他们选择了布隆过滤器，因为担心 GIN 索引占用过多磁盘和内存，写入开销也比较高。每条告警的属性值经哈希后写入一个 `bit(512)` 类型的位串。这个长度是根据他们的属性规模选的，目标是假阳性率约 1%。查询时，Postgres 只需做按位与运算（`bitmap & bitmask == bitmask`），就能迅速排除大量不匹配的行。通过这一关的行仍需精确核验，以剔除假阳性。再加上必选的时间筛选条件（默认 30 天），并利用 ULID 可以按时间排序的特性，系统即便面对大型组织也能维持稳定的性能。有时候，小众的计算机科学技巧比标准方案更有效。

## [making things true](https://threadreaderapp.com/thread/1990057444253241545.html)

Ryo Lu 在这组帖子里写道，设计不是选颜色、打磨界面这类审美问题，而是透过表面看清底层的结构。把复杂的事物拆成基本组成部分，理解它们的关系，再组合成更简单、更强大的东西。开发 Notion 时，团队没有想再做一款笔记或任务管理应用，而是寻找软件的“原子”，也就是块（block）、数据库、视图和关系。从这个角度看，Asana、Linear、Evernote 和 Airtable 都是同一组基础概念的固定组合，而 Notion 给用户一套乐高积木，让他们自己搭出所需的东西。Cursor 在另一个层面做了类似的事，减少人的意图与可运行软件之间的障碍。你描述自己想要什么，AI 负责把需求拆解并写成代码。

作者进一步指出，语言、音乐和 DNA 都由有限的元素组成，却能形成无穷的组合。计算机发展史上的转折并非来自新功能，而是来自新的基础构件（primitive），比如命令行、图形界面、超链接、手机上的传感器，AI 也是这样的一个构件。对开发者来说，这意味着要练习识别系统的核心组成部分，问问自己，这东西究竟是什么？在失去其本质之前，还可以去掉哪些东西？

## [What Good Execution Looks Like](https://yusufaytas.com/what-good-execution-looks-like/)

Yusuf Aytas 认为，执行到位时，工作环境会很“安静”，但这种安静并不意味着迟缓或被动。事情进展顺畅，人们配合自然，你几乎会忘记还有管理者在场。执行不力时，工作环境就很嘈杂，处处需要“英雄”救火。项目停滞，审批层级增加，流程越来越重，汇报进展时处处防备，会议也急剧增多。在作者看来，良好的执行依赖几个基础：方向明确，知道什么重要、往哪走以及为什么去那里。背景稳定，职责归属清楚，并明确一位直接负责人。流程轻量，只为减少不确定性、保持势头并及早发现问题。此外，还需要信任、稳定的工作节奏，以及快速而坦诚的反馈循环。

执行良好的迹象包括较少的运营“噪音”。有了心理安全感，大家可以及早报告问题，无须担心受罚。领导者帮忙排除障碍，放手让团队决定细节，团队也就有了自主权。执行情况还可以用指标衡量，包括稳定的交付时间和吞吐量、小批量且频繁的发布、有实际意义的告警，以及保持在可控范围内的变更失败率。核心观点是，安静并不是缺少活动，而是表明系统没有在跟自己作对。

### Bonus

**图片：**
![How to Design Good APIs](https://substackcdn.com/image/fetch/$s_!tANe!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7f80d730-11c4-4d55-81bf-fa4629cc2f0f_2360x2960.png)
![Types of Virtualization](https://substackcdn.com/image/fetch/$s_!gReB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2e93eb2-84ab-427f-b587-e14b599e0fee_2360x2960.png)

**视频：**
[Why is Kafka Popular?](https://www.youtube.com/watch?v=7_wkWQ9rB5I)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

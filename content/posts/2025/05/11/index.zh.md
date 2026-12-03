---
title: "Newsletter #24"
date: "2025-05-11"
tags: [ "AI-Assisted", "Developer Productivity", "Management", "Code Quality", "System Design", "Performance", "AI" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #24。*

## [Google's principles for measuring developer productivity](https://newsletter.getdx.com/p/googles-principles-for-measuring-developer-productivity)

Abi Noda 总结了 Google 研究人员 Ciera Jaspan 和 Collin Green 的论文《Measuring Productivity: All Models Are Wrong, But Some Are Useful》。核心观点是，衡量工程师的生产力，本质上是在建立模型。任何模型都必须舍弃一些细节，重要的是它能发挥作用，又不会适得其反。研究者从多年经验中归纳出五条原则。第一，避免只依赖一个指标的模型，因为它无法反映生产力本身涉及的取舍。第二，衡量所有值得关注的结果，并为每个结果设置多个指标。如果两个衡量速度的指标走势相反，这本身就是值得调查的信号。第三，留意测量会带来什么激励。一旦一个指标变成目标，它就不再是好的衡量指标。第四，同时涵盖速度、便利性和质量三个方面，而不是只盯着其中一个。第五，把系统里的数据和工程师在问卷中自行报告的数据结合起来。

文章最后给出了几点实用提醒。团队小到一个会议室就能坐下时，大家坐在一起聊聊就够了，无需衡量生产力。较大的团队可以先从问卷调查开始，因为它能帮助了解工程师的整体体验。最后，选择任何指标之前，都要先想清楚为什么要测量。

## [In defense of ruthless managers](https://www.seangoedecke.com/ruthless-managers/)

Sean Goedecke 把工程经理分成两类。一类富有同理心，对员工有感情，也愿意为他们争取权益。另一类比较“冷酷”，把向工程师传达公司需求、再向公司反馈工程师的需求当作主业。作者承认，有一位富有同理心的上司一般是好事，但他认为冷酷的管理者有五个被低估的优点。他们也希望工程师开心，因为开心的工程师工作表现更好、更好管理，也更愿意留下。他们往往在上级那里积累了更多政治资本，而有同理心的管理者经常反对上级，等到要提议给你晋升时，可能已经用完了这些资本。他们较少为艰难的决定而纠结，因此不会一直难过或分心。他们通常说得直白，不会淡化坏消息或只重复公司口径，尽管有时也愿意说谎或隐瞒部分事实以保护自己。最后，他们的行为容易预测，因为总是按上级和公司的优先事项行事。

作者强调，这些说法只适用于相对健康的公司里有能力的管理者。一个既无能又冷酷的管理者会造成严重破坏。要是能选，大多数人还是应该选有同理心的上司。不过，我们通常不能选上司，了解这两类人的长处，仍能帮助我们更有效地共事。

## [AI ambivalence](https://nolanlawson.com/2025/04/02/ai-ambivalence/)

Nolan Lawson 拥有计算语言学硕士学位，曾和后来写出著名“随机鹦鹉”论文的人一起学习。他厌倦了纯统计方法，也更喜欢写代码，因此离开了 AI 领域。多年来，他一直回避生成式 AI，既怀疑它能否接近通用人工智能（AGI），也不喜欢代码助手让自己总在读代码，写代码的时间反而少了。到了 2025 年，眼看整个行业似乎都在用 AI，他试了 Claude 和 Claude Code，承认它们比预想的强大得多。查询大代码库、生成单元测试，或按新模式批量重构函数调用，都快得惊人。问题是，这也耗尽了他的编程乐趣。他感觉自己像个保姆，在一大堆机器生成的代码里找错。最难抗拒的诱惑是干脆不读代码，任由“vibe coding”接管。

作者没有下结论，只描述了这种矛盾心态。他仍用 AI 做原型试验和单元测试等低风险工作，但讨厌它占领软件行业的方式，也不喜欢 Ezra Klein 所说的生成式 AI 隐含传达的意思，“你只是个衍生品”。他在适应变化和继续磨练编程技能之间权衡，后者可以让他在那些“vibe coding”系统到了生产环境崩溃时帮忙排查。他也承认，没人真正知道会发生什么。

## [Use Abstraction to Improve Function Readability](https://testing.googleblog.com/2023/09/use-abstraction-to-improve-function.html)

Palak Bansal 和 Mark Manley 在 Google Testing Blog 的 Code Health 系列文章中比较了两个 Go 版 `createPizza` 函数。第一版把所有操作挤进一个函数。先准备饼底和配料，再用循环等烤箱到达设定温度，把披萨烤好，最后装盒并切开。第二版只有三个调用，分别是 `prepare`、`bake` 和 `box`。这些函数各自再委托给 `addToppings` 或 `heatOven` 等较低层的函数，直到某个函数只处理实现细节，不需要调用其他函数。第二版更容易理解，因为第一版把多个抽象层级混在一起，包括如何预热烤箱这样的底层细节、烘烤披萨这样的中间步骤，以及准备、烘烤和装盒这一高层意图。

文章建议让同一个函数内的各个操作保持在同一抽象层级，通过逐层调用、配合直观的函数名，让代码从上到下讲清整个过程。这种自解释的写法更易读、易调试、易复用。想深入了解的话，两位作者推荐阅读 Robert C. Martin 的《Clean Code》。

## [How Apple Pay Handles 41 Million Transactions a Day Securely](https://newsletter.systemdesign.one/p/how-does-apple-pay-work)

Neo Kim 用一位游客拿 iPhone 碰一下就通过伦敦地铁闸机的故事，解释了 Apple Pay 的架构。他提醒读者，文章基于个人研究，可能和实际实现不同。用户把卡添加到 Apple Wallet 时，卡片数据和设备元数据会被加密，再通过 Apple 传给 Visa 或 MasterCard 等支付网络。iPhone 和 Apple 服务器都不会保存完整的原始卡号。支付网络验证卡片，再生成设备账户号码（DAN）。这是一串无法逆推的随机号码，专属于这张卡和这部 iPhone 的组合，保存在 secure element 中。这是一种难以从外部访问的专用芯片。支付时，读卡器通过 NFC 把交易信息发给 iPhone。用户用 Touch ID 或 Face ID 验证身份，生物识别数据只保存在独立处理器 secure enclave 中，不会离开设备。

接着，secure element 把 DAN 和交易详情结合起来，生成一个密文（cryptogram），类似基于时间的一次性密码，然后发出授权请求。商户不会收到原始卡号。支付网络根据 DAN 的副本重新生成密文以核对，再返回响应码和响应密文，让设备反过来验证。Apple Pay 基于 EMV 非接触式支付规范，手机没有网络连接时也能工作。由于卡号不会透露给任何人，它也比实体卡更安全。

## [Four Kinds of Optimisation](https://tratt.net/laurie/blog/2023/four_kinds_of_optimisation.html)

Laurence Tratt 开篇做了两点观察。人们往往过于乐观，以为很容易知道程序的时间花在哪里，也很容易知道如何加快慢的部分。第一个问题要靠仔细测量性能来解决。第二个问题有四种应对方式，各有各的取舍。换更好的算法，需要理解使用场景。对随机数据，选择排序的速度是冒泡排序的三倍，但对已经排好序的数据却慢得多，自己实现的快速算法也常有错误。换更好的数据结构，比如用有序列表和二分查找来处理不变的数据，或在程序会大量分配结构体时缩小其尺寸。改用更底层的系统，比如用 Rust 重写能提速到原来的 60 倍，不过把 CPython 换成 PyPy，就几乎不费力地提速到原来的四倍。最后是接受精度较低的解法，包括局部搜索这样可能未达到最优的解法，以及布隆过滤器、JPEG 压缩或机器学习这样可能给出有误结果的办法。

作者不太喜欢直接用最底层的语言重写，因为投入产出比通常不佳，他总会先试简单的办法。他总结了三个贯穿全文的经验。选择能满足性能要求的最简单方案，因为它最不容易引入错误。人的时间很宝贵。广泛了解多种优化方式，比深入精通其中一种更重要。

## [The Fifth Kind of Optimisation](https://tratt.net/laurie/blog/2025/the_fifth_kind_of_optimisation.html)

在这篇续文里，Laurence Tratt 承认漏掉了一种自己经常用的技术，即并行化。他把用 Rust 写的网站构建器改成用多个线程并行处理页面后，“quick”模式的构建时间从约 0.6 秒降到不到 0.3 秒，“deploy”模式也提速到原来的三倍多。他编写的 lang_tester 工具会并行运行测试，让一套测试在 72 核服务器上从 37 秒缩短到 2.5 秒。作者认为，这里的性能提升也提高了开发者的工作效率。

他解释自己为什么会忘记这个办法。首先是硬件。常见的多核 CPU 大约在 2005 年才出现，此后又过了好几年，等 x86 和 Arm 的内存模型得到澄清，开发者才可以可靠地编写相关程序。其次是语言。Java 到 2004 年的 JSR 133 才有了足够好的内存模型，C 要到 2011 年，而多线程编程很容易出现写入丢失、未同步的写指令被编译器删除之类的错误。只使用不可变数据或 actor 模型的语言能避免大多数麻烦，却往往较慢。Rust 通过 `Send`、`Sync` 两个 trait 和所有权规则改变了这一点。作者还没遇到过数据竞争，尽管有些地方仍不太顺手，比如必须用 `clone`，或遇到难以理解的互斥锁死锁。如今，他从一开始就会考虑怎样并行化。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![REST API Design Best Practices](https://substack-post-media.s3.amazonaws.com/public/images/4036e9a7-f2b6-476c-ad5d-48916db3b610_1309x1536.gif)
![How to Learn Backend Development?](https://substack-post-media.s3.amazonaws.com/public/images/2a933717-1d59-46a6-ba51-76e24ae048fc_1280x1502.gif)
![The Simplified Git Workflow](https://substack-post-media.s3.amazonaws.com/public/images/b9397d70-0232-4a8b-8b3e-edd4c15eb9bb_800x939.gif)
![Virtualization vs Containerization](https://substack-post-media.s3.amazonaws.com/public/images/1bc9340f-de4f-4767-b2f8-f4c6529e9eea_1309x1536.gif)
![How Netflix Built a Distributed Counter?](https://substack-post-media.s3.amazonaws.com/public/images/1e7afaab-de4b-4604-a557-22974fb2e3ea_1280x1532.gif)

## Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[Why Everyone's Talking About MCP?](https://www.youtube.com/watch?v=_d0duu3dED4)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

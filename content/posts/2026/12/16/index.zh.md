---
title: "Newsletter #148"
date: 2026-12-16
tags: ["AI-Assisted", "Java", "Security", "Linux", "Performance", "Algorithms", "MCP"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #148。*

## [“They had no concept of a duty of care to their users.”](https://unsung.aresluna.org/they-had-no-concept-of-a-duty-of-care-to-their-users/)

Marcin Wichary 引用了计算机科学家 David Chisnall 在 Mastodon 上的一篇帖子，后者从 2000 年左右就开始使用 vim。他最喜欢的功能是持久化撤销：编辑历史会保存成文件，因此即使机器崩溃，或者六个月后才重新打开文档，你仍然可以退回到之前的状态。Vim 让这项功能持续正常工作了大约 20 年。在 NeoVim 项目还很新的时候，他试用了一下，发现撤销不起作用，而用 vim 重新打开文件时，撤销也没了。NeoVim 更改了撤销文件的格式，却既没有升级旧文件，也没有改用其他文件名，而是直接删除了 vim 的文件，换成一个 vim 无法读取的文件。

他报告这个问题时，得到的答复是：该格式尚不稳定，用户不应指望数据会被保留，而且它可能还会再变。Chisnall 可以原谅一个 bug，但无法接受这种轻视用户数据的态度，于是放弃了 NeoVim。Wichary 由此总结道，用户总会记得软件让自己的心血付诸东流的那些时刻。他还重提了 Jef Raskin 在 *The Humane Interface*（2000）一书中提出的三条定律：计算机不得损害你的工作成果，也不得因不作为而使其受损；不得浪费你的时间，或让你做超出严格必要的工作；人性化的界面必须响应人的需求，同时体谅人的弱点。

## [I Missed One TLB Shootdown and Somehow Ended Up Controlling a Page Table](https://blog.himanshuanand.com/2026/09/i-missed-one-tlb-shootdown/)

作者讲述了自己如何利用一个已公开的 Linux 内核漏洞（CVE-2025-37964，版本 `lts-6.12.96`），在 Google 的 kernelCTF 项目中拿到一个 flag。TLB 是一种缓存，帮助每个 CPU 核心记住虚拟地址对应哪个物理页。当一个映射被移除时，内核必须通知其他核心忘掉旧记录，这称为 TLB shootdown。漏洞出在 `arch/x86/mm/tlb.c` 中的操作顺序：CPU1 移除映射时，CPU0 恰好正在切换进程，因此 CPU1 没有看到需要通知的 CPU0，而 CPU0 已经读取了旧的代数，以为自己仍是最新状态。结果，CPU0 继续通过过时的路径访问该物理页。如果 Linux 把该页重新用作页表，一个没有特权的进程就能修改系统自身的内存映射。

最值得学习的是作者如何用证据逐一排除障碍。数百万次随机尝试都失败了，直到作者用 futex 精确安排上下文切换的时机。仅仅读到旧数据还不够，因为那可能只是普通的缺页异常，所以他又对照了 `/proc/self/pagemap`。内存页迟迟没有被重新使用，tracefs 指出原因是 `mlock_fbatch` 中的一个隐藏引用，而不是分配得不够多。第一次提交的版本在首次尝试之前就退出了，因为它要求一个被 Google 的 CPU 隐藏的 TSC 特性标志；解决办法是直接测量两个 CPU 之间的时钟偏移。对于新手，作者建议从 `strace`、`mmap()` 和一台隔离的 QEMU 虚拟机入手。

## [Would You Kindly... Search Without an Index?](https://boyter.org/posts/would-you-kindly-search-without-index/)

Ben Boyter 介绍了 codespelunker（`cs`）的 3.2.0 版本，这是一款无需预先建立索引、并按相关性排序的代码搜索工具。在 MacBook Air M1 上从 Linux 内核源码中搜索“nvidia”时，实际耗时从 3.594 秒降到 2.765 秒，用户态 CPU 时间则从约 9.5 秒降到 2.6 秒。在一台使用 9950x3D 的机器上，新版本只需 196 毫秒，而旧版本需要 376.8 毫秒，即快了约 1.92 倍。

一部分改进来自文件遍历库 `gocodewalker`：把正则表达式的编译移出循环，并去掉重复的检查。作者承认，这类改进通常只是在修正自己以前的错误。更有意思的部分在 `go-string`，这是一个不区分大小写的字符串搜索库。在让 LLM 探索 `fzf` 仓库中有趣的算法时，作者发现了一种同时查找两个字符的 SIMD 算法。他把它与来自 ripgrep 的思路结合起来：根据预先计算好的频率表选出关键词中最罕见的字符，用 SIMD 跳到该字符出现的位置，然后才检查整个词是否匹配。这张表特意不包含字母 `s` 和 `k`，因为它们有 Unicode 变体，即 ſ（长 s）和开尔文符号。如果关键词只由这类字符组成，该库会退回到较慢的旧方法：列出所有变体，再去搜索它们。内存复用也做出了不小的贡献。

## [On programming, statistics, and Java](https://waytoounoriginal.github.io/programming/stats/optimizations/2026/09/26/on-programming-stats-and-java.html)

一名实习生讲述了自己如何运用概率统计，为一个用 Java 编写的数据存储服务降低内存占用，目标是每次能摄取 1TB 数据。瓶颈在于一个保存所有已处理值的 `HashSet<String>`，内存因此随数据增长。起初，作者以为这些值是 64 字节长的 SHA-256 哈希字符串，于是换成一个包含四个 `long` 变量（即 32 字节）的类，期望内存减半。实际只减少了 18%，因为每个 Java 对象都要额外携带 12–16 字节的对象头，更不用说 `HashSet` 自身的开销。

下一个方向是 fastutil 库，它的原始类型集合几乎没有额外开销，但只支持 8 字节的键。缩短哈希会提高误报的风险，因此导师要求先计算概率。以每次摄取 5 亿行计算，单个 8 字节集合只需运行约 10 次，至少出现一次误判的概率就达到 50%。不过，如果用两个集合分别保存两段不同的 8 字节，并且只有两者都匹配才算重复，这个数字就会上升到约 194 万次运行，前提是假设两个概率相互独立。测量结果显示，内存如预期减少了 75%，不计容器最初分配的 2.3GB。在更新部分，作者还考虑了 Bloom Filter：在相同的概率水平下，它需要约 5.9GB，略少一些，但要用到多达 70 个哈希函数，而且尚未实测。经验教训是：Java 不适合保存大量小对象，而数学有时非常有用。

## [Decapsulation: Breaking Java Strong Encapsulation](https://wouter.coekaerts.be/2026/decapsulation)

经过许多版本，Java 逐渐封闭了 JDK 的内部实现，以免外部库破坏平台的完整性。Wouter Coekaerts 扮演一名“毫无自制力”的库作者，想方设法获取拥有完全权限的 `Lookup` 对象，它可以访问所有私有成员，甚至能修改不可变的 `String`。他在 JDK 11 到 27 上尝试了 11 种方法。反射从 JDK 16 起已被封锁。`Unsafe` 和 JNI 仍然可用，但从 JDK 24 起会打印警告，而动态加载 Java agent 则从 JDK 21 起就会警告。四种使用 FFM（从 JDK 22 起）的方法也伴随警告，例如完全从 Java 调用 JNI、扫描堆内存以调换对象类型，或者在校验器检查通过之后修补内存中的字节码。

其余三种方法在所有测试过的版本上都能悄无声息地运行。第一种借助操作系统修改进程内存，在 Linux 上通过 `/proc/self/mem`，在 Windows 上通过 PowerShell。第二种临时修补磁盘上 JDK 的 `lib/modules` 文件，然后再恢复。最令人意外的是 `ReflectionFactory.newConstructorForSerialization`，它本来用于序列化，却能解锁 `Lookup` 的私有构造函数。作者强调这不是安全漏洞，因为 JDK 的封装并不是安全边界。在不可变容器中以最小权限运行应用，可以挡住其中大部分招数，但更重要的是社区能容忍库走到哪一步。文章发布后，JDK 28 已经处理了最后一种方法：双参数的方法被标记为将移除，并且默认抛出 `UnsupportedOperationException`。

## [A Sorter Example in Lava](https://raintown.org/lava/sorter/)

Satnam Singh 介绍了如何用 Lava 构建硬件排序电路，Lava 是一种基于 Haskell 的电路描述语言。核心思想是递归：把输入分成两半，分别排序，将上半部分的结果反转，然后再合并。反转这一步是必需的，因为 Batcher 的双调合并器要求序列的一半递增、另一半递减。合并器本身是一个蝶形网络，由只对两个数排序的小电路拼接而成。

作者定义了几个电路组合子，然后把它们组装起来。`riffle` 将列表的两半交错排列，`unriffle` 则相反。`two` 放置同一电路的两个副本，各处理一半输入。`ilv` 让一个副本处理偶数位置，另一个处理奇数位置。`evens` 对每一对相邻输入应用同一个电路。由此，蝶形网络只需两行递归代码，整个排序器也只多出几行。对两个数排序的电路以参数形式传入，因此可以换成其他比较器。特别之处在于，Lava 的组合子不仅携带连接信息，还携带布局信息。因此，生成的电路会整齐地落在 FPGA 上的一块矩形区域内。据作者介绍，其中一个版本每个时钟周期可对 32 个 16 位数排序，在 XC2V3000 芯片上以 165MHz 运行，延迟为 14 个周期。对于更大的数据集，可以把数字存入 BlockRAM，然后反复执行排序和合并步骤。

## [Vulnerability Discovery and Exploitation Trends in the AI Era](https://cloud.google.com/blog/topics/threat-intelligence/vulnerability-discovery-and-exploitation-trends-in-the-ai-era)

Google 威胁情报团队（GTIG）分析了 2025 年 1 月至 2026 年 8 月期间披露的漏洞，以评估 AI 的影响。每月披露的漏洞数量增加了一倍多，从 2026 年 1 月的 5,045 个增至 8 月的 10,740 个。与 2025 年相比，平均每月被利用的漏洞数量也从 10.5 个增至 18 个，而零日漏洞仅从 8 个小幅增至 11 个。该团队认为，增长主要来自对已公开漏洞的快速武器化，这可能得益于 LLM 分析补丁。不过，原始数据容易造成误解：仅 Linux 内核就占了约 5,000 个 CVE，却没有记录到任何被利用的零日漏洞，而 2026 年披露的漏洞中只有 0.23% 真正遭到攻击。

由 AI 发现的漏洞特征截然不同：58% 属于中等风险，其余漏洞的这一比例为 28%；50% 会导致远程代码执行，而整个生态系统为 26%。报告指出，这很可能反映了研究人员有意让 AI 针对关键基础设施。反过来，AI 工具本身也成了目标，共记录到 2,076 个 CVE。Langflow、Flowise 等智能体编排框架在 2026 年约占其中一半，不过目前实际被利用的漏洞还很少。GTIG 建议根据威胁情报确定修补的优先级，而不是大批量修补；隔离自主智能体；并在发布前用 AI 审查源代码。

## [MCP Beyond the Spec: Inside Codex and Claude Code](https://www.outflank.nl/blog/2026/09/30/mcp-design/)

MCP 规范规定了客户端与服务器如何通信，但模型实际能看到什么，则由客户端自行决定。Outflank 分析了 Codex 0.157.1 和 Claude Code 2.1.283，指出了 MCP Inspector 不会显示的内容。两者默认都会延迟加载工具，以节省上下文。Claude Code 始终能看到工具名称和服务器说明，再通过关键词查找定义；而在运行 GPT-5.6 及以上模型的 Codex 中，模型一开始看不到任何 MCP 信息，必须编写 JavaScript 来筛选列表。在审批方面，Codex 的默认模式会在工具缺少注解时要求确认，而 Claude Code 将 `readOnlyHint` 用于计划模式，并据此决定是否并行执行。

对于以 Agent Plugins 形式安装的服务器，Codex 会截断超过 1,000 字节的描述，同时还会丢弃 `default`、`minimum`、`pattern` 等 schema 关键字，因此约束应当写进描述里。Claude Code 会截断超过 2,048 个字符的描述。当成功结果包含 `structuredContent` 时，Claude Code 会丢弃 `content` 中的文本，但在报错时只显示 `content`。对于较长的结果，Codex 会切掉中间部分，保留约 40,000 字节，而 Claude Code 会把超过 50,000 个字符的文本写入文件，只让模型预览前 2,000 个字符。文章还提到了“code mode”：提供 API 让模型编写代码，而不是逐个调用工具。Anthropic 曾用这种方法在一个工作流中减少了超过 98% 的 token。请用你的用户偏好的客户端进行测试，因为行为可能随版本而变。

## [Making your own dithered QR codes](https://www.andrewt.net/dithered-qr-codes/wtf/)

这篇文章解释了如何把图片嵌入二维码，同时手机仍能扫描。二维码由两部分组成：功能图案帮助扫描器定位，必须非常清晰；数据模块存放信息，可以有更多变化。由于扫描器只看每个方格的中心，我们可以把每个方格划分成 3×3 的网格，用中间的点存储数据，把周围八个点留给图片。为了让只有两种颜色的图片仍能表现明暗层次，作者使用了 Floyd–Steinberg 算法。每个像素被取整为黑色或白色，然后把误差扩散到尚未处理的相邻像素。例如，一个亮度为 70% 的像素变成白色后，会使周围的像素总共变暗 30%。这样，每个区域的平均亮度都接近原图，不规则的纹理也有助于掩盖噪点。

关键技巧是分两遍扩散。数据点的颜色事先已经固定，因此第一遍只把它们自身的误差扩散到周围八个点，之后再处理图片的其余部分。这里的误差可能高达 95%，因此进行补偿能让图片干净得多。配套工具还允许旋转二维码，或者牺牲二维码的一部分纠错能力，但后一种做法几乎不会让图片更好看，反而使二维码更难扫描。实际使用时，请在二维码周围留出边距，用 CSS 关闭放大时的模糊处理，并记住：在你的设备上能扫出来的二维码，在别人的设备上未必能扫出来。

## [Railway-Oriented Programming](https://kciter.so/posts/railway-oriented-programming/en/)

铁路导向编程（ROP）是 Scott Wlaschin 提出的一种错误处理方法，其中每个函数都会分岔到成功或失败的轨道。Lee Sun-Hyoup 首先回顾了两种流派：先检查条件再执行（LBYL），例如放在函数开头的卫语句；以及先执行、之后再处理异常（EAFP），例如 try-catch。对于服务器这类不允许停止的程序，try-catch 很有用，但它会让执行流程跳来跳去、难以阅读，而且调用者必须事先知道函数可能抛出哪些错误。

文章用 Kotlin 解释了函子（functor）和单子（monad）。函子就像一个盒子：取出值，应用函数，再放回盒子，这对应于 `map`。如果函数本身也返回一个盒子，就会出现盒子套盒子的情况；单子用 `flatMap` 解决这个问题。因此，拥有 `Success` 和 `Failure` 两种状态的 `Result` 类型就成了 ROP 的基础，它有三条原则：函数按顺序运行，每个函数都分为成功或失败，程序绝不能崩溃。此外还有恢复轨道，用 `recover` 把一个错误带回成功轨道。结合 `sealed class`，编译器可以检查每一种错误是否都已得到处理。ROP 也有局限。当后面的步骤需要前面步骤的值时，如果语言缺少像 Scala 的 `for ~ yield` 这样的语法，代码仍然会嵌套。组合多个单子还需要高阶类型，而支持它的语言很少。作者建议只在真正需要的函数中使用 `Result`。

### Bonus

**图片：**
![How SSH Works](https://substack-post-media.s3.amazonaws.com/public/images/b82e3306-362f-49f6-b2ad-eef6c7c36340_2484x3002.png)
![Top 6 Techniques to Make Your AI System Efficient](https://substack-post-media.s3.amazonaws.com/public/images/11e2ea11-7a54-4e06-b5c2-de141a0b64fb_2484x3002.png)
![How do you know if your AI app actually works?](https://substack-post-media.s3.amazonaws.com/public/images/45b8fa27-b1f7-4edb-8e55-25f097d5f285_2484x3002.png)

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --

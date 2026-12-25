---
title: "Newsletter #152"
date: 2026-12-13
tags: ["AI-Assisted", "AI Agents", "LLM", "Go", "Java", "Networking", "Performance"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #152。*

## [Celebrating the brilliant pragmatism of TCP/IP, the wiring of the world](https://www.theregister.com/columnists/2026/10/12/celebrating-the-brilliant-pragmatism-of-tcp/ip-the-wiring-of-the-world/5302202)

1988 年，Rupert Goodwins 是东伦敦一家三人创业公司的年轻程序员，用三个月为全新的硬件自己写出了 TCP/IP 协议栈。将近 40 年后，技术早已面目全非，唯独 TCP/IP 依然是所有设备相互通信的方式。在他看来，一个天才的决定是把最初的协议拆成两部分：IP 只尽力在两个地址之间发送数据包，不保证顺序或结果；TCP 则在其上构建可靠、有序的字节流。谁不喜欢 TCP 的做法，都可以另写一个协议，在 IP 上与它并行运行，最近的 Homa 就是如此。凭借开放、灵活以及基于共识的建设方式，TCP/IP 战胜了 IBM 的 SNA 和电信业的 ATM。

从 Vint Cerf 和 Bob Kahn 1974 年的论文，到 1983 年 1 月 1 日 ARPANET 全面切换到 TCP/IP，一共用了九年。此后，TCP/IP 最大的对手反而是它自身的成功。许多人担心 Web 会让互联网因拥塞而崩溃，但就在 Web 诞生前不久，Van Jacobson 和 Mike Karels 1988 年的论文已经提出了对 TCP 的一些调整，让这个问题至今仍受到控制。当 43 亿个 IPv4 地址不再够用时，IPv6 于 1995 年问世，但数十亿台设备不可能在一天之内完成切换。NAT 是一种丑陋的权宜之计，它让许多设备共用一个公网地址，使 IPv4 得以继续运行。作者提议把 1 月 1 日定为 TCP/IP 的纪念日。

## [dlab Open Source Week: Frontier AI on Your Own Hardware](https://timdettmers.com/2026/09/21/dlab-open-source-week/)

当 Tim Dettmers 问谁害怕毕业后找不到工作时，150 名学生中约有 80% 举起了手。他认为，这种悲观情绪，以及“研究属于拥有最多 GPU 的地方”这种看法，都是错的。当 AI 智能体让每个单独的项目都变得容易时，研究的单位就不再是论文，而是由相互补充的部分组成的整个生态系统。为了证明这一点，他的小实验室同时发布两个开源项目和四篇论文，围绕推理、智能体和自动化研究展开。

据作者介绍，只用一条命令，智能体就自行优化了 Mac 上的 Metal 实现，以每个权重 1.5 比特、每秒 450 个 token 的速度运行 Qwen 3.6 35B-A3B 模型。这个推理框架还能在单块 24 GB GPU 上运行 1250 亿参数的 Qwen 3.8 Flash Next，或在配备 128 GB 内存的机器上运行 5500 亿参数的 DeepSeek V4.1。自动压缩上下文的技术 CliffCompaction 让会话可以延续数百万个 token，并降低约 50% 的成本；一家合作伙伴测得其 AI 总预算减少了 45%。在一次生物信息学实验中，研究系统工作了约两个小时，得出四项成果，其中包括发现整个领域都在使用的评估数据源存在问题，不过尚未达到目前的最佳水平。这些都是该团队自行公布的数据。他建议学生先着手解决问题，再在解题过程中逐步学习。

## [How To Write With An LLM](https://sockpuppet.org/blog/2026/09/17/how-to-write-with-an-llm/)

Thomas 和 Erin Ptacek 博客上的这篇文章认为，哪怕只混入极少量 LLM 的文字，而且已经改得“像人写的”，读者也能认出来。所以要自己写，然后把 LLM 当作审稿编辑，而不是代笔。规则一：不要使用模型建议的任何一个词，哪怕你确信它更好。模型非常擅长挑选悦耳的说法，但一篇每句话都像杂志标题的文章会显得很别扭。规则二：避开鼓励。初稿通常充满糟糕的段落，模型却从结构一路夸到比喻，使你跳过那些重新思考和改写，而正是它们造就了你自己的文风。要禁止模型夸奖，并始终对夸奖保持警惕。

LLM 的强项是不知疲倦地找毛病：滥用被动语态、把动词名词化、重复用词、到处撒“very”或“actually”之类的赘词，或者段落放错位置。作者建议阅读 *Style: Lessons in Clarity and Grace* 一书，从中整理出一份提示词清单，再逐条用在自己的文章上。流程分三步：让模型指出问题，自己改写，然后把两个版本都交给一个不了解修改过程的模型，问它哪个更好，以免它揣摩你的心思而夸奖新版本。最后，不必听从所有建议：GPT5 批评这篇文章本身比所需长了 20%，作者觉得大概没错，但还是保持原样。

## [Hacking the Go compiler to efficiently map IPv4 to IPv6](https://vincent.bernat.ch/en/blog/2026-go-netip-addrto6)

Go 的 `netip.Addr` 类型有一个 `Unmap()` 方法，可以从映射的 IPv6 地址中取出 IPv4 地址，但没有反方向的方法。Go 维护团队拒绝添加，认为用户应该写 `netip.AddrFrom16(ip.As16())`，然后交给编译器优化。Vincent Bernat 在 Go 1.27.1 上测量：这种写法每次调用耗时 7.14 ns，而直接写在标准库里的方法只需 0.88 ns，使用 `unsafe` 的版本也同样快。原因在于，机器码必须把地址打包进一个 16 字节的数组，复制数组，再重新解包，而本质上只需要改动 `z` 字段。

作者尝试从两个方向教会编译器。“锤子”方向在构建中间表示时，就直接把这种调用模式替换为一个结构体；生成的代码已经短到极限，但它依赖 `netip.Addr` 的内部结构，因此很难被接受。“螺丝刀”方向使用 SSA 阶段的重写规则：穿过复制操作进行读取，用刚写入的值替换读取，并抵消两次字节交换。理论上这就够了，但这些规则在 `memcombine` 步骤之前运行，那时数据还是 16 次逐字节的写入和读取。规则最多只能看穿三次写入，所以只有最后四个字节被替换，导致 `memcombine` 无法合并地址的后半部分。因此，Go 1.27 新增的一条规则甚至让生成的代码比 1.26.8 更差。提前额外运行一次 `memcombine` 后，耗时从 6.55 ns 降到 0.89 ns。作者预计 Go 团队不会接受这个补丁，于是提交了新增 `Addr.To6()` 的提案。

## [Self-hosted HTTP tunnels with SSH and nginx](https://vincent.bernat.ch/en/blog/2026-http-over-ssh)

想分享运行在 `localhost:8080` 上的预览，你可以使用 ngrok、Cloudflare Quick Tunnels，或 frp 之类的自托管工具，但它们需要商业服务、专用客户端或专用 SSH 服务器。Vincent Bernat 只用 OpenSSH 和 nginx。命令 `ssh -R 0:localhost:8080` 把服务器上的一个端口转发到个人电脑，其中 `0` 表示请服务器自行分配空闲端口。在 nginx 一侧，一个 `server` 块用正则表达式从子域名（例如 `p41535`）中读出端口号，再把请求转发到 `127.0.0.1` 上的对应端口。你还需要添加 DNS 记录，以及从 Let's Encrypt 获取覆盖所有子域名的通配符证书。

只靠端口号很容易被扫描出来，所以作者用 nginx 的 `secure_link` 模块增加了一层访问控制。该模块根据过期时间、端口号和一个密钥字符串计算哈希值。由于 base64 字符串区分大小写，而域名不区分，哈希值和过期时间被放在 URL 的用户名部分，通过 HTTP 基本认证发送。令牌错误或缺失会得到 401 错误，链接过期会得到 410 错误；这套配置也支持 WebSocket。最后一个难点是 OpenSSH 不会通过环境变量告知所分配的端口，因此服务器上的脚本必须沿着父级 `sshd-session` 进程向上追溯，用 `ss` 找到正在监听的端口，再输出有效期为 24 小时的 URL。后来作者改用 Caddy，通过 `forward_auth` 由一个小型 Go 服务来检查令牌，这样就能把令牌直接放进域名里。

## [How to keep learning in the age of LLMs](https://ogzhanolguncu.com/blog/how-to-keep-learning-in-the-age-of-llms/)

以前，程序员靠做错事再总结经验来学习。如今 LLM 立刻给出答案，很少有人还愿意花时间犯错，尽管正是这种挣扎才帮助大脑记住东西。Oğuzhan Olguncu 在自己实现 Bitcask 时意识到了这一点：卡住时，他只请 LLM 解释概念，然后自己继续写。从那以后，他把 LLM 当作导师，借助一个名为 `socratic-code-mentor` 的技能，它总是提出引导性的问题，而不是直接回答。在文中的例子里，只用几个关于数组下标的问题，学习者就自己找到了多运行一步、使总和变成 `NaN` 的循环。不属于学习目标的部分，例如测试、工具或界面，可以全部交给 LLM。

第二个问题是保持动力。对于大项目，他请 LLM 把它拆分成多个阶段，每个阶段都有目标、小步骤、可检验的完成标准和常见陷阱。回来继续时，只要说一句“继续吧”就知道该做什么，不必对着空白屏幕发呆 30 分钟。他用这种方式构建了 tinylsm，一个玩具性质的 LSM 树，并附带由 LLM 编写的 REPL，让进展一目了然；读取不存在的键的延迟，从 88 个表时的 174.9 µs，降到合并为一个表后的 1.7 µs。最后的建议是选择有雄心的项目，并追求小而稳定的胜利：每天 30 分钟，胜过拼命干两天然后歇十天。

## [an application in lisp you grow by talking to it](https://ghuntley.com/lisp/)

Geoffrey Huntley 认为，许多谈论“软件工厂”的人仍然只想到把现有流程自动化。对他来说，这个想法走得更远：产品就在自身内部、在运行过程中，由公司里的任何人来开发。为了演示，他构建了 Jiti，一个小型内核，让正在运行的 Lisp 应用通过与 LLM 对话不断成长。你提出一项能力，模型编写 Lisp 代码，应用就会一直保留这项能力，直到你要求移除，整个过程无需编译。

在工作方式上，OpenAI 的模型会接收请求、操作说明、工具描述和应用的当前状态。它有两个主要工具：`develop_form` 用来添加、重新定义或删除功能，`execute_form` 用来调用已有的功能。控制器检查参数，再把每个操作转交给一个持续运行的进程，代码在那里执行，真实结果会返回来供下一步使用。安全条件决定哪些改动可以保留，被接受的改动会成为持久保存的版本。值得注意的是，被接受的函数只是普通的 Lisp 函数，因此再次调用时不需要额外推理。例如，有了转大写和反转字符串这两个函数，你可以要求把它们组合成 `shout-backwards` 函数；这个函数会进入目录，供之后的请求查找和继续使用。作者把功劳归于 Lisp，它几十年前就具备了交互式编程的基础。

## [Mastering SIMD with Java Vector API](https://lemire.me/blog/2026/10/07/mastering-simd-with-java-vector-api/)

Daniel Lemire 介绍了 Roman Snytsar 的同名书籍（Apress，2026），他本人担任了该书的技术审校。现代处理器拥有能同时执行多个运算的指令，要想获得最高性能，它们往往至关重要。编译器有时能自动利用这些指令，但很难预料何时能做到。从 JDK 16 开始，Java 程序员可以用 Vector API 直接编写数据并行代码，如果技巧足够，还能把几个关键函数的性能提升数倍。该 API 仍处于孵化模块 `jdk.incubator.vector` 中，必须通过参数 `--add-modules=jdk.incubator.vector` 启用。

这本书从熟悉的问题入手，例如数组求和、计算平均值和标准差、去除重复元素，或合并两个有序数组。对每个问题，作者都从普通解法开始，用 Vector API 重写，测量性能，然后查看汇编代码。书中还讨论了循环展开、硬件资源冲突和数据依赖，并指出并行化带不来好处的情形，Lemire 认为这与成功的例子同样重要。他喜欢去除重复元素的那一章，这一章以 `compress` 操作为基础，因为它表明，尽管这个 API 是一层厚厚的抽象，某些技巧的效果仍取决于具体硬件。

## [The Java Compiler That Became Its Own Test Case](https://dev.to/codenameone/the-java-compiler-that-became-its-own-test-case-436c)

ParparVM 是 Codename One 的虚拟机，后者是一个使用 Java 或 Kotlin 开发跨平台应用的框架。它的 Java 到 C 的翻译器也是用 Java 写的，因此团队决定让 ParparVM 把这个翻译器本身编译成原生程序，同时也得到了一个约 37,000 行的测试用例。团队比较了原生版本和 JVM 版本生成的 C 代码：247 个文件中有 245 个逐字节相同，另外两个在消除死代码的环节有所不同，但两个生成的程序都能编译，并且输出一致。

这个过程暴露了许多错误。基于对象标识哈希的标签名可能带有负号，从而产生无效的 C 代码；遍历 `HashSet` 则使变量声明的顺序取决于运行环境。两者都通过稳定的命名和排序得到修复。`Integer.TYPE` 及类似字段的值竟然是 `null`，导致不同的基本类型被归到同一个键下。性能方面，常量池包含约 200,000 个字符串，但每次添加都要用 `indexOf()` 顺序查找；团队增加了一个 map 用于查找，并保留列表来维持输出顺序。翻译约 570 个类时，原生版本耗时 1.84 秒，比 JDK 8（2.27 秒）快，但仍比 JDK 25（1.56 秒）慢，而且内存占用高达 1,443 MB，JDK 25 则为 516 MB。团队把这个差距视为下一个优化目标。

## [Turn Your GitHub Contribution Graph Into an ASCII City](https://dev.to/sizzlebop/turn-your-github-contribution-graph-into-an-ascii-city-ic5)

Skyline 是一个用 Go 编写的小型命令行工具，能把 GitHub 贡献历史变成一座 ASCII 城市。每一周是一栋楼，高度取决于贡献总数；每一天是一扇窗：没有活动的日子是暗的，越忙的日子灯光越亮，贡献最多的一周还会加上一根天线。结果可以直接显示在终端里，也可以导出为动态 SVG 图片，带有闪烁的星星和忽明忽暗的窗户。动画效果是确定性的，因此相同的数据不会打乱城市的样子，而对于开启了减弱动态效果的人，图片会保持静止。该工具有 12 套配色，例如 `neon`、`matrix` 和 `rainbow`。

你需要 Go 1.25 或更高版本，用 `go install` 安装，然后运行 `skyline` 并附上用户名。工具会自动在 `GITHUB_TOKEN`、`GH_TOKEN` 或 GitHub CLI 中查找令牌；如果已经登录 GitHub CLI，通常就不需要再做配置。完整的城市宽 106 列；如果窗口较窄，可以用 `-weeks` 减少周数，或用 `-height` 调整高度。作者 Jessica Doering 最喜欢的是把图片放到个人主页上：文章附带一个 GitHub Actions 工作流，每晚重新绘制城市并推送到单独的 `output` 分支，这样主分支就不会被更新的 commit 淹没。如果城市看起来比你登录后看到的贡献图更稀疏，可以创建一个带有 `read:user` 权限的经典个人访问令牌，并保存为名为 `SKYLINE_TOKEN` 的 secret。作者承认这个工具并非真的必要，但很好玩。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --

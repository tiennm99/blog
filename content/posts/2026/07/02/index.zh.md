---
title: "Newsletter #115"
date: 2026-07-02
tags: ["AI-Assisted", "Newsletter", "Go", "AI Engineering", "Software Engineering", "Testing", "Performance"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #115。*

## [Go Experiments Explained](https://www.alexedwards.net/blog/go-experiments-explained)

Alex Edwards 解释了 Go 经常随版本发布的实验机制。有时是标准库里的新包，如 `testing/synctest`，有时是编译器或运行时的改动，如新的垃圾回收器，偶尔也会改变语言行为，如在 Go 1.22 成为默认行为之前的循环变量作用域改动。目的是在功能正式确定前获得实际反馈。引发错误或遭到反对的功能可以修改，也可以移除。常见的过程是先默认关闭，过一两个版本后默认开启，有时还会在过渡期允许暂时关闭。也有例外，`Arenas` 收到负面反馈后无限期搁置，Swiss tables 则直接成为默认实现。

由于官方还没有跟踪实验状态的页面，作者根据 `go doc goexperiment.Flags`、`internal/buildcfg` 源代码和发布说明，为 Go 1.26 整理了一张列表。在环境变量 `GOEXPERIMENT` 中填入用逗号隔开的小写名称即可开启实验，名称加上前缀 `no` 即可关闭。设置对 `go build`、`go run` 和 `go test` 生效。对一般 Go 开发者来说，值得关注的有 `GreenTeaGC` 和 `Dwarf5`（两者均已默认开启，遇到问题时应知道怎么关闭）、`JSONv2`、用于排查 goroutine 泄漏的 `GoroutineLeakProfile`、供处理敏感数据的代码使用的 `RuntimeSecret`，以及 `RuntimeFreegc`。实验不在 Go 的兼容性承诺之内，适合用来试验、测量和提供反馈，暂时不宜在项目中依赖它们。

## [Low-Level Network Optimizations: Socket Options That Matter](https://goperf.dev/02-networking/low-level-optimizations/)

Go Optimization Guide 的这篇文章分析了直接影响 Go 网络应用延迟和吞吐量的套接字选项。操作系统的默认值优先考虑安全和兼容性，在高负载下，这些设置往往比 CPU 或内存更早成为瓶颈。`TCP_NODELAY` 会关闭 Nagle 算法，让小数据包立即发送，代价是消耗更多带宽。Go 已为 `TCPConn` 默认开启这个选项。`SO_REUSEPORT` 允许多个进程或线程绑定同一个端口，内核会把新连接分配到各自独立的队列，减少争用并利用多核 CPU。`SO_RCVBUF` 和 `SO_SNDBUF` 的缓冲区大小应接近带宽与往返时间的乘积。太小会增加系统调用并限制吞吐量，太大则浪费内存并增加延迟。

TCP keepalive 的默认值很保守。运维中常见的设置是先等 30–60 秒，每隔 10–15 秒探测一次，共探测 3–5 次。设置过于激进会增加流量，也容易在拥塞链路上误报。在 Go 中，`SetKeepAlivePeriod` 只控制首次探测前的等待时间。从 Go 1.23 起，`SetKeepAliveConfig` 还能调整 Interval 和 Count，无须直接发起系统调用。`SOMAXCONN` 决定可以排队等待的连接数，是通过 `sysctl` 设置的系统级参数。要在套接字绑定端口之前设置选项，可以使用 `Control`，即 `net.ListenConfig` 中用于此目的的函数，并配合 `syscall.RawConn`。全文的建议是，每次只改一项，用真实负载测试，根据测量结果调参，避免照搬其他系统的配置。

## [When Is 100% Vibe Coding OK ?](https://dev.to/realvorl/when-is-100-vibe-coding-ok--38p)

Viorel PETCU 开篇讲了自己花大量时间审查“凭感觉”写出来的规范。读起来似乎很连贯，却几乎没有具体内容，也无法用于现有系统。作者并不反对 vibe coding，甚至经常用它做一次性脚本、临时图表、临时解析器或没人需要维护的文档，因为在这些场景里，速度比严谨更重要。软件需要长期维护时，问题就完全不同了。

他举了一个木制拼图的例子。25 块完全一样的五连立方体要填满一个 `5×5×5` 的立方体。自己拼装失败后，作者用 Go 和 ChatGPT 求解。起初最难的是表示方式，从坐标约定、切片记号，到如何旋转和命名拼块，都要先定清楚。模型确定后，剩下的就是用递归和回溯做经典穷举，现代硬件够快，无须再优化。只花了约两小时，项目就成了一个通用求解器，还能导出 OBJ/MTL 文件供 Blender 查看。作者能识别并排除错误假设、凭空捏造的约束和有问题的代码，是因为他确切知道这道题有解。他认为，只要人掌握不变量、约束真实、输出可验证，vibe coding 就可以“完全没问题”。如果需求本身也是凭感觉定的，系统就缺少能让结果收敛的依据。

## [Self-calling executables](https://log.pfad.fr/2026/self-calling-executable/)

Olivier 介绍了“自调用可执行文件”（self-calling executable）技术。运行中的程序会直接或间接启动自己的另一个实例，让它承担不同的角色。第一个用途是把 `main` 函数当成黑盒来测试，适用于代码依赖全局状态、测试容易相互干扰的情况。测试通过 `os.Args[0]` 再次调用测试可执行文件本身，并传入 `TEST_MAIN` 等环境变量。`TestMain` 发现该变量后就执行主命令，跳过测试套件，从而把每次运行隔离在一个子进程中。

第二个用途是与外部工具交互，例如 Jujutsu 的命令行界面 jjui。`ssh` 需要询问密码时，会按照 `SSH_ASKPASS` 指定的路径调用另一个程序。jjui 把这个变量指向自身。ssh 需要密码时，孙进程通过 Unix socket 连回主进程（路径中包含 PID，以支持多个会话并行），传递提示信息，从用户处取得密码，再经标准输出交给 ssh。这是敏感操作，作者加入了两层保护。每个子进程都收到一个必须在连接时一并发送的随机密钥，主进程还会检查连接方的祖先 PID 链来验证身份。这种技术不易调试，环境变量传错时还可能导致无限递归。启用竞态检测器后，每次退出都会休眠 1 秒，一度让 Forgejo 的集成测试从 45 分钟拖到两个多小时。可以用 `GORACE="atexit_sleep_ms=0"` 解决这个问题。

## [Modern Engineering Values](https://cpojer.net/posts/modern-engineering-values)

Christoph Nakazawa 说，他现在很少亲手写代码。Vite+、fate 和 Athena Crisis 等项目大部分由编程智能体写成，主要用的是 Codex CLI。他会让智能体先提出计划和问题，再开始执行。修复故障前，要求先写出会失败的测试。经过几轮自动审查后，他才亲自检查改动。写代码不再是瓶颈之后，讨论和审查代码成了新的限制。

文章据此提出了智能体时代的工程价值观。首先要有明确的责任归属。智能体会放大深入理解产品的人所能发挥的作用，也会放大缺少背景的人带来的噪声。高效团队因此只有两到三个人左右，边界清楚，代码审查重在保持一致，避免纠缠每一行。还要有足够的品味，知道什么真正值得做。与智能体合作像是在不断迎来不了解背景的新员工，因此要有严格约束和快速反馈，例如 lint、自动化测试，以及只处理变更文件的工具。应把上下文放进仓库，避免散落在文档、消息或个人记忆中。也应掌握自己的技术栈，减少对外部库的依赖，因为智能体已经降低了自建成本。至于管理，作者认为这一岗位的技术要求会越来越高。执行变便宜后，判断力就成了瓶颈。

## [Building Software Is Learning](https://registerspill.thorstenball.com/p/building-software-is-learning)

Thorsten Ball 公开了一条发给 Amp 团队的内部消息，解释为什么构建新软件总是个学习过程。在没有规范时，“需要这个功能”“做好了”“正合我意”的情形几乎从不发生。实际回答往往是“我不是这个意思”“有三种做法，选哪一个？”或“试用了，不喜欢”。因为人们往往要动手做起来，才真正明白自己在做什么。如果想彻底避免这个过程，就必须提前写出完整规范，而写出完整规范本身就是编程。

好消息是，从自信地说“我来做”到得到真实反馈，这段时间可以缩短。可以用一小时做原型，用三十分钟写规范，把工作拆小并每天发布一部分，缩小范围以聚焦未知问题，制作模拟演示视频，提前写好发布公告，或在 README 里写示例来试验 API 设计，避免一埋头就是四周。反馈可以来自 CI、同事、用户，也可以来自亲自试用的你。作者还提醒，问题太多的试验版只能带来错误报告，很难得到有价值的反馈。分支留三周再一次性合并 27 个提交，CI 失败时就有 27 个潜在原因。要不断问自己，怎样尽早、尽可能频繁地得到反馈，以便学得更快。

## [You Must Fix Your Asserts](https://kristoff.it/blog/fix-your-asserts/)

Loris Cro 以 Zig 为例，反对在生产环境中关闭断言。断言是代码中用来确认某件事为真的语句，例如前置条件、后置条件或不变量。类型系统能表达的约束，最好用类型来表示。其余情况可以用断言捕捉编程错误，配合模糊测试时，甚至比许多单元测试更有效。Zig 的 `std.debug.assert` 基于 `unreachable`。在 Debug 或 ReleaseSafe 等带检查的模式里，违反断言会触发 panic。在 ReleaseFast 或 ReleaseSmall 中，编译器会将断言当作优化依据。如果断言不成立，程序可能以难以预料的方式出错。Zig 的断言是普通函数，与 C/C++ 的宏不同，因此传入的表达式总会被求值。

作者列出了三种选择：保留断言作为运行时检查，用断言做优化并承担相应风险，或彻底关闭断言。第三种最糟。一旦“不可能发生”的情况真发生了，程序就会在错误假设下继续运行，仍然偏离规范，却连检测的信号都没有。更危险的是，后来的人可能基于这条错误断言继续写代码，漏洞也可能悄然出现。作者举例说，TigerBeetle 始终开启断言，Ghostty 则发布 ReleaseFast 版本。他的建议是修复错误的断言，把昂贵的断言留在调试模式，适当时记录日志、让程序继续运行，并根据风险模型选择构建模式，保留故障信号。

## [The Software Engineering Books I keep recommending](https://newsletter.techworld-with-milan.com/p/best-software-engineering-books-2026)

Milan Milanović 博士分享了自己常推荐的软件工程书籍。阅读让他的讨论和决策更有广度与深度，在 AI 时代，也让他更善于评估和引导 AI 工具。这份书单不是“人人必读”清单，而是按读者遇到的问题分组，因为该问的不是“该读什么”，而是“我卡在哪里”。大部分书不依赖某项具体技术，因此书里的知识经得起时间考验。

编程思维方面，有 `The Pragmatic Programmer`、`Clean Code`（其中一些规则已经过时），以及作者最常重读的 `A Philosophy of Software Design`。架构方面，有 `Fundamentals of Software Architecture`、`Software Architecture: The Hard Parts` 和 `Domain-Driven Design Quickly`。系统与数据方面，有第二版 `Designing Data-Intensive Applications` 和更容易入门的 `Understanding Distributed Systems`。AI 方面，有讲语言模型如何运作的 `The Hundred-Page Language Models Book`，以及 Chip Huyen 讲如何构建实际 AI 应用的 `AI Engineering`。其余类别包括测试方面的 `The Art of Unit Testing`，开发流程方面讲四项 DORA 指标的 `Accelerate` 和 `Refactoring`，以及职业发展方面的 `The Software Engineer's Guidebook` 和 `Deep Work`。作者也介绍了自己关于软件工程定律的新书。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

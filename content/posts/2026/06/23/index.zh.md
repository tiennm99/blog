---
title: "Newsletter #112"
date: 2026-06-23
tags: ["AI-Assisted", "Newsletter", "Software Engineering", "Rust", "Kubernetes", "Claude Code", "Performance"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #112。*

## [A few interesting modern pixel fonts](https://unsung.aresluna.org/a-few-interesting-modern-pixel-fonts/)

Marcin Wichary 介绍了几款构思有趣的现代像素字体。Andrew Gleeson 的 Analog Mono 替 VCR OSD Mono「补了个过」：这款经典像素字体常见于 1990 年代的录像机、电视和摄像机，但基线太低，带下伸部的字母只好往上提。Kumiko Yoshida 的 Coral Pixels 是一款彩色字体，有意保留 1990～2000 年代亚像素显示特有的彩边。曾经的技术缺陷变成了怀旧素材，也成了有意为之的视觉元素。Joseph Fatula 的 Two Slice 则把极简推到极致：只有两像素高，却还「勉强能读」。

作者指出，这些其实都是做出像素效果的矢量字体，才能安装在现代操作系统上。由此又谈到了 Vercel 的 Geist Pixel。宣传虽略显浮夸，却点中了一个问题：像素字体一进入真实产品就常常出岔子。它们在不同屏幕尺寸下难以缩放，度量参数与原有排版体系冲突，或者只能当装饰。作者认为，许多字体的薄弱之处并非字形本身，而是字偶间距、元数据、补充字符集和垂直度量等看不见的工作。对界面设计者来说，怀旧风格可以是起点，但集成的稳定性才决定一款字体能否真正用在产品里。

## [The Best Engineers Write Less Code](https://shvetsm.github.io/posts/the-best-engineers-write-less-code/)

作者反驳了「LLM 已经能生成代码，因此没必要写好软件」的说法。糟糕的软件就是糟糕的软件，无论出自 Claude Code，还是出自经验不足的人。延迟、复杂度和维护成本都实实在在，眼下推到生产环境里的劣质代码，日后还要花大量工夫清理。企业用时间衡量一切，因为时间就是钱。AI 更快、更便宜，这也是企业对它热情高涨的原因。

作者认为，工程师最能帮到利益相关者的，是避免构建不必要的东西。每个功能都带来长期的维护、调试、基础设施、支持、系统迁移和认知成本。随着成长为资深工程师，你会从「我能做，几天就够」变成问「我们为什么要做这个？」第二个问题尤其重要，因为代码如果没解决正确的问题，就是一笔债。最糟糕的是做错了东西。降低风险靠的是真正的敏捷实践：先就为什么要做达成一致，调整需求以便更快交付价值，再用短周期展示进度、收集反馈。衡量好工程师的不是写了多少代码，而是交付的价值与留下的复杂性相比如何。工作有余裕时，最好用来删减代码。

## [Fast is better than slow](https://dubroy.com/blog/fast-is-better-than-slow/)

Patrick Dubroy 发现，自己合作过的优秀程序员都有一个共同点：速度很快。刚讨论完问题，一两个小时后就能拿出补丁或原型。在他看来，他们不是因为优秀才快，而是因为快才变得优秀。做得快，就能更早拿到数据，做出更好的决定，从长远看也能学得更快、更多，还能在选定最佳做法前试更多方向。这与加班文化无关。提高速度的办法有很多，无需延长工时。

他的建议更贴近日常软件工程，而非单纯的编程技巧。别因为不知道从哪儿开始就拖延，等待很少能让工作变容易。别等一大段完整时间，把零碎时段也用起来，因为碎片化可能吃掉每天 25～35% 的时间。也别怕显得傻。按「70% 规则」尽早分享工作，先提交 PR 接受反馈，别一直打磨。主动问同事，毕竟软件开发是团队运动。也要挑值得争论的事：审查里的许多分歧很小，照做比争论快，作者自己也常常给出「LGTM，加几条建议」式的批准。最后，只做提出的需求。想「超出预期」往往是在猜未来的需求，越缺乏经验就越容易猜错。

## [Java Cheat Sheet](https://tms-outsource.com/cs/java-cheat-sheet/)

这是 Bogdan Sandu 写的 Java 速查资料，重点是语法、常用写法和能直接应用的惯用模式。内容按数据类型与转换、运算符、控制语句、数组、字符串与 `StringBuilder`、类和对象、面向对象概念、访问修饰符、集合框架、异常处理、流与 lambda、并发、I/O 和现代 Java 特性分类。实用之处在于，它还会提醒初学者容易犯的错，如用 `==` 比较 `String`，混淆数组的 `.length` 和字符串的 `.length()`，以及 `null` 处理不当、数组越界或在循环里拼接字符串却没用 `StringBuilder`。

对初级开发者来说，从其他语言转到 Java 时，可以用这种速查表快速复习；想回忆某个标准 API 又不想通读文档时，也能查一查。不过，最好把它当作入门的查阅地图：它不能取代官方文档、对 JVM、面向对象、集合与并发的深入理解，也不能取代编写生产代码的实践经验。

## [Swapping Go for Rust: 10x Cheaper K8s Ingress](https://dev.to/syedahmershah/swapping-go-for-rust-10x-cheaper-k8s-ingress-2b4p)

Syed Ahmer Shah 讲述了团队如何把 Kubernetes 入口层每月的 AWS 账单从约 4,200 美元降到约 390 美元。原来用的是 Traefik，共 3 个 Pod，每个平均占用约 380 MB RSS（空闲时约 180 MB，有负载时超过 400 MB），跑在留有足够余量的 `t3.large` 节点上。作者把内存占用归因于 Go 的垃圾回收器偏重延迟优化。代理的每个请求都会分配请求头、缓冲区和连接状态，持续有负载时，GC 几乎找不到合适的回收时机，Rust 则会在退出作用域时释放内存。不过这次也改了架构和基础设施，换成 Envoy 和更小的节点，因此不能把这个结果当作单纯更换语言的测量。

团队没有重写 Traefik，而是把主要代理切到 Envoy（C++），另以一个小型 Rust 服务接管原先中间件中的自定义路由逻辑。第一周出了三次事故，原因不在 Rust，而是 Envoy 的显式配置，与 Traefik 通过注解自动完成配置的方式相差很大。约三周后，入口层从 3 个各占约 380 MB RSS 的 Traefik Pod，变成 2 个带 Rust 层的 Envoy Pod，每个约 40 MB，节点费用也从每月约 340 美元降到 30 美元。教训并非一概用 Rust 替换 Go。Go 仍适合 API、CLI 和常见的微服务，而高性能数据平面可以考虑 Rust。这次迁移耗去两位工程师约三周时间。如果 Traefik 跑得稳，账单也可以接受，继续用就好。

## [Persistent multiplayer state without chaos](https://packagemain.tech/p/persistent-multiplayer-state-without)

Julien Singler 分享了实时多人游戏保持状态一致的架构。PostgreSQL 保存原始数据，Redis 负责需要快速响应的工作。单人游戏的状态相对简单，但多人可以同时操作同一个目标，定时任务不管谁在线都要按时完成，玩家隔几天回来仍期待进度完整，状态就变成最难的问题。把重要数据留在内存里，或等玩家退出再写盘，都容易丢进度，也可能让游戏经济系统出错。

后端用 Go 编写，分为处理器、服务和仓储三层。所有重要改动都经过 PostgreSQL 事务，数据库是唯一可信的数据源。频繁读取的数据先查 Redis，缓存未命中再查 PostgreSQL。写入时先使缓存失效，再返回成功，避免玩家看到旧数据。Redis 只存可重建的数据，如缓存、在线状态和短期锁。用 `SetNX` 实现的分布式锁让后端有多个实例时，定时任务只运行一次；但遇到故障或锁过期，单靠 `SetNX` 无法保证恰好执行一次。定时任务根据有索引的 `finishes_at` 列进行查询，避免每分钟扫描全部玩家。单个玩家的状态改动在事务中用 `SELECT ... FOR UPDATE`，省去了自建锁管理器。

## [We're in the Over-engineering Game Now](https://plc.vc/cdx)

Peter Clark 一直为自己擅长界定项目范围而自豪：尽量少花工程师的时间，同时保留最大的灵活性，因为工程师的时间是软件公司最宝贵的资源。但他也热爱产品设计和那些精心打磨的细节，总在「再做细一点」与「别浪费资源」之间拉扯。现在，他在个人项目中用 Claude 和 Codex，可以放心「过度工程化」了。他的博客有动态更新日志、「情绪计量器」、自动生成每周总结的 MCP，此外还尝试过数百个最后放弃的点子。

文章的重点是，AI 编程模糊了过度工程化和打磨产品之间的界线。他的 iOS 应用从一开始就功能齐全，还有能触发智能体工作流的反馈循环，省去了功能单薄的 MVP 阶段。那些因优先级不够高长期留在待办事项里、或太小而根本没被记下的改进，如今可以不断试验和打磨。他认为，做出好软件的成本近乎为零时，用户的期待会提高，臃肿的产品也更难被接受。在他眼中，接下来的阶段不止是氛围编程或单人应用。产品构想不再受制于资源，剩下的问题只有一个：你真正想做什么？

## [Package managers that package package managers](https://nesbitt.io/2026/05/28/package-managers-that-package-package-managers.html)

Andrew Nesbitt 做了一张矩阵，看看哪个包管理器能安装其他包管理器。灵感来自一个奇怪的循环：PyPI 有内置 Node 二进制文件的包，npm 有内置便携版 CPython 的包，所以 `pip install` 和 `npm install` 可以不停地把控制权传给对方。矩阵涵盖 42 个客户端，语言包仓库的数据来自 ecosyste.ms，Linux 发行版的数据来自 Repology。最密集的行是 AUR（包含 42 个里的 40 个）、nixpkgs、Homebrew、DNF 和 Debian 等系统包管理器，因为打包各种二进制文件本来就是它们的工作。对应的列却几乎是空的：操作系统已经附带 `apt` 或 DNF，通常没人需要另外分发。Conda 介于两组之间。语言包仓库里，PyPI 打包得最多，因为不少跨语言工具，如 Conan 或 meson，都是用 Python 写的。

文章也讨论了软件供应链由此遇到的问题。42 个工具中有 25 个通过自己的仓库发行。pip 的一个 CVE 可能记在 `pkg:pypi/pip` 或 `pkg:deb/python3-pip` 名下，但 Homebrew、conda-forge、nixpkgs、Spack 里的 pip 也有同一个缺陷，各方都得自行映射安全公告，追溯到正确的上游就难得多。按包名查找也不可靠，因为扁平命名空间里的短名称经常被无关项目占用，追溯到源码仓库得到的结果更干净。作者还搭了一条 14 步的安装链，从一台 Arch 机器一直走到 Elm 编译器。

## [Beyond the Prompt: Claude Code](https://arps18.github.io/posts/claude-code-mastery/)

Arpan Patel 写了一份长指南，介绍如何让 Claude Code 像遵循工作流程的智能体一样做事，而不是只会收提示的聊天机器人。核心是建立反馈循环，让 Claude 自己验证工作：阅读代码、制订计划、修改、跑测试、审查，每次出错后再更新规则。作者建议先调查再写代码，多文件改动用计划模式，直接指向具体文件或日志，避免含糊描述，分派任务时把它当工程师，不必逐步指挥。

值得一看的是 `.claude` 目录的组织方式。`CLAUDE.md` 存项目通用规则，`CLAUDE.local.md` 存个人笔记，再加上设置、MCP、技能、命令、规则和子智能体。`CLAUDE.md` 应当像护栏一样简短，只保留真正能避免错误的规则，全盘描述代码库不是它的用途。重复流程可以变成技能、命令或子智能体，在仓库里重复使用。团队规模更大时，插件、MCP 和子智能体有助于隔离上下文、独立审查和并行运行。把这些能力纳入共同的入职流程，比当个人工具更能发挥作用。

## [How's Linear so fast? A technical breakdown](https://performance.dev/how-is-linear-so-fast-a-technical-breakdown)

Dennis Brotzky 分析了 Linear 作为客户端运行的 Web 应用，为什么用起来仍然很快。关键是主要交互无需等网络。界面要读的数据已存在浏览器里，主要依靠 IndexedDB 和内存中的对象池。改动先在本地生效，写入持久的事务队列，再同步到服务器。服务器负责确认并返回增量，界面可以先给用户反馈。运行时用 MobX 做细粒度更新，每条增量只让相关字段和组件重新渲染，无需刷新整张列表。

文章还细拆了首次加载。速度来自许多细节：减少 JavaScript 和 CSS，只支持现代浏览器，大力拆包，预加载模块以避免连续的网络等待，通过 service worker 缓存，带正确的 `crossorigin` 属性预加载字体，预先嵌入应用外壳，并在后台认证完成前显示本地数据。除了技术，速度也来自产品设计。每项操作都有快捷键，按一下键就能打开命令面板并搜索本地数据，动画短，且只使用 `transform`、`opacity` 这类开销较低的属性。性能既取决于技术，也取决于用户的实际感受。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

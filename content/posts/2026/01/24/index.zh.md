---
title: "Newsletter #77"
date: 2026-01-24
tags: ["AI-Assisted", "Newsletter", "Java", "Go", "Kotlin", "Rust", "Error Handling"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #77。*

## [Stop Forwarding Errors, Start Designing Them](https://fast.github.io/blog/stop-forwarding-errors-start-designing-them/)

文章认为，大多数 Rust 开发者只是在“转发”错误，捕获后简单包装一下，就尽快向上传递。原始错误消息还在，上下文却几乎全丢了。作者指出了常用工具的局限。`std::error::Error` 通过 `source()` 假定因果链是线性的，而实际故障往往有多个原因。堆栈跟踪开销高，在异步代码里容易误导，只能指出错误发生的位置，无法说明处理过程经过了哪些地方。`thiserror` 按错误来源分类，没有体现调用方能采取哪些行动。`anyhow` 让添加上下文成为可选项，所以开发者常常省略这一步。Provide/Request API 则依赖动态类型，行为难以预测。

作者建议针对两类对象设计错误。给程序用的错误应采用扁平结构，按错误种类分类（类似 Apache OpenDAL 的设计），并标明永久、暂时或持续等状态，让程序能直接决定重试还是停止，省去遍历嵌套错误链的过程。给人看的错误应使用树状上下文跟踪，通过 `#[track_caller]` 自动记录位置，开销几乎为零，并借助类型系统强制在模块边界补充上下文，例如使用 `exn` 库。设计错误时，可以先问自己：“如果系统凌晨 3 点出故障，你希望日志里写着什么？”

## [Clock Synchronization Is a Nightmare](https://arpitbhayani.me/blogs/clock-sync-nightmare/)

文章解释了为什么分布式系统的时间同步比直觉上难得多：系统没有一个统一的“全局时钟”。每台计算机用频率为 32,768 Hz 的石英晶体振荡计时，制造误差和温度变化会让时钟发生漂移（drift）。两台同时启动的机器，只过一天就可能相差几百毫秒。两个时钟在某一时刻的偏差（skew）会引发难以察觉的错误。分布式运行 make 时，编译产物可能看起来比刚改过的源文件还新，因而跳过重新编译。在银行业务中，取款的时间戳若早于存款，账户看起来就可能出现负余额。

物理时间同步方案包括 Cristian 算法（用往返时间的一半估算网络延迟）、Berkeley 算法（多台机器取平均值，再发送各自的相对调整量）、NTP（从原子钟或 GPS 起按层级同步，可在互联网上达到毫秒级精度），以及利用网卡硬件打时间戳、达到亚微秒精度的 PTP。Google Spanner 的 TrueTime 会返回一个包含不确定性的时间区间。逻辑时钟方案包括 Lamport 时间戳、用来描述因果关系的向量时钟，以及结合物理和逻辑时间的混合逻辑时钟（CockroachDB 采用）。结论是：不存在完美的同步，只能根据各系统的需要，在精度、延迟和复杂度之间权衡。

## [Java - Learning Roadmap](https://nemorize.com/roadmaps/java)

这是 Nemorize 平台上的一套结构化 Java 学习路线，从基础一路讲到企业应用开发。路线先从 Linux 基础、用 Git 做版本管理和选择 IDE 等准备工作入手，再转向面向对象编程（类、对象、继承、多态、封装和抽象），随后讲解语言的核心内容，包括 Collections Framework、异常处理和 Streams。进阶主题还包括并发与多线程、JVM 内部机制、设计模式和依赖注入。

最后一部分侧重实际工作所需的技能，包括单元测试、集成测试和契约测试，Maven、Gradle 等构建工具，数据库操作，用 Spring Boot 开发企业应用，以及 Clean Code、SOLID、API 设计和系统监控。每个主题分三步学习：阅读文章、做题练习、跟踪进度（需要登录）。截至文章撰写时，44 个主题中约有 14 个已提供课程，其余仍在陆续补充。想知道按什么顺序学习 Java 的初学者，可以用它作为参考。

## [The Ultimate Guide to Successfully Adopting Kotlin in a Java-Dominated Environment](https://blog.jetbrains.com/kotlin/2025/12/the-ultimate-guide-to-successfully-adopting-kotlin-in-a-java-dominated-environment/)

JetBrains 的指南认为，在以 Java 为主的公司引入 Kotlin，涉及人员、时机、风险和信任，适合分阶段推进，无法靠切换开关或全面重写一次解决。第一阶段，先在测试套件中用 Kotest 和 MockK 熟悉 Kotlin，以免影响生产环境，同时回答“用这门语言工作会更顺手吗？”第二阶段，用真实项目评估 Kotlin，比如写一个新服务，或给现有系统加一个 Kotlin 模块。要避免“用 Kotlin 语法写 Java”，善用扩展函数、可空类型和数据类，分别取代静态工具类、Optional 和冗长的代码。

第三阶段，通过简短演示、模板代码库和结对编程，在内部争取支持。第四阶段，用业务能够理解的理由说服管理层：需要维护的代码更少，空安全能减少错误，与 Java 完全兼容可以省去重写，培训成本也容易预测。最后，推广到整个组织时，按各系统的生命周期处理。即将停用的应用保持原状，新项目默认使用 Kotlin，仍在运行的系统则逐步迁移，借助 IDE 中的转换工具、JSpecify 空安全注解和 AI 辅助重构。

## [Rust vs Go](https://bitfieldconsulting.com/posts/rust-vs-go)

文章从性能、简单性、安全性、功能、可扩展性和并发编程等方面比较了 Rust 和 Go，并用一句话概括：“关键任务选 Rust，压低成本选 Go。”两者都是编译型语言，能生成小巧、运行快的可执行文件，工具链也很完善（gofmt、rustfmt）。差别在设计理念。Go 语言小、易学、编译快，采用垃圾回收，优先考虑开发速度和稳定性。goroutine 和 channel 让并发编程变得很简单。Rust 优先考虑正确性、性能和底层控制，借用检查器能在编译时拦住内存错误，也无须垃圾回收，但学习起来更费力。

处理错误时，Go 用 `if err != nil` 显式检查，Rust 则结合使用 `Option`、`Result` 类型和 `?` 运算符。需要快速上手、快速做出原型并控制成本时，Go 很合适，比如开发 Web 服务、微服务、基础设施工具或业务自动化。可靠性、性能和资源利用效率至关重要时，Rust 表现出色，比如在汽车、航空、医疗设备或工业自动化领域。作者认为两门语言是互补的工具，而非彼此对立。对于“应该学 Rust 还是 Go？”这个问题，他的回答是两门都学。

## [The most popular Go dependency is…](https://blog.thibaut-rousseau.com/blog/the-most-popular-go-dependency-is/)

为了找出 Go 生态里被依赖最多的库，作者利用了 Go 的集中式代理基础设施，省去逐一克隆代码库的步骤。他从 index.golang.org 下载完整的索引，其中列出了自 2019 年 Go proxy 上线以来发布的每个模块版本，再从 proxy.golang.org 获取各模块的 go.mod，提取依赖并全部导入 Neo4j 图数据库。最后得到一张约有 4,000 万个节点、4 亿条关系的图。数据集中，每个版本节点平均约有 10 条直接依赖关系。

testify 以 259,237 个依赖它的模块位居榜首，遥遥领先。其后依次是 google/uuid（104,877）、golang.org/x/crypto（100,633）、grpc（97,228）、cobra（93,062）、pkg/errors（92,491）、golang.org/x/net、protobuf、logrus 和 viper。测试库和工具库占据优势，golang.org/x/ 下的标准库扩展包也稳居前列。值得一提的是，pkg/errors 早已停止开发，但仅 v0.9.1 这一个版本，2025 年仍有 16,001 个模块传递依赖它。文章也演示了如何用 Cypher 查询 Neo4j 中的直接依赖和传递依赖，说明图数据库很适合这类分析。作者通过 BitTorrent 共享了数据转储，供社区自行查询，并计划补充 GitHub 星标数量等信息。

## [go.sum Is Not a Lockfile](https://words.filippo.io/gosum/)

Filippo Valsorda 澄清了一个常见误解。许多人把 go.sum 当作 Node 的 package-lock.json 或 Rust 的 Cargo.lock 那样的锁文件。实际上，go.sum 只是 Go Checksum Database 的本地缓存，记录模块版本与其密码学哈希值的对应关系。其中列出的版本未必会被用到，版本选择也完全不依赖这个文件。甚至在模块系统的早期设计中，go.sum 默认不开启，因为它对构建结果毫无影响。go.sum 唯一的作用是安全性。Checksum Database 保证整个生态对每个模块版本拿到相同的内容，而 go.sum 让这一保证可以在本地独立生效。

应该查看的文件是 go.mod，它兼具清单和锁文件的作用。自 Go 1.17（2021 年 8 月）起，go.mod 在同一个人可读的文件中，列出构建主模块和运行测试所需的所有传递依赖及精确版本。配合最小版本选择（MVS），Go 能避免菱形依赖冲突，防止不慎用到依赖版本尚未提供的功能，也避免在添加新依赖时自动拉取可能已遭入侵的最新版本。包解析几乎瞬间完成，通常没人察觉。分析依赖图时，应使用 golang.org/x/mod/modfile 包或 `go mod edit -json` 命令读取 go.mod，切勿解析 go.sum。

## [Forgejo Actions Notification Development](https://chris-besch.com/articles/forgejo_actions_notification/)

Christopher Besch 分享了自己为 Forgejo 贡献代码的经历。Forgejo 是一个类似 GitHub 或 GitLab、可自行部署的代码管理平台。作者需要在 CI 工作流失败时发送电子邮件和 webhook，Forgejo 当时还没这个功能，于是他自己实现了。文章解释了 Go 项目如何通过模块（使用 go.mod）和包组织代码，以及 Go 没有 NPM 那样的中央包仓库。接着介绍 Forgejo 的分层架构，包括 `/routers`（API 和 Web 界面）、`/services`（业务逻辑）、`/models`（数据库访问）和 `/modules`（独立组件）。依赖方向有明确约束，底层代码不得导入上层代码。为了避免循环依赖，Forgejo 在 `forgejo.org/services/notify` 中采用发布订阅模式。一些包向主题发布消息，另一些包订阅并监听这些主题。

为方便审查，功能拆成了四个拉取请求。PR #7510 把代码从 `/models/actions` 移到 `/services/actions`，让它符合架构要求。PR #7491 在发布订阅系统中加入 `ActionRunNowDone` 主题。PR #7509 让邮件服务订阅该主题，在工作流失败或恢复时发出通知。PR #7508 则负责发送 webhook。作者也提到，有个结构体与并行进行的改动发生冲突，因此不得不修改名称。最后一部分介绍如何搭建开发环境，包括带调试信息编译 Forgejo、运行 Forgejo Runner、在 Docker 中运行 MailDev 邮件服务器、准备接收 webhook 的 Node.js 脚本，以及如何运行单元测试和集成测试、用 Delve 调试。作者认为，写足测试是让项目维护者信任贡献代码的关键。

### Bonus

**图片：**

![Message Brokers 101](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3ec94ed4-46b2-40bd-8d28-a25fdde639c8_2250x2624.png)
![Cloud Load Balancer Cheat Sheet](https://substackcdn.com/image/fetch/$s_!hXRV!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe99863c7-7ab7-4f61-9961-af7e4c6ee64f.png)
![How CQRS Works?](https://substackcdn.com/image/fetch/$s_!XvtW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1ded3402-4eb5-4818-861f-7661f1cefe82.tif)
![How does Docker Work?](https://substackcdn.com/image/fetch/$s_!SUjA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd91a5538-a69e-468c-bf83-058bb78753ca_2360x2770.png)
![Containerization Explained: From Build to Runtime](https://substackcdn.com/image/fetch/$s_!4qBZ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff0945414-9cea-4e64-8dd4-3abcc404f73e_2360x2960.png)
![Must-Know Message Broker Patterns](https://substackcdn.com/image/fetch/$s_!n8BK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa51a75cc-09a9-4fed-af8a-c32a64f8ab60_2250x2624.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

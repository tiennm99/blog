---
title: "Newsletter #56"
date: 2025-09-29
tags: ["AI-Assisted", "UUID", "Java", "Spec-Driven", "Sorting-Algorithms", "ClickHouse", "AI Coding"]
categories: ["Newsletter"]
---

*~~今天我又接着试了 [OpenCode](https://opencode.ai/)。结果发过去一个 URL，它就……卡住了 :v。于是我改试 GitHub Copilot 搭配 OpenRouter。初步结果是，GitHub Copilot 没识别出上一期 Newsletter 的编号，又从 #1 开始了。标签也写成了小写，和我想要的格式不一样。我不满意，就删掉重来，换成 OpenAI Codex。它为了读网页问了我一堆问题，还要运行几个 Python 命令来读网页，甚至想直接用 pip 安装包。我觉得这样不太行，就换成了 [Claude Code Router](https://github.com/musistudio/claude-code-router)，还是运行 Claude Code，不过 API 走 OpenRouter，模型用的是 `xAI: Grok 4 Fast`。第一篇的摘要感觉挺长的。~~ 好啦，欢迎阅读 Newsletter #56。*

## [I love UUID, I hate UUID](https://blog.epsiolabs.com/i-love-uuid-i-hate-uuid)

Epsio 构建了一个流式 SQL 引擎，不断向数据库插入和删除记录，因此主键的选择直接影响性能。他们选择 UUID，是看中了它最大的优点，客户端可以自行生成标识符，无需询问服务器。这样，即使服务器尚未确认，用户也能马上操作刚创建的对象，这就是“乐观”更新。使用 PostgreSQL 的 `COPY` 时，也能预先知道各行的键。自增键同样能用于 `COPY`，只是这条命令不会像 `INSERT ... RETURNING` 那样逐一返回生成的键。

问题出在 UUIDv4。它的值在 122 位的空间里完全随机，因此每次插入都会落到 B 树索引的不同叶节点上，造成频繁的缓存未命中和节点分裂，显著拖慢写入。UUIDv7 把 48 位时间戳放在开头，剩下的 74 位可按生成方式存放随机数据或计数器。这样可以按时间聚拢各个键，但同一毫秒内并不天然保证严格递增。在插入 1,000 万行的实验里，UUIDv7 索引小了 22%（301 MB 对 389 MB），用时减少了 31%（37.53 秒对 54.62 秒）。代价是，标识符如果出现在公开 API 中，时间戳就可能泄露记录的创建时间。同一毫秒内的随机性降到 74 位，不过发生碰撞的概率仍然很低。只要考虑过隐私要求，需要分布式主键时，UUIDv7 就是一个合理的默认选择。

## [What's new in Java 25](https://pvs-studio.com/en/blog/posts/java/1284/)

PVS-Studio 的这篇文章梳理了 Java 25 的各项 JEP。这一长期支持版本于 2025 年 9 月发布。新 API 方面，Scoped Values（JEP 506）在合适的场景下可以代替 ThreadLocal，提供生命周期受限、限制值变更并能在线程间高效继承的机制。Key Derivation Function API（JEP 510）统一了密码学密钥的派生方式。Module Import Declarations（JEP 511）允许用一条语句导入整个模块。Compact Source Files 和 Instance Main Methods（JEP 512）让小程序不必编写繁琐的类声明。Flexible Constructor Bodies（JEP 513）则允许在调用 `super()` 或 `this()` 之前执行代码。

平台层面，Java 25 移除了对 32 位 x86 架构的支持（JEP 503），可以启用 8 字节的紧凑对象头来代替 12 字节的对象头，以节省内存（JEP 519，尚未默认开启），并为 Shenandoah 垃圾收集器引入分代模式（JEP 521）。提前编译（AOT）方面的特性让缓存更容易生成（JEP 514），还能保存方法执行的分析数据，让 JIT 更早进行优化（JEP 515）。JFR 提高了采样准确性（JEP 518），并增加了方法计时和追踪（JEP 520）。总体来说，这是一次稳步推进的更新，重点是性能、减少样板代码和安全，同时保持向后兼容，值得 Java 开发者试一试。

## ~~[Some Best Practices for Writing Readable Automation Tests](https://blog.scottlogic.com/2025/09/04/some-best-practices-for-writing-readable-automation-tests.html)~~

~~Scott Logic Blog 的这篇文章分享了用 Playwright 和 TypeScript 编写易读的自动化测试的最佳实践。对初级开发者来说，自动化测试可以自动检查应用，但难读的测试代码也难以维护，容易让缺陷藏起来，也让团队更难协作。~~

~~写断言时，可以采用更灵活的 expect()，例如 expect(response.status()).toBeOK()，以接纳不同的成功状态码（200、201），避免过早失败，把注意力放在关键验证上。定位元素时，优先使用有利于无障碍访问的 .getByRole，并通过 DevTools 和 Tab 键导航检查。相比之下，.getByTestID 可能给屏幕阅读器带来困惑。如果 HTML 缺少正确的角色，应推动补上。~~

~~命名约定方面，可以用反引号编写动态测试名称。例如 test(`should return a 400 when User Information is '${variable}'`)，这样可以插入变量。组织测试时，可以用 {tag: 'THW-000'} 给测试加标签，按工单筛选要运行的测试，也可以按 Playwright 文档的做法添加指向详细信息的注解，让测试更易追溯和长期维护。~~

~~这些做法能让测试便于维护、符合无障碍要求，也更容易团队协作。初级开发者可以借此写出更清楚的测试，减少调试时间，并改进 QA 流程。~~

~~**要点：**~~
~~- 灵活的断言。用 toBeOK() 接纳不同的 HTTP 成功状态码。~~
~~- 无障碍定位。优先使用 .getByRole，并通过 DevTools 检查。~~
~~- 动态命名。使用反引号在测试名称中插入变量。~~
~~- 标签和注解。利用工单保留追溯信息，方便协作。~~

## [Tech Debt: Understanding its Business Impact - Optimism](https://www.optimism.io/blog/tech-debt-understanding-its-business-impact)

OP Labs 的 Adrian Sutton 认为，与其笼统地抱怨“技术债”，团队应该说清各类“技术债”具体给业务带来什么成本。不同的债务代价不同，有些是为了更快发布而主动接受的取舍，有些则悄悄消耗资源，毫无回报。他把技术债分成七类。不必要的复杂性（应逐步简化，避免一次性重写）。被拖延的例行维护，例如更新依赖库（就像不保养车，日后坏得更严重，花的钱也更多）。为赶期限而缩小范围造成的糟糕体验。打断工作的缺陷和故障处理。仍要维护的废弃代码。缺少自动化测试。反馈循环缓慢。

作者认为，缺少自动化测试是代价最高的技术债之一，尤其是在区块链等需要共识的系统中。反馈缓慢（等待编译、测试和验证）则最损害开发者生产力。OP Labs 的一个实际例子是，团队迟迟未能部署一条配置正确、采用无许可故障证明（fault proof）机制的链，耗费了大量时间。他的建议包括量化业务影响，跟踪告警的规律并留出人力改善可靠性，建立移除过时功能的流程，扩大自动化测试覆盖面以让更多人安全地参与，以及优先缩短反馈循环。

## [Spec-Driven Development with AI: A New Approach and a Journey into the Past](https://foojay.io/today/spec-driven-development-with-ai-a-new-approach-and-a-journey-into-the-past/)

担任软件架构师 30 多年的 Java Champion Simon Martinelli 指出，在传统流程里，代码逐渐变成唯一可信的依据，而需求文档遭到忽视，慢慢过时。AI 能加快写代码，但解决不了这一根本问题。受 2000 年代 Rational Unified Process（RUP）的启发，他建议把顺序倒过来，让业务需求成为后续所有工作的基础。

流程包括六步。先由人与各相关方一起列出业务需求，接着让 AI 生成业务用例图、实体模型、系统用例图、系统用例规格，最后生成应用代码。每项中间产物都由业务人员或开发者审阅，再进入下一步。所有材料以 Markdown 和 PlantUML 格式存入 Git，方便比较改动。需求变化时，Claude Code 等工具负责维持一致性。应用采用 Vaadin、Spring Boot 和 jOOQ，划分为相互独立的 epic，避免交叉依赖。核心观点是，“写代码是容易的部分，把需求做对才有价值”。输入规格质量足够高，AI 才能发挥作用。

## [On Good Software Engineers](https://candost.blog/on-good-software-engineers/)

不同公司的需求和文化各异，很难给软件工程师设定统一的期望。作者给出一个简单的定义。优秀的工程师是管理者或同事可以放心把工作交给他的人，因为他会与团队配合，并持续交付高质量的方案，让项目向前推进。这个定义适用于各个职级，从处理小任务的初级工程师到领导复杂计划的 Staff 工程师，区别只在工作规模。

具体的能力包括书面和口头表达清晰，懂得给出和接受反馈，也能设身处地倾听。熟悉代码审查、RFC、ADR 或 Scrum 等流程，知道什么时候可以灵活处理。愿意了解组织文化、层级和规范，避免把同一种做法套到所有地方。无需先获准，就能通过 TDD 和重构把质量自然融入工作。在技术上的完善与相关方需要的交付进度之间取得平衡。通过模块化设计和合适的测试策略降低复杂性。主动担责，敢于接手陌生问题，并与团队一起解决，别把问题“扔过墙”。出色的工程师会主动做到这些，连有问题的流程也会直接着手改进。作者认为，这些只是基本的职业标准，并不算过分的要求。

## [Why I do programming](https://esafev.com/notes/why-i-do-programming/)

作者回顾了自己如何因好奇心走上编程之路。三岁时，就拿螺丝刀拆开机器，想看看里面有什么。上学后接触了 MS-DOS、Logo 和 Pascal。十岁时，有了自己的电脑并连上互联网，就自学 HTML、CSS 和 JavaScript，甚至靠替朋友做作业赚到钱。十几岁时，作者为 SAMP 和 MTA 的游戏模组写 PAWN 脚本，想构建多人世界，后来又在 Second Life 里用 LSL 制作衣服、建筑和脚本，赚到了真金白银。为了在虚拟世界之外产生影响，十六岁时，作者做起转售数字商品的生意，靠它给自己买电脑和音乐设备。

在大学读创新工程期间，作者学习了 CAD、网络安全和哲学。第一个创业项目 MipoTheBot 是面向自由职业者的 Slack bot，让作者学到了许多设计和开发知识，也认识到销售与营销的重要性。两度精疲力竭后，在欧洲休了一个月的假，才重新找到热情。对作者来说，编程是探索、动手摸索和满足好奇心的方法，系统、分布式网络和新技术等领域永远有东西可学。最大的挑战是在无数种可能性中保持专注。

## [The unreasonable effectiveness of modern sort algorithms](https://github.com/Voultapher/sort-research-rs/blob/main/writeup/unreasonable/text.md)

这项研究提出了一个有意思的问题。如果事先知道数据只包含四个不同的 u64 值（`random_d4` 模式），针对这个数据范围专门编写的排序算法，会比通用算法快多少？作者参与开发过 Rust 标准库的排序算法，用 `sort-research-rs` 基准测试工具在 AMD Ryzen 9 5900X 上测量了多种输入规模。

专用办法包括用 BTreeMap 计数、用 HashMap 计数后重新排序键、对四个值用写死的 `match`（受分支预测失败限制）、使用无分支实现（branchless），以及使用完美哈希函数（perfect hash function）。最后一种最快，每秒能处理约 17 亿个元素。通用算法包括 `slice::sort_unstable`（ipnsort）、driftsort，以及 pdqsort、crumsort 等实现。让人意外的是，Rust 标准库即使对输入一无所知，性能也能与多种专用方案相当，因为它继承了 pdqsort 对不同值很少的数据的处理机制。有些 C 通用实现则因为需要间接调用比较函数而处于劣势，crumsort 等实现使用的宏技巧可以避开这一问题。针对数据范围优化，在假设成立时可能带来很大的优势，数据一变却可能 panic 或返回错误结果。作者建议开发者在自行编写专用算法前，先信任标准库。

## [How we made ClickHouse log queries 99.5% faster with resource fingerprinting](https://signoz.io/blog/query-performance-improvement/)

SigNoz 团队遇到了日志查询缓慢的问题。单是按 namespace 筛选，就要扫描 41,676 个数据块中的 41,498 个（99.5%）。原因是多个 pod、服务和环境的日志混在存储块中，让数据库无法跳过数据块。ClickHouse 按列存储数据，把数据划分成约 8,192 行的 granule，并使用稀疏主键索引（每个块一项，而非每行一项）。`ORDER BY` 子句决定物理存储顺序。如果排序得当，ClickHouse 就可以整块跳过无关数据。布隆过滤器等辅助索引也有帮助，但效果不如优化主键。

解决办法是对日志来源的分层属性字符串做哈希，生成“资源指纹”（resource fingerprint）。例如，Kubernetes 用 `cluster;namespace;pod`，Docker 用 `container.name;container.image`，AWS CloudWatch 则使用环境标签和日志流。指纹紧跟在排序键的时间戳之后，写成 `ORDER BY (ts_bucket_start, resource_fingerprint, severity_text, timestamp, id)`，让同一资源的日志存放在一起。这样，按 namespace 查询时只需读取 26,135 个块中的 222 个（0.85%），同时保持数据库模式兼容。开发者可以按常见查询方式对数据做物理排序，从而用好稀疏索引。

## [AI Coding](https://geohot.github.io/blog/jekyll/update/2025/09/12/ai-coding.html)

George Hotz（geohot）认为，AI 的“编程”能力被夸大了，更适合把它当成编译器，而不是会写代码的智能。输入规格（提示词），就能拿到“编译”结果。要是你相信编译器会编程，也可以相信 AI 会编程。来回和 AI 调整，通常比改改提示词好不了多少，类似于 IDE 的局限。英语作为“编程语言”很差，原因有三个。它缺乏精确性，只对常见任务有效。它没有规格，结果也不确定。提示词的一点小改动，还会以难以预料的方式影响整个输出。

作者引用了 2025 年初针对 16 名经验丰富的开源开发者的一项实验。他们估计自己快了 20%，完成任务的时间却增加了 19%。他质疑基于这种感觉投入数十亿美元的做法。他预计，AI 会像编译器和电子表格当年取代部分劳动力那样，代替某些编程工作，靠的不是智能，而是把工具整合起来。真正的进步来自更好的语言、编译器和库。在更新里，作者澄清自己反对的是炒作，而不是 AI，并支持准确看待 AI 工具的长处和短处。

*初步体验下来，我觉得这套组合还不错。运行稳定，处理 WebFetch 读取时没乱弹提示问我，结果就是有点啰嗦，也有不少小错。我会在接下来的文章里再试一些模型，找一套既免费、质量又好的组合 :D*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

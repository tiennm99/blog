---
title: "Newsletter #140"
date: 2026-12-08
tags: ["AI-Assisted", "AI", "Software Architecture", "Go", "PostgreSQL", "Performance", "Data Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #140。*

## [Building Gin: Simple Over Easy](https://manualmeida.dev/articles/gin-simple-over-easy/)

2014 年，Manuel Martínez-Almeida 用 Go 构建社交网络 Fyve，并为其服务端部分创建了 Gin。虽然 Fyve 没有成功，Gin 却持续发展了十二年多。当时 Martini 凭借简短的入门示例非常流行，但它在每个请求上都使用反射来注入依赖，导致处理流程被隐藏起来，出错时难以追踪。受 Rob Pike 的演讲 *Simplicity is Complicated* 启发，作者优先追求简单，而不只是一开始容易上手：保持处理流程明确，不使用反射，同时把 `net/http` 中反复出现的操作（如读取参数、验证和返回响应）集中到唯一的 `*gin.Context` 对象中。两年后，当 Go 加入 `context.Context` 时，`gin.Context` 也实现了这个接口，让旧程序仍能正常编译。

在路由层，Gin 没有遍历正则表达式列表，而是精简语法，以便使用类似 `httprouter` 的 radix 树。这样一来，查找成本只取决于路径长度，而不是路由数量；再加上为参数预先分配内存，并用 `sync.Pool` 复用 `Context`，系统减轻了垃圾回收器的负担，并保持延迟稳定。此外，公开 API 不破坏向后兼容的承诺，让许多早期编写的代码在十多年后依然运行良好。如今 Gin 拥有约 8.8 万个 GitHub 星标、超过 29 万个依赖它的项目，并已移交给维护者社区继续发展。

## [Postgres Is Enough](https://postgresisenough.dev/)

**Postgres Is Enough** 是一个汇集 PostgreSQL 扩展和工具的目录，围绕简化数据基础设施的理念展开。与其一开始就急着加入一系列专用系统（例如用 Redis 做缓存、用 Elasticsearch 做全文搜索、用 MongoDB 存文档或用 Kafka 处理事件），该网站认为大多数团队其实是在过早优化。每多一个数据库，都会带来各自的运维负担：部署、备份、监控、安全补丁、版本升级，以及组件之间失去连接时的故障处理。大多数创业项目很少会触及超大规模的门槛，因此统一到一个 PostgreSQL 系统，可以大幅降低维护成本，并让团队专注于产品问题。

网站把常见需求与 PostgreSQL 中现成的方案直接对应起来：用 `UNLOGGED` 表和物化视图代替缓存；用 `SKIP LOCKED`、`pgmq` 或 `pgflow` 做任务队列；用 `tsvector`、`pg_trgm` 和 ParadeDB 做全文搜索；用 `JSONB` 存文档；用 `pgvector` 做 AI 向量搜索；用 TimescaleDB 处理时间序列；用 `pg_analytics` 和 DuckDB 做分析；用 Apache AGE 处理图，用 PostGIS 处理空间数据。不过，作者强调这并不是极端的主张：只有在把 PostgreSQL 推到极限、证明它确实无法满足需求，并接受长期运维成本之后，才应加入专用基础设施。

## [RDEL #150: How is AI adoption affecting team motivation?](https://rdel.substack.com/p/rdel-150-how-is-ai-adoption-affecting)

大多数技术领导者用生产力来衡量 AI 的采用情况，却很少关注它对动力的影响，而动力正是决定速度、质量和人才保留的因素。AI 不仅让工作更快，还改变了编程这份职业的本质：重心从自己设计、构建解决方案，转向审查和修改模型生成的代码。LeadDev 2026 年的报告调查了全球 600 名技术领导者，其中 41% 表示团队的动力不如一年前（较 2025 年的 44% 略有下降）。最常见的原因是，创造性工作被审核和“看管” AI 代码所取代。压力在高层也很明显：每周至少一次感到精神疲惫的 CTO 比例，仅一年内就从 24% 猛增到 54%。

文章认为，根源不在 AI 工具，而在于方向上的空白：开发者失去了富有意义的那部分工作，却还不清楚新的价值在哪里。作者提出三种应对方式：主动为设计和实验留出时间，而不是让审查填满整周；避免把 AI 的采用与恐惧挂钩，例如 token 排行榜或裁员威胁，而应衡量共同成果；并把编排和评估 AI 输出的能力明确定位为一条真正的职业发展路径。

## [Software Design in the Agentic Age: Place Your Bets](https://verraes.net/2026/07/software-design-in-the-agentic-age/)

Thoughtworks 和 Martin Fowler 举办了 *Future of Software Engineering* 研讨会，约 60 位专家参加。Mathias Verraes 据此总结了在使用 AI 智能体开发的时代，软件设计的新角色。在代码质量层面，虽然有人认为 AI 降低了变更成本，因此不再需要整洁的结构，但许多工程师持相反观点：大语言模型仍然需要清晰性，上下文限制使混乱的代码消耗更多 token，AI 容易模仿已有的坏习惯，而最复杂的故障仍然要由人来调试。有效的做法是在代码生成流程的同时，用静态分析工具自动化质量控制。

在更高的设计层面，重心正从代码转向业务领域模型、通用语言和规格说明，甚至有一派观点认为，可执行的规格说明才是唯一的事实来源。不过，Verraes 还不相信可以随意删除代码再重新生成，因为验证功能、安全和性能的成本非常高；即使是全自动的流水线，也需要扎实的技术基础和测试文化。最后，他把赌注押在测试覆盖率高、边界清晰、代码质量好的系统上，以防范 AI 成本或监管收紧的风险，确保团队在需要时始终能够回到手工开发。

## [Cost Attribution in Discord’s API](https://discord.com/blog/cost-attribution-in-discords-api)

Discord 的 API 运行在一个统一的 Python 代码库上，有超过 1,700 个端点和约 700 个后台任务，部署到数百个 Kubernetes deployment。虽然 GKE 或 EKS 的详细账单可以按 deployment 拆分成本，但团队仍需要准确知道每个功能或端点花费多少，又不想重新拆分部署架构。按请求数平均分摊并不准确，因为资源消耗差异很大；按延迟衡量又会受到等待下游服务的时间和 gevent 并发模型的干扰，在这种模型中，一个 CPU 密集型任务可能拖慢同一进程中的其他请求。

Discord 的解决办法是扩展 Python 应用内的性能采样器。所有端点和后台任务在声明时都附带功能、功能组和优先级信息，并在处理请求时存入 `ContextVar`。采样器使用 CPU 时间计时器（`ITIMER_VIRTUAL`），以 10Hz 的频率记录真正在 CPU 上执行的调用栈，读取 `ContextVar` 来标注功能和端点，然后每 5 秒发送到 Pyroscope。系统每小时查询 Pyroscope，计算每个功能在各个 deployment 中所占的 CPU 百分比，与数据仓库中的云账单合并，再推送到 DataDog，帮助各团队估算扩展新功能时的成本，并更早进行优化。

## [Obfuscated, self-evaluating bash script by CDN Akamai being supplied to consumers via retail stores](https://tris.sherliker.net/blog/obfuscated-self-evaluating-bash-script-by-cdn-akamai-being-supplied-to-consumers-via-retail-stores/)

文章标题听起来像是一起安全事件，但其实这是 Uniqlo T 恤上一个有趣的“彩蛋”，由 Akamai 为 *Peace for All* 活动设计。这件米色 T 恤让人想起早期电脑的外壳，正面印着尖括号中的一颗心，背面则是密密麻麻的字符块，以 shebang 行 `#!/bin/bash` 开头，后面是一段通过 `base64 --decode` 命令直接送入 `eval` 的 Base64 字符串。看到这种“和恶意代码传播方式一模一样”的写法居然在商店里出售，作者 Tris Sherliker 十分好奇，便买下 T 恤，决定解码整段脚本。

最大的挑战在于 Base64 没有自我纠错机制，只要认错一个字符就会失败。同系列的另一款 T 恤代码被截断、无法运行，而这件上的字符串完好无损，连结尾的填充符都在。作者不得不结合三种字符识别工具（Android 上的圈选搜索、Tesseract 和 Claude），再逐一比对差异，才得到完全准确的抄录。解码结果是一段带有英文和日文注释的 Bash 脚本，使用 `tput` 和 `bc` 生成 256 色的正弦波效果，在终端窗口中不断显示 `♥PEACE♥FOR♥ALL♥` 字样。作者还分享了关于 T 恤上 Roboto Mono 字体的有趣细节，以及 Akamai 向 Linux 致敬的寄语。

## [Why AI hasn’t replaced software engineers, and won’t](https://www.normaltech.ai/p/why-ai-hasnt-replaced-software-engineers)

文章根据劳动力市场数据和软件工程研究，反驳了 AI 将引发软件工程师大规模裁员浪潮的说法。许多打着 AI 旗号的裁员其实是用来掩盖财务压力的“AI 洗白”：59% 的美国雇主承认强调 AI 因素是为了取悦股东，而纽约强制提交的裁员文件显示，只有约 0.2% 的劳动者直接受到 AI 影响。虽然 AI 生成的代码量大幅增加，软件行业的就业仍在增长，只是每年比没有 AI 的情景慢约 3 个百分点。

核心原因在于“决策 – 执行 – 交付三明治”模型：写代码从来都不是最大的瓶颈。AI 智能体大幅压缩了中间的执行层（一项针对 100,000 名 GitHub 开发者的研究显示，代码行数增加到 8 倍，但发布数量只增加了 30%），而两端仍然属于人类：确定需求、验证、对交付负责以及深入理解系统。文章明确区分了缺乏监督的“vibe coding”（根据 SWE-chat 数据，造成的安全漏洞高达 9 倍）与受控的“智能体工程”，后者的工程师就像起重机操作员；文章同时预测，随着软件制作成本下降，对适应能力强的工程师的需求仍会增长。

## [On Data Quality](https://pivotal.substack.com/p/on-data-quality-1-basics)

在数据质量系列文章的第一篇中，Abraham Thomas 断言数据没有“与生俱来的质量”；质量只有与使用目的及其带来的价值联系在一起时才存在。ISO 8000 或 ISO 25012 等标准往往过于笼统，或者只是罗列属性而缺少上下文。作者转而提出由四个相互依赖的层级组成的“质量阶梯”：单条记录的质量（准确、新鲜、一致）、数据集的质量（覆盖度、去重、代表性、稳定性）、与目的的契合度（信息充足、可投入运营、及时），以及实际的商业价值。

在这个阶梯上，下层是上层的基础，上层则为下层指明意义；公司里的许多争论，其实源于数据工程师和领导者看的是不同的台阶。例如，对审计来说准确的收入数据，可能太慢，无法供领导者在当月做决策，或者过于细致，让其他部门无法使用。这种思路有助于避免两种常见错误：沉迷于完善容易衡量的技术指标，却没有创造商业价值；或者跳过干净的数据基础，直奔结果目标。唯一的捷径是依靠经过验证的可信数据源，但最终价值仍取决于如何根据这些数据组织行动。

## [Five studies that are changing how I think about AI in software engineering](https://newsletter.getdx.com/p/five-studies-that-are-changing-how)

文章汇总了五项独立研究，它们指向一个共同结论：我们生成代码的速度，快于建立用来理解、验证和安全发布代码的体系的速度。对 16,223 名开发者 43 周的跟踪显示，在使用 GitHub Copilot 最多的那些周，每小时编码时间完成的 PR 多出约 40%，在大型 PR 上最为明显。然而，Demirer 对超过 100,000 名 GitHub 开发者的分析指出，编码环节的激增（使用自主智能体时 commit 最多 +180%）到了发布环节大幅减弱，只剩 +30%，说明 AI 与人类仍然是互补的。

在实际体验方面，Vella 为期六个月的研究发现了“生产力 – 体验悖论”：虽然 84% 的工程师感到生产力提高，但工作体验下降的比例几乎翻倍（从 14% 升至 27%），尤其是在专注度和认知负荷方面。Choudhuri 对 860 名 Microsoft 工程师的调查显示，瓶颈正在转移到 PR 审查、调试和文档；他们希望 AI 协助验证，但保持“有限度的委托”，让人类掌握架构和核心决策。最后，Margaret-Anne Storey 警告说，AI 减少了技术债，却增加了“认知债”和“意图债”，这要求团队把共同理解视为正式的交付成果，因为瓶颈已经转移到下游，而工具、指标和团队组织方式还没来得及适应。

## [A software architecture reading list](https://www.bcs.org/articles-opinion-and-research/a-software-architecture-reading-list)

回顾 25 年的软件架构师生涯，以及引用了 113 篇学术论文的学位论文，Andrew Leigh 博士围绕四条实践经验精选了一份阅读清单。第一，工具只有切合实际才会被接受：关于 UML 的调查显示，70% 的开发者不使用它，其余的人也只挑选少数几种图用于沟通，这解释了为什么 Simon Brown 的四层 C4 模型更容易应用。第二，不稳定的接口或循环依赖等“架构异味”是真实存在的问题：对 10 个大型 Java 项目的研究表明，它们会提高缺陷率，而技术债可能吞掉近 25% 的工作时间，因此需要按照 *Sustainable Software Architecture* 一书的指导主动重构和管理。

第三，无论炒作浪潮如何，所有架构都有取舍：对 51 篇微服务文章的分析记录了 34 项好处，同时也有 29 项缺点，Istio 从微服务回归单体就是清楚的例证。第四，纵观软件系统发展的五个时期，架构责任需要由整个团队共同承担，因为这始终是人与技术相结合的事情。文末，作者还推荐了四项 2021 年之后的研究，涉及面向 AI 的软件架构、能源消耗、可持续技术以及架构策略的系统化。

### Bonus

**图片：**
![How Docker Works Under the Hood](https://substackcdn.com/image/fetch/$s_!7Ide!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fea8d5fa1-18fc-4c6f-9fea-f6bf68792757_2484x3034.png)
![git merge vs git rebase](https://substackcdn.com/image/fetch/$s_!M8Hg!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9e009a74-0c8d-4a53-8ae8-0ac4bd22cf48_1280x1547.png)
![Pagination Strategies for Large Systems](https://substackcdn.com/image/fetch/$s_!7icl!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60813ae1-b030-4f14-8a11-523848707008_2484x3002.png)

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 9 日创建* --

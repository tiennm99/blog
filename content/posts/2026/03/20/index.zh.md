---
title: "Newsletter #92"
date: 2026-03-20
tags: ["AI-Assisted", "Newsletter", "AI Infrastructure", "Machine Learning", "Redis", "Compression", "AI Agents"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #92。*

## ~~[How I became good at leading incidents](https://tomasztomczyk.com/blog/2026/how-i-became-good-at-leading-incidents/)~~

~~Tomasz Tomczyk 分享了自己在职业生涯中主导处理 100 多起故障的经验。他强调，故障管理既需要技术能力，也需要分析思维和在压力下带领团队的能力。他认为，每次故障都是深入了解系统、建立从失败中学习的文化的机会。~~

~~要有效应对故障，需要熟悉部署流程和从 DNS 到应用层的整个技术栈，并建立全面的监控体系。故障发生后，可以按具体问题分派调查任务，需要停用功能时要果断决定，并及时向相关人员通报进展。把常见故障模式写入运维手册，再通过混沌工程演练加以练习，也能让团队更从容地应对实际情况。~~

~~**要点：**~~
~~- 熟悉部署流程和整个技术栈，以便迅速查明故障原因~~
~~- 读懂堆栈跟踪，并利用 Sentry 等错误跟踪工具深入调查~~
~~- 建立有心理安全感的团队文化，让失败成为学习机会~~
~~- 有针对性地分派调查任务，在紧张时刻果断决策~~
~~- 编写运维手册并开展故障演练（game day），为实际故障做好准备~~

## [Decision Trees](https://mlu-explain.github.io/decision-tree/)

Jared Wilber 和 Lucía Santamaría 的 MLU-Explain 系列用直观的图示介绍了决策树。示例很贴近生活：一名农民需要仅凭树干的直径和高度区分苹果树、樱桃树和橡树。算法在每一步都寻找最好的划分条件。例如，直径为 0.45 或更大的树几乎都是橡树，于是这个条件成了根节点。剩下的数据再按高度或直径继续划分，直到每个区域主要只剩一种树。最终得到一套嵌套规则，新数据点可以沿着规则逐步走到相应的类别。

为选择划分点，ID3 算法优先采用信息增益最大的划分，也就是让数据熵下降最多的划分。但树分得太深，就会把训练数据中的噪声也学进去，难以提炼出能泛化的规则。这体现了偏差和方差之间的权衡，也会造成过拟合。决策树容易解释、训练快，不太需要预处理，对异常值的容忍度也高，但稳定性较差。数据稍有变化，就可能让整棵树的结构完全改变。可以通过剪枝（pruning）手段控制这个问题，例如限制最大深度，或为每个叶节点设定最少样本数。

## ~~[Containers Are Not a Security Boundary](https://www.lucavall.in/blog/containers-are-not-a-security-boundary)~~

Luca Cavallin 结合 Liz Rice 的《Container Security》和自己对底层 Linux 组件的研究，提醒读者，容器并不会自动变得安全。容器本质上是由几层隔离机制包起来的 Linux 进程。命名空间限制进程能看到什么，cgroups 限制它能使用哪些资源，但同一宿主机上的所有容器仍然共用一个内核。因此，内核漏洞、挂载配置错误、授予 CAP_SYS_ADMIN 等过宽的能力权限，或遗忘的 setuid 文件，都可能留下提权风险。仅仅以非 root 用户运行还不够。最小权限、纵深防御、缩小攻击面和限制影响范围等原则仍然有效。

为了加固容器，作者建议通过 seccomp 过滤系统调用，用 AppArmor 或 SELinux 加上强制访问控制，并使用用户命名空间，把容器内的 root 映射为宿主机上的非特权用户。运行不可信代码或支持多租户时，如果需要更强的隔离，可以用 gVisor、Kata Containers 或 Firecracker，也可以直接使用虚拟机，让每个来宾系统拥有自己的内核。文章也强调供应链安全：把 Dockerfile 当成一份执行策略，使用精简的基础镜像，用 digest 而不是 tag 固定镜像版本，分开构建和运行阶段，用 cosign 为镜像签名，并让准入控制在部署前拒绝来源不符或未经签名的镜像。

## [An ode to bzip](https://purplesyringa.moe/blog/an-ode-to-bzip/)

Purplesyringa 需要为 Minecraft 的 ComputerCraft 模组压缩 Lua 源代码。这里的磁盘空间有限，解压器本身也必须很小。用一个 327 KB 的 Lua 文件做测试时，bzip2 压到了 63,727 字节，bzip3 压到了 61,067 字节，均小于 zopfli、zstd、xz、brotli 和 lzip 在该文件上的结果。原因在算法。大多数常见压缩工具以 LZ77 为基础，用对先前出现位置的引用代替重复片段。bzip 则用 BWT（Burrows–Wheeler 变换）根据上下文重排字符，把相同字符集中成长串，便于用游程编码压缩。这很适合源代码等文本数据。

BWT 是确定性的，但整个压缩器仍可选择块大小和编码方式，因此即使是简单的自制编码器，也能取得不错的压缩比。作者放弃兼容标准格式，只使用一张 Huffman 表，使这个 bzip 风格的解压器只有约 1.5 KB。bzip 常被批评速度慢，但压缩是为了低于一个硬性上限时，体积差异会决定程序能否启动。在 Lua 这样的高级语言中，各类操作本来就慢，这一点劣势也会显著缩小。作者认为，bzip 作为通用方案可能并非最优，但很适合文本和源代码。

## [Why Arm is becoming the CPU foundation for AI data center architecture](https://newsroom.arm.com/blog/why-system-architects-default-to-arm-in-ai-data-centers)

Arm Newsroom 的文章认为，AI 正在凸显传统通用服务器在供电、散热、内存带宽和整体性能方面的极限。因此，数据中心开始转向为 AI 量身设计的机架级系统。重要的是加速器、CPU、内存、网络和软件配合得有多高效，单看原始算力已经不够。智能体 AI 让这一点更加明显。智能体不断规划、调用工具、检索数据、反复迭代，形成全天运行的推理负载。CPU 成了协调中心，负责调度、路由、I/O、网络、存储和安全，让加速器始终有任务可做。

Arm 认为，每瓦性能成了关键指标，因为用电量和预算都是硬约束。文章援引数据称，预计 2025 年末交付给头部超大规模云服务商的算力中，接近一半基于 Arm。文章还引用了测试结果，显示 Graviton4（Neoverse）的性能和性价比都优于 AMD 和 Intel 的同类产品。采用 72 块 Rubin GPU 和 36 颗 Arm 架构 Vera CPU 的 NVIDIA Vera Rubin NVL72，以及搭配 Graviton 的 AWS Trainium3 UltraServer 等新型机架级系统，都采用了这种模式。Arm 也强调，工作负载可以在不同代的硬件之间迁移，无须重写软件。

## [We built an Agent Skill so AI writes Redis code](https://redis.io/blog/we-built-an-agent-skill-so-ai-writes-redis-code/)

Redis 介绍了 Agent Skill。这是一个包含 Redis 专业知识的 Markdown 文件，Claude Code、Cursor、Codex 和 Copilot 等 AI 编程智能体可以在遇到相关任务时把它加载到上下文中，安装只需一条命令。团队发现，智能体生成的代码常有三个问题。第一，模型用的是旧训练数据，写起代码来仿佛 Redis 还停在第 6 版，忽略了向量集合、JSON、查询引擎或 LangCache。第二，智能体自行拼凑架构，错过已验证的方案。例如，限流器没有采用基于有序集合的滑动窗口，缺乏应对缓存雪崩式并发回源（cache stampede）的措施，也没有利用流水线。第三，智能体不会提醒用户自己不了解什么，比如在拥有数百万个键的系统上运行阻塞式的 `KEYS *`，或把大块 JSON 存进字符串而不采用哈希。

这个技能为缓存、限流、会话管理、向量搜索、语义缓存、智能体记忆、发布订阅和 Streams 提供正确且更新过的模式，说明何时选用哈希、JSON、有序集合或向量集合。它还提供防范常见反模式的约束，例如避免在循环中运行 `KEYS`，避免键无限增长，并给出可用于生产的默认做法，包括连接池、流水线和集群兼容性。用 Anthropic 团队的话说，MCP 提供工具，技能教智能体怎么用。技能遵循开放标准，只在需要时加载，以节省上下文空间，也可以用 git 管理版本、在团队内共享，并和其他技能组合使用。

## [Inside the Archive: The Tech Behind Your 2025 Wrapped Highlights](https://engineering.atspotify.com/2026/3/inside-the-archive-2025-wrapped)

Spotify 工程团队分享了在 2025 年度 Wrapped 中构建 Wrapped Archive 的过程。对于每位符合条件的用户，系统最多挑出一年中的五个“难忘日子”，并用 LLM 根据真实的听歌数据写出叙事式报告。日期通过按优先级排列的一组启发式规则选出，例如听得最多的一天、发现新音乐人最多的一天，或听歌习惯最不寻常的一天。为了以合理成本为 3.5 亿用户生成约 14 亿份报告，团队用精心筛选的“黄金”数据集，把前沿模型蒸馏成更小的模型，再根据人工评价做 DPO 微调。系统持续运行四天，每秒处理数千个请求。

在存储上，每个难忘的日子都会写入面向列的键值数据库中的单独一列。因此，对同一用户的并发写入不会互相干扰，无须加锁，也省去了读取、修改再写回的过程。Wrapped 在全球同一时间上线，团队提前数小时扩容基础设施，并在所有地区跑了负载测试。团队用 LLM 当评审，从准确性、安全性、文风和格式四方面为约 165,000 份样本报告评分，以此控制质量。他们因此发现流水线中的一个时区错误，导致部分报告的日期有误，修复后又批量重新生成。最大的经验是，到了这个规模，调用 LLM 很容易，容量规划与安全反馈闭环才是难处。

## [Managing Multiple Agents](https://fffej.substack.com/p/managing-multiple-agents)

Jeff 做了一场有趣的模拟，试着把管理人的不同方式用于协调多个 AI 智能体。四名“小黄人”一起组装一个宜家书架，Kevin 看说明，Stuart 拿零部件，Bob 负责组装，Dave 检查质量，大家都运行在开放权重模型 gpt-oss:20b 上。采用命令与控制（Command and Control）时，每个动作都要向协调者请示，消息很多，效率也低。泰勒制（Taylorism）把工作分成标准化的小步骤，效率高得多，但智能体完全没有自主权。

模拟中效果最好的是按结果管理，只交代目标并限制同时进行的任务数（WIP）。这种方式的速度是命令与控制的五倍、泰勒制的三倍。最有意思的是，Stuart 自己发现组装成了瓶颈，没人要求就主动去帮忙。完全放手也能把书架装好，过程却很混乱，智能体经常做了彼此已经在做的事，正如 Kent Beck 所说：“没有约束的自主会带来混乱。”作者认为，协调智能体与管理人很相似。经验不足的智能体需要更紧密的指导，有能力的智能体只需明确目标，就能自己想办法完成。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

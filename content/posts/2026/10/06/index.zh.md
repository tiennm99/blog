---
title: "Newsletter #138"
date: 2026-10-06
tags: ["AI-Assisted", "AI Agents", "LLMs", "Software Engineering", "Distributed Systems", "Git", "Java"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #138。*

## [What I believe about the future of software development](https://thorstenball.com/blog/2026/09/19/what-i-believe-about-the-future-of-software-development/)

Thorsten Ball 把曾在 X 上引起轰动的一系列预测重新发到博客上，记录自己在 2026 年 9 月的看法。他认为，代码审查几乎已经消亡。人将不再从模型写的代码中找 bug，审查的范围将只剩系统本身和各组件之间的衔接方式。单元测试也可能消失，因为模型已经能写出 900 行一次就能正确运行的 Arduino C 代码。写代码的技能将像手工制鞋一样衰落，但构建软件的能力比以往任何时候都重要，包括解决业务问题、判断何时交付、收集反馈。多数 bug 会出在“你提错了需求”上，由代码编写本身引起的 bug 将只占少数，而由人来做性能优化仍然是少数情况。

还有一些更具争议的预测。终端、shell 和 CLI 将不再供人使用，token 是“后二进制”时代新的计算模型。产品、设计、工程三方协作的模式将与 Agile、SCRUM 一同消失，只负责把工单转交给智能体、充当“肉身代理”的工程师也将失去价值。“好代码”这个概念原本是为人服务的，当多数代码由智能体修改时，它的重要性就未必还在。买不起 token 的人将被淘汰，而 UI 可以即时生成。不过，作者也承认，“新软件”取代“旧软件”需要整整一代人的时间，10 年后仍会有人受雇写代码，只是你愿不愿意做那份工作。

## [Trying the Software Factory pattern.](https://lethain.com/software-factory-experiment/)

Will Larson 发现，2026 年有效的 AI 使用模式出现得太快，他已经来不及逐一采用。Imprint 在 1 月开始让所有工程师每天使用 Claude Code，到 3 月又扩展到所有部门，使用 Claude Code 或 Claude Cowork。到了 4 月，本地开发在 worktree 模式下遇到了瓶颈，于是团队建了约 10 个工作区，每个工作区都有所有仓库的独立检出，让智能体能够跨多个 monorepo 创建 pull request。6 月，全公司彻底从 Jira 迁移到 Linear，让智能体可以使用更透明、权限管理更简单的任务系统。7 月推出了内部编排框架“Agent Fleet”，用法类似 Stripe 的 Minions，负责处理小工单。

接下来要试的是软件工厂模式，围绕一个大目标反复迭代，由运行框架自行推进。第一版是 `/linear-project-loop` 技能，它读取一个 Linear 项目，检查 Notion 里是否已有说明目标、衡量方式和实施思路的 RFC，以及是否已有用于衡量进度的 Datadog 仪表盘或 Snowflake 查询。如果缺少这些，它会和你一起补齐。随后它会检查指标和 issue，添加新任务，再处理没有被阻塞的工作，例如发起 pull request、提醒审查和提出问题。如果项目描述已经过时，就从头重跑这一轮。这种模式让作者发现自己有哪些目标信息不经意间只留在了脑子里，也帮助他在上线后继续跟踪项目，比如在通行密钥功能的错误率上升时立即察觉。最后，各个环节齐备才能相互促进，包括 Datadog MCP、Snowflake、作为唯一状态来源的 Linear，以及能脱离笔记本电脑独立运行的框架。

## [Back to Coupling and Cohesion](https://bastrich.tech/coupling-and-cohesion/)

Daniil Bastrich 认为，新手和整洁代码的拥护者常常滥用 SOLID、GRASP 或 KISS，写出来的代码库看似漂亮，却难以维护。在作者看来，这些原则都可以归结为对各个层级耦合度和内聚度的管理。耦合度衡量组件之间关联有多紧密，是否改了一个就得改另一个。内聚度衡量一个组件的各部分是否都服务于同一个目的。为了拿到数据，作者建议从实际工作中统计。对每个任务，记录在涉及的各个组件上投入了多少工作量。对每个组件，记录各个关注点分别用了多少工作量。先将工作量的平方和除以总工作量的平方，所得比值就是内聚度，1 减去这个比值就是耦合度。这与 Gini-Simpson 指数和 Herfindahl-Hirschman 指数类似。

例如，如果注册表单和修改密码表单分别检查密码长度规则，工作量分别为 4 和 6，那么这项变更的耦合度为 0.48，每个表单的内聚度都是 1。这种测量方式反映了设计对日常工作的实际影响。低耦合、高内聚让人只需要专注于更少的内容，因此 bug 更少，也更容易维护。作者把各种原则逐一归结到这两个概念。单一职责原则对应高内聚。开闭原则、里氏替换、接口隔离、依赖倒置、DRY 和迪米特法则都旨在降低耦合或提高内聚。KISS 则减少了需要同时记住的信息量。这种原则在嵌入式系统、低延迟应用或一次性脚本中有局限，别为了遵守原则而遵守原则。

## [Introducing System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)

TypeSafe 创始人 Diogo Almeida 曾在 OpenAI 参与 ChatGPT 的基础研究，他提出了一个问题。模型的聊天能力多年前就已超过人类，自动化在哪里？秘密开发两年后，TypeSafe AI 公布了 System One Model。这是一类新的前沿模型，能快速输出结构化决策，供软件直接使用。技术栈包括自研架构、并行采样器，以及称为 Reinforcement Learning for Calibrated Decisions（RLCD）的训练方法。首个模型 Jev 目前处于抢先体验阶段，被形容为一次“调用前沿智能的函数调用”。它接受非结构化的状态，返回带类型的决策和经过校准的概率。按团队的说法，Jev 放弃了序列生成，所以不会出现类型错误或幻觉。它在一次查询中并行生成所有输出，响应时间为 70–500 ms，每百万输入 token 仅需 0.042 美元，输出免费。

为了评估效果，团队设计了一套工作流评测。每个模型都在代码中运行同一个工作流，再把结果与 GPT-6 Astra 和 Fable 5.1 的平均预测结果比较。结果显示，Jev 的速度是对照的 193.6 倍，成本仅为对照的 1/444.6，不过团队承认这些数字处于较高水平，也可能存在偏差。适合的用例包括工作流中的“智能 if 语句”、大规模数据上的 map-reduce、实时应用，以及审核 LLM 的输出。演示包括一个每秒发出 10 次查询、成本约为每小时 7 美元的 Doom 游戏机器人，以及在多个维基百科页面之间竞速的 Wikiracing。System One 这个名字来自 Daniel Kahneman 的《思考，快与慢》，Jev 则取自 William Stanley Jevons 的名字，寓意智能越便宜，用得上的地方就越多。

## [System One Models 🚦 Explained](https://unzip.dev/0x025-system-one-models/)

Agam More 以 TypeSafe AI 的 Jev 为例，把 System One 模型比作一条快速、便宜、还知道自己有几分把握的 if 语句。你输入一个状态和一个带类型的问题，模型就会返回 JSON，为每种回答给出概率，像做选择题一样。问题分为三种。Choice 从给定集合中选出一项，Score 按你定义的量表打分，Noul 返回某个命题为真的概率。例如，如果工单投诉 Stripe 集成已经出错三天，模型将其归到技术部门，给出 0.85 的概率，并标记为紧急。Jev 和聊天模型一样分两轮训练，但第二轮用 RLCD 奖励如实给出概率，并且全部使用合成数据。模型无法返回 schema 以外的值，不过仍可能选错。

当程序反复向 LLM 提出同一类封闭式问题，次数达到几千次时，可以用 Jev，例如分派工单或过滤垃圾邮件。把有把握的情况交给自动化，其余转交审核。根据 JevBench，Jev 每次决策的成本是 GPT-5.6 Luna 或 Gemini 3.1 Flash-Lite 的 1/6 到 1/7。如果答案不在固定列表中、需要文本输出，或者准确率比成本更重要，就不适合用 Jev。如果你没有提供“以上都不选”这个选项，它也不会自行这样回答。竞争对手有 SemIf、Laya、Kev、GLiNER2 和 Outlines。作者预计，概率校准会是最难的一环，各大厂商迟早也会推出类似模型。

## [How Data Is Replicated In Distributed Systems | Raft From Scratch - Part 1](https://sushantdhiman.dev/blog/raft/)

Sushant Dhiman 用一个常见问题开启了这套两篇文章的系列。构建数据库这类需要副本的分布式软件时，你需要一套领导者和跟随者机制，但怎么让五个节点恰好选出一个领导者？答案是 Diego Ongaro 和 John Ousterhout 的共识算法 Raft，设计目标是比 Paxos 更容易理解和实现。共识让各副本对一系列有序的决策达成一致，避免网络分区时一个数据库有 10 笔事务，另一个却只有 7 笔。本文只讲领导者选举。Raft 节点有三种角色。领导者处理请求并协调日志复制，跟随者接收领导者发来的 RPC，候选者则是在选举超时后发起选举的跟随者。两个主要的 RPC 是 AppendEntries 和 RequestVote，前者负责复制日志和发送心跳，后者用来请求投票。

领导者宕机后，跟随者便收不到心跳。经过一段随机超时，例如 150–300 ms，跟随者会成为候选者，获得多数票后便能当选。随机超时降低了票数分散的概率，选举任期则充当逻辑时钟。每次选举时任期递增，每个节点在一个任期内最多投票给一个候选者，发现更高任期的节点会退回跟随者角色。如果票数分散导致无人当选，候选者只需等到下一次超时再试。最后，作者给出一个用于学习的 Go 和 gRPC 实现，包括选举循环、RequestVote、通过 AppendEntries 发送的心跳以及一个 proto 文件，在 5001 到 5003 端口上运行三个节点。这个实现特意省去了日志复制、持久化和集群成员变更。

## [Jev means structured output is interesting again](https://www.seangoedecke.com/jev-means-structured-output-is-interesting-again/)

Sean Goedecke 平时不写新模型，这次为“System One”模型 Jev 破了例。普通 LLM 以自回归方式逐个生成 token，因此很灵活，但速度慢，有时还会给出古怪的结果。Jev 接受自然语言提示，只返回结构化输出，而这个限制恰恰带来了有价值的特性。Jev 始终很快，响应时间约为 70 ms，最多 500 ms，因为它无需逐个生成 token，可以在一次前向传播中并行回答多个问题。最令人印象深刻的例子是，Jev 能根据文本形式的游戏状态描述实时玩 Doom。作者认为，快速的结构化输出可能成为一种新的计算原语。如果能在决策点插入一次耗时 100 ms、价格极低的智能判断，就能写出看起来不像聊天机器人的程序。

不过，作者认为快速的结构化输出本来就能做到。它之所以慢，是因为关注的人少，而关注这件事的人通常需要大段 JSON，所以采用语法约束解码。如果选项有限，只需预填充 `"choice": "`，再从选项集合中生成恰好一个 token。作者用 Qwen2.5-1.5B-Instruct 试了试，速度是原来的 2 到 3 倍。因此，Jev 可能没有很深的技术“护城河”，不过针对结构化输出专门做的微调仍是一项优势。Jev 也很难达到前沿 LLM 的智能水平，因为它无法使用测试时计算。所谓不会产生幻觉，在作者看来只是文字游戏，毕竟它仍然可能选错。即便如此，作者还是希望 Jev 能成功，推动各大实验室推出针对结构化输出优化的独立模型版本。

## [Why do we listen to people with no skin in the game?](https://rednafi.com/zephyr/no-skin-in-the-game/)

谈到实际的软件开发工作，Redowan Delowar 认为，自己不动手，意见就很容易出错。有影响力也不等于说得对。谈论代码是一回事，在现实约束下交付软件是另一回事。典型例子是一位“迷上 AI”的总监，花一个下午摆弄 LLM，做出几个一次性应用，就认定软件工程的问题已经解决了。接着他要求生产力提高 10 倍，对组织内部的各种摩擦视而不见。作者自己也大量使用 LLM，但相比那些只用一条提示就生成一个待办应用的人，他更经常碰到模型的局限。你如果不想丢工作，还是得听主管的，但这不会让他们自动变得正确。凌晨 3 点，那些靠感觉生成的劣质软件（“vibe-slop”）崩了，呼机得由你来接，你才有资格判断。

第二类是软件圈的网红，他们会说些笼统的话，比如“用 Rust 重写一切”“TypeScript 该死了”或“Kotlin 是 Temu 版 Java”。这是为了迎合算法，而且谈论软件很赚钱。播客嘉宾往往有值得学习的东西，主持人的建议则要挑着听。今天卖 AI 技能的，正是当年卖 JavaScript 框架课程、后来转向区块链和 NFT 的那批人。这些言论很少考虑组织选择语言时的实际依据，包括本地能招到什么人、做产品的速度，以及创始人会什么语言。LLM 没有改变这些。建议来得很廉价，要留意给建议的人有什么动机。

## [You can run git on object storage if you re-make packfiles](https://www.tigrisdata.com/blog/objgit-packfiles/)

Xe Iaso 正在开发 objgit，一个运行在 Tigris 对象存储上的开源 Git 服务器。最初的做法是在中间加一层文件系统，但它承受不了实际规模的仓库。Git 本质上是一大批按内容寻址的对象。Linux 内核仓库大约有 1100 万个对象，如果每次 GetObject 需要 10 ms，把对象取全就要一个多小时。Git 用 packfile 解决这个问题，把对象打包进一个附带索引的文件。不过，这个格式是为本地磁盘和 mmap 设计的，一次读取只需几纳秒，网络访问则每次往返要花 10 ms。索引只记录解压后的大小，不记录压缩后的大小，所以无法构造 HTTP Range 请求来单独获取一个对象。

作者受到备份 CD 时配套使用的 .bin 和 .cue 文件启发，自己设计了一种新的 packfile 格式。各对象依次放在一个最大为 128 MiB 的 .bin 文件里，元数据单独存放在二进制 cue sheet 中，让 Git 仓库变成了列式存储。cue sheet 保存压缩前后的大小以及偏移量，因此容易构造 Range 请求。整个 packfile 会在后台下载，在下载进度“追上”之前，靠后的对象通过 Range 请求单独读取。格式还使用了 zstd。自创格式似乎有违切斯特顿栅栏原则，不过 Git 是分布式的，出了问题再推送一次即可。结果很显著。推送 Xe/x 仓库的时间从 3 分 29 秒缩短到 14.3 秒，S3 请求从 9000 多次降到 30 次。项目还没有身份验证和权限控制，目前还不适合放到互联网上。

## [Why CAFEBABE?](https://www.artima.com/insidejvm/whyCAFEBABE.html)

1996 年 5 月，Bill Venners 正在为 JavaWorld 写《The Class File Lifestyle》，对 Java class 文件的魔数产生了好奇。每个 class 文件的前四个字节都必须是 0xCAFEBABE，这样工具才能快速识别它。作者把问题发到了 comp.lang.java 新闻组，这个页面保留了整串讨论。许多人提出了有趣的猜测，比如 32 位魔数容易处理、不易撞值，Java 团队想借用咖啡的比喻，可十六进制没有 J 或 V，就选了现在这个带 CAFE 的组合，而没有选“A FAB CAFE”“CAFE FACE”，或者更糟的“A BAD CAFE”。还有人提议用 0x00C0FFEE，把数字 0 读成字母 O，就成了“OO COFFEE”，也就是面向对象的咖啡。

这串讨论也像一座著名十六进制值的小博物馆。Burroughs B6700 用 0xBADBADBADBAD 初始化未使用的内存，老式 IBM 机器和 AIX 用 0xDEADBEEF 标记未初始化的内存，Macintosh 把 0x50FFC001 放在地址 0，访问空指针就会立即崩溃。IRIX 的 arena 文件以 0xdeadbabe 开头，Solaris 调试时则向已释放的内存块写入 0xCAFEFEED。还有人发现，NeXTSTEP 曾用 0xCAFEBABE 作为 fat binary 的魔数，另一个魔数是 0xfeedface。真正的答案来自 Java 团队最早的成员之一 Patrick Naughton。这个魔数在 Java 这个名字出现前很久就选定了。团队想找一个有趣、独特、容易记的值，最终 0xcafebabe 击败了排第二的 0xdeadbabe。它暗指 Peet's Coffee 的咖啡师，又碰巧预示了 Java 这个名字，这纯属巧合。

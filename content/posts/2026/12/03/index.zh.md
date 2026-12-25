---
title: "Newsletter #142"
date: 2026-12-03
tags: ["AI-Assisted", "Data Engineering", "Performance", "LLM", "AI Agents", "Security", "Distributed Systems"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #142。*

## [The Shift Left Manifesto - v2](https://dataproducts.substack.com/p/the-shift-left-manifesto-v2)

当审计人员询问某个数字是怎么得出来的，大多数组织要花整整一周做访谈、翻查旧代码仓库才能回答。Chad Sanderson 认为，根源在于数据由代码产生，却几乎没有在代码所在之处得到管理。系统拆分成许多独立服务后，数据团队失去了全局视角，只好把所有东西都倒进数据湖，事后再重建含义。因此，从数据仓库里的表间关系开始追查，已经太晚了。要知道一个值从何而来，就需要分析写入、转换并发送它的应用源代码，再把结果与每个发布版本绑定，让这张地图始终保持最新。

这张地图能回答三个问题：这次变更会弄坏什么（在 pull request 中就能看到）、这个字段真正的含义是什么，以及是否已经有现成的东西可以复用。它也是明确归属、执行策略、把数据契约放在正确边界上以及随时备好审计证据的基础。随着监管收紧，加上 AI 智能体修改代码的速度快到无法靠人工重建全貌，这种需求变得更加迫切。起步时，应选定一个关键数据元素，用自动化工具追踪它的路径，而不是搭建一整套治理框架。注意：作者就职于 Gable，这家公司解决的正是这个问题。

## [Scaling a stateful exactly-once Flink job to 300M+ RPM](https://mohamedelzein.hashnode.dev/how-i-managed-to-build-and-scale-flink-to-300-million-rpm-in-a-stateful-exactly-once-workflow-and-how-you-could-too)

Mohamed Moataz El Zein 分享了扩展一个有状态 Flink 作业的 13 条经验，该作业与 Kafka 配合保证精确一次处理，流量峰值超过每分钟数亿次请求。文章面向已经了解 Flink 的读者。开篇是为 `KafkaSink` 设置 `TransactionNamingStrategy.POOLING`：默认情况下，Flink 会创建数十万个事务 ID，并在每次启动时重新逐一探测，因此在吞吐量极高、checkpoint 又很频繁时，作业可能陷入持续 4 个多小时的重启循环。作者还建议不要把 V2 异步状态 API 与 RocksDB 搭配使用，因为它尚不支持规范格式的 savepoint，而且似乎会悄悄忽略 TTL。最重要的建议是为每个算子设置 UID，以便恢复和迁移状态。

对于大状态，应启用本地恢复和 ingest-db 模式，并配合清理选项，避免第一个 checkpoint 膨胀。Universal compaction 加上较大的写缓冲区对作者效果最好，但具体还要看读、写、删的比例。Kubernetes 上的自动扩缩容有助于吸收流量高峰，但其内存自动调优功能曾引发内存溢出：空闲时它把网络缓冲内存转给 RocksDB，负载骤增时又来不及调回。其他建议包括：频繁重启时用 `last-state` 代替 savepoint，在 S3 路径中加入熵以避免触发限流，以及使用直接连接在机器上的 SSD。非对齐 checkpoint 只应被当作解决真正瓶颈期间的止痛药。

## [You Can't Incentivise a Pipeline That Doesn't Break](https://ghostinthedata.info/posts/2026/2026-07-04-incentive-pay/)

Chris Hillman 讲述了同一团队里两位数据工程师的故事。其中一位各项指标都最漂亮，因为他做得快、跳过边界情况，也不给任何人做代码审查。另一位速度较慢，但她发现某个数据源在发送不符合 schema 的 null 值，还与新人结对工作，并编写了运维手册。到了年底，前者被评为优秀，后者只得到中等评价。作者认为，这正是按指标发放奖金的问题：它激励人们去做错误的事。根据古德哈特定律，一个衡量标准一旦成为目标，就不再是好的衡量标准。统计 pipeline 数量会奖励数量而非细心，统计工单数会鼓励拆分问题、只做表面处理，而统计事故数则连上游系统造成的故障也一并惩罚。

更难的是，最有价值的工作往往不留痕迹：六个月后无需返工的 schema、拦下破坏性变更的数据契约，或是因为一次仔细审查而从未发生的事故。作者引用 Dan Pink 的 *Drive* 一书，认为有条件的奖励适合机械性工作，却会降低脑力工作的表现。解决办法是给出足够好的薪酬，让钱不再是牵挂，然后依靠自主权、精进技艺的机会、工作的意义，以及具体而及时的认可。相应地，管理者必须足够深入地了解团队的工作，才能看见那些隐形的贡献。

## [On solving the Jane Street Reverse Engineering Challenge](https://jestoph.com/2026/09/04/jane-street-challenge.html)

Jane Street 出了一道挑战题：根据一个描述 ASIC 芯片几何结构的 GDS 文件，反推出这块芯片是做什么的。Jestoph 花了大约一个月才解开，先从信息更充分的热身题入手。在偏离正题、自己动手写电路模拟器多日之后，作者转而查阅 sky130 标准元件库的文档，用 Python 库 `gdstk` 读取文件，并把每个元件的标签与输入输出引脚对应起来。相邻层上相互接触的图形被合并为一根导线，由此形成一张图，再转换成 Verilog 进行模拟。作者由此看出，热身题由两个移位寄存器、一个加法器和一个与数值 496 比较的比较器组成。

正式题目要大得多，有近 1 万个元件，分属 81 种类型。在检查过程中，作者发现有一根导线没有连接任何信号源，Jane Street 确认这一发现是对的，不过它并不影响解答。输入长达 120 位，因此不可能穷举所有情况。正确的思路是从最后一步的目标状态倒推，把每一步都看作关于前一步的一组约束。作者先用电子表格验证了这个想法，然后转向 z3，这个工具眨眼间就能求解数千条约束，最终找到了让电路输出 `(* TWO STARS *)` 的答案。回头来看，作者承认，如果当时仔细观察输入的结构，而不是沉迷于底层细节，也许能更早发现规律。

## [We wanted to use Baseten for inference. We ended up with admin access to Baseten GitHub repos](https://www.strix.ai/blog/baseten-harbor-github-pat-takeover)

在使用 Baseten 的推理服务之前，Strix 团队让自家的渗透测试智能体扫描 `*.baseten.co`，没有提供任何账号或源代码。大约 25 分钟后，它找到了一个仍然有效的 GitHub 令牌，对 Baseten 的主要产品仓库、控制服务器集群的 GitOps 仓库以及 Homebrew 仓库都拥有管理员权限。智能体沿着子域名找到一个 Harbor 镜像仓库，其中有个项目处于公开状态，无需登录就能拉取 `baseten/baseten-app` 镜像。最先找到的一对 AWS 密钥已经失效，但镜像配置中的 `history[].created_by` 字段却完整包含了令牌的值。那个构建步骤是在 2023 年 3 月运行的，而令牌到 2026 年 7 月依然可用。Strix 只发送了只读请求来核实权限，随后便停手并上报。

原因相当常见：令牌通过 `ARG` 传入，用于拉取私有依赖，结果被直接写进了镜像历史。`git config --global` 命令还会把带有令牌的地址存入 Git 配置文件，所以仅仅改变令牌的传入方式还不够。Baseten 确认这是严重问题，关闭了 Harbor 项目的公开访问，并在第二天下午就更换了令牌。文章建议你检查外部人员能拉取哪些镜像，用 `docker history --no-trunc` 查看历史，改用 BuildKit 的 secret 挂载机制，同时限制构建令牌的权限并设置有效期。记得吊销旧令牌，因为修改 Dockerfile 对已经被下载的镜像不起作用。这篇文章出自开发 Strix 的公司，但其中的防范步骤依然有用。

## [Tiered KV Cache Offloading in vLLM](https://vllm.ai/blog/2026-09-10-tiered-kv-offloading)

长上下文和多轮对话会产生非常大的 KV 缓存。当 GPU 显存占满时，旧数据会被淘汰，需要时 vLLM 只能重新计算。从 0.22 版本起，vLLM 可以把这部分数据保存在多个层级中。核心原则是所有数据都经过主机内存：KV 块从 GPU 复制到内存，GPU 显存立即释放，之后数据才扩散到次级层，包括文件系统、兼容 S3 的对象存储或对等机器。重新读取时，系统先在内存中查找，再按配置的顺序查询各个次级层。分散在多个 GPU 上的分片会汇集到一块布局固定的共享内存区域，因此读写次数更少、每次更大，配置不同的机器之间也能共享数据。

这种设计让次级层变得简单：接口只有四个核心方法，不接触 GPU 显存，你也可以自己编写新的层。对等层通过 RDMA 在机器之间传输数据，用于将 prefill 阶段与 decode 分离，或用于负载均衡。在两块 H100 GPU 上使用 Qwen3.6-35B-A3B 的测试中，约 64 个对话以内，所有方案都表现良好。在 64 到 128 个之间，如果不把数据卸载到内存，吞吐量会大幅下降。超过 128 个后，内存也会占满，而基于 NVMe 的存储层吞吐量是其他方案的两倍以上。存储比内存慢，但仍远胜于重新计算。这项测试只衡量 prefill 吞吐量。

## [tokenizers v1: encode, decode and scaling, measured](https://huggingface.co/blog/tokenizers-v1)

分词向来很少成为瓶颈，但随着模型变快、工作负载增大，它可能让 GPU 闲下来等 CPU。因此，Hugging Face 为 v1 重写了 tokenizers 库的核心，保持 API 不变，并且产生与 v0.23 完全相同的 token ID。第一项改动在文本切分环节：每个模型的正则表达式都是固定的，因此可以换成使用 SIMD 指令的手写函数，每次操作处理 64 字节。其次是线程本地的单词缓存，让重复出现的单词只需合并一次。BPE 合并循环也会复用已有的临时缓冲区，而不是每次调用都重新分配。

结果，在所测的十个模型家族上，v1 在 Apple M4 Max 上单线程编码的速度是 v0.23 的 3 到 30 倍；最低的是 t5-base，最高的是 gpt2。使用八个线程时，扩展效率达到线性水平的 76%。提升幅度差异很大，是因为切分模式不在常见之列的 tokenizer 仍然要使用正则表达式。此外，重复单词少的文本从缓存中获益不多。作者团队还详细说明了测量方法：所有库运行同一个循环，输出必须与基准的哈希一致，并且使用各不相同的文档，而不是反复处理一篇已在缓存中的文档。这些数字是在 Rust 版本上测得的，没有计入从 Python 调用的开销。文章撰写时，v1 还只是 crates.io 上的候选发布版。

## [The Humanoid Lesson, or, Will AI Leave Anything for Database Researchers to Do?](https://emptysqua.re/blog/review-what-happens-when-the-model-eats-the-stack/)

A. Jesse Jiryu Davis 评论了伯克利和斯坦福研究人员的一篇论文，讨论的问题是：当基础模型逐渐吞掉各层软件，数据库研究者还有什么可做？论文发现，新模型在使用工具时出错越来越少，剩下的错误主要源于对环境缺乏了解。对于 GPT-5.6 Sol，超过 60% 的失败是语义误解造成的，例如选错了表、指标或连接键。论文作者提议研究“持久语义上下文”，也就是经过整理的知识：有哪些数据、它们是什么意思、哪些来源可信。

Davis 并不信服。在他看来，那不过是组织内部口口相传的知识，几十年来一直困扰着人类。由此他提出“人形教训”：想猜测大语言模型的长处和短处，不妨先把它当作人来看待。一个刚加入大公司的天才，同样要花大部分时间去摸索那些没有写下来的东西。由此推论，对人有效的方法对 AI 也会有效。与其把文档同步变成复杂的一致性问题，不如把文档和代码一起存放在 Git 中并同时更新，就像 MongoDB 团队当年对架构文档所做的那样。文档读多写少，所以立即更新总是值得的。文章最后，他留下一个开放的问题：今天的技术会与下一代模型互补，还是会被它取代？

## [Introducing CAFE(S): A framework for defining AI context quality](https://getdx.com/blog/introducing-cafes-a-framework-for-defining-ai-context-quality/)

过时的文档和含糊的需求早就让开发者头疼，但他们可以找同事问清楚。换成 AI 智能体，后果会立即出现，而且规模很大。文章列出三类损失：token 成本；法律责任，例如加拿大航空不得不按聊天机器人的错误承诺退款；以及安全，例如 EchoLeak 漏洞，仅凭一封邮件就让 Microsoft 365 Copilot 泄露了内部文档。为此，作者团队在 *ACM Queue* 上发表了 CAFE(S) 框架，包含五个属性。清晰：智能体是否正确理解了作者的意图？可执行：它是否有足够的信息去做，并知道何时算完成？忠实：信息是否正确、最新且一致？高效：内容是否聚焦于重要的部分？最后是安全，之所以放在括号里，是因为它问的是另一个问题：智能体究竟该不该获得这份上下文？

在实践中，应把上下文当作一种工程产物，有人负责、经过审查并持续维护。`AGENTS.md` 这类共享文件需要像源代码一样接受审查，被越多会话复用，就越要审得仔细。重要文档需要有负责的团队和定期复查的安排。指引要放在真正使用它的地方：如何运行测试套件，应写在根目录的 `AGENTS.md` 中；而针对某个很少改动的文件的提醒，则应写在该文件自身的注释里。邮件、工单和 pull request 的内容必须被视为数据，而不是指令。这个框架目前只定义了质量，还不能衡量质量。

## [rohitg00/ai-engineering-from-scratch: Learn AI Engineering! Learn it. Build it. Ship it for others.](https://github.com/rohitg00/ai-engineering-from-scratch)

这是一门免费的 AI 工程课程，以 MIT 许可证开源，共有 542 节课，分为 20 个阶段，示例使用 Python、TypeScript、Rust、Julia 和 Go。之所以从零开始构建，是因为框架恰恰遮住了容易出问题的部分，所以当损失函数变成 NaN，或者智能体不断重复同一个工具调用时，写过小型版本的人会知道该去哪里找原因。学习路线从数学基础、机器学习和深度学习出发，经过计算机视觉、语言、语音和 Transformer，再到大语言模型、智能体、生产基础设施和综合项目。每节课通常会提出问题、讲解概念、让你亲手编写算法，再用实际的库重新运行，最后留下一个可用的成果，例如 prompt、skill、智能体或 MCP 服务器。

你不必全部学完。新手从阶段 0 开始，约需 306 小时；已经会 Python 的人直接进入数学部分，约需 270 小时；只关心智能体的资深工程师可以从阶段 14 开始，约需 60 小时。你可以在网站上学习、在本机运行代码，或者安装 skill 套件，让编程智能体充当导师，其中还有一个十道题的分级测验。三个实践项目附带可在本机运行的评分程序：评估检索系统、调试智能体的执行轨迹，以及为工具调用构建防火墙。仓库中还有 Claude 和 MCP 认证的备考资料，由作者独立编写，与考试主办方无关。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --

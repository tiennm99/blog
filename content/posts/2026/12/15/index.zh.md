---
title: "Newsletter #154"
date: 2026-12-15
tags: ["AI-Assisted", "AI Agents", "Go", "Security", "Testing", "Concurrency", "LLM"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #154。*

## [A Terminal Protocol for Program Status (OSC 7501)](https://mitchellh.com/writing/program-status-osc7501)

Ghostty 的作者 Mitchell Hashimoto 发布了 OSC 7501（*Program Status Protocol*）规范：这是一种控制序列，让程序主动告诉终端自己是空闲、运行中、等待用户、已完成还是失败，并附上原因。编译和部署早就有这种需求，如今很多人同时运行多个编程智能体，需求就更明显了。目前跟踪智能体的工具有两种做法。一种是根据屏幕内容或窗口标题来猜：Herdr 仅识别 Claude Code 就有 16 条规则，规则文件三个月内改了十次。另一种是通过 socket 提供专用 API，但每个程序都得与每个工具分别集成，而且没有桥接的话，本地 socket 无法穿过 SSH 或容器。

OSC 7501 通过程序始终拥有的 pty 发送状态；行为规范的终端会忽略未知的 OSC 序列。内容是一组 `key=value` 键值对，其中只有 `state` 是必填项，主要有五种状态：`idle`、`working`、`done`、`blocked` 和 `error`。`blocked` 还带有 `kind`，说明是在等待授权、回答还是身份验证，而 `msg` 是一行用 base64 编码的描述。并行处理多项工作的程序可以用分层标识符上报多条记录，例如一个区域正在部署，另一个区域在等待审批。一个使用 `printf` 和 `base64` 的简短 shell 函数就足以完成集成。作者已在 libghostty 和 Rex 中实现了该协议，并在 Terraform、Claude Code、Codex 和 Homebrew 上做了试验，每处都不超过 12 行代码。

## [Why Your CVE Program Misses Most AI Agent Vulnerabilities](https://aminrj.com/posts/why-cve-programs-miss-most-ai-agent-vulnerabilities/)

Amine Raji 的团队让一个 AI 智能体可以读取他们所有的 Kubernetes 集群时，漏洞扫描器没有任何告警，但评审仍然发现了四个风险：能读到 Secrets、共用服务账号、由模型自行填写目标集群，以及不限制取回的数据量。这些风险都没有 CVE 编号，因为问题出在组件的组合方式上。作者把智能体和 MCP 服务器的漏洞分为六类：实现缺陷、信任与审批机制、不安全的默认设置、提示词注入、危险的工具组合和恶意软件包。CVE 只适合前两类。CVE 也只能关闭一个具体案例。以 `mcp-server-git` 为例，2025 年 12 月的补丁保护了两个工具，而另外四个存在同类缺陷的工具又等了三个月才修复，而且没有 CVE。严重程度还取决于智能体能使用哪些工具、能把数据发往哪里。

文章提出五个方面的工作：清点 MCP 服务器，包括随克隆的仓库一起带来的配置；从 GitHub Security Advisories 和 OSV 获取情报；用三个问题分级，分别关于不可信数据、写入或向外发送数据的能力以及被利用的情况；把控制措施放在模型之外；记录日志并为披露做好准备。值得注意的做法包括为每个智能体分配独立身份、限制对外连接，以及对工具定义做哈希以发现变化。只读但有外发通道的智能体，仍然是数据泄露工具。

## [Orchestrating Disposable Browser](https://blog.glazer.ee/posts/building-glazer-disposable-browser/)

Glazer 构建了在容器中运行的一次性浏览器：系统把画面和声音传给用户，并通过匿名网关访问网络。简单来说，每个会话包含两个 Docker 容器：sidecar 负责网络，sandbox 是工作环境，编排部分则用 Python 编写。第一个版本完全并行启动，最快只需 1.5–2.5 秒，但充满竞态问题。取而代之的顺序启动版本非常稳定，却要花 8–10 秒。预先创建环境也帮助不大，因为 VPN、国家和 Tor 的组合太多。

解决办法是让每个组件尽早启动，准备好后再自己发出通知，因为容器在运行并不代表已经能提供服务。sidecar 的脚本先打开隧道，利用等待时间配置 DNS 和代理，然后把 `SIDECAR_READY` 打印到 stdout。Python 端读取 Docker 日志流来捕捉这个信号；对于 sandbox，则只需不断检查 `chromium` 进程。文章还分享了很多经验：设置 `until`，让 Docker 在读取端已经死掉时自行关闭日志流；使用 `threading.Event`，因为已经在 executor 中运行的任务无法取消；在新线程中重新设置请求 ID，因为 `contextvars` 不会自动传递过去；使用一个共同的截止时间，而不是每次等待后重置。结果，冷启动缩短到约 4.5 秒，缓存 Tor 的数据目录后又降到约 2 秒。更重要的是，波动范围从 3.4–6.6 秒收窄到 1.9–2.1 秒。剩下的不足是：就绪信号是多个仓库之间的接口，却只依靠字符串比较。

## [How to Evaluate AI Agents From Tool Calls to Task Completion](https://developer.nvidia.com/blog/how-to-evaluate-ai-agents-from-tool-calls-to-task-completion/)

NVIDIA 的这篇文章认为，把 AI 智能体投入使用时，最重要的问题是它能否完成多步骤的工作链，并在某一步失败时恢复。BFCL 之类的基准评测考察函数选择和参数填写，但如果跳过了必要的检查，一次有效的 `issue_refund` 调用仍然算失败。因此需要一个真正执行工具调用、跨步骤保存状态的环境，并设两层评分。步骤级得分说明链条在哪里断开，适合调试；端到端得分只看最终状态，更贴近用户体验。

各项指标归为三个维度：准确性、步骤数和成本。应该运行 3–5 轮并报告波动范围，因为先达到 90% 再跌到 74% 的模型，不如稳定保持 84% 的模型。成本应按每个成功任务计算。在一个来自 SWE-bench Verified 的例子中，智能体正确修复了 pytest 的缺陷，端到端得分为 1，但节选部分的步骤级得分是 3/4，因为它打开了一个 400 多行的完整文件。通过执行来验证是最好的标准；用 LLM 当评委得出的分数，在与人工评分对照之前只应视为暂定结果。文章有一部分在介绍 NVIDIA 自家的 Nemotron 模型，但也提醒说，公开得分不应作为发布条件。建议是以公开基准作为底线，用真实的工单、执行轨迹和 API 构建自己的评测，调整后再重新测量。

## [Roonomics: How Economics Helped Us to Build a Churn Prediction Model](https://deliveroo.engineering/2026/09/22/roonomics-how-economics-helped-us-to-build-a-churn-prediction-model.html)

Deliveroo 希望及早发现有可能离开平台的餐厅，以便提供支持。旧模型根据活跃合作伙伴与已离开的合作伙伴之间差异最明显的指标来打标记。这种方法易于解释，也能抓住大部分有风险的情况，但同时误标了非常多的餐厅。数据科学家 Firat Yaman 曾从事经济学工作，他从机会成本的角度看待这个问题：合作伙伴维护团队的人力有限，联系错了餐厅，就会失去帮助真正有需要的餐厅的机会。因此，精确率（precision）优先于召回率（recall）。

新的机器学习模型按离开的概率给餐厅排序，并标记超过可调阈值的餐厅。团队使用滚动窗口交叉验证，确保始终用过去的数据训练、在之后的时间段上评估，从而避免数据泄漏。Shapley 值显示哪个特征对预测的贡献最大。模型正处于测试阶段，每周通过 Argo 运行一次。在离线测试中，被标记的餐厅数量减少了 90% 以上，精确率提高到 8 倍，代价是召回率下降。预测概率与实际比例也相当吻合。不过，预测正确并不等于留住合作伙伴：模型不会说明干预能降低多少风险，也不会说明该做什么。因此 Deliveroo 正在进行随机实验，只显示干预组的告警，然后与对照组比较离开率。

## [Anthropic says it fixed Claude’s writing. I ran the evals to check.](https://arize.com/blog/anthropic-says-it-fixed-claudes-writing/)

发布 Opus 5.5 时，Anthropic 表示该模型的写作水平大幅提升，也减少了 Claude 的标志性用语。在 Arize 工作的 Jim Bennett 用自家公司的产品 Arize AX 检验了这一说法。他准备了 20 份固定的提要，让 Opus 5 和 Opus 5.5 用相同的 prompt、相同的 effort 级别写文章，每个模型跑两轮，共得到 80 篇文章，约 110,000 个词。他亲自读完 Opus 5 的 40 篇文章，标出 153 处让人难受的地方。事先准备的关键词列表只匹配到其中 9 处，因为大部分是修辞手法，例如强调某件事很重要却不解释原因，而不是固定短语。

根据这些标注，他构建了一个 LLM 评委，逐字引用每个违规片段，并采用 OpenAI 的模型，以免 Claude 给自己打分；破折号则直接用代码统计。破折号从每 1,000 词 12.9 个降到 57,000 词中仅有两个，其他毛病减少了一半，从每 1,000 词 4.79 处降到 2.38 处。另一方面，Opus 5.5 使用以粗体开头的项目符号约为原来的 2.5 倍，篇幅也长了 8%。他的结论是：好了很多，但还不能说已经修好。评委本身也需要改进。第一版只显示下降 27%，因为它误标了许多普通句子。第三版增加了一项测试：删掉某个短语后不丢失信息，才算是毛病。在样本上的精确率达到约 26/30，不过召回率从 74% 降到了 64%。

## [Poisoning a Go Cache](https://lukasschwab.me/blog/gen/poisoning-go-cache.html)

Lukas Schwab 通过一个实验讲解 Go 构建缓存的结构：不改动任何一行源代码，就让程序改变行为。`$GOCACHE` 目录中有两类文件。以 `-d` 结尾的文件是输出数据，例如编译好的包，文件名是其内容的 SHA-256 哈希。以 `-a` 结尾的文件是动作索引，把输入（源代码、编译参数、依赖、环境变量）的哈希映射到对应的 `-d` 文件。编译时，Go 会计算动作 ID；如果有匹配的 `-a` 文件，就直接使用它指向的数据。示例程序会打印来自 `truthy` 包的 `true`。作者用 `go list -export` 找到该包的数据文件，再反查出指向它的 `-a` 文件。他编写了一个公共接口相同但返回 `false` 的版本，并利用 overlay 功能让 Go 把它当作原来的包来编译。最后一步是把 `-a` 文件中的哈希换成有毒包的哈希。从此 `go run` 会打印 `false`，尽管源代码原封不动。

真正的危险出现在缓存跨越信任边界时，例如在 CI 中共享：一个来路不明的 PR 可以植入窃取凭据的包，让它在主分支的特权上下文中运行。这就是 GitHub Actions 不允许默认分支读取其他分支所创建缓存的原因。痕迹也很难发现，因为可以用 force-push 抹掉投毒的 commit。结论是：如果不能信任所有能访问构建缓存的对象，就不能信任下游的构建。

## [Go 1.27 detects goroutine leaks. I tested it on mine](https://jrobineau.com/en/blog/2026-09-30-go-127-goroutine-leak-profile.html)

泄漏的 goroutine 是指被阻塞且永远不会再运行的 goroutine，例如在等待一个已经没有人读取的 channel。它不消耗 CPU，但仍占着自己的栈以及它引用的一切，使内存慢慢膨胀。传统的 `goroutine` profile 会列出所有 goroutine，开发者只能自己分类。Go 1.27 默认启用了新的 `goroutineleak` profile，它在 Go 1.26 中还是实验功能。它利用了垃圾回收器：如果一个 goroutine 正在等待某个 channel，而任何活跃的 goroutine 都无法触及该 channel，那么肯定没有人能唤醒它。Jules Robineau 重现了他在生产环境中遇到过的四个泄漏。该工具抓住了其中三个，准确指出代码行，而且没有误报：worker 在调用方超时之后才发送结果、SSE 事件生产者没有检查 `ctx.Done()`，以及一个已经没有人持有其 `cancel` 函数的 context。第四个被漏掉了，因为保存订阅者的全局 map 仍然引用着已离开客户端的 channel。作者认为，这恰恰是 SSE 服务器中最常见的类型。

因此应该同时使用两种 profile：用 `goroutineleak` 在计数大于 0 时立即告警，并比较相隔一小时的两份 `goroutine` 快照来找出其余的泄漏。代码仍然需要遵守预防原则：在带有 `ctx.Done()` 的 `select` 中向 channel 发送数据，断开连接时用 `defer delete` 把订阅者从 map 中删除，并为 worker 的结果使用缓冲大小为 1 的 channel。pprof 端点只应在内部端口上开放。

## [Logs in Parallel Go Tests and Where to Find Them](https://arturdryomov.dev/posts/logs-in-parallel-go-tests/)

在 Go 中并行运行测试相当简单，但一旦有用例失败，要找到属于它的日志就很容易变得混乱。Artur Dryomov 用一个例子来说明：一个函数用 `log/slog` 直接写入 `os.Stdout`，并在十个带有 `t.Parallel()` 的子测试中被调用。警告行在运行时就会出现，而测试结果要等全部完成后才打印。两部分彼此分离，也没有任何东西把日志行与产生它的用例联系起来，因此无法知道是哪份数据导致了错误。

从 Go 1.25 起，`testing` 包新增了 `t.Output()` 方法，它返回一个与当前测试绑定的 `io.Writer`。由于示例中的构造函数通过参数接收日志的写入位置，只需改一行，把 `os.Stdout` 换成 `t.Output()`，每个失败的用例就会连同自己的日志一起显示。当几十个用例同时失败时，好处更加明显。以前的权宜之计是包装 `t.Log`，但每一行开头都会多出包装层的源代码位置。有一点需要注意：必须调用子测试自己的 `t.Output()`。如果在父测试中创建对象再共享，日志就会绑定到父测试，又像以前一样混在一起。这种技巧不限于 `log/slog`：大多数日志库，包括公司内部自己编写的，都接受 `io.Writer`，因此可以马上应用。

## [How to read code](https://www.seangoedecke.com/how-to-read-code/)

Sean Goedecke 认为，很多人读代码读得不好，是因为像读书一样从头读到尾。代码与文章有三点不同。它的顺序主要由计算机决定，而不是为了引导读者。工程师通常读的是改动（diff），而不是完整的程序。它的结构也复杂得多，依赖关系可以遍布整个代码库。由于没有人能完全理解一个大型系统，读代码就是选择哪些部分要弄透、哪些部分略过。他的方法借鉴了阅读数学论文的方式：分多遍进行，从整体结构到子结构，最后才是细节。面对有一定规模的 diff，他会选一条重要的路径，例如新功能顺利执行的情形，先理清哪个函数调用哪个函数，再看每个函数做什么。之后的每一遍都跟随一个函数或一份数据，包括 diff 之外的部分，并把其他一切当作黑盒。只有在理解改动之后，他才从头到尾仔细阅读，以发现剩下的奇怪细节。

他也不同意 AI 让读代码变得多余的说法。他在 AI 编写的代码中经常发现的问题，与其说是运行错误，不如说是目标偏离：一个小改动曾经膨胀成三千行的 diff，因为智能体试图“修复”一个按设计本来就无害的竞态条件。LLM 可以辅助阅读，但它的技术价值观与你或你的公司并不一致，所以你仍然必须自己读。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --

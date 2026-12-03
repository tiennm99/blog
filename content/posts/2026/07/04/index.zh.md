---
title: "Newsletter #116"
date: 2026-07-04
tags: ["AI-Assisted", "Newsletter", "AI Engineering", "DevOps", "Performance", "Go", "Security"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #116。*

## [8 myths on software engineering and AI](https://newsletter.getdx.com/p/8-myths-on-software-engineering-and)

Brian Houck 介绍了他参与撰写的论文《8 Myths on Software Engineering and GenAI》。论文把软件工程中关于 AI 的八个常见误解归为三类：开发者实际上怎样分配时间、如何衡量 AI 的影响，以及真实组织如何采用 AI。2025 年的一项研究发现，开发者只有约 14% 的时间用来写代码，其余时间花在设计、开会、审查代码和协作上。因此，代码生成工具只能推动一小部分工作。一个环节提速，很容易把瓶颈推到审查环节。用代码行数衡量生产率，连 AI 生成的行也算进去，会加重审查负担。PR 吞吐量是较好的指标，但仍应放在一组均衡的指标中考虑。

关于 AI 工具的研究结果差异很大。有些发现速度明显提高，有些没有观察到明显变化，还有一项发现，有经验的开发者使用 AI 后反而多花了 18% 的时间。任务、经验，乃至提示词的写法，都会影响结果。采用方面，80% 的开发者在使用 AI 工具，但只有 29% 相信其准确性。论文最后指出，AI 的影响更多取决于开发者所处的工作体系，而不是模型本身。组织需要建立信任、流程、防护措施和系统级的衡量方式，单靠购买许可证难以让生产率自行提高。

## [You Don't Love systemd Timers Enough](https://blog.tjll.net/you-dont-love-systemd-timers-enough/)

作者说，人们仍把所有定时任务叫作“cron job”，但到了 2026 年，已经有了 `cron` 之外的选择。systemd timer 是一种给其他 unit 排定时间的 unit，通常调度与它同名的 `.service`，把“何时运行”和“运行什么”分开。它解决了 `cron` 的常见问题：`$PATH` 难以预料，标准输出和标准错误容易丢失，运行历史不好查，调度语法也不好读。运行结果写入 journal，`systemctl status` 和 `systemctl list-timers` 则能查看上次与下次运行的时间。文章也提醒，`ExecStart=` 默认不通过 shell 执行，也不会自动继承你的交互式 shell 环境，所以要把 unit 文件写清楚，不要假定它和 shell 脚本一样。还可以利用 `ExecCondition=`、`OnFailure=` 和 `Restart=` 等现有选项，省去自己编写逻辑。

最有用的是传统 `cron` 之外的功能。`systemd-analyze calendar` 可以在使用时间表达式前进行检查和解释。除了用 `OnCalendar=` 按时钟调度，timer 还支持 `OnBootSec=` 和 `OnUnitActiveSec=` 等相对时间设置，分别在开机或上一次 unit 激活后经过一段时间再运行，通常比按固定分钟或小时调度更符合运维意图。`WakeSystem=`、`Persistent=`、`RandomizedDelaySec=`、`FixedRandomDelay=` 和 `RandomizedOffsetSec=` 等选项，可以在需要时唤醒机器、补跑关机期间错过的任务，并减少多台机器同时启动任务造成的惊群现象。作者认为，systemd timer 能比 `cron` 更清楚地表达运维调度需求。

## [Life is too short for a slow terminal](https://mijndertstuij.nl/posts/life-is-too-short-for-a-slow-terminal/)

Mijndert Stuij 写道，终端几乎一整天都在用，每次打开标签页、敲键或按 Tab 补全命令时的一点延迟，会重复出现几百次，所以终端应该保持轻快。他的 zsh 约 30 ms 就能启动，靠的是长期保持配置精简。最大的收益来自去掉多余的东西：不用 oh-my-zsh，也不用插件管理器，只直接加载三个确实需要的插件。`compinit` 是常见热点，他用 `.zcompdump` 缓存，大约每天只做一次完整检查，其余时候使用 `compinit -C`。

对于 `nvm` 或 `kubectl` 补全等开销大的工具，他采用延迟加载，用函数包起来，第一次调用时再实际加载。凡是要求把 `eval "$(tool init zsh)"` 加入 `.zshrc` 的工具，都值得考虑延迟加载。提示符也应避免在大型仓库中同步运行 `git status`。`pure` 等异步提示符会先显示，再补上 Git 状态。最后，作者建议用测量来区分启动时间、提示符延迟和输入延迟这三类问题。可用 `time zsh -i -c exit`、`hyperfine`、`zprof`，或追踪启动过程，找出最慢的地方再逐个修。作者认为，低于 100 ms 就不错，低于 50 ms 则很好。

## [OpenCodeReview](https://github.com/alibaba/open-code-review)

OpenCodeReview 是阿里巴巴推出的开源 CLI，用 AI 审查代码。它源自服务数万名开发者达两年的内部审查助手，现已向社区开放，配置一个兼容 OpenAI 或 Anthropic 的模型端点即可使用。工具会读取 Git diff，再让智能体阅读完整文件、搜索代码库并查看相关变更文件，最后给出精确到行的评论，以避免只提交一段 diff 后得到笼统反馈。除了按 diff 审查，`ocr scan` 还可扫描整个文件或目录，适合检查不熟悉的代码库。

值得注意的是，它结合了确定性逻辑与智能体。选文件、将相关文件分组、为文件匹配规则和定位评论等不能出错的步骤，由有严格约束的流水线负责。智能体只处理需要动态推理的部分，例如理解上下文和调用工具，提示词和工具集也专为审查做了调整。它内置针对 NPE、线程安全、XSS 和 SQL 注入等问题的规则。基于 200 个真实拉取请求的基准测试显示，与使用相同模型的通用智能体相比，OpenCodeReview 的精确率和 F1 更高，只用约九分之一的 token，但召回率较低。这是为了减少误报而有意做出的取舍。

## [Golang code review notes II](https://www.elttam.com/blog/golang-code-review-notes-ii)

Zoltan Madarassy 和 Alex Brown 继续从安全角度记录 Go 代码审查经验。自动化工具和 AI 助手已经能抓住大多数明显错误。余下的风险往往藏在语言和标准库不显眼的地方，审查者要知道该主动检查什么。文章先介绍了几项改进。Go 1.24 引入的 `os.Root` 有助于阻止路径遍历。Go 1.26 中，文中提及的加密函数改用内部安全随机源。`math/rand` 仍不适用于密码学用途。

重点是那些容易漏查的问题。整数溢出可以悄无声息地发生，例如用 `uint32(len(s))` 把长度转换为较窄的类型，可能破坏序列化库的数据边界。`httputil.ReverseProxy.Director` 可能受逐跳头（hop-by-hop header）影响，宜换成 `Rewrite`，因为后者在这些头被移除之后运行。误复制 `net/url` 中的指针，会造成共享状态被修改和竞态条件。空字节经过 CGO 边界或 C 库时，可能使校验失效。自定义序列化方法若使用指针接收者，而结构体以值传给 `encoding/json`，该方法也可能被跳过。JSON API 若不检查 `Content-Type`、Cookie 的 `SameSite` 属性及请求来源，也可能遭遇 CSRF。作者还发布了 Semgrep 规则来检测其中一些风险模式。

## [Thoughts on starting new projects with LLM agents](https://eli.thegreenplace.net/2026/thoughts-on-starting-new-projects-with-llm-agents/)

Eli Bendersky 分享了用智能体从头开发 Go 项目 `watgo` 的经验。他先与智能体反复打磨设计和 API，存成 Markdown 文件并提交到仓库，方便人和智能体据此工作。再让智能体按合理顺序制作小的变更列表（CL），自己通过 VSCode 的 diff 视图审查，必要时手动修改，再亲自提交。智能体一次改动太大时，实用做法是先在可以接受的节点提交，然后要求把重构拆成独立的 CL。方向走错了，整串改动仍可撤销。

需要长期维护的项目，应让人一直参与把关。随性编程可以用来做原型或一次性代码。项目重要时，开发者要理解、审查并引导每项决定。作者强调小 CL 和可靠的测试策略，并提醒不要让智能体同时写测试和实现，以免两者把同一个错误坐实。Go 的变化少、同一件事的写法少、标准库丰富、格式统一，错误处理也显式，因此很适合智能体编写。当人的时间主要从写代码转为读代码，可读性就成了显著优势。作者也建议初级开发者谨慎依赖 LLM。

## [The History of Pets vs Cattle and How to Use the Analogy Properly](https://cloudscaling.com/blog/cloud-computing/the-history-of-pets-vs-cattle/)

Randy Bias 回顾了云基础设施中“宠物与牲畜”（pets vs cattle）这个比喻的由来和本意。他从一场讲 SQL Server 扩展的演示借来想法，再把它放到云计算中，强调“宠物”的独特性与“牲畜”的可替换性。“宠物”是一台或一对被认为不可或缺的服务器，通常由人工搭建和照料，一出故障整个团队都得赶来处理。“牲畜”则是由自动化工具创建、至少有三台机器的集群，设计时就考虑了容错。即使失去几个节点，系统也能继续运转，无须人工介入。这个比喻能迅速解释旧做法怎样转变为云原生架构，因而流传开来。

文章也提醒，误用比喻会让它失去解释力。一个典型例子是 Kubernetes 的“Pet Sets”。被拿来举例的有状态系统，如 Cassandra、Kafka 和 MongoDB，实际上都按“牲畜”模式设计，因为它们用横向扩展的方式容错。如果把需要特别处理的系统统称为“宠物”，就容易让学习者忽略旧做法中机器不能出故障这一点，也难以区分新旧方法。比喻强调的是单台服务器能否替换，以及系统层面的容错设计。工作负载是否有状态属于另一个问题。

## [Every byte matters](https://fzakaria.com/2026/06/01/every-byte-matters)

Farid Zakaria 提醒，除了 Big-O 复杂度，数据大小和内存布局也会显著影响性能。即使只是线性循环，CPU 仍按缓存行加载数据，通常每行 64 字节。如果结构体很大，实际上只需要 `is_alive` 这样的小字段，结构体数组（array of structs）就会把许多用不到的字节也带进缓存。按字段组织数组的结构体（struct of arrays）则将同一字段集中到连续内存里，每次加载缓存行时都能覆盖更多元素。作者的实验中，当结构体大小为 1 KiB 时，性能最高提升到原来的 30 倍。

文章还解释了为什么工作集大小对随机访问很重要。顺序访问时，CPU 预取器能预测下一步，掩盖一部分延迟。哈希表、树、图和其他有大量指针的结构，下一次访问的地址却很难预测。数据要能全部放进缓存，才不用等待内存。只把结构体从 64 B 增到 128 B，元素数量保持不变，也会把工作集推到更慢的一层缓存。以 512 个元素为例，每个结构体为 64 B 时，整个工作集能放进 L1d，延迟约 3 ns。每个结构体为 128 B 时，工作集则溢出到 L2，延迟约 11 ns。热点路径上的每个字节都有代价。弄清结构体、缓存行和工作集各有多大，比只分析算法更能帮助优化性能。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

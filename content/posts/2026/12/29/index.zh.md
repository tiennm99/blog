---
title: "Newsletter #168"
date: 2026-12-29
tags: ["AI-Assisted", "AI Agents", "LLM", "Performance", "PostgreSQL", "Cloudflare", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #168。*

## [tokens too cheap to meter](https://jyn.dev/tokens-too-cheap-to-meter/)

本文分析了人工智能的使用成本为何正呈指数级下降，并可能在十年内便宜到与电费相当。作者梳理了多条并行的改进路径：GPU 的能效大约每两年翻一番，过去一年帕累托前沿上单次任务的完成成本下降了约 100 倍，推理引擎 vLLM 在 15 个月内能效提升约 40%（从 0.5.4 到 0.11.1），NVIDIA MLPerf 从 2.0 到 2.1 提升最高达 50%，Intel 在 MLPerf 6.0 与 6.1 之间吞吐量提升 2.4 倍。在架构层面，Mixture-of-Experts 在同等质量下将激活参数量缩减多达 7 倍；4-bit 量化的 Mamba-Transformer 混合模型 Nemotron-H-47B 仅需 32 GB VRAM 即可容纳逾百万 token，而 Llama-3.1 60B 需要近 120 GB；专用分类模型 Jev 的输入价格更是低至每百万 token 0.042 美元且输出免费。

综合来看，推理成本在一年内下降了约 2.5 个数量级，很快会比调用 `cargo build` 或解析 HTML 等本地工具还要便宜。作者将杰文斯悖论同时套用于供给侧与需求侧：当 token 极其廉价时，科技公司会建设更多算力基础设施，用户则获得了第四种选择——让 LLM 直接生成定制软件。这将推高网络安全风险，同时竞争优势也将从源代码转向运维、安全、界面设计与测试。

## [0-AI-UG/cate: An infinite zoomable canvas for coding. Editor, terminal, and browser panels in a spatial workspace.](https://github.com/0-AI-UG/cate)

Cate 是一款开源工作区（MIT 协议），将所有编程智能体、终端、编辑器和浏览器整合到同一块可无限缩放的画布上。该项目旨在解决同时在多个终端标签页运行 Claude Code、Codex、OpenCode 或 Pi 等智能体时的混乱——开发者很容易分不清哪个正在运行、哪个已完成或正在等待输入。在 Cate 中，每个任务都会获得独立的分支与 `git worktree`（可基于本地分支、远程分支或未关闭的 pull request 创建），并配有专属颜色与画布区域，侧边栏则会汇总所有需要用户处理的智能体。

除终端外，Cate 画布还内置了 Monaco 编辑器、浏览器、智能体改动评审视图，以及 PDF、图片和 Markdown 查看器；各个面板支持悬浮、停靠成标签页或分屏，也可拆分为独立窗口。一项亮点功能是用连线直接连接不同面板，让浏览器、编辑器或其他智能体的上下文自动流入目标智能体的下一条提示。该工具支持打开本地目录、SSH 主机或 WSL 发行版，重启后保留会话历史，提供 `cate` 命令行工具让智能体操控其他面板，还可通过二维码端到端加密配对其他电脑或 iPhone。

## [google-labs-code/design.md: A format specification for describing a visual identity to coding agents. DESIGN.md gives agents a persistent, structured understanding of a design system.](https://github.com/google-labs-code/design.md)

`DESIGN.md` 是 Google Labs 推出的一套格式规范（目前处于 `alpha` 阶段），用于以持久化、结构化的方式描述视觉设计系统，使编程智能体能够一致地理解和应用。一个 `DESIGN.md` 文件包含两层：机器可读的 YAML 数据（位于文件顶部或穿插在各节中），定义颜色、字体排版、圆角、间距、动效和界面组件的标准值；以及 Markdown 正文，按最多 10 个标准章节的顺序从概览、色彩到规范禁忌解释设计理念和用法。组件可通过 `{path.to.token}` 语法交叉引用 token，也能以 `@<path>` 链接到外部模板文件。

该项目配套发布了 `@google/design.md` 命令行工具包（并提供别名 `designmd` 以避免在 Windows 上与文件扩展名冲突），支持四个核心命令：`lint` 按 11 条规则检查结构（如失效引用、低于 WCAG AA 4.5:1 标准的对比度、未使用的 token 或章节乱序），并输出 JSON 供智能体处理；`diff` 对比两个版本以检测 token 变更和警告退化；`export` 将 token 导出为 Tailwind v3 配置（`json-tailwind`）、Tailwind v4 `@theme` 块（`css-tailwind`）或 W3C DTCG 格式；`spec` 则输出完整规范与规则表，便于直接注入智能体上下文。

## [I paid people to try and follow my README](https://shkspr.mobi/blog/2026/10/i-paid-people-to-try-and-follow-my-readme/)

作者 Terence Eden 分享了自己花钱请真实用户按 ActivityBot 项目 README 操作的实践经历。即便开发者会在全新虚拟机上亲自测试安装文档，也很难摆脱个人偏见，因为作者天然知道哪些命令需要 `sudo`、哪些参数是双连字符或何时该重启。依托 NLnet 资助，作者在 Mastodon 上招募志愿者，以每小时 25 欧元通过视频通话进行测试，总共花费约 150 欧元。每位志愿者边共享屏幕边大声说出操作过程中的想法，作者手写记录并在每场结束后立即修改 README，再交给下一位测试者验证。

测试暴露出一连串作者未曾察觉的错误假设：演示工具链接有误、部分用户直接在终端里阅读 README、重命名隐藏文件的说明令人困惑、穿插的玩笑反而造成误解、章节顺序混乱、技术术语缺少解释，甚至文档没讲清楚软件到底是做什么的。面对“为何不让 LLM 模拟用户”的疑问，作者表示与真人交流能获得多元视角，尤其能从对方的语气中听出卡壳时的挫败感，从而显著提升文档质量。

## [The reverts will continue until morale improves](http://peter.eisentraut.org/blog/2026/10/09/the-reverts-will-continue-until-morale-improves)

Peter Eisentraut 回顾了 PostgreSQL 19 开发周期中的罕见现象：进入 beta 阶段后有多达约 8 至 10 项大型特性被回退，且不少改动在临近尾声时才撤回，远高于以往每个版本通常仅回退一项的水平。除了承认部分代码质量不足或范围过难外，作者重点指出 LLM 辅助代码评审的影响。许多被回退的特性写成于 LLM 评审尚未成熟之时，但在当前审查下暴露出多达数十个边界缺陷；即便每个问题只需几行修复，累积处理开销也超出了发布前的剩余时间。作者强调这并非“vibe coding”所致，因为相关代码早在很久之前就已写就。

另一大诱因是 4 月至 8 月间的安全漏洞潮占用了核心开发者的大量精力，导致 beta 测试被压缩到最后关头，而社区又优先坚持既定发布日程。此外，PostgreSQL“一切皆可组合”的理念让数据类型、分区、视图与触发器之间的交互组合极为庞大，人工测试难以覆盖，但基于 LLM 的模糊测试却能迅速挖出漏洞。作者建议加固内部接口，探索在主分支孵化实验性特性的机制，并认为 PostgreSQL 19 凭借 `REPACK CONCURRENTLY`、序列逻辑复制和 `pg_plan_advice` 依然极具吸引力。

## [A slightly faster slimmer curl](https://daniel.haxx.se/blog/2026/10/13/a-slightly-faster-slimmer-curl/)

Daniel Stenberg 总结了 curl 启用全新自动化性能测试两个多月以来的首批成果，多项优化已合入 10 月 14 日发布的 curl 8.23.0。尽管普通用户在日常传输中未必能直观感受到变化，但可视化图表促使团队对多个核心函数进行了打磨：内部 base64 编码提速逾一倍、解码提速 40%；URL 百分号编码快了约四倍、解码提速逾一倍；借助重写的星期、月份和时区查找逻辑，cookie 等头部中的 ASCII 日期解析也提速逾一倍。

其他基础模块同样收效显著：在数百个测试 URL 上，URL 解析提速 20–30% 且报错更精准；libcurl 内部 `printf()` 改为按块处理而非逐字节处理，提速 5–15%；64 位 ASCII 转二进制数字解析通过减少多数循环中的边界检查，速度接近翻倍。内存方面，`easy handle` 结构体缩小约 28%（从 4,256 降至 3,064 字节），`multi handle` 缩小 27%（900 降至 656 字节），`connectdata` 缩小逾 20%（824 降至 656 字节）。由此，HTTP 下载 512 MB 文件的测试分配次数从 100 次降至 96 次，峰值内存从 130,622 降至 126,875 字节；扣除 102,400 字节的下载缓冲区后，内存占用节省了 15%。

## [The Decoherence Trap: When AI slop drowns out the signal in an endless sea of noise](https://maevyn.codes/decoherence)

本文提出了*失相干*（decoherence）概念：系统中不断堆积局部合理却彼此冲突或冗余的模型，导致变更成本被模型间转换与规避副作用所主导。借用逐段修补建筑水管的比喻，作者指出失相干不会随时间增长，而是随变更速率呈指数级爆发。代码库图模拟显示，一旦滑离相干性的“甜蜜点”，功能交付速度便会断崖式下跌。多项实证研究印证了对 AI 编程智能体的担忧：哈佛大学对 718 家企业的调查发现代码量增加 30%，但完成的工作量未增，pull request 评审耗时拉长 49%；卡内基梅隆大学的研究显示采用 Cursor 后代码复杂度持续攀升；针对逾 300,000 次 AI 提交的分析表明，每十一到每七次提交中就有一次引入质量问题。

基于此，作者反驳了封闭环境下的软件智能爆炸假说：AI 或许能在实验室优化速度或体积，但缺乏现实反馈就无法自证软件的相干性或数学的实际价值。更紧迫的风险是“失相干崩塌”——系统膨胀到超出人类掌控，而 AI 又无力理顺；所幸失相干仅在系统变动时才会改变，团队依然可以停下脚步，秉持开源精神持续重构。

## [The AI NOC Engineer: Building an Autonomous DevOps Agent with Amazon Q and CloudWatch](https://builder.aws.com/content/3KotuBhPXmMVbwub83aZIdfR7Wj/the-ai-noc-engineer-building-an-autonomous-devops-agent-with-amazon-q-and-cloudwatch)

本文介绍了在 AWS 上构建自主 AIOps 智能体的架构，用以缓解告警疲劳——高达 83% 的告警属于误报，仅诊断阶段就占去平均修复时间（MTTR）的 40–60%。为防止高负载丢事件并突破 AWS Lambda 15 分钟的执行上限，作者解耦了接入链路：CloudWatch Alarm 通过 Amazon SNS 将通知推送到 SQS 队列，再由部署在 AWS Fargate 上的持久化 Python 服务持续轮询消息，并依据 `ApproximateNumberOfMessagesVisible` 指标自动缩容至零以节省开销。

推理编排采用 LangGraph，结合 Python `TypedDict` 状态和具备最小 IAM 权限的工具函数查询 CloudWatch Logs Insights 与 AWS X-Ray，并根据采集到的遥测数据进行条件分支。在“五个为什么”根因分析环节，Amazon Q 扮演 SRE 输出 JSON 报告，随后通过二次调用 Amazon Bedrock 上的 Anthropic Claude（利用 tool use 功能）确保 JSON 绝对合法，再经由 Secrets Manager 将 Block Kit 报告发送到 Slack。对于高风险修复操作，系统利用 AWS Step Functions 的 `.waitForTaskToken` 模式在 Slack 插入人工审批按钮；唯有工程师批准后，智能体才会自动创建 Jira 工单或调用 CodeDeploy 将部署回滚到上一个稳定状态。

## [Introducing Clairic, a new System One class of extraction models](https://blog.cloudflare.com/clairic-extraction-model/)

Cloudflare 推出 Clairic 预览版（托管于 Workers AI 的 `@cf/cloudflare/clairic`，并计划近期开源权重），这是“System One 提取模型”这一全新类别的首个模型。受快慢思考以及 Jev、Clef 等决策模型启发，Clairic 在单次并行前向传播中处理输入（文本及最多四张图片）且不生成文本 token，因此输出免费、响应不到一秒，并始终返回符合声明类型的值或 `null`，同时附带置信度与缺失概率（`p_null`）。Clairic 具备四项能力：提取带字符偏移的文本片段、计算标准化值（数字、日期时间、时长、列表）、在 `[min, max]` 区间内估算带中位数与 80% 置信区间的分布，以及基础时间序列预测（在 21 天 TSA 旅客数据测试中平均误差为 3.3%）。

Cloudflare 展示了结合 System One 与 System Two 的受损订单理赔流程：Clairic 从原始邮件提取字段并估算维修费用，Clef 基于结构化摘要决定退款或免费维修（降低 prompt injection 风险），最后由 GLM-5.3 撰写回复。相比全流程使用 GLM-5.3，该级联方案将端到端延迟从 61.7 秒降至 19.3 秒（快约 3.2 倍、耗时减少 69%），每百万笔理赔成本从 11,740 美元降至 6,032 美元（节省 49%）。目前预览版更适合一至两步计算，而非长链条算术或专业预测。

## [standup-sloth: a local LLM drafts your standup, and a citation check keeps it honest](https://dev.to/dhanushnehru/standup-sloth-a-local-llm-drafts-your-standup-and-a-citation-check-keeps-it-honest-5h7h)

`standup-sloth` 是一款用 Go 编写的轻量级命令行工具（MIT 协议），通过 Ollama 在本地运行开放权重语言模型，根据最近 24 小时的 git 历史自动起草每日站会报告。除了读取 commit，它还支持通过 `gh` CLI 拉取已合并的 pull request（`--prs`）、按作者过滤（`--author`）以及拉长时间范围（例如 `--since 168h` 生成周报）。由于整个流程完全离线运行在 Qwen2.5（Apache 2.0 协议）之上，内部代码、客户名称与未发布功能不会离开本机，也无需 API 密钥或额外费用。

让该工具真正可用的核心在于强制引用校验：草稿中的每一条要点都必须标注真实的 commit 或 pull request，凡是编造或缺失引用的行都会被移入“Rejected”区域并注明原因，而模型遗漏的 commit 则列在“Not covered”下。作者指出小模型很容易煞有介事地虚构工作——在一次 7 条 commit、使用 `qwen2.5:1.5b` 的测试中（2 核 CPU 耗时约 90 秒），模型凭空编造了一条为 `add()` 编写单元测试且引用不存在的 `[#12]` 的记录，立刻被校验器拦截。作者也坦承其局限：模型主要是在改写 commit 信息，且仍可能把真实 commit 标错行，因此输出仅供审阅与修改。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 30 日创建* --

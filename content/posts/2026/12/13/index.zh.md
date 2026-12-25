---
title: "Newsletter #145"
date: 2026-12-13
tags: ["AI-Assisted", "Go", "AI Agents", "Python", "Cryptography", "Open Source", "Observability"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #145。*

## [Interactive refactoring in gopls](https://go.dev/blog/interactive-refactoring)

Go 开发团队近日在 `gopls` 中推出了交互式重构（interactive refactoring）功能，它基于与 Dart 团队合作提出的 Language Server Protocol (LSP) 扩展提案。此前，通过 LSP 执行的大多数代码转换都不接受参数：语言服务器只能根据光标位置和语法树猜测意图，然后套用僵化的默认设置或干脆不提供支持。借助在协议层标准化的全新多步对话框机制，VS Code、Neovim 或 Emacs 等任何兼容 LSP 的编辑器都能收集用户输入，而无需为每种语言单独编写界面逻辑。

该功能现已在 `gopls` v0.24.0 和 VS Code 的 Go 扩展 v0.56.0 中可用，解锁了社区期待已久的多项操作。在添加或删除结构体标签（struct tags）时，开发者可以自由选择 `json,yaml,db` 等标签列表和偏好的命名规范，而不再被强制使用 `camelCase` 格式的 `json` 标签。在实现接口（interface）时，对话框支持在工作区和标准库中动态搜索符号，若接口包含泛型还会提示输入具体类型参数。此外，预览版还支持跨文件或跨包移动声明并自动清理导入语句，为未来的修改函数签名、冲突处理以及带性能分析的测试运行铺平了道路。

## [Better HTTP/1 connection reuse](https://go.dev/blog/http-connection-reuse)

Go 1.27 在 `net/http` 包中带来了一项重要改进，使向 `index.golang.org` 连续发送 100 次 HTTP/1 请求的程序运行速度提升了近五倍（耗时从约 710 毫秒降至 150 毫秒）。原因在于建立新网络连接的开销——包括 TCP 和 TLS 握手——相比 HTTP 请求本身需要耗费多次往返时间。尽管 HTTP/1.1 默认保持连接以便复用，但响应会在同一字节流上依次传输，因此客户端必须先将前一个响应体彻底读取完毕，才能定位到下一个响应的起始位置。

在截至 Go 1.26 的版本中，如果程序只读取状态码便直接关闭未读完的 `resp.Body`，或使用在闭合大括号处停止并遗留末尾换行符的 `encoding/json.Decoder`，`net/http` 就不得不丢弃原有连接并新建连接。过去，开发者必须在关闭前手动排空响应体，同时异步限制读取字节数和超时时间以避免阻塞或 goroutine 泄漏，有时甚至误将其套用到 HTTP/2 上。自 Go 1.27 起，`net/http.Transport` 会自动在后台排空未读响应体，上限为 50 毫秒或 256 KB，遇到 `Connection: close` 响应头时则自动跳过。开发者只需照常调用 `resp.Body.Close()`，即可获得完整的连接复用性能。

## [Python vs Go: A Practical Comparison for Developers](https://blog.jetbrains.com/go/2026/10/13/python-vs-go/)

本文基于 JetBrains 2026 年开发者生态系统调查（近 29,000 份反馈）以及对将生产系统从 Python 迁移至 Go 的工程师的访谈，超越表面语法深入比较了这两种语言。Python 侧重于优化编写体验，语法接近英语、动态类型灵活且学习门槛低，吸引了大量初学者和学生。相比之下，Go 通过显式静态类型、`gofmt` 强制格式化、清晰明确的错误处理以及一体化的工具链，专注于大型团队中的代码可读性与长期维护。技术层面上，Go 编译为原生二进制文件，并依托 goroutine 和通道构建并发模型，大幅降低了冷启动时间和延迟；而 Python 凭借 NumPy 和 PyTorch 等库，仍在机器学习与数据科学领域保持领先。

调查显示，Go 开发者整体资历更深，更聚焦于网络服务、云基础设施和 Kubernetes，并且更常将智能体风格的 AI 工具融入跨文件编辑、编写测试等日常流程。尽管 Python 主导着 AI 模型训练，Go 开发者构建 AI 集成的比例几乎与之持平（46% 对 44%）。访谈得出的最清晰结论是，转向 Go 很少意味着放弃 Python：绝大多数团队并行使用这两种语言，用 Go 承担高性能服务与基础设施，用 Python 处理 AI 与数据工作流。

## [][ ][✓ nobloat/poll](https://nobloat.org/articles/2026-10-11-nobloat-poll.html)

由于不满日程投票工具 Doodle 日益臃肿——不断弹出催促升级付费版的窗口、免费账号仅限创建一个投票，且每次打开页面都要加载近 4.7 MB 的 JavaScript——作者利用一个周末开发了轻量级自托管替代方案 `nobloat/poll`。该项目完全基于 Go 标准库编写，没有任何外部依赖，也不需要数据库、任务队列或 Node.js。整个应用经 UPX 压缩后打包为单个 3.5 MB 的静态二进制文件，每个网页仅加载约 27 KB 资源，在一台旧 ThinkPad X260 上即可流畅运行。

`nobloat/poll` 设计极简却足够实用。用户无需注册账号，只需通过发给创建者和每位参与者的专属密钥链接即可创建与管理投票；日期格式的选项会自动识别为日程事件，投票结束时可随结果附带 `invite.ics` 日历文件。程序省去了数据库，将每个投票保存为 JSON 文件，并通过写入临时文件、同步落盘再重命名实现原子写入；电子邮件则依靠磁盘发件箱与优雅关闭机制确保不丢失。为了在不引入烦人验证码的前提下防垃圾提交，浏览器在提交表单前会利用内置 SHA-256 求解工作量证明，而服务器仅需一次哈希运算即可验证。

## [oxynote/oxynote: An open‑source technical wiki connected to the systems it describes](https://github.com/oxynote/oxynote)

Oxynote 是一款开源自托管技术文档平台，旨在解决运维知识分散在多个独立工具中的痛点——例如用 Notion 写文档、用 Grafana 或 Datadog 看指标图表和日志，而处理命令则散落在聊天记录里。值班排查故障时，工程师往往需要手动在多个浏览器标签页之间对照信息，还要面对与实时图表早已脱节的陈旧文档。Oxynote 将技术说明、实时指标图表和日志流整合到同一页面中，让人与 AI 智能体都能在一处集中观察系统。

Oxynote 中的内容块可以直接通过只读账号执行 Prometheus、Loki 或 SQL 查询，在文档内实时绘制时序图、柱状图、仪表盘并筛选日志，同时支持工作区级共享变量以及类似 Stripe 的双栏 API 文档。其一大亮点是类似拉取请求（pull request）的审核流程：受保护页面只能通过草稿修改，合并前会对每个文本块和图表阈值展示精细差异。整个系统通过单个 Docker 容器即可轻松部署，支持实时协作，提供监听外部配置文件变更的更新提醒钩子，并开放 MCP 接口供 Claude Code 或内置助手 Rubber Duck 在人工批准下读取与建议修改。

## [belluikit/bellui: Cross-platform Go UI toolkit with Material Design 3 widgets and WebGPU rendering, for desktop, mobile and the web. Forked from Fyne.](https://github.com/belluikit/bellui)

Bellui 是一款用 Go 编写的跨平台用户界面工具包，支持用同一份代码库构建运行在桌面端、移动端和 Web 浏览器上的应用程序。该项目最初分支自 Fyne，但如今已大幅独立演进，且无意合并回上游。其内部架构围绕 `geo`、`event` 和 `core` 三个基础包重新设计，将其作为基本类型的唯一事实来源，同时提供 goroutine 安全的组件 API，减少多线程并发更新界面时的竞态问题。

Bellui 的核心升级在于引入了 Material Design 3 主题系统与组件库，并默认采用覆盖 Metal、Vulkan、D3D12 和浏览器 WebGPU 的 WebGPU 渲染后端，取代了已被废弃的旧版 OpenGL 后端。该工具包追求跨平台一致的行为和严格的编译期类型检查，并补齐了多项实际短板，包括屏幕阅读器无障碍支持、中日韩输入法、操作系统原生文件对话框以及嵌入式网页视图。开发者需要 Go 1.26.2 及以上版本和 C 编译器，借助配套的 `bellui` 命令行工具即可模拟移动端界面、打包 Android 或 iOS 应用以及准备应用商店发布，项目采用 BSD 3-Clause 开源协议。

## [Claude reveals ECDSA curve origins](https://www.anthropic.com/research/ecdsa-curve-origins)

Anthropic 公布了一项有趣的密码学发现：其内部的 Claude 研究模型成功解开了困扰学界二十多年的谜团，查明了 ECDSA 标准中 NIST 椭圆曲线（P-192、P-224、P-256、P-384、P-521）种子值（seed）的来源。自 2000 年起，由于 NSA 提供这些种子时未说明生成方式，许多专家一直担心其中暗藏后门，而最流行的传言认为它们来自某句内部玩笑的哈希值。在没有任何提示的情况下，Claude 仅用不到半小时便证明它们并非哈希结果，而是由 1990 年代 C 标准库中的伪随机数生成器 `lrand48` 生成，并以 1997 年 5 月至 1998 年 4 月期间的 Unix 时间戳作为初始种子。

通过扫描旧版生成器的位模式，Claude 发现多条二进制曲线数据字的最高位均为零——这正是 `lrand48` 的典型特征——随后应用 LLL 格基规约算法，恢复了 NIST 与 ANSI X9.62 共 10 条素数曲线隐藏的 48 位内部状态。该模型还追踪到 1997 年 5 月生成的六条曲线基点源自 FreeLIP 数学库。Anthropic 强调这并非安全漏洞，反而增强了人们对标准曲线生成方式简单透明、不太可能植入后门的信心，尽管 B-163 和部分基点仍有待解答；36,864 美元的悬赏金将捐赠给 Internet Security Research Group。

## [If you can't automate your workflow, neither can your users' agents](https://blog.mastykarz.nl/automate-workflow-users-agents/)

这篇文章为技术平台团队提供了一个务实的视角：如果你连自动化测试自家产品的应用部署流程都感到吃力，那么用户的 AI 智能体也正面临完全相同的障碍。许多传统开发流程是围绕人类设计的，需要点击管理门户、交互式登录、跨界面复制参数或依赖隐性经验。人类会逐渐习惯这些不便，但 AI 智能体却可能彻底卡住，或者被迫重复调用数十次工具，从而在每次执行中显著推高延迟与推理成本。

作者指出，开放 API、命令行工具或 MCP 服务器只是第一步，因为多步骤流程本身的复杂性依然存在；编写技能说明文件固然有帮助，却迫使用户自行查找、安装并持续更新。更长远的机会在于直接简化流程本身，让普通智能体仅凭公开文档就能顺利完成任务，并获得清晰的进度反馈和可执行的错误提示。要发现瓶颈，团队应尝试用简短的目标导向提示词让智能体完成常见任务，而不是手把手指定步骤，然后观察它在何处受阻。作者还提醒不要只依赖使用量遥测数据——低使用率可能源于技术门槛而非缺乏需求——并建议将智能体体验（AX）视为持续迭代的反馈闭环。

## [How employment is changing at Anthropic](https://www.anthropic.com/research/employment-at-anthropic)

Anthropic 发布了一项大规模内部研究，剖析深度应用 AI 如何重塑公司内部的就业结构、生产力与招聘方式。截至 2026 年 8 月，交互式 AI 智能体的工作时长已达到人类员工的六倍，带动技术部门以及销售、法务和招聘等非技术部门的生产力显著跃升；每位工程师的代码提交速度在六个月内提升了五倍，同时因缺陷被删除或回滚的代码比例并未上升。与此同时，初级技术岗位在员工中的占比从 21% 降至 14%，初级技术招聘占比也从 27% 降至 9%，大量基础编码与修错工作逐步交由 Claude 完成。

智能体产出的激增使人类注意力成为新的瓶颈：智能体会话约 80% 的时间都在等待人工反馈，即便对非技术员工而言，读完 Claude 生成的全部内容也要占去半个多工作周。员工正逐步转向更高层次的工作，如搭建监控面板、编写多智能体编排规范以及在公开频道交流以确保智能体获取完整上下文，同时面对面会议时长仍在增加。在招聘中，管理者越来越看重自主性、判断力和创造性使用 AI 的能力，而非狭窄的执行技能。Anthropic 强调通过广泛股权激励、受影响岗位预警系统和内部转岗来应对变革，同时指出仍需公共层面的劳动力再培训政策。

## [ServiceNow Plans AI Passport for Enterprise Agents](https://finchannel.com/servicenow-plans-ai-passport-for-enterprise-agents/138607/american-business-trends/2026/10/)

ServiceNow 近日宣布计划推出企业级治理新工具 AI Passport，用于在业务执行过程中严格管控 AI 智能体可访问的数据范围与可执行的操作。该工具于 10 月 15 日发布，预计在 2026 年第四季度正式推出，其核心是一种带数字签名的凭证，可在运行时验证智能体的权限。一旦智能体超出授权范围，ServiceNow 平台可立即对其采取限制、重定向或终止会话等措施，并保留完整审计记录以支持监管与合规需求。

在此次发布中，ServiceNow 还进一步扩展了治理产品线，新增未授权 AI 系统检测功能，以及整合模型、软件与算力开支的 AI 成本管理工具，同时面向金融服务行业的 Operational Resilience 产品已即刻可用。Nvidia 作为设计与发布合作伙伴参与其中，基于其 Open Agent Safety Platform 推进实现。此次扩展正值 ServiceNow 订阅与 AI 业务高速增长之际：在截至 2026 年 6 月 30 日的第二季度财报中，公司总营收达 39.87 亿美元（同比增长 24%），订阅营收达 38.77 亿美元，AI 业务年度合同价值突破 10 亿美元，并录得 123 笔超过 100 万美元的新增交易。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

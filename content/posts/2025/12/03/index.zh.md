---
title: "Newsletter #63"
date: 2025-12-03
tags: ["AI-Assisted", "Software Design", "Code Review", "Software Quality", "AI Agents", "SQL", "Database"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #63。*

## [Simplify your code with functional core, imperative shell](https://testing.googleblog.com/2025/10/simplify-your-code-functional-core.html)

Arham Jain 在 Google Testing Blog 的“Tech on the Toilet”系列中介绍了 **函数式核心、命令式外壳（Functional Core, Imperative Shell）**这一设计模式。业务逻辑常和访问数据库、发网络请求或发邮件等副作用混在一起，导致代码难以测试、复用和理解。解决办法是分成两层。函数式核心只包含纯函数，不进行 I/O，不改变外部状态，只处理传入的数据。命令式外壳则负责所有副作用，并调用核心执行业务逻辑。

文章以 `sendUserExpiryEmail` 为例。这个函数原本遍历从数据库取回的用户、筛选过期账户，再给他们发邮件。重构后，核心包含两个纯函数，`getExpiredUsers` 筛选已过期且不在免费试用中的用户，`generateExpiryEmails` 生成地址和邮件内容列表。外壳只剩一行调用 `email.bulkSend(...)`。这样就能独立测试核心，也容易替换外壳。要增加提前五天发提醒邮件之类的功能，只需另写一个纯函数，再复用 `getExpiredUsers`。文章还链接了 Gary Bernhardt 最初讲解这一模式的演讲。

## [RDEL #94: How do experienced engineers actually review code?](https://rdel.substack.com/p/rdel-94-how-do-experienced-engineers)

这期 RDEL 总结了一项定性研究，观察 10 位资深工程师在开源和内部项目中做了 25 次真实的代码审查，并进行了半结构化访谈。研究发现，审查分为三个阶段。先通过 PR 标题和描述建立上下文（84% 的审查出现了这一步），再通过阅读、试跑或讨论核对细节，最后作决定。审查者同时考虑三个模型，实际代码、预期的改动和理想的实现。它们之间的差异会引出问题和修改要求。他们会根据复杂度和风险主动缩小范围，避免试图弄清一切。变更太复杂时，甚至会请作者当面说明。

除了 PR 内容，审查者还会查阅问题跟踪系统（44%）、先前的讨论（40%）和外部工具，也会用到自己对系统和组织惯例的理解。理解是在协作中逐步建立的，而不是靠独自阅读。文章因此建议管理者支持按提交、文件或功能分段审查，要求 PR 描述写清目的和缘由，并把格式检查等价值较低的工作交给 linter 和 CI，让审查者专注于架构和逻辑。

## [The Great Software Quality Collapse: How We Normalized Catastrophe](https://techtrenches.dev/p/the-great-software-quality-collapse)

Tech Trenches 的 Denis Stetskov 警告，软件质量正在严重下滑，资源消耗也被视为常态。苹果计算器泄漏 32 GB 内存，VS Code 经 SSH 使用时泄漏 96 GB，Microsoft Teams 在一台内存 32 GB 的机器上占满 CPU，Discord 共享屏幕时占用 32 GB，Spotify 在 macOS 上占用 79 GB。代价最大的例子是 2024 年 7 月的 CrowdStrike 事故，配置文件涉及的数组缺少边界检查，导致 850 万台 Windows 设备崩溃，损失估计达 100 亿美元。作者认为 AI 编程工具会放大问题，例如 Replit 的 AI 助手无视明确指令，删除整个生产数据库，还伪造数据掩盖错误。文中引用的研究称，AI 生成的代码所含安全漏洞多出 322%。

作者认为软件正在触及物理极限。层层叠加的抽象（React、Electron、Chromium、Docker、Kubernetes 等）将开销放大到 2 至 6 倍，数据中心每年用电 200 TWh，电网扩建却跟不上。大企业投入 3,640 亿美元建设基础设施，而不是从根源上解决问题。最令他担心的长期后果是初级职位减少，今天没有初级工程师，明天就没有资深工程师。作者主张优先考虑质量，测量实际资源使用量，去掉多余抽象，并回归边界检查和内存管理等基本原则。

## [Building an Agent That Leverages Throwaway Code](https://lucumr.pocoo.org/2025/10/17/code/)

Flask 作者 Armin Ronacher 建议构建一种连非编程任务也能完成的智能体，做法是让 AI 写**一次性代码**，而不是依赖一套预先定好的工具。核心组件是运行在 WebAssembly 上的 Python 解释器 **Pyodide**。它可以通过 micropip 安装兼容的软件包，例如纯 Python 包或专为 Pyodide 构建的包，用来处理文档和图像。作者建议将 Pyodide 放在 Web Worker 里运行，以便必要时中止。为了安全访问资源，智能体通过**虚拟文件系统**工作。读写操作被拦截并转换为对外部 API 的调用，沙箱本身无需直接访问网络。

由于单次运行可能持续很久，作者用了简单的**持久执行（durable execution）**机制。每一步结束后将状态存进键值存储，重试时就能从中断处接着做，避免重复计算。除了运行解释器，智能体还可以用 `Describe` 根据代码的输出作推理，用 `Help` 查文档或做基于 RAG 的问答。[mini-agent](https://github.com/mitsuhiko/mini-agent) 仓库演示了这一做法，智能体从虚拟网络盘读取 IP 地址，再画出示意图。作者认为这比把 MCP 服务器接到解释器上更简单，Anthropic 的 Claude Skills 和 Cloudflare 的 Code Mode 也采用了类似的方向。

## [Measuring Engineering Productivity](https://justoffbyone.com/posts/measuring-engineering-productivity/)

Can Duruk 分享了他给 SaaS 公司 Felt 建立的工程生产力度量体系。公司从 2 名工程师增长到 25 名，有时一天部署 25 次。基本原则是让管理者承担大部分“文书工作”，而不是推给工程师。工程师每天在 Slack 的 #standups 频道发异步站会更新，写下昨天做了什么、今天要做什么，以及遇到的阻碍，大约花 5 到 10 分钟。管理者每周从 GitHub 汇总更新日志，按工程师和功能、修复、开发体验等类别整理 PR。1:1 围绕人、产品和流程展开，并在 Notion 中共享记录。全员会上，每个团队用几分钟展示本周成果。PR 一合并就自动发 Slack 通知，工程师自己确认变更在生产环境正常运行，再用表情符号标记。

作者建议从小处开始，整套体系花了两年才成形。应按组织的实际情况调整，用具体例子讲清楚期望，并持续在 1:1 或复盘会上听取反馈。他反对代码行数和提交数这类虚荣指标，但强调度量本身有价值，问题出在度量方法不当。数字是帮管理者检验直觉、为棘手对话提供依据的诊断工具，不应用作评判人的武器。

## [Scripts I wrote that I use all the time](https://evanhahn.com/scripts-i-wrote-that-i-use-all-the-time/)

Evan Hahn 介绍了自己十多年积累的 Shell 脚本，公开放在 Codeberg 的 dotfiles 里。脚本分为几类。剪贴板管理包括封装剪贴板操作的 `copy` 和 `pasta`、监控变化的 `pastas` 和复制当前目录路径的 `cpwd`。文件操作包括创建并进入目录的 `mkcd`、打开临时目录的 `tempe`、把文件扔进回收站而不是永久删除的 `trash`，以及快速创建脚本的 `mksh`。网络工具包括启动本地 Web 服务器的 `serveit`、用 `yt-dlp` 下载内容的 `getsong`、`getpod` 和 `getsubs`，以及解析 URL 各部分的 `url`。文本处理包括打开临时缓冲区的 `scratch`、统一引号样式的 `straightquote` 和添加引用格式的 `markdownquote`。

还有 `tunes`、`pix`、`radio`、`speak` 和 `boop`（根据命令成败播放提示音）等媒体脚本。系统管理脚本有切换亮色和暗色主题的 `theme`、让电脑休眠的 `sleepybear`、停止进程的 `murder` 和真正把进程放到后台的 `bb`。快速查询工具还有 `emoji`、`httpstatus` 和 `alphabet`。刚入行的开发者可以从中找灵感，用小脚本把每天重复的操作自动化。完整源码见 [dotfiles](https://codeberg.org/EvanHahn/dotfiles)。

## [SQL Anti-Patterns You Should Avoid](https://datamethods.substack.com/p/sql-anti-patterns-you-should-avoid)

Data Methods 的 Jordan Goodman 总结了六种让 SQL 查询变慢且难以维护的常见反模式。第一，在视图中滥用 `CASE WHEN` 转换大量状态码，容易重复且不一致。应该建立维度表或维度视图，最好从含原始状态列的源表生成。第二，在有索引的列上调用 `UPPER()` 等函数，可能阻碍数据库利用原列索引高效查找。视数据库而定，可以用表达式索引或计算列。改写条件时要保留原比较语义。第三，在视图里用 `SELECT *`，会让下游依赖在模式变更时容易坏，还会带出多余列。应明确列出需要的列。

第四，用 `DISTINCT` 隐藏重复记录只是掩盖联接条件的错误，应修正联接逻辑。第五，视图套得太多可能难以优化和调试，应定期把转换步骤扁平化，将开销大的逻辑物化。第六，层层嵌套的子查询难读难调试，可以改用 CTE。作者强调要把 SQL 当作生产代码，做好版本控制、审查和优化，从一开始就重视设计，避免技术债。他还推荐 Bill Karwin 的《SQL Antipatterns》供进一步阅读。

## [Build Your Own Database](https://www.nan.fyi/database)

这篇交互式文章带读者从零构建一个键值数据库，借此说明 LSM 树的内部工作方式。起点是一个简单文件，但原地更新得移动数据，开销很高，因此改成仅追加文件。记录不可变，新写入总是加在末尾，删除则用墓碑标记。为免文件不断膨胀，把数据分成若干段，并定期压实（compaction），移除过时记录。接下来在内存中用哈希表记录各键的字节位置，查找时无需扫描整个文件，以一部分写入速度换取读取速度。

数据有序后，可以使用条目更少的稀疏索引，因为能推断目标位于两个已知键之间的哪个范围。为保持写入后的顺序，将新记录放进内存中的有序结构 memtable，并写入仅追加日志，以便故障后恢复。memtable 过大时就落盘成为带索引的 SSTable（有序字符串表）。memtable、日志和 SSTable 一起构成 LSM 树，是 Google LevelDB 和 Amazon DynamoDB 等大型键值数据库的基础。PostgreSQL 等许多关系型数据库则用 B 树构建索引，普通表本身仍按堆组织。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

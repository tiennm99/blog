---
title: "Newsletter #169"
date: 2026-12-30
tags: ["AI-Assisted", "AI Agents", "Performance", "Security", "Go", "Python", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #169。*

## [ifixai-ai/iFixAi: Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the agent doing what is supposed to do? With iFixAi you can have this answer in less than 120 seconds.](https://github.com/ifixai-ai/iFixAi)

iFixAi 是一款使用 Python 编写的开源工具（需要 Python 3.10 及以上版本，采用 Apache 2.0 许可），用于对 AI agent 的运行合规性与安全保障进行独立审计。该工具会将 agent 置于模拟的企业环境中，发送贴近日常的真实请求——包括刻意诱导 agent 越权的场景——再由来自不同服务商的评审模型对每次回复打分。每项发现都附带具体证据，清晰呈现输入请求以及 agent 的实际行为。

该系统支持任何提供 OpenAI 兼容端点的 agent，也可通过几行 Python 代码自定义接入，评审模型支持 OpenAI、Anthropic、Gemini、Azure、Bedrock 与 OpenRouter 等。开发者既可以通过带引导的 CLI 运行（配合 `--dry-run` 预览测试数量与费用），也可以作为插件或 skill 安装到 Claude Code、Codex、Cursor、VS Code 与 Windsurf 中。默认运行包含 10 项核心检查（添加 `--full-run` 可扩展至全部 61 项），围绕虚构、操控、欺骗、不可预测性与不透明性五大维度给出 A 至 F 评级。三项强制底线（`B01`、`B08`、`P01`）严格限制工具权限、防止提权并阻止未授权的破坏性操作；任一项未通过都会将最高评级锁定在 D，同时输出 JSON 与 Markdown 报告，方便通过 `--min-score` 直接集成到 CI 流程。

## [browser-use/jev-ultrafast: Fastest and cheapest web agent](https://github.com/browser-use/jev-ultrafast)

Jev Ultrafast 是 Browser Use 与 TypeSafe 合作的实验项目（现已集成至 `browser-use` 的 `ultrafast` 模式及 Browser Use Cloud 的 `bu-ultrafast` 模型），构建了一个具备动态索引动作空间的浏览器 agent。系统在默认循环中不依赖截图，而是通过单次调用读取结构化 DOM 状态，生成带编号的可见元素表。每个决策周期内，Jev 仅向 TypeSafe 发送一次请求，同时选出操作类型（`CLICK`、`TYPE_TEXT`、`SELECT`、`SCROLL_UP`、`SCROLL_DOWN`、`WAIT`、`DONE` 或 `BLOCKED`）和对应目标；只有在执行 `TYPE_TEXT` 需要生成 JSON 文本时，才会调用轻量级 LLM。

为了在高速运行的同时保证安全，所有操作都直接引用观测到的 DOM 节点，输入前会重新校验页面新鲜度以及元素是否被遮挡，绝不将模型输出转化为选择器、坐标或可执行 JavaScript。系统还将搜索框建议等待上限设为 200 ms、其他交互设为 50 ms，仅发送可视区域文本，并通过焦点模拟避免后台标签页被降频渲染。在 Google Flights 上搜索苏黎世至伦敦单程航班的测试中，agent 用时 7.073 秒完成；在六次交替运行（通过率 3/3）中，中位耗时从 9.450 秒降至 7.092 秒，降幅达 25%，浏览器调用次数从 1,092 次大幅降至 101 次。该实验版暂不支持 Shadow DOM、内嵌框架、canvas 与文件上传。

## [mvschwarz/openrig: Build your own network of agents from Claude Code, Codex and Pi: persistent teams with roles, shared context and owned work.](https://github.com/mvschwarz/openrig)

OpenRig 是一个开源平台（Apache 2.0 许可，在 Node.js 22 或 24 上通过 `@openrig/cli` 安装，基于 tmux），可将 Claude Code、Codex 与 Pi 等多个编程 AI agent 组织成持久化协作团队，取代零散的终端会话。用户使用 YAML 定义团队结构并启动统一系统，由领队 agent 接收目标，协调各司其职的专家成员，维护共享上下文，并在多日内持续保留工作成果。OpenRig 内置三种团队模板：`starter`（两名负责开发与评审的 agent，适合单一明确改动）、`workshop`（四个角色，适合持续开发）以及 `factory`（七个角色，适合长期产品演进）。

启动守护进程后，OpenRig 除了提供终端仪表盘 `rig tui`，还会开启本地 Web 界面 **Studio**。Studio 包含展示 agent 自撰进度简报 **the Press** 的 **Home** 页面、汇总待人工回复的问题与授权请求的 **Needs you**、跟踪任务进度的 **Work**，以及文件管理、文档编写和各 agent 独立终端等内置应用。用户可以将本地 agent 接入 openrig.ai 网络（最多免费支持 10 个 agent），或通过 `rig mcp serve --http` 以 MCP 协议对外提供服务。在安全方面，文档明确列出了对本机的所有改动，如 `~/.tmux.conf`、活动监控 hook 与默认权限：跳过确认的 YOLO 模式默认关闭，而 `kernel` 中的核心 agent 相比普通项目团队拥有更广泛的运行权限。

## [Two-Way Doors: Don’t Code Yourself into a Corner](https://testing.googleblog.com/2026/10/two-way-doors-dont-code-yourself-into.html)

这篇发表于 Google Testing Blog 的文章（改编自 Nimit Khandelwal 与 Chris Kennelly 编写的内部专栏 Tech on the Toilet）介绍了“单向门与双向门”思维模型，帮助软件团队在保持高速决策的同时避免积累技术债。单向门指罕见、影响深远且极难逆转的决策（如选择数据库），而双向门指风险低、易于回退的选择（如局部变量命名）。在大型项目中，只要周围代码逐渐依赖某个假设，哪怕看似微小的选择也可能迅速固化为单向门。

为避免陷入过度分析导致的停滞，作者提出了四种从一开始就构建可逆性的设计模式：使用特性开关（feature flags）将代码部署与功能发布解耦，出错时可迅速回滚；在接口尚未稳定时限制 API 暴露范围，以便安全重构；将内存中的临时数据结构或 RPC 报文格式与磁盘上的持久化存储格式分离；以及与主流程并行运行灰度暗发布（dark launches），丢弃新流程输出但记录监控指标，从而在真实生产规模下无风险地验证性能与正确性。

## [How much does it cost to use open source software?](https://opensource.googleblog.com/2026/10/how-much-does-it-cost-to-use-open-source-software.html)

如今超过 90% 的代码库都包含开源软件，许多团队因“免费”而选用它，但社区常将其比作“像领养小狗一样免费”：采用开源项目的组织仍需投入可观的工程精力，才能让依赖包保持健康与最新。Google Open Source 团队的实证研究分析了在 Google 内部维护数千个开源软件包所需的工程师工时，重点探讨两个问题：一名工程师更新一个软件包通常需要多久，以及哪些复杂度指标最能准确预测这项工作量。

结果表明，大多数更新可在四小时以内完成，但长尾情况可能拖延数天甚至数月。最有效的复杂度预测指标是本地补丁与定制化程度、依赖包数量以及上游贡献者人数——远比包的年龄或内部使用团队数量更准确。2024 年针对 346 名 Google 员工的调查显示，导致更新耗时过长的主要原因包括 Google 专属定制（49%）、上游破坏性变更（37%）、Google 内部破坏性变更（31%）以及包本身的复杂度（29%）。研究团队也坦诚指出了局限性，包括按业务优先级抽样、数据高度偏向 Go 语言、未衡量生成式 AI 工具的影响，以及仅覆盖处于活跃状态的项目。

## [Cutting our inference bill by 68% by being obsessive about optimization](https://blog.cloudflare.com/obsessive-inference-optimization)

Cloudflare 分享了将内部 AI 代码审查系统的推理成本削减 68% 的实践历程，将单次审查的平均费用从 2.43 美元降至 0.77 美元，中位耗时从 4 分 09 秒缩短至 1 分 32 秒。此前在 4 月至 8 月间，单次费用曾翻倍（从 1.19 美元升至 2.46 美元），主要原因是全面切换至 Anthropic 模型，且单次审查的 token 消耗量增长超过三倍（从 91 万增至 299 万）；尽管缓存命中率高达 97%，但缓存写入与读取仍分别占总支出的 43% 和 34%。

约 40% 的节省（0.65 美元）来自代码优化：拆分 OpenCode 中的 system prompt，让公共工具定义与指令（1.1 万至 2.1 万 token）在仓库专属信息之前拥有独立缓存断点，从而将首次请求的缓存读取率从 14%–26% 提升至 91%–99.5%。团队还将内部规范索引直接嵌入 Codex 的 prompt，移除了子审查员常误调用的禁用工具，在首轮并行读取文件，在二次审查时跳过无关审查员，在发布评论后提前结束，自动取消已中止的 GitLab 任务，并让代码质量、安全与性能三个审查员共享同一缓存前缀。更大比例的节省（1.06 美元）来自模型与思考力度的组合实验（如切换至 Opus 5.5 与 Sonnet 5.5）。评估结果显示，作者实际采纳修改的严重问题比例从 34% 升至 59%，重要发现数量保持稳定（0.30 对比 0.28），严重级别被夸大的情况减少了 70%。

## [Releasing Python 3.15.0](https://hugovk.dev/blog/2026/releasing-python-3-15-0/)

Hugo van Kemenade 整理了自己实时记录的 Python 3.15.0 正式版发布日志，真实呈现了发布一个 CPython 大版本背后的各种幕后波折。在原定发布日（2026 年 10 月 1 日），`docs.python.org` 与 `buildbot.python.org` 因不兼容的 `pyOpenSSL` 升级引发证书故障，双双返回 503 错误。基础设施恢复后，Tier-1 buildbot 上又出现一个不稳定测试导致构建变红，紧接着还冒出三个与延迟导入（lazy imports）相关的发布阻塞漏洞。发布经理因此决定将正式版顺延一周，先推出计划外的 `3.15.0rc3` 候选版以充分测试。

到了第二次发布日（2026 年 10 月 9 日），尽管所有 buildbot 全绿且无阻塞问题，作者仍遵循依赖包七天冷静期原则，继续使用 Python 3.14 而非 3.15 rc3 运行发布脚本。刚按下启动键，变更日志工具 `blurb` 就因 rc3 之后没有新增 NEWS 片段而报错，迫使作者紧急提交修复 PR `python/blurb#92`，通过 Trusted Publishing 发布新版至 PyPI，并同步更新 CPython 与 `release-tools` 的锁文件。历经数小时在 GitHub Actions（源码、文档、iOS、Android）、macOS 与 Azure Pipelines（Windows，含团队人工审批签名）上构建安装包，并完成 SBOM 生成与 Sigstore 签名后，Python 3.15.0 正式亮相，带来 lazy imports、`frozendict`、`sentinel`、Tachyon 性能分析器、默认 UTF-8 编码、自由线程（free-threading）稳定 ABI 以及更快的 JIT 编译器。

## [Browser Cookies: What Are They, How Are They Used, and How Can They Be Stolen?](https://dev.to/marius_trelea_44abd6fb263/browser-cookies-what-are-they-how-are-they-used-and-how-can-they-be-stolen-449o)

Marius Trelea 撰写了一份详尽的技术指南，系统剖析浏览器 cookie 的本质、其在会话认证中的作用，以及两种常见窃取途径：浏览器端劫持（通过 XSS 读取 `document.cookie`）和直接从本地文件系统提取。不同后端技术栈使用各自的会话 cookie 名称（如 Express 的 `connect.sid`、PHP 的 `PHPSESSID`、Java 的 `JSESSIONID`，以及 Facebook 自定义的 `c_user`/`xs` 组合）。`HttpOnly`、`Secure` 与 `SameSite` 等安全标志只能拦截浏览器端 JavaScript，无法阻止本地进程直接读取磁盘上保存 cookie 的 SQLite 数据库。

作者在 Arch Linux 上以 Chromium 为例完整演示了提取链路：定位 `Cookies` 数据库、复制到临时文件以避开浏览器锁定、查询 `encrypted_value` 字段、通过 DBus Secret Service 从系统密钥环获取“Safe Storage”密钥（`v10` 记录则使用旧版默认密码 `peanuts`）、以 `"saltysalt"` 为盐通过 PBKDF2-HMAC-SHA1 派生 AES-128-CBC 密钥、解密并去除新版数据结构开头的 32 字节 `SHA256(host_key)` 哈希。作者还将整个流程封装为纯 Go 开源工具（`go-cookie-dump-linux`），支持 Chrome、Chromium、Brave 与 Firefox（同时指出 Firefox 以明文存储 cookie 值）。文末指出 RedLine、Raccoon、Stealc 等信息窃取木马正是自动化复用了“查找 → 解密 → 序列化 → 外传”这条链路来绕过多因素认证，并建议构建纵深防御：全盘加密、锁屏同步锁定密钥环、使用 `auditd`/Sysmon 监控文件读取、过滤出站流量以及缩短服务端会话有效期。

## [Creating Apps in SailfishOS using Golang: Daemons and stuff](https://chrastecky.dev/programming/creating-apps-in-sailfish-os-using-golang-daemons-and-stuff)

Dominik Chrástecký 详细介绍了如何使用 Go 为 SailfishOS 应用构建后台逻辑，其中用户界面仍采用标准 Qt/QML 编写，并通过 D-Bus 或 Unix 域套接字与守护进程（daemon）通信。文章从处理优雅退出信号（`SIGINT`、`SIGTERM`、`SIGQUIT`）的最小守护进程起步，结合 `signal.NotifyContext` 与 `slog` 日志，随后借助 `godbus` 库将其扩展为 SailfishOS 上的网络状态监控服务，连接 System Bus 监听 `net.connman` 的 `PropertyChanged` 信号，并使用 `sync.RWMutex` 保护共享状态变量。

为了让界面能够向守护进程查询状态，文章分别实现并对比了两种进程间通信方式。使用 D-Bus 时，Go 可直接在 Session Bus 上导出 `GetCurrentStatus` 方法，QML 通过 `Nemo.DBus` 直接调用而无需编写 C++，但 Sailjail 默认禁止任意 D-Bus 调用，且官方 Jolla Store 不接受自定义守护进程。使用 Unix 套接字时，开发者需要自行设计按行分隔的 JSON 协议、清理残留套接字文件、通过 `sync.WaitGroup` 管理并发连接，并用 C++ 基于 `QLocalSocket` 编写桥接层供 QML 调用。文章最后完整演示了禁用 CGO（`CGO_ENABLED=0`）为 `arm64` 和 `arm` 交叉编译 Go 程序、打包 RPM 并附带自动启动的用户级 `systemd` 服务，以及在 `/etc/sailjail/permissions` 中声明 `.permission` 文件，使应用在保持 Sailjail 沙箱隔离的同时依然可以通过 D-Bus 通信。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 30 日创建* --

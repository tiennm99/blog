---
title: "Newsletter #167"
date: 2026-12-28
tags: ["AI-Assisted", "AI Agents", "Performance", "Security", "Java", "Rust", "Distributed Systems"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #167。*

## [hindsightai/hindsight: Hindsight: Agent Memory That Learns](https://github.com/vectorize-io/hindsight)

Hindsight（由 Vectorize 开发，现更名为 Hindsight AI，采用 MIT 许可）是一个开源的 AI Agent 记忆系统，目标是让智能体随着时间持续学习，而不仅仅是回忆对话历史。该项目克服了传统 RAG 与知识图谱的局限，在 LongMemEval 基准测试中名列前茅，其结果已由弗吉尼亚理工大学 Sanghani 中心和《华盛顿邮报》独立复现。Hindsight 通过四层结构模拟人类记忆：世界事实、智能体经历、带证据引用的整合观察（随新数据逐步精炼而非直接覆盖），以及将预设答案存入数据库的心智模型（直接读取，无需调用 LLM），并配套可自动更新的 Markdown 文档 Pages。

系统在被称为 bank 的隔离记忆库中围绕三项核心操作运转：`retain` 利用 LLM 提取实体、关系与时间戳；`recall` 并行执行四种检索策略（向量语义、BM25、实体/时间/因果图谱以及时间过滤），通过倒数排名融合合并结果并由交叉编码器重排；`reflect` 则结合怀疑度、字面性或同理心等性格特征进行深度分析。为降低 LLM 调用成本，项目额外提供三个轻量专用模型（`hs-decide-1-flash` 0.8B、`hs-rerank-1` 114M、`hs-embed-1` 112M）。Hindsight 支持 25 家以上 LLM 提供商和 60 多种集成（含内置 MCP 服务器），可运行于 PostgreSQL + pgvector 或 Oracle AI Database 23ai，默认保留多语言输入，并内置可扫描 45 种密钥与敏感数据模式的 Memory Defense。

## [dream-num/univer: Build your own AI office with Univer Office SDK. Bring editing, calculation, collaboration, and file processing into your product for people and AI agents. Built on an extensible open-source core.](https://github.com/dream-num/univer)

Univer Office SDK 是一套工具包，可将文档编辑、公式计算、协作与文件处理能力嵌入应用，同时服务人类用户与 AI Agent。该生态覆盖电子表格、文档、演示文稿、关系表、画布和 PDF，分为三部分：作为核心基础的 Web SDK、提供实时协作（基于操作转换 OT）、版本历史与 OOXML 导入导出（XLSX、DOCX、PPTX）的 Server SDK，以及为智能体提供视觉检查与 Worktree 草稿审阅流程的 AI SDK。该开源仓库以 Apache-2.0 许可发布 Web SDK 核心，支持 Sheets 电子表格编辑与计算（公式、筛选、排序、数据校验、条件格式、批注）、Docs 文档编辑器以及 Node.js 上的 Headless 无头模式。

在架构上，Univer 将业务逻辑插件与界面插件清晰分离——例如 `sheets-filter` 管理筛选规则，而 `sheets-filter-ui` 负责界面面板与快捷键——并通过 `DependentOn` 声明和实例级依赖注入连接。其命令系统分为编排业务的 Command、修改快照数据的 Mutation 和处理临时状态的 Operation，使多项功能能够协同编辑并通过 `IUndoRedoService` 实现统一的撤销与重做。应用与 AI Agent 可通过 Facade API（`FWorkbook`、`FWorksheet`、`FRange`）、强类型事件（`univerAPI.Event`）和 JSON 快照（`workbook.save()`）进行交互，便于集成到现有的存储与权限体系中。

## [How I manage my agents](https://arslan.io/2026/09/11/how-i-manage-my-agents/)

Fatih Arslan 分享了自己管理多智能体团队的工作流：将每项工作计划以 Markdown 文件形式存放在独立的 Git 仓库中，既方便协作共享，又天然拥有变更历史。目录结构包含 `drafts/`、`next/`、`open/`、`done/`、`discarded/` 以及充当索引的 `README.md`，由一组技能串联运作：`/plan-init` 初始化目录；`/plan-add` 将想法或告警连同上下文快速记入 `drafts/`；`/plan-write` 调用强推理模型开展调研、敲定改动与验证命令后移至 `next/`；`/plan-dispatch` 将计划移入 `open/`，交由 Cloud Agent 执行并提交 Pull Request；`/plan-sync` 核对已合并的 PR 后归档至 `done/` 或 `discarded/`；`/plan-status` 则用于汇总进度。

加入 Cursor 后，作者借助 Projects 功能中的长周期协调智能体（coordinator）升级了这套流程。coordinator 不直接编写代码，而是调度运行在云端、本地机器或 Linux EC2 服务器上的智能体；它拥有专属的 `Project Context`（`notes.md`、`docs/`、`internal/`），读取全局 `User Context`（`preferences.md`、`skills/`），并通过订阅机制监听 PR、Slack 频道或每 6 小时的定时任务，在 CI 完成或收到评审意见时自动响应。`notes.md` 的每次更新都会提交到 Git，即使 coordinator 卡死（例如在约 460 条消息后陷入报错循环），也能在一轮对话内完成替换。各 coordinator 通过 Hub 借助 `docs/coordinator/inbox/` 中的收件箱文件间接通信，而 `/plan-retro` 会复盘已完成计划与记录以提出技能修改建议，形成持续改进的反馈闭环。

## [Your error budgets don’t know AI exists](https://leaddev.com/ai/your-error-budgets-dont-know-ai-exists)

Paul LaPosta 发表在 LeadDev 的文章指出，当组织在软件开发中深度引入 AI 时，会潜藏一个不易察觉的风险：即便工程师已不再真正理解所维护的系统，传统的可靠性监控面板依然可能一片绿灯。在典型场景中，一次关键变更引发故障后迅速回滚，并未突破服务等级目标（99.9% SLO，对应 0.1% 错误预算，每月约 43 分钟）。然而在事后复盘时，团队只能拿出审批记录和测试通过证明，却无法解释变更究竟为何导致故障。

作者认为，错误预算衡量的是服务中断代价，而非团队的理解程度。在 AI 出现之前，亲手编写代码、评审争论与排查故障迫使工程师建立起对系统的心智模型。AI 大幅降低了生成代码、测试与文档的成本，却没有降低理解它们的成本，导致交付提速的同时，每次变更所对应的认知深度不断变薄。警讯往往在重大故障前就已显现：合并请求反复重新打开、回滚演变为持久争论，或技术决策频繁上交管理层。与其机械地设立“理解度评分”，管理者不如在核心工程师缺席的情况下与运维团队交流，检验他们是否无需翻查 prompt 历史就能解释近期变更，并授权团队在认知不足时主动推迟发布，避免等到生产环境烧光错误预算才发现问题。

## [The Performance Cost of RwLock in Our Read-Heavy Workload](https://pranitha.dev/posts/rwlock-vs-lockfree/)

本文剖析了一个真实的 Rust 工程案例，探讨在读密集型服务中如何在读写锁（`RwLock`）与无锁（lock-free）结构间做权衡。其数据模型包含哈希表 `Store` 和存有 16,384 个 `Data` 引用的 `Block`，其中 `Metrics` 字段持续更新。在搭载 Apple Silicon 的 MacBook Air 基准测试中，50 个并发 Tokio 任务不断遍历整个 `Block`，同时单个写入线程以每秒 500 次的频率更新数据。最初使用 `parking_lot::RwLock` 包裹每个 `Metrics` 字段，仅达到每秒 15.93k 次读取，p50 延迟为 441.42 µs，p99 为 1.81 ms。

改用 `crossbeam_epoch::Atomic` 原子指针配合基于纪元的延迟内存回收（`defer_destroy`）后，读取吞吐量飙升至每秒 229.07k 次，p50 延迟降至 22.44 µs，p99 降至 241.97 µs。值得注意的是，即使完全关闭写入线程，`RwLock` 的表现也几乎没有变化（每秒 16.01k 次读取）。瓶颈并不在读写竞争，而在于 `parking_lot` 每次遍历都要执行 16,384 次原子比较交换与原子减法来增减活跃读者计数——相当于每秒约 5.24 亿次原子操作。相比之下，Crossbeam 对整个 `Block` 只需调用一次 `pin()`，再对每个元素加载原子指针即可。作者还解释了未选用 `ArcSwap`（仍存在逐项开销）和 `left-right`（需在内存中复制约 4 GB 生产数据集）的原因，并指出对于每秒仅 1–2 次的 `Block` 插入操作，直接用单个 `RwLock` 包裹整个 `Vec` 依然可达每秒 204.40k 次读取。

## [More, Better, Faster: How we automate Metabase releases](https://www.metabase.com/blog/how-we-automate-metabase-releases)

Ryan Laurie 讲述了 Metabase 团队如何将 2022 年繁琐的手工发布清单，逐步演进为每日全自动持续交付系统的历程。最初，值班发布负责人必须按冗长清单操作：在本地机器编译二进制文件、手工点击验证，再运行脚本打包容器并上传至 Docker Hub 与官网。由于流程耗时且极易出错——甚至曾因开发者走得离 Wi-Fi 路由器太远导致上传失败——Metabase 当时每两周才发布一次小版本，每 3 至 4 个月才发布一次大版本。

团队首先将零散的 Bash 和 Clojure 脚本重写为带测试的 TypeScript 函数并迁移至 GitHub Actions，拆分为 Build、Test 和 Publish 三个工作流。意识到编译与测试密不可分后，他们合并了前两步，并进一步消除了约 30 分钟的重复构建：直接复用已通过全套自动化测试的最新二进制产物打上版本标签。这一改进大幅缩短了发布耗时、提升了信心，使多个大版本分支得以实现每周发布。自 2024 年 8 月起，团队转为每个工作日发布补丁版本，最终通过每日下午的定时任务为最近两个大版本全自动发版（同时配合每周一次的小版本定时发布）。针对 Metabase Cloud 或自托管用户的紧急需求，团队还打造了一个 Windows 95 风格的内部发布界面，只需三次点击即可完成发版。

## [Faster Post-Quantum Cryptography with JDK Intrinsics](https://inside.java/2026/09/30/faster-post-quantum-cryptography-with-jdk-intrinsics/)

Mark Powers 介绍了 JDK 如何借助 HotSpot 虚拟机的内置函数（intrinsic）机制，加速后量子密码算法——包括 ML-KEM（FIPS 203、JEP 496）、ML-DSA（FIPS 204、JEP 497）以及基于哈希的签名方案 HSS/LMS（RFC 8554）。这些算法依然保留纯 Java 实现以确保可移植性并作为可靠回退，而对于标注了 `@IntrinsicCandidate` 的高耗时高频方法，HotSpot 会将其替换为针对特定 CPU 架构优化的机器码，以充分利用向量指令、SHA-256 与 SHA-3 硬件加速以及高效的模运算。

在 ML-KEM 中，密钥生成、封装与解封的热点路径均围绕 256 系数多项式的规整运算展开：包含大量独立蝶形运算的正向与逆向数论变换（NTT）、NTT 域内的多项式乘加、Barrett 约简以及位打包与解包。正是这种高度一致的循环结构，使现代 CPU 能够充分发挥并行指令优势。ML-DSA 同样属于格密码体系并共享类似的多项式运算，但由于模数不同（ML-KEM 为 3329，ML-DSA 为 8380417）、系数表示方式不同，且包含 `implDilithiumDecomposePoly` 等特有操作，仍需独立的 intrinsic 实现。对于 HSS/LMS，验证耗时主要集中在 SHA-256 哈希上，因此 SHA-256 intrinsic 直接带来显著收益。JDK 28 在 Linux ARM64 Ampere Altra 与 Linux x64 Ice Lake-SP 服务器上的基准测试显示，吞吐量较纯 Java 实现大幅跃升——其中 218% 的提速意味着速度达到原来的 3.18 倍。

## [A fully programmable secure web gateway](https://blog.cloudflare.com/programmable-gateway-dlp/)

Cloudflare 宣布将边缘计算平台 Cloudflare Workers 深度集成至 Cloudflare Gateway 与数据防泄漏（DLP）系统，使安全团队能够直接在策略评估路径中运行自定义代码，而不再局限于“允许”或“拦截”等固定动作。由于 Gateway 与 Workers 运行在全球 330 多个数据中心的同一批服务器上，调用 Worker 属于本地函数调用，不产生额外网络跳转，从而消除了自建 NGINX 代理集群与受制于厂商功能边界之间的两难权衡。

此次集成面向所有 Zero Trust 套餐开放两个扩展入口。其一是 *Forward* 动作（现已公测），将匹配规则的 HTTP 流量转发至充当内联中间件的 Worker，用于修改请求与响应头或正文，或异步向 Slack、PagerDuty 发送实时告警以及将文件存入 R2。其二是 *Custom Functions*（预计年底前推出），在评估 HTTP 与四层网络规则时调用 Worker 返回带类型的值（字符串、数字、布尔值）作为条件选择器——例如解析 JWT 获取用户角色或计算内部风险评分，并强制要求提供出错时的默认回退值。借此，企业可轻松构建访问理由确认页（用 KV 存会话、用 D1 或经由 Hyperdrive 写入内部数据库留存审计日志）或动态注入 HTTP 请求头。与此同时，DLP 也同步推出基于 Worker 的自定义校验功能：当匹配到 GitHub 令牌等模式时，Worker 可先调用 API 验证密钥是否依然有效再决定是否拦截，在减少误报的同时避免敏感数据外泄。

## [Apple’s 'Minions' tech turns idle Macs into an AI data center](https://www.computerworld.com/article/4235901/apples-minions-tech-turns-idle-macs-into-an-ai-data-center.html)

Computerworld 的这篇文章介绍了苹果机器学习团队在新论文中披露的内部分布式技术“Minions”，该技术可将企业内闲置的 Apple Silicon Mac 电脑的 GPU 汇聚成“虚拟 GPU 云”，用于执行大规模 AI 推理任务。当集中式 GPU 集群资源紧张时，该方案能以零硬件成本释放现有设备的算力，同时将敏感数据完全保留在企业内网之中。

Minions 架构由三个组件构成：Minion Server 负责拆分任务并送入队列；Executor 将任务调度至空闲的 Mac；Watchdog 持续监控运行状态，一旦发现某台设备关机或进入休眠，便自动将子任务重新放回队列以确保任务顺利完成。系统目前支持两类 GPU 推理负载——基于 Hugging Face 开源模型的向量嵌入生成，以及通过本地运行的 Ollama 完成 LLM 文本生成（无需调用外部 API）——未来还计划扩展至分布式模型训练。在苹果内部，Minions 将推理任务的排队时间从超过 10 小时缩短至几分钟。各团队还能通过 Slack 临时动员设备支持短期项目，并借助独立的 PostgreSQL 数据库与隔离的 Executor 资源池保障机密性，不过苹果目前尚未公布对外发布该技术的计划。

## [TinyLittleOffice, where the link is the document](https://www.theregister.com/software/2026/10/15/tinylittleoffice-where-the-link-is-the-document/5303328)

The Register 的文章介绍了极简办公套件 TinyLittleOffice，包含基础文字处理、演示文稿、电子表格、日历和绘图工具，其独特之处在于：整份文档的数据直接编码嵌入在 URL 链接本身中，而非存储在服务器上或作为附件发送。该项目由 Aboard.com 联合创始人 Paul Ford 与 Rich Ziade 打造，是对六年前浏览器表格创意 TinySheet 的复兴与扩展。用户仍可将文档导出为多种格式或使用内置的（带有效期的）短链接工具，服务器端源码也已在 GitHub 开源，以缓解链接长期失效的担忧。

Paul Ford 坦言这种设计存在明显取舍：粘贴到聊天窗口的链接可能很长，无法上传图片或视频，也不支持类似 Google Docs 的实时协作。但这恰恰是轻量、即用即弃的“一次性软件”的初衷——方便快速创建一份文档发到聊天软件，或转成二维码贴纸贴在现实生活中，以此回应如今平台日趋臃肿、追踪用户并将内容喂给 LLM 的现状。Ford 承诺至少维持该域名运行五年，并在必要时乐意将项目移交给社区志愿者维护。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 30 日创建* --

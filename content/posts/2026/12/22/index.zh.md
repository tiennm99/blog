---
title: "Newsletter #161"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "JavaScript", "Git", "Security", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #161。*

## [Zig 0.17.0 Release Notes](https://ziglang.org/download/0.17.0/release-notes.html)

Zig 0.17.0 历经五个月开发，汇集了 206 位贡献者的 925 次提交，并关闭了 329 个错误报告。最大亮点是构建系统的全面重构：配置进程与执行进程被拆分为两个独立的可执行文件，由于执行部分在安装 Zig 后只需编译一次，`zig build` 的运行速度得以缩短。缓存系统转为二进制格式，文件体积减少约 25%，缓存命中速度提升 5% 至 10%，同时引入了配置缓存污染的概念以及通过 `--listen=-` 标志启用的全新 Build Server Protocol，以服务 IDE 和 ZLS 等外部工具。

在编译器与链接器层面，新的 ELF 链接器获得大幅升级，使大多数面向 `x86_64-linux` 的项目在使用 `-fincremental --watch` 时能够稳定启用增量编译。WebAssembly 后端在行为测试中相对 LLVM 达到 100% 通过率，随附工具链升级至 LLVM 22.1.8、glibc 2.44、Linux 7.2 头文件和 macOS 27.0 头文件。在语言层面，Zig 进一步迈向 1.0 稳定版：形式化文法与解析器完全一致，`@bitCast` 语义调整为与字节序无关，`@cImport` 被移除，C 代码翻译工具迁移至独立外部包。

## [Gitea 28.0.0 is released](https://blog.gitea.com/release-of-28.0.0/)

Gitea 正式发布 28.0.0 版本，去掉了沿用的 `1.` 前缀而非命名为 1.28.0。这是一次极为重要的安全更新，修复了多个 CVE 漏洞，包括不区分大小写的 SSH 公钥查询导致账号冒充、容器镜像仓库存储型 XSS、外部 fork 工作流绕过审批门禁以及多起通过 DNS 触发的 SSRF 漏洞。为阻止对内网的未授权连接，所有 Git 网络操作现均经由内部代理执行更严格的出站策略。该版本还要求 Git 2.25.0 及以上，默认关闭自助注册，并在 400 天后自动清理 Actions 运行历史。

在新功能方面，管理员获得了支持筛选与 JSONL 导出的审计日志、用于复现权限问题的用户模拟功能、面向自动化的专用机器人账号以及共享 Redis 配置。实时通知从单向事件流迁移至 `/-/ws` 的 WebSocket。在开发协作方面，Gitea 28.0.0 新增仓库级 HTTPS 部署令牌、差异视图中的文件搜索与扩展名过滤、基于 `CODEOWNERS` 的分支保护强制审批规则、Actions 构建队列视图，以及直接在浏览器中预览构建产物的功能。

## [Friendship ended with Deno, now Node is my best friend.](https://dbushell.com/2026/10/03/deno-to-node/)

作者 David Bushell 分享了多年使用 Deno 后回归 Node.js 的经历。在为客户开发 SvelteKit 项目时，他惊讶地发现现代 Node.js 已进步巨大：完整支持最新 ECMAScript 语法，老旧 API 已被替代或现代化，开发者也无需再面对 `require()`。为搭建更安全的环境，他选用 Fast Node Manager 替代 NVM 管理版本，并以 PNPM 替代 NPM 以默认拦截安装后自动脚本。他还在 `pnpm-workspace.yaml` 中设置了至少一天的发布延迟与防降级策略，以降低新发布包携带恶意代码的风险。

Node.js 26.10.0 如今无需复杂配置即可直接运行 TypeScript 代码，但仍拒绝剥离 `node_modules` 中的类型，以不鼓励向 NPM 发布原始 TypeScript 包，因此他改用 Tsdown 进行打包。将个人静态站点生成器从 Deno 迁移到 Node.js 的工作量比预期小得多：只需将文件接口替换为 `node:fs`，把 `@std/path` 换成 `node:path`，并为 `node:http` 接入 Hono 适配器，构建速度便提升了 15%。文末作者坦言，离开 Deno 源于其母公司方向走偏，以及 ZSH 集成长期损坏、JSR 限流过于严苛和并发 HTTP 请求处理缺陷等现实困扰。

## [Ørsted builds compliance into automation, speeds firewall changes](https://www.networkworld.com/article/4229048/orsted-builds-compliance-into-automation-speeds-firewall-changes.html)

丹麦能源企业 Ørsted 构建防火墙管理自动化系统的首要目标并非加快部署速度，而是确保一致性并严格满足审计合规要求。近五年前，安全顾问 João Soares 接手该课题时，网络数据分散在多个缺少 API 的系统乃至 Excel 表格中，工程师不得不手动复制。旧流程需经 ServiceNow 流转多个团队与变更咨询委员会，常因数据错误被退回修改，耗时数天甚至数周。

Ørsted 选用开源平台 Nautobot 作为统一数据底座，看重其细粒度权限控制与自定义校验能力。工程团队在 Nautobot 中为网络区域及安全策略建模，并与安全部门合作划分出低风险流量类型。约 60% 至 70% 的请求属于低风险类别，仅需同事评审即可在约 10 分钟内自动部署，复杂变更仍须提交变更咨询委员会审批。每条防火墙规则都附带可追溯至申请人的日志，将工程师从重复维护中解放出来。Ørsted 总结的最大经验是，成功的自动化需要扎实的数据基础、跨团队共识，以及将平台当作真正产品来运营。

## [Releasing AI-generated software](https://blog.ploeh.dk/2026/10/12/releasing-ai-generated-software/)

受 Robert C. Martin 引发热议的推文启发——他不再亲自阅读 AI 智能体编写的代码，而是用严格的测试与约束将其层层包围——Mark Seemann 深入探讨了这对软件工程与法律责任的影响。他首先承认，人工阅读与评审代码从未保证软件零缺陷；即便是测试驱动开发，也常遗漏程序员未曾想到的场景。从对可证伪假设进行快速反馈的科学视角来看，完全由大语言模型驱动的软件工程流程无需做到绝对完美，只需比以人为中心的流程缺陷更少即可。

然而，缺陷更少并不等于零缺陷。界面错位或文字语言错误这类小问题可以修复并致歉，但造成数亿美元损失或危及生命的严重事故必然引发法律责任。作者援引工程师个人被判刑的“排放门”事件，并与丹麦交通管理局 2026 年 6 月批准 Tesla 自动驾驶系统作对比——前提是发生事故时驾驶员仍须承担刑事责任。自动化系统表现越好，人类越容易放松警惕。由于法律始终滞后于技术且法院无法将 AI 送进监狱，签署发布 AI 生成软件的人仍须面对法律追责。

## [When you just need to build a tiny desktop app: TinyJS](https://www.theregister.com/devops/2026/10/12/when-you-just-need-to-build-a-tiny-desktop-app-tinyjs/5302502)

在桌面应用日益臃肿且大肆占用内存的背景下，软件工程师 Tarwin Stroh-Spijer 打造了 TinyJS——一款超轻量级 JavaScript 运行时，可在 macOS、Linux 和 Windows 上构建体积仅约 6 MB 及以下的桌面应用。不同于 Electron 为每个应用打包整套 Chromium 内核、动辄重达 150 MB，TinyJS 直接调用操作系统内置的网页视图组件，包括 macOS 的 WebKit、Windows 的 WebView2 和 Linux 的 WebKitGTK。该方案接受跨平台界面上的细微差异，以换取小巧体积、快速启动和更低功耗。

TinyJS 的核心是超精简运行时 txiki.js，基础包约 5.6 MB，启动器约 1 MB。在数据通信方面，TinyJS 直接使用操作系统的进程间通信机制而无需内嵌 HTTP 服务器，从而降低安全风险。相较于同样能构建约 10 MB 小应用但需要学习 Rust 并逐个集成插件的 Tauri，TinyJS 允许完全使用 JavaScript、HTML 和 CSS 开发，无需编译或安装 Node.js，且支持 React、Vue 和 Svelte。作者还搭建了包含 25 款免费示例工具的应用架，包括 3.8 MB 的世界时钟（运行内存约 15.5 MB）、3.7 MB 的剪贴板历史工具、4.1 MB 的 SQLite 浏览器和 7.4 MB 的 Winamp 复刻版。

## [A 402 is a bill: what an x402 gate owes a client when things fail](https://dev.to/polycratia/a-402-is-a-bill-what-an-x402-gate-owes-a-client-when-things-fail-58m)

在用 Go 为 x402 协议构建 HTTP 402 支付网关（`paygate402`）时，作者指出最难的部分不在正常路径，而在于故障时保持资金语义清晰。对付费请求而言，402 状态码相当于向客户端开具的账单。如果支付验证服务失联时服务器误返回 402，自动化客户端就会误判并因服务器自身故障再次签署付款。因此，无法联系支付协调器的网络故障必须返回 502 表示服务端错误，402 仅能在交易确实经过校验并被拒绝时使用。

在业务处理侧，核心原则是绝不为未成功交付的工作收费。作者先将处理器的完整响应缓存在内存中，再执行结算：若处理器返回 404、500 或 503 等非 2xx 状态码，系统立即输出错误且不扣费；反之，只有在结算成功后才向客户端发送响应。尽管这牺牲了大文件下载的流式传输能力，却非常契合按次计费的 API。为防止结算超时引发重复扣款，防重放键在验证通过后立即记录，即便故障后客户端需要重新签名付款；同理，处理失败时也会退还免费额度。

## [Inside TypeScript 7: How the Compiler Finds Types You Never Wrote](https://dev.to/puffball1567/typescript-7-type-inference-how-the-compiler-finds-types-you-never-wrote-p3f)

本文深入剖析以 Go 编写的 TypeScript 7 编译器源码，解释类型检查器如何在未写任何类型注解的情况下推断函数返回类型。通过返回 `{ name: "Alice", age: 20 }` 的简单函数 `getUser()`，作者区分了四个核心概念：描述语法结构的抽象语法树（AST）、按作用域将名称关联至声明的符号（Symbol）、类型（Type），以及保存参数与 `resolvedReturnType` 字段的签名（Signature）。这种分层使编译器在计算返回类型前即可确定所调用的函数，并借助 `core.Arena` 高效分配签名内存。

需要返回类型时，`getReturnTypeOfSignature` 结合惰性计算与记忆化：先查缓存，若为空则查找显式注解或遍历函数体收集所有 `return` 表达式。对于属性可变的字面量对象，编译器会执行字面量拓宽，将 `"Alice"` 变为 `string`、`20` 变为 `number`，除非使用 `as const` 保留字面量类型并设为只读；多个不同返回分支则合并为联合类型。文章还借助重新赋值时的控制流分析区分了变量的声明类型与特定引用处的类型，并强调文件编辑后的变更检测属于增量构建器的职责，而非内部缓存本身。

## [When copy-paste goes wrong: Bugs in structurally isomorphic Go code](https://pvs-studio.com/en/blog/posts/go/1419/)

复制粘贴代码后忘记修改变量名是最容易逃过人工代码评审的缺陷之一，因为相邻代码块看起来几乎一模一样。本文介绍了 PVS-Studio 8.00 全新 Go 静态分析器中的诊断规则 V8033，无需耗费资源的 AI 模型即可捕获此类错误。工具采用基于简化抽象语法树的启发式算法：在函数内部按空行拆分语句或语句组，剥离变量名与具体语义、仅保留结构骨架，再将结构一致的片段归为一组并两两比对。

比对相邻同构片段时，分析器会区分共有变量与各片段独有变量。若某个共有变量在后一段中出现次数减少，却仍处于与前一段相同的相对位置，系统会在后一段中寻找合适的替换候选变量，并通过多层过滤抑制误报——PVS-Studio 表示这部分工作占规则开发精力的 95%。为验证实战效果，文章展示了在 Yao Agents、CDS、BFE、字节跳动 Hertz、Nuclei、LakeFS 和 HashiCorp Vault 等知名开源 Go 项目中新发现的七个真实缺陷，涵盖将 `option.Height` 误写为 `option.Width`、误关闭迭代器 `it` 而非 `itr`，以及健康检查报告打印错误阈值变量等案例。

## [How to Achieve Pruning When Querying by Non-Partitioned Columns in PostgreSQL](https://hakibenita.com/postgresql-partition-pruning)

通常情况下，PostgreSQL 的分区裁剪仅在查询按分区键过滤时生效，使分区键选择成为棘手的权衡。例如按 `timestamp` 按年分区的 `event` 表，按 `session_id` 查询时即便建有局部索引，数据库仍须扫描所有分区，因为截至 19 版本 PostgreSQL 仍不支持全局索引。不过作者 Haki Benita 指出，只要数据符合特定规律——表仅追加写入、`session_id` 随时间单调递增且会话持续时间较短——`session_id` 便与 `timestamp` 高度相关，从而在各分区形成相对独立的取值区间。

由于查询优化器不能盲信可能存在偏差的统计信息，向 PostgreSQL 提供可靠保证的方法是在每个分区上添加 `CHECK` 约束，并配合分区表默认开启的 `constraint_exclusion` 机制。为 2025 和 2026 分区声明合法的 `session_id` 区间后，即便查询未提及 `timestamp`，PostgreSQL 也能立刻跳过无关分区。针对现实中异常值破坏单一区间的情况（例如 2025 年底的旧会话在 2026 年初又产生事件），作者借鉴 BRIN 索引的 `multi-minmax` 思路，将 `CHECK` 约束拆分为以 `OR` 连接的多个小区间，并提供了求解连续区间的 SQL 查询以自动生成约束语句。

### Bonus

**视频：**
[How Go Maps Work Internally: Swiss Tables](https://www.youtube.com/watch?v=TdtNViWk45I)
> 视频直观讲解了 Go 1.24 起 map 转向 Swiss Tables 算法后的内部布局，包括目录、表、槽位分组、结合 SIMD 指令的控制字节以及三角探测法。作者还对比了旧版溢出桶设计的性能，并预告了 Go 1.27 的 `mapsplitgroup` 改进。

[Escape Analysis in Go: Stack or Heap?](https://www.youtube.com/watch?v=BanG_wLnSfE)
> 视频介绍了逃逸分析如何帮助 Go 编译器决定将变量分配在 goroutine 栈上还是堆上，以及如何通过 `-gcflags=-m` 查看分析结果。内容涵盖安全规则、接口、`fmt.Println`、未知大小的动态切片等常见限制，以及 Go 1.27 的新优化。

[Panel with the Go Team | GopherCon EU 2026](https://www.youtube.com/watch?v=IUpMUXmF1ug)
> 柏林 GopherCon Europe 2026 现场问答圆桌，由 Bill Kennedy 主持，Google Go 团队的 Jonathan Amsterdam 与 Go 安全团队负责人 Roland Shoemaker 共同参与。嘉宾们围绕标准库、开发工具链、安全实践及 Go 的未来方向解答社区提问。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

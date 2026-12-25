---
title: "Newsletter #162"
date: 2026-12-23
tags: ["AI-Assisted", "Go", "Performance", "AI Agents", "System Design", "Networking", "Code Review"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #162。*

## [`<input type="password" maxlength="20">` prevents me from logging into Vanguard](https://tanin.nanakorn.com/input-type-password-maxlength-20-is-considered-harmful-and-why-i-couldnt-login-into-vanguard/)

作者分享了自己整整一年无法在网页端登录 Vanguard 账号的经历：尽管重置了约 3 次密码依然失败，只能通过手机应用扫描二维码登录。追查后的根本原因，竟然是密码重置表单中 `<input type="password">` 元素上的 `maxlength="20"` 属性。

由于作者使用 1Password 生成超过 20 个字符的 4 词密码（例如 26 个字符），在将其粘贴到新密码和确认密码两个输入框时，Chrome 浏览器静默截断了超出部分，在用户毫无察觉的情况下只保存了前 20 个字符。然而登录页面的密码框并没有设置 `maxlength="20"`，完整接收了全部 26 个字符，导致系统反复提示密码错误。作者借此建议不要给密码输入框添加 `maxlength` 属性，而应通过 JavaScript 或后端校验长度，以便准确处理用户提交的原始字符串并给出明确提示，而不是静默截断。

## [gRPC vs REST Is the Wrong Question](https://buf.build/blog/grpc-vs-rest-is-the-wrong-question)

关于 gRPC 与 REST（HTTP/JSON）的常见争论通常以二分法收尾：对外或浏览器 API 用 REST，微服务之间用 gRPC。来自 Buf 的 Kevin McDonald 认为这是一种伪命题，因为 Connect 协议允许在同一个服务上兼得两者优势。标准 gRPC 依赖 HTTP/2 的 trailers 等浏览器未向 JavaScript 暴露的特性；官方 `grpc/grpc-web` 项目已停止开发新功能并建议转向 gRPC-Gateway。然而部署 gRPC-Gateway 或 Envoy 又会迫使团队维护额外的代理层，并手写 `google.api.http` 注解来映射路径。

单个 Connect 服务器无需代理即可在同一端口同时支持 gRPC、gRPC-Web 和 Connect 协议。对于一元调用（unary），开发者可直接用 `curl` 发送普通 JSON `POST` 请求并获得标准 HTTP 状态码（例如 `NotFound` 返回 `404`，而不是 HTTP `200` 加 trailer 中的 `grpc-status`）；声明 `idempotency_level = NO_SIDE_EFFECTS` 后还能使用 `GET` 请求，充分利用浏览器和 CDN 的 `Cache-Control` 缓存。同时，Connect 完整保留了 Protobuf 的 Schema 驱动流程：通过 Protobuf-ES 生成带 TypeScript 类型检查的客户端代码，只需开启 `useBinaryFormat: true` 即可切换二进制格式，支持基于 async iterable 的服务端流（受限于浏览器 `fetch`，客户端流和双向流仍限于服务端），并用 `buf breaking` 为所有客户端提前捕获破坏性变更。

## [LZ in OpenZL](https://openzl.org/blog/2026-09-29-lz-in-openzl/)

自 v0.2.0 起，压缩库 OpenZL 内置了原生 LZ 引擎，解压速度大幅领先 Zstandard 和 LZ4。在 OpenZL v0.3.0（AMD Turin 机器上使用 `clang-21.1.0` 编译）的测试中，该引擎在 1–7 级压缩范围内的解压速度超过 Zstandard 的 2 倍，关闭后端熵压缩时比 LZ4 快最高 50%。尽管因尚未支持 repeat offsets 导致高压缩级别下的压缩率略低于 Zstandard，OpenZL 仍凭借两大优势脱颖而出：不受向后兼容束缚的新线格式（wire format），以及可按数据特征替换后端熵压缩器的模块化图架构。内置训练器（`zli train --profile lz --pareto-frontier`）可自动构建 Pareto 前沿；例如针对 `zstd.log`，训练器自动对 offset 数组应用 FieldLZ 编解码器，实现了超过 40 倍的压缩率。

文章重点介绍了两项核心优化。其一是无需熵编码器的 offset 编码方案：不同于 Zstandard 按 2 的幂拆分后再用 FSE 压缩，OpenZL 利用 V-optimal 直方图将 offset 动态划分为 16 或 32 个桶，打包 4 或 5 位桶编号及桶内位置，使 offset 解码速度提升 2 至 3.5 倍。其二是 Marcin Żukowski 提出的 PivCo Huffman——一种利用 SIMD 的新布局，在内部节点存储位图并自底向上还原数据。自 v0.3.0 默认启用后，PivCo Huffman 比旧实现快 2–3 倍，直接攻克了此前占据 LZ 解压 50% 以上 CPU 时间的瓶颈。

## [Redesigning source control at Anthropic](https://www.anthropic.com/engineering/redesigning-source-control)

当 Claude 以远超人类的速度编写代码时，传统的研发基础设施成了 Anthropic 最大的瓶颈。其 monorepo 的日均合并变更量在四个月内增长逾 10 倍，从 2026 年 5 月的约 2,500 次飙升至 9 月的超过 30,000 次。主分支历史接近 100 GB，压缩后的工作副本超过 25 GB，CI 每天执行约 2,500 万次代码检出（按常规 Git 拉取相当于每天超 600 PB 流量），令数百台内部 Git 镜像服务器不堪重负。一个 7 人工程团队在 5 个月内打造了自研版本控制系统 Scion 与代码评审工具 Antique，并将整个 monorepo 彻底迁离 Git。

受 Google Piper 与 Meta Sapling/Mononoke 启发，Scion 基于客户端始终在线的假设采用非对称架构：服务端负责历史查询、提交、合并并提供 API，客户端按需拉取稀疏或虚拟化工作副本。存储单元是预写日志中的 changeset，无需 packfile 或全局锁，并结合存储在 Spanner 中的递归派生数据。分层缓存架构（`scion-daemon`、`scion-cache`、`scion-server`）命中率超过 99%，相比原有 Git 镜像集群将 CPU 与内存开销缩小 200 倍，CI 检出耗时从数分钟降至数秒，并为 CI 节省 25% CPU 算力。团队还借助 Claude Mythos Preview 重写数据导入管线，内存降低 20 倍、速度提升 4 倍，并部署“superfan”智能体持续监控遥测数据。

## [Intel optimizes IPv6 networking into nothingness, say users](https://www.theregister.com/networks/2026/10/13/intel-optimizes-ipv6-networking-into-nothingness-say-users/5302622)

The Register 报道了一起由 Intel Connectivity Performance Suite（ICPS）引发的棘手网络故障——该无线连接优化软件常被 OEM 厂商预装在 Windows 笔记本中。一位 Samsung Galaxy Book 用户发现 OneDrive 和 OneNote 即使显示已同步，笔记本内容却呈空白，访问多个网站也频繁出现随机连接重置，而 IPv4 与手机端完全正常。排查表明 ICPS 破坏了 IPv6 数据包；卸载 Samsung 定制版 ICPS（`40.25.926.0`）并安装通用版（`50.26.623.243`）后问题彻底消失。

Intel 官方社区论坛也出现了同类反馈：一位配备 Intel BE201 无线网卡、运行 ICPS `40.25.725.165` 的 ASUS 用户在 Chrome、Edge 和 `curl.exe` 中发现约 40–60% 发往 AWS CloudFront 的 IPv6 HTTPS 连接被重置，而 IPv4 始终稳定。Intel 技术支持确认无线驱动与 ICPS 可独立安装，但截至 7 月仍无公开故障公告。更令人担忧的是，Microsoft Update Catalog 仍在分发存在缺陷的 ICPS 版本，因此遇到 IPv6 异常的用户建议升级至最新通用版或直接卸载 ICPS。

## [Human PR Review Is Next](https://scienceisneato.substack.com/p/human-pr-review-is-next)

William Martin 认为，在 AI 接管大部分编码工作之后，逐行人工评审 Pull Request 将是下一个被重塑的环节。随着代码生成速度激增，靠人眼通读每行 diff 既耗费精力又效率低下。作者并非撤掉安全网，而是改用三层自动化机制替代：编码前设定规则与护栏（例如自研工具 `slop-mop`，用于拦截 AI 常见错误模式、扫描密钥、检查依赖并防止智能体关闭护栏），由非编写代码的多个不同模型交叉评审（结合 Copilot、Cursor Bugbot、CodeRabbit），以及自动化的编写—评审—修复循环。

工程师的核心工作由此上移一层：编写用户故事、把控需求边界、亲自执行用户验收测试（UAT）以验证软件“做什么”而非细读“怎么做”，同时为不可逆操作设置损毁上限（仓位限额、紧急熔断开关、最小权限）。作者用约 127 美元真金白银在 Kalshi 上运行自研交易机器人作为实战检验（近 3 周完成约 1,500 笔交易，目前约 158 美元），全程未读实现代码。一次四舍五入缺陷导致 95.5 美分的订单混入 96–99 美分买入区间，账户一度跌至约 122 美元（误入订单亏损约 30 美元，合规订单盈利约 25 美元），但根源是需求遗漏了小数美分规则，而非缺少代码阅读。事故责任仍归属于人，资深工程师的能力如今体现在所建立的需求、护栏与测试体系。

## [solidping/solidping: The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings your monitors over in one command. Self-hostable, 47 check types, in a single Go binary.](https://github.com/solidping/solidping)

SolidPing 是一款分布式、开源（AGPL-3.0 协议）且可自托管的在线状态监控平台，定位为 Uptime Kuma 之后的进阶选择。整个系统打包在单个 Go 二进制文件中，不依赖 Node 或 Redis，默认使用 SQLite 并可通过 Docker 或原生包（Linux、macOS、Windows、FreeBSD、Helm）快速启动，生产环境可平滑切换至 PostgreSQL。系统在首次启动时自动生成主密钥，对存储的敏感凭据进行加密。

根据项目文档，SolidPing 支持 50 种检查类型：涵盖 HTTP/HTTPS、TCP、UDP、ICMP、DNS、WebSocket、SSL/TLS、域名过期、各类数据库（PostgreSQL、MySQL/MariaDB、MongoDB、Redis、MSSQL、Oracle、ClickHouse）、消息队列（Kafka、RabbitMQ、MQTT）、基础设施（Docker、Kubernetes、systemd、Prometheus、主机资源）、Heartbeat、沙箱 JavaScript 脚本以及 Headless Chrome。它支持多区域探测节点、NAT 后的私有代理、带时间线的事件管理、值班升级（on-call）、维护窗口、自定义域名状态页及 SSO 登录。此外，SolidPing 提供 REST API（OpenAPI）、`sp` 命令行工具、Terraform、Ansible、四种语言 SDK（Go、Python、TypeScript、PHP）、面向 AI 智能体的内置 MCP 服务器，以及可一键从 Uptime Kuma、Gatus、UptimeRobot 或 Better Stack 迁入监控项的导入工具。

## [LLM Prompt Caching Versus Semantic Caching](https://blog.bytebytego.com/p/llm-prompt-caching-versus-semantic)

ByteByteGo 剖析了降低 LLM 应用 token 成本与延迟的两种缓存技术：提示词缓存（prompt caching）与语义缓存（semantic caching）。提示词缓存作用于模型的输入处理（prefill）阶段，为请求开头重复出现的前缀（如系统指令或产品文档）保存键值（KV）状态。由于因果语言模型依据前文计算 token 表示，固定内容必须放在最前面且完全一致；哪怕开头多了一个变化的时间戳或请求 ID，都会破坏复用。按 Anthropic 标准定价，缓存读取仅为常规输入 token 价格的 1/10（5 分钟写入为 1.25 倍，1 小时写入为 2 倍——价值 1 美元的前缀首次写入需 1.25 美元，之后每次读取仅 0.10 美元），而输出 token 仍按原价计费。

相对地，语义缓存位于 LLM 之前的应用层：借助嵌入模型将问题转为向量，为措辞不同但含义相同的查询直接返回已保存的答案，命中时完全跳过 LLM 调用。其最大难点在于设定相似度阈值，因为字面相近的问题（例如发货前与发货后取消订单）可能对应截然相反的答案，同时还需结合元数据过滤（客户、权限、语言、版本），并通过 TTL 或版本控制使过期缓存失效。两种机制高度互补：先查精确匹配缓存，再查语义缓存，未命中时再调用 LLM 并利用提示词缓存。

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

Jesús Espino 介绍了如何在 Go 中无需手写汇编直接利用 SIMD（单指令多数据），重点讲解通过 `GOEXPERIMENT=simd` 启用的两个实验性包：贴近 CPU 架构 128、256 或 512 位向量寄存器的 `simd/archsimd`（Go 1.26，如包含 8 个 `float32` 通道的 `Float32x8`），以及与位宽无关的可移植包 `simd`（Go 1.27，如 `Float32s`）。所有 SIMD 代码都遵循三步循环：加载向量（`Load`）、按通道并行计算（垂直运算），以及写回内存（`Store`）或提取单个通道（`GetElem`）。文章依次演示了核心操作：`Broadcast` 广播常量、`MulAdd`（FMA）单指令融合乘加、比较生成掩码（`Mask32x8`）以 `IfElse`/`Masked` 替代 `if/else`、`Permute` 重排通道、`ConcatAddPairs` 相邻通道水平相加，以及用 `LoadFloat32x8Part` 处理数组长度不能整除时的尾部元素。

深入 Go 1.27 编译器内部，`archsimd` 的方法属于无函数体的编译器内建函数（intrinsic），直接降级为 `VADDPS` 或 `VFMADD213PS` 等机器指令，没有函数调用开销。而可移植 `simd` 包则借助 `midway` 编译阶段生成多个版本（`@simd128`、`@simd256`、`@simd512` 及纯 Go 的 `@simd0`），由调度器在启动时按 CPU 选择最优版本（或通过 `GODEBUG=simd` 指定）。在 AMD Ryzen AI Max+ 395 上对两个 4,096 元素 `float32` 切片计算点积时，SIMD 将耗时从约 3.9 µs 降至约 0.41 µs（提速约 9 倍），但代码复杂度更高，仅建议在充分测量后的热点循环中使用。

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

Alex Rios 解释了为何在 Go 中用 `atomic.Bool` 手写的八行自旋锁，实则在缺失的 `cpuRelax()` 那一行里隐藏着复杂的“有界赌注”——而 Go 标准库并不提供该函数。当 goroutine 遇到已被占用的锁时有两种选择：自旋占满 100% 单个 CPU 核心以实现纳秒级响应，或挂起（park）让出 CPU 给调度器并承受微秒级唤醒开销。自旋只有在持锁时间短于上下文切换成本，且满足 Go 的 G–M–P 调度模型隐含前提时才划算：持锁 goroutine 必须正在另一个逻辑处理器（P）上运行。

如果持锁 goroutine 正排队在自旋者所在的同一个 P 上（例如 `GOMAXPROCS=1` 或所有 P 均繁忙），自旋反而会阻挡它释放锁，直到 `sysmon` 线程在超过 `forcePreemptNS`（10 ms）后强制抢占。在 Go 1.26.7（arm64，`GOMAXPROCS=1`）上针对 50 µs 临界区测试 30 次，`SpinLock` 等待时间中位数高达 161.61 ms（最高 1.01803 s），而 `sync.Mutex` 中位数仅 50 µs——慢了三个数量级。即便让 CPU 喘息的指令也强依赖硬件：amd64 上 `runtime.procyield` 使用的 `PAUSE` 指令自 Intel Skylake 起延迟从约 10 周期暴增至约 140 周期，arm64 则因 `YIELD` 常被忽略而改用 `ISB` 配合计时器。由于锁字仅含一个状态位、无法感知调度上下文，有界自旋最好交由 `sync.Mutex` 和 Go 运行时决定。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

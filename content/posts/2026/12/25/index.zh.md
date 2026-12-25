---
title: "Newsletter #164"
date: 2026-12-25
tags: ["AI-Assisted", "AI Agents", "Performance", "Database", "Linux", "Go", "Algorithms"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #164。*

## [Context engineering for agents: 33 tool calls down to 9](https://www.elastic.co/search-labs/blog/context-engineering-for-agents)

查询企业数据的 AI Agent 往往会把大部分 token 消耗在自行探索数据模式、字段含义以及实体间的关系上，而且在后续每一个问题中都会重复这一过程。Elastic 介绍了基于 Elasticsearch 构建的上下文引擎层，通过预先计算将业务知识整理为称为 Knowledge Indicators（KI）的结构化单元，并存储在支持混合搜索、ES|QL 和向量搜索的 AI index 中。Elastic Workflows 使用低成本的小模型提取数据源画像、实体、异常情况和查询建议，同时通过 OpenTelemetry 回传运行追踪数据，让上下文库持续自我改进。

在一项针对最大客户群问题的评测中（涵盖四个 Elasticsearch 索引以及 Google Drive 中约 50 份模拟合同），使用相同模型和系统提示词，通过 MCP 连接 AI index 后效果显著。工具调用次数从 33 次降至 9 次，输入 token 减少了 71%（从 2,279,253 降至 653,511），延迟从 213 秒缩短至 64 秒，Agent 还发现了基线方案遗漏的母公司关系。作者将该方法与静态上下文文件、Agentic RAG 以及更长的上下文窗口进行了对比，强调上下文的收集、构建、检索与改进各个阶段本质上都是搜索问题。

## [Introducing Strands Decider 2B: a small, open source, decision model](https://strandsagents.com/blog/introducing-strands-decider/)

Strands Decider 2B 是一款拥有 20 亿参数的开源决策模型，专为快速实验和直接在本地 CPU 或 GPU 上运行而优化。与生成自由文本的 LLM 不同，这类决策模型仅在单次并行前向计算中从给定选项中做出选择，或给出简单的数值评分。虽然放弃了编写代码或对话的能力，但模型换来了极低的延迟，始终返回有效选项，并附带校准良好的置信度分数，用于评估每次决策的可靠程度。

在架构上，团队保留了 Qwen3.5-2B 的主干部分，使用秩为 16 的 LoRA 适配器进行微调，并移除了语言生成头，替换为参数略超 100 万的 pointer head，将各个选项的隐藏状态与回答位置进行匹配评分。在 JevBench 公开测试集上，v19 版本在 2B 级别 33 个模型中排名第 3（若排除略超 2B 的模型则在 30 个模型中排名第 1），简单任务正确率达 100%，在 Nvidia RTX 3090 上中位延迟约 115 毫秒，在 M3 MacBook 上约 153 毫秒。Hugging Face 上的全部权重以及代码、数据和训练脚本均已开源，便于开发者将其应用于模型路由、工具选择、安全护栏或在 Strands Harness 中调用工具前的检查，而无需付出完整 LLM 调用的成本。

## [The Dirty Pages Surprise: When a Read-Only Query Writes Terabytes](https://swingbit.github.io/dirty_pages/)

在 MonetDB 中对一张包含 16 亿行（1.12 亿个唯一值）的表执行简单的只读查询 `select count(distinct i) from t`，竟然耗时 1 小时 13 分钟，尽管 CPU 利用率仅约 10%，系统仍有数十 GB 空闲内存。作者没有停留在“磁盘随机读”的旧假设上，而是通过 `iostat` 和 `/proc/<pid>/io` 测量，发现 NVMe 磁盘被接近每秒 1.9 GB 的写入流量打满至 100%，总写入量高达数 TB。原因在于 MonetDB 会通过 `mmap` 将哈希表等大型临时结构放入内存映射文件，而 Linux 内核默认的脏页回写策略采用 30 秒过期周期以及约 10% 到 20% 的内存比例阈值，导致这些永远不会再被读取的临时数据被持续刷写到磁盘。

将临时目录迁移到 `tmpfs` 或启用 `dbextra=in-memory` 后，查询耗时从超过一小时骤降至 1 分 37 秒和 1 分 29 秒，CPU 跑满 100%，但两种方式在工作集超出内存时都面临被系统 OOM 强制终止的风险。更根本的方案是将临时区域留在磁盘上，同时调整 `vm.dirty_bytes`、`vm.dirty_background_bytes` 等 `sysctl` 参数并延长脏页过期时间。由于 MonetDB 通过对预写日志执行 `fsync` 自行保证持久性，临时文件在查询期间可以留在页缓存中并在结束后直接删除而不触发回写，在避免内存溢出风险的同时取得了 1 分 40 秒的成绩。

## [timescale/pg_vectorsearch: High-performance vector search for PostgreSQL](https://github.com/timescale/pg_vectorsearch)

`pg_vectorsearch` 是一款使用 C 语言编写、面向 PostgreSQL 18 及以上版本的开源扩展，为向量数据提供高性能的近似最近邻搜索。项目的核心是支持 1 亿以上向量规模的 PRISM（Partitioned Routing Index for Similarity Matching）索引访问方法。与占用大量内存的 HNSW 图不同，PRISM 结合了驻留在 PostgreSQL 缓冲池中的分层质心树、带有数学误差界的 RaBitQ 二值量化两阶段过滤，以及基于 AVX2、AVX512 和 NEON 等 SIMD 指令集优化的距离计算。因此，该索引在相同召回率下无论构建还是查询都快于 pgvector 的 IVFFlat 和 HNSW，甚至在 1 亿向量数据集上仅用四分之一内存就超越了 HNSW。

该项目支持两种使用方式：使用内置的 `vec32` 或 `vec16` 类型创建新列，或与 `pgvector` 并行安装，直接在现有的 `vector` 和 `halfvec` 列上构建 PRISM 索引，无需复制表或修改查询。它支持 L2、内积和余弦距离，最高支持 8192 维，支持动态更新以及通过 `prism_rebalance` 存储过程原地拆分过大的列表。不过，该扩展目前仍处于 alpha 测试阶段，不建议用于生产环境，且预发布版本间的升级可能需要删除并重建索引。

## [Chasing that 32 ms tail latency in ClickHouse](https://clickhouse.com/blog/chasing-32ms-tail-latency-clickhouse)

一位通过 Native TCP 协议使用 ClickHouse 的客户遇到一个奇怪现象：每当连接空闲达到或超过 2 秒后，下一条简单的 `SELECT` 查询总是耗时约 64 毫秒，而不是相当于单次网络往返（RTT）的 32 毫秒。工程师将根因定位到了应用协议与 Linux 内核 TCP 协议栈的交互上。在 Native 协议中，客户端必须等待 `EndOfStream` 数据包才算完成查询，但在此之前服务端会分散发送多个小型元数据数据包，如 `Logs`、`Progress` 和 `ProfileEvents`。由于 ClickHouse 启用了 `TCP_NODELAY` 来关闭 Nagle 算法，每次小写入都会变成一个独立的 TCP 分段。连接空闲超过 RTO 后，Linux 内核会将拥塞窗口重置为 `initcwnd`（客户环境中为 8 MSS），导致这批小包超出窗口限额，迫使服务端停下来等待客户端 ACK，正好凭空多出一次 32 毫秒的往返延迟。

为了复现问题，作者借助 Linux 的 `netns` 和 `tc` 模拟了 32 毫秒延迟与值为 8 的 `initcwnd`，并运行 Go 程序单独测量第一行结果到 `EndOfStream` 之间的尾延迟。ClickHouse 没有依赖 `tcp_slow_start_after_idle=0` 或 `TCP_CORK` 等内核配置，而是在应用层打补丁，将对时间不敏感的元数据数据包合并到一次缓冲写入中，同时仍然即时发送 `Progress`。通过 `tshark` 抓包验证，TCP `PSH` 数据包数量减半（从 50 降至 25），32 毫秒的尾延迟完全消失。

## [Redis now has compressed bitmaps (Roaring)](https://lemire.me/blog/2026/10/15/redis-now-has-compressed-bitmaps-roaring/)

Redis 很早就通过 `SETBIT` 命令支持用位图存储整数集合，直接将各个位存放在普通字符串中。这种方式简单直观，但在数据稀疏时非常耗费内存：只需在 40 亿偏移位置设置一个位，Redis 就必须分配 512 MB 内存，随后的每次 `BITCOUNT` 或 `BITOP` 也都得扫描这全部空间。Daniel Lemire 的文章介绍了 Antonio Viggiano 已将 Roaring 压缩位图格式直接集成到 Redis 中，预计随 Redis 8.12 作为可选功能发布，可通过 `CONFIG SET bitmap-default-roaring yes` 开启，类型为 `bitmap`，编码为 `bitmap-roaring`。

与扁平位串不同，Roaring 会根据数据分布自动调整存储结构：稀疏区域使用短整数列表，稠密区域使用普通位图，连续区间则用游程表示，并且无需解压即可执行计数、交集和并集运算。在单核 Intel Xeon Gold 6548N 上针对 0.1% 随机、50% 随机、连续区间以及 32 位哈希 ID 等负载的测试中，Roaring 在许多场景下显著快于未压缩位图，尤其是在哈希 ID 场景中，字符串位图每次运算都不得不扫描 512 MB。尽管不同数据分布下仍存在权衡，但 Redis 用户很快就能通过一条配置项享受到这一特性。

## [Go CPU and Memory Requests and Limits in Kubernetes](https://learnkube.com/go-kubernetes-requests-limits)

在 Kubernetes 中为 Go 服务配置 CPU 和内存限制常常引起误解，因为 Go 1.27 运行时对这两种资源的处理方式截然不同。在 CPU 方面，容器感知默认值会根据 `limits.cpu` 向上取整（最小为 2）自动计算 `GOMAXPROCS`，并在原地调整资源时定期更新，但完全忽略 `requests.cpu`。如果禁用该机制或在 `go.mod` 中声明 `go 1.24` 进行编译，2 核容器中的 Go 进程可能会按宿主机核数开启 24 个线程，导致 CPU 配额过早耗尽并在每个周期都被限流：吞吐量从每秒 16.2 亿次运算降至 11.0 亿次，定时器 p99 延迟从约 26 毫秒飙升至 89 毫秒。

在内存方面，Go 不会根据 `limits.memory` 自动设置 `GOMEMLIMIT`，而且这个软限制只统计由运行时管理的内存，包括堆、goroutine 栈和元数据。Go 统计范围之外的内存——如可执行文件、cgo 分配、直接 `mmap` 映射和文件缓存——仍计入容器限制，因此即使堆指标看起来很安全，Linux 也可能以 `SIGKILL`（退出码 137）终止进程。数万个驻留的 goroutine 同样可能占用数百 MiB 栈内存，而堆分析图却无法体现。作者提出了基于真实负载测量的 8 步流程：将 `GOMEMLIMIT` 设为比 `limits.memory` 低 5% 到 10%（或为 Go 之外的内存留出更多余量），观察垃圾回收频率而非关闭 `GOGC`，并始终在运行中的 Pod 内检查 `GOMAXPROCS`。

## [Good Interfaces Make Good Neighbors](https://boz.com/articles/good-interfaces-make-good-neighbors)

在软件工程中，良好的接口能让独立系统在不了解彼此全部内部细节的情况下顺畅协作，Andrew Bosworth 认为团队之间的协作也遵循同样的规律。许多跨团队摩擦常被归咎于人际关系问题，但实际上大多源于工作接口不清晰，迫使大家花费大量精力揣测意图并反推决策过程。

作者指出每个团队交界处都应具备三个核心要素：明确的责任归属，由一名具体负责人确保决策落地并解决冲突；有序且可查阅的优先级列表，包含目前排在截止线以下的事项，让各方清楚其中的取舍；以及透明的新需求评估流程，明确提交渠道、评估人员、评判标准、反馈时限和决策记录位置。只有在三者齐备、双方仍对理解存在分歧时才应向上升级，从而防止正常的分歧演变为组织失调。

## [How to serve trillions of tokens for trillion-parameter coding agents](https://modal.com/blog/trillion-tokens-trillion-parameters)

由 Kimi K2.6 等万亿参数模型驱动的现代编程 Agent 带来了严苛的推理挑战：既要为单个用户提供极高的 token 生成速度，又要在数万亿 token 的规模下保持合理成本。Modal 指出了这类负载的核心特征——多轮连续会话的输入输出比约为 200:1（近 10 万输入 token 对应 500 输出 token），且前缀重叠度极高，使 KV 缓存成为关键瓶颈。在运行 NVFP4 与 SGLang 的 Nvidia B200 集群上，团队将单副本性能提升至单用户 2.8 倍、整副本 5.6 倍。

在单副本层面，Modal 优先提升交互体验，采用 4 卡张量并行（TP4）并结合在编程轨迹上微调的 DFlash 投机解码，将每步接受长度从 5.00 提升至 5.84 个 token，带来额外 20% 的加速。为突破 TP4 的 HBM 容量限制，他们优化了中间缓冲区分配，在通过评测验证质量后将 KV 缓存从 BF16 量化为 FP8、将共享专家量化为 NVFP4，并借助 HiCache 将 L2 缓存扩展至主机内存。扩展到多副本时，无状态会话哈希会导致泊松分布的负载离散，以及单个会话并发发送多个请求时的局部过载。Modal 重写了负载与 KV 感知的路由器，拆分高并发会话并优先将新会话导向新副本，在日均数千亿 token 规模下稳定了 TTFT。

## [Faster than earcut: triangulating 3.7M map polygons in 489 ms](https://globus.software/blog/2026/10/16/cutting-map-polygons/)

GPU 只会绘制三角形，因此地图上的所有多边形在渲染前都必须切分为三角形。作者用耳切法（ear clipping）替代了在华沙地区 374 万个真实多边形上耗时 2.93 秒的约束 Delaunay 三角剖分，并开源了 `earstrip` 库（单头文件 C++ 库及 npm 上的 ISC 许可 WebAssembly 包）。从原本就快 2.6 倍、耗时 1,119 毫秒的基础耳切版本出发，每一步优化都单独计时：仅检测凹顶点降至 882 毫秒，凸多边形快捷路径配合之字形三角形条带降至 762 毫秒，为大型多边形对凹顶点分桶降至 697 毫秒，无分支点计数大幅降至 519 毫秒，最后用位掩码标记命中顶点达到 489 毫秒，比 Delaunay 快 6 倍。

面对按坐标网格舍入且可能包含数千个孔洞的真实地图数据，`earstrip` 在多边形已无有效耳部或孔洞达到 128 个及以上时仍保留约束 Delaunay 回退，将包含 11,675 个孔洞的多边形处理时间从 606 毫秒缩减至 17 毫秒。在同一套 374 万多边形上，原生 C++ 版 `earstrip` 比 `earcut.hpp` 快 14%（489 毫秒对比 557 毫秒）。在浏览器中，WebAssembly npm 包在逐个多边形兼容接口下比 `earcut.js` 快 1.4 到 1.6 倍，而在 V8 和 JavaScriptCore 上直接调用以输出供 WebGL 2 或 WebGPU 使用的三角形条带缓冲区时，速度可达 1.7 到 2.1 倍。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

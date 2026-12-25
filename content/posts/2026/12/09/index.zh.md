---
title: "Newsletter #141"
date: 2026-12-09
tags: ["AI-Assisted", "Go", "Distributed Systems", "AI Agents", "Security", "CI/CD", "LLM"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #141。*

## [Platform-independent SIMD in Go](https://go.dev/blog/simd-experiment)

Go 1.26 和 1.27 新增了 SIMD（Single Instruction Multiple Data）的实验性 API——这项 CPU 硬件特性允许单条指令同时处理多个数据元素，从而显著加速密码学、数据处理和 AI 计算。此前，Go 开发者若想使用 SIMD 必须编写汇编代码，导致许多软件浪费了 CPU 算力。继面向 amd64、arm64 和 wasm 的架构相关包 `archsimd` 之后，Go 1.27 推出了完全可移植的 `simd` 包（通过 `GOEXPERIMENT=simd` 启用），其灵感来自 C++ 的 Highway 库，目标是一次编写即可在支持硬件的平台上获得接近汇编的性能，并在其他平台上自动回退到模拟实现。

跨平台 SIMD 最大的难点在于不同架构之间的巨大差异：向量长度既可能是固定的（128 到 512 位），也可能在运行时可变（如 arm64 的 SVE、riscv64 的 RVV），条件掩码机制与支持的指令集也各不相同。`simd` 包通过将固定长度从类型系统中移除来隐藏这些差异——采用复数形式的类型如 `simd.Float32s` 或 `simd.Uint8s`——并提供各平台的公共运算交集及高效模拟实现。部分运算如 `ReduceSum` 将在后续版本加入。当确实需要使用特定 CPU 指令时，开发者可通过 `ToArch()` 与 `<Type>FromArch` 在 `simd` 和 `archsimd` 之间转换，编译器会进行特化以消除类型转换开销。

## [Worker Backpressure (Part 1)](https://www.canva.dev/blog/engineering/worker-backpressure-part-1-how-we-taught-our-queue-workers-to-slow-down/)

在 Canva，图像处理、发送邮件、导出设计等大量耗时任务都会推入异步队列，由后台工作进程（worker）持续拉取处理。这种“贪婪”设计在系统健康时能够将延迟降到最低，但一旦下游依赖服务或数据库出现故障就会演变成灾难：worker 仍全速拉取消息，继续向脆弱的依赖施压、浪费资源，并将数千条失败消息塞进死信队列（DLQ），迫使值班工程师手动介入。固定限流、熔断器或单条消息重试退避等传统手段都缺乏根据实时健康度平滑调节的能力。

Canva 的解法是在共享队列库中内置 **Worker Backpressure** 机制。这是一个由三部分组成的本地反馈回路：每条消息处理完后记录成功或失败信号；控制器将错误率与可接受阈值（默认 5%）对比，动态维护从 `0.0` 到 `1.0` 的退避系数；许可机制在每次拉取前限制并发处理的消息数。全部计算均在本地完成，无需外部协调服务。在两次真实线上事故中——一次持续 4 小时的云服务故障和一次长达 32.5 小时的配额过载——该机制自动减速并在恢复后重新加速，使 DLQ 仅分别增加了 1 条和 22 条消息（而非估算的约 16,000 条），全程无需呼叫值班工程师。

## [How Notion handles concurrent editing with CRDTs](https://www.notion.com/blog/how-notion-handles-concurrent-editing-with-crdts)

在 2025 年之前，尽管 Notion 页面由多个独立块组成，多人同时编辑同一个块时依然采用“后写覆盖”（Last Write Wins）策略，导致先前的修改被直接覆盖——离线模式上线后这一风险更加突出。Notion 因此基于 CRDT（Conflict-free Replicated Data Type）重构了文本编辑模型，采用了 Replicated Growable Array（RGA）树的变体。每段连续字符都拥有由会话 ID 和 Lamport 时钟组成的唯一标识；删除操作仅标记为“墓碑”以保留并发编辑的锚点；粗体、链接等富文本格式则基于 Peritext 算法，通过起止锚点区分格式在继续输入时是否自动延展。

最具挑战性的场景是并发拆块：当一位用户在段落中间按 Enter 拆分块的同时，另一位用户正在原块末尾追加内容。工程团队引入了文本切片（text slice）、文本切片树和文本实例（text instance）的概念，以便文本被拆分并迁移到新块后仍能持续追踪。但如果一个块被拆分几十次，服务器就不得不加载所有相关块才能定位目标片段。为此，每个文本切片在映射表中附带了一个二进制前缀搜索标签（`L`/`R`，采用紧凑度提升五倍的编码），从而仅查询目标块。该系统已于 2025 年 7 月正式上线，每分钟处理数百万次 CRDT 操作，为离线模式与 AI 协作奠定了基础。

## [SAML: A fractal of bad design](https://blog.trailofbits.com/2026/09/21/saml-a-fractal-of-bad-design/)

Trail of Bits 的 Matt Schwager 分析了为何 SAML 认证协议——这项在过去 25 年间催生了单点登录（SSO）行业的基础协议——应该退役并让位于 OpenID Connect（OIDC）。SAML 由委员会预先拼合四种 XML 协议设计而成，属于典型的“大杂烩”式设计，导致大多数实际部署只用到约 10% 的规范，却不得不承担其余 90% 带来的安全风险。XML 本身就饱受 XXE、实体扩展等经典漏洞困扰，加之许多库需要封装复杂的 `libxmlsec`，致使 XML 签名包装（XSW）攻击十余年来屡禁不止。

文章总结了 SAML 的五大核心缺陷：建立在远比 JSON 复杂的 XML 格式之上；XML 规范化（Canonicalization）极易诱发不同解析器之间的行为差异，这正是近期多起 SSO 认证绕过漏洞的根源；签名直接嵌入被签名数据内部（enveloped signature），而非像 JWT 那样分离；大而全的设计违背了只做必要功能的原则；以及架构僵化，未能跟上 HTTPS、移动应用、SPA 和零信任架构的时代。相比之下，OIDC 通过 PKCE、DPoP 等小而专注的标准渐进演进，并利用身份提供方与服务方之间的直接后端通道通信。作者建议新服务只支持 OIDC，旧系统则应尽早制定迁移路线图。

## [Agentic coding is straining CI. Here’s how we scaled test impact analysis at Anthropic](https://claude.com/resources/articles/agentic-coding-is-straining-ci-heres-how-we-scaled-test-impact-analysis-at-anthropic)

随着 Anthropic 工程师的代码交付量增至过去的 8 倍（其中 80% 由 Claude 编写）且测试数量增长 10 倍，CI 任务总量在六个月内暴涨了 25 倍。当编写代码与代码评审不再是瓶颈时，CI 基础设施迅速承压——尤其是负责为每个 PR 精准挑选待运行测试的测试影响分析服务（test impact analysis）。该服务由记录 CI 结果的监听器和读取历史记录的选择器组成；由于最初以单进程内存状态运行，监听器只要滞后 20 分钟就会积压数万条未更新结果，导致回归故障或不稳定测试大面积阻塞合并。

运维团队先后尝试了三次临时修补：将 CPU 核心数翻倍（撑了 70 天）、按代码包对状态分片（撑了 29 天），以及在内存耗尽时每日重启（不到一天就失效）。最终他们用三周时间彻底重构：将状态剥离到作为事件日志的内存数据存储中。监听器进程由此变为无状态，可以轻松水平扩展，再由一个小型汇总进程定期将日志归并成单测试历史供选择器快速查询。给采用 AI 团队的经验教训是：尽早按两个季度内负载增长 10–25 倍来设计架构，避免有状态单点进程，并做好可观测性以便人类与 agent 协同快速优化。

## [The Code Nobody Reads](https://addyo.substack.com/p/the-code-nobody-reads)

Addy Osmani 回顾了自己两年前的建议——“逐行审阅 AI 生成的每一行代码”——并坦言在代码产量倍增的今天，这已不再现实。但停止逐行阅读并不意味着放弃评审：每次变更依然需要一个人为发布决策负责。真正的危险在于某些团队取消了读代码环节，却没有建立替代验证体系，把工程师推入“道德缓冲区”——在没时间理解代码的情况下签字放行，出事后却由他们背锅。

作者认为，向新模式过渡的速度取决于两项成本：验证未读代码的成本，以及故障流入生产后回滚修复的成本。由于 AI 输出不具确定性，信任必须来自独立校验手段，例如人类编写的规格说明、独立于代码生成模型的测试套件、灰度发布与快速回滚。行之有效的做法是由 AI agent 完成首轮缺陷排查，人类则聚焦影响面大的敏感模块，坚守“只有能解释改动做了什么以及为何安全才批准合并”的原则。管理者需要让权限与责任匹配，衡量交付质量而非代码行数，主动培养初级工程师，并将文档与变更控制在人类能够评估的规模内。

## [S3 Is the Future, S3 Is the Past](https://btrblocks.com/blog/s3_is_the_future_and_the_past/)

Amazon S3 及同类对象存储已成为现代云数据架构的默认基石——从 Iceberg/Parquet 数据湖、WarpStream 消息队列到 Turbopuffer 向量存储——凭借近乎无限的容量、高持久性和低成本，让计算层得以保持近乎无状态。但文章指出了一个讽刺现象：以 S3 为中心的架构正在成为行业标准，而 20 年前催生它的硬件假设却已过时。本质上，S3 依然像 HTTP API 背后的一百万块机械硬盘，延迟高达数十毫秒且单流带宽偏低。

机械硬盘的物理限制迫使所有基于 S3 的系统背上沉重的“架构税”：需要增加缓存层掩盖延迟、将小写入合并成大对象以摊薄请求开销、另建 DynamoDB 或 FoundationDB 等元数据存储来支持随机查询，并且无法原地更新而只能重写整个对象。与此同时，SSD 与机械硬盘的价差已缩小到约 3 倍；SSD 延迟约 100 微秒、拥有数百万 IOPS，数据中心网络也已超过 100 Gbit。Amazon 的 S3 Express One Zone 仍局限于单一可用区，延迟仍有数毫秒且价格昂贵，无法取代标准 S3。作者认为如今的障碍是云厂商的商业惯性而非技术，工程界应主动构建基于 SSD 的存算分离基础设施。

## [Data is the application](https://ma.ttias.be/data-is-the-application/)

Mattias Geniar 分享了与 AI agent 协作编程时的一条重要体悟：如今应用程序的几乎每个部分都有极其廉价的“撤销按钮”。界面布局欠佳、翻译有误、交互流程别扭或功能跑偏，几分钟内就能修改并重新部署——甚至在手机上就能完成。套用 Jeff Bezos 的分类法，agent 编程把绝大多数开发决策变成了可轻松回头的“双向门”。然而最大的风险正源于这种速度：习惯性地以双向门的速度冲进“单向门”。

数据层正是那扇单向门。任何涉及表结构、数据迁移（migration）以及决定存储哪些信息与采用何种格式的操作，都无法靠一次重新部署简单撤销。软删除、迁移里的 `down()` 方法或昨晚的备份只能恢复代码或旧快照，无法找回已经丢失的用户数据；即便采用 Event Sourcing，也只是把单向门转移到了事件日志上，并让涉及隐私的账号删除更加棘手。即便整个前端界面、服务器和基础设施全部丢失，AI 也能帮我们迅速重建；但一旦丢失用户数据，应用就只剩一个空壳。因此作者选择在界面上全速迭代，而每次触及数据时都一定会坐回书桌前慢慢思考。

## [Stop burning tokens on code review](https://swizec.com/blog/stop-burning-tokens-on-code-review)

每个季度面对近 2,900 个 PR，Swizec Teller 的团队很快陷入代码评审过载，便尝试借助 AI 工具缓解压力。他们启用了 Cursor 的 BugBot，每周花费约 1,000 美元，但该工具往往纠结于无关紧要的边缘情况，不了解团队特有的架构约定，反而让评审者多了一项审查机器人评论的负担。随后团队自建了 Claude 代码评审技能并在 GitHub Actions 中自动运行，结果更糟：冗长嘈杂的评论铺天盖地，一天就烧掉 1,000 美元，不得不紧急叫停。

出人意料的最佳平衡点来自一项老技术：**custom linter**（自定义代码检查器）。借助 AI 直接将 `DESIGN.md` 等既有规范文档转化为检查规则，团队迅速打造出一批贴合自身习惯的规则：禁止硬编码颜色、强制结构化日志、禁止吞掉异常、校验服务层与展示层的依赖方向、规范测试命名，甚至用 Vale 清理注释和文档里的 AI 废话。与耗时 10–30 分钟且反馈不稳定的 AI 机器人不同，custom linter 几十秒就能跑完全量检查，在编辑器中实时提示，并在 pre-commit 阶段拦截违规代码，让人类和 agent 在推送到 GitHub 之前就自行修复。

## [Why your local LLM feels dumber than it is](https://forum.level1techs.com/t/why-your-local-llm-feels-dumber-than-it-is/253917)

许多人把开源权重的大模型下载到本地运行后，常会觉得它比官方托管版本“笨”得多，即便两者使用的是完全相同的权重。作者在 Qwen3.6-27B 上开展了一系列严谨实验，采用来自真实工作流、包含大量工具调用（tool calling）的近 100,000 token 长上下文——且完全未出现在公开基准测试中——借此追踪 token 翻转（top-1 token flip）的根源，即下一个 token 的概率发生足够偏移，导致模型走向错误分支。

实验表明，即便 BF16 权重、GPU 和 vLLM 软件完全一致，仅仅在 Triton、FlashAttention 2 和 FlashInfer 之间切换注意力后端（attention backend），就足以产生确定性的数值差异，导致模型在 Cisco 路由器上选错网络接口并引发连锁错误调用。在长上下文中，KV cache 量化带来的破坏更严重：INT4 版本在工具调用出错后彻底无法恢复。对比五种权重量化方案，INT8（W8A16）保真度最高，甚至超过官方 FP8 版本；而 NVFP4 与 AWQ INT4 均破坏了工具调用语法，其中 NVFP4 在 88,000 token 处的 token 翻转率高达约 50%。就连张量并行配置（TP1、TP2、TP4）也会因 NCCL 路径差异影响输出。本地 LLM 的表现深度依赖整个硬件、kernel 与量化链路，务必在真实长上下文任务上实测，而不能只看表面指标。

### Bonus

**图片：**
![Top 9 Places to Use Jev](https://substackcdn.com/image/fetch/$s_!HL1C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9845db07-115f-4cd6-aaaa-76b90bc9ec7d_1280x1546.jpeg)
![LLM, RAG, AI Agent & Agentic AI](https://substackcdn.com/image/fetch/$s_!u_CK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fab087dc9-2995-4014-a440-7106dab4fa8b_2484x3002.png)
![MCP vs Function calling](https://substackcdn.com/image/fetch/$s_!v7j_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F56cc1c6a-9dfe-46c0-8cc3-7b5fd291b591_2484x3002.png)

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

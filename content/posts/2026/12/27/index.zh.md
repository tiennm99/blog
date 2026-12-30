---
title: "Newsletter #166"
date: 2026-12-27
tags: ["AI-Assisted", "AI Agents", "Performance", "Rust", "Java", "Database", "Infrastructure"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #166。*

## [Streamlining Code Deployment: The Power of Merging Queues](https://allen.hutchison.org/2026/09/17/the-test-suite-is-the-new-code-review/)

当 Vycari 使用 AI 智能体发起合并请求并由 Greptile 在几分钟内完成审查后，发布的瓶颈不再是人工代码审查，而是转移到了 CI 测试套件上。在 Pepper 的单体仓库中，每次 CI 运行需要 13 分钟；随着多个智能体持续推送变更，这个两人团队不得不引入合并队列，手写的改动有时甚至要等待 40 分钟。由于系统在合并后按 15 分钟周期自动部署到生产环境，夜间集成测试无法及时拦截缺陷，而且仓库越庞大，AI 智能体在每次任务中重新摸清架构边界就越困难。

作者没有像 Anthropic 那样构建测试影响分析系统——在那里工程师交付的代码量增加了 8 倍，CI 任务在六个月内增长了 25 倍——而是将边界清晰的模块拆分成独立仓库，通过内部 Docker 网络上的明确接口契约通信。首个拆分出的模块是 `groups`，使每次合并请求的 CI 时间从 13 分钟降至约 2 分钟，而完整的镜像构建只在合并到主分支后运行。针对跨仓库变更，作者搭建了元仓库及运行在 Fable 5.1 上的 UTL 协调智能体，专门负责规划并将任务委派给 Opus、Sonnet、Luna 或 Flash 等子智能体，以额外的协调成本换取更快的速度以及对 AI 和新工程师都更清晰的边界。

## [Design your programming languages right!](https://blog.veritates.love/design-it-right)

作者 `@MonoidMusician` 总结了面向新编程语言与配置系统设计者的实用原则，分为已有明确解法、应从一开始就做对的问题，以及尚未定论的复杂难题。在第一类问题中，语言应原生支持带缩进的多行字符串（如 Dhall 或 Nix/Lix），避免破坏代码缩进，否则日后很难在不破坏向后兼容性的前提下补救。配置中的文件路径应始终相对于所在文件或明确的项目根目录解析，避免 Docker Compose 或 Rust 的 Cargo 那样令人困惑的处理方式。此外，新语言应选定一两个固定的文件扩展名以便 IDE 和搜索工具识别，支持尾随逗号，并为数字字面量、带分隔符的转义序列或带前缀符号的关键字预留可扩展语法。

在更复杂的第二类问题中，作者强调必须尊重本地开发流程与正式发布环境之间的差异。关于版本管理，文章指出了跨版本升级脚本难以测试的挑战，肯定了通过检查带类型 API 来建议版本号升级的工具，并呼吁始终在版本号旁标明发布日期。最后，文件监听与语义代码搜索机制应当从底层就融入构建系统，而不是事后在外部拼凑。

## [NandhaKishorM/laya: Non-autoregressive System 1 decision engine. Typed choice, score and yes/no decisions over any text in a single forward pass, in 100+ languages, with a router that picks the right checkpoint per request.](https://github.com/NandhaKishorM/laya)

Laya 是来自 `vegaml.ai`（Embedding Space）的 Apache 2.0 开源决策引擎，让 AI 智能体和工作流无需生成文本，仅需一次前向传播即可完成带类型的选择、评分或“是/否”判断。该项目在 Python 3.10 及以上版本提供两条本地路径：默认的 `laya.Agent()` 加载轻量级英文 ModernBERT 编码器（约 1.5 亿至 4.21 亿参数，在 T4 上每次决策耗时 33 毫秒，多语言版本支持超过 100 种语言及最多 8,192 个 token）；而 `laya.Agent(vegaml=True)` 则在 0.8B 至 27B 参数的冻结读取模型之上运行基于物理机制的引擎，支持高达 73,728 个 token 的上下文以及文本、图像、音频和视频。

Laya 的独特之处在于经过校准的概率以及清楚何时不应作决定。每次输出都会返回保形预测集、拒绝标志 `abstain`、分布外标志 `unbound` 和路由标签 `route`（`auto` 或 `review`），不再强迫开发者猜测置信度阈值。`Router` 会自动将简短的英文文本交给快速编码器，把多模态、多语言或长文档转交 `vegaml`。用户可以通过 `agent.fit()` 在不改动基础权重的前提下快速拟合线性分类头；在 `banking77` 数据集（流式学习 4,928 条后的 924 条留出样本）上，Laya 取得了 87.5% 的准确率、0.028 的 ECE，并以 91.5% 的精确率自动路由了 92.5% 的请求。

## [Whistle: Speech to Text in 16.9 MB](https://cactuscompute.com/blog/whistle)

Cactus Compute 发布了仅 16.9 MB 的开源语音识别模型 Whistle，它无外部依赖、直接在 CPU 上运行，并与文本模型 Needle 共用同一套 C++ 引擎和 `.cact` 文件格式。Whistle 可转写任意长度的 16 kHz 单声道音频（30 秒以内单次处理，超出则滑动窗口处理），支持英语、德语、法语、西班牙语、意大利语、荷兰语和波兰语共七种语言；能够自动检测语种、输出每个词的时间戳与概率，并可在不解码文本的情况下按 80 毫秒帧提取语音向量表示。

在架构上，前端将音频转换为 80 个 log-mel 频带，经卷积主干降采样为每 30 秒 375 帧。编码器由 8 个采用 Monarch Hadamard MLP 的双向 Simple Attention 模块组成，8 层解码器复用 Needle 的 Laddered Simple Attention 并加入门控交叉注意力，5 路束搜索只需投影一次键和值。Whistle 还支持基于 Aho-Corasick 自动机的关键词偏置、通过 `--audio-depth` 裁剪解码器层数以及自动跳过静音片段。在 Apple M4 Pro CPU 上处理 10 秒音频时，Whistle 的首 token 延迟为 11.1 毫秒，解码速度达 1,319 token/秒，大幅领先 Whisper base（145.3 MB；73.2 毫秒；266 token/秒）和 Moonshine tiny v2（41.9 MB；22.8 毫秒；262 token/秒）。同一个可执行文件可同时加载 Whistle 和 Needle，在 17 个目标平台上直接将语音转为工具调用。

## [Impactful scheduling for GPU clusters](https://huggingface.co/blog/allenai/impactful-scheduling)

Ai2 的 AI 基础设施团队运营着数千张 NVIDIA H100、B200 和 B300 GPU，组成 88 至 1,024 卡不等的集群，服务约 150 名研究人员，算力需求长期是可用容量的 2 至 3 倍。旧版基于优先级且允许免抢占的调度器引发了公地悲剧：用户通过空转任务占卡以换取快速调试，100% 的任务都设为高优先级导致低优先级任务长期饿死，值班工程师则把大量时间耗费在与任务负责人协商停机维护上。

为了兼顾集群占用率与科研影响力，Ai2 改用分层 GPU 时间预算体系，配合 7 天滑动窗口的公平共享调度器和上限为 8 小时的最短运行时间契约。管理层沿研究项目树分配预算比例；处于保护窗口内的任务会扣减团队预算，而最短运行时间设为 0 的任务免费使用空闲 GPU，但随时可被抢占。经模拟器验证后，30 天的生产实测显示各团队获得了 98% 的应得 GPU 小时数，集群占用率稳定在 98%（其中 18% 为未分配算力），调试任务的 p90 排队等待时间从 2 小时降至 30 秒，最大 H100 集群的中位等待时间从 5 分钟降至 24 秒，需要人工介入的硬件修复减少了 74%。

## [Burn 0.22.0: Faster Builds, Easier Extensions, and Smarter Autotuning](https://tracel.ai/blog/release-0.22.0/)

Burn 0.22.0 是这款 Rust 深度学习框架的重大更新，最引人注目的是从用户 API 中移除了 `B: Backend` 和 `B: AutodiffBackend` 泛型参数。开发者无需在编译期把模型代码绑定到具体后端的依赖链上，而是通过 **Tensor → Bridge → Dispatch → Backend** 架构在运行期选择 CUDA、WGPU 或 Flex 等设备。得益于这层类型擦除，修改模型后的发布版重编译时间在 CNN 基准中从 28.42 秒降至 4.57 秒（提速 6.22 倍），在 Transformer 基准中从 14.73 秒降至 1.00 秒（提速 14.73 倍）。自定义算子仍可使用 CubeCL 内核编写，并通过 `#[backend_extension]` 宏接入，继续支持自动微分与算子融合。

在执行层，Burn 0.22.0 为 CubeCL 引入了自适应内存池并优化了卷积和批归一化，使 RTX 4050 笔记本 GPU 上的 CNN 训练提速 1.80 倍（单步耗时从 37.96 毫秒降至 21.13 毫秒，下降 44.3%）、峰值显存降低 49.2%（从 956 MiB 降至 486 MiB），Transformer 显存也降低了 17.7%。本次发布还带来了基于硬件吞吐量的自适应自动调优、CUDA/HIP/WGPU 上的 GPU 图捕获与重放、用于打包预热编译缓存的 `CubeCL Environment`、迁移至支持 AMD/NVIDIA GPU LLVM 目标的 Pliron 编译器、LoRA 与 QLoRA 微调、基于 Iroh 的远程计算、ONNX 导出以及要求 Rust 1.95 的统一 Burnpack（`.bpk`）检查点格式。

## [Running Claude Code with Ollama and Local Models](https://dev.to/mohammed_sebaa_2610/running-claude-code-with-ollama-and-local-models-4c49)

本文分步演示了如何在 IntelliJ IDEA 的内置终端中将 Claude Code 与 Ollama 结合，实现完全本地运行，既让源代码不离开本机，也不产生 API 调用费用。整个配置分为简洁的四步：通过 npm 全局安装 `@anthropic-ai/claude-code`，打开 IntelliJ IDEA 内置终端，安装 Ollama 并拉取编程模型 `qwen3.5:9b`，随后通过环境变量 `ANTHROPIC_AUTH_TOKEN=ollama` 和 `ANTHROPIC_BASE_URL` 将 Claude Code 指向 Ollama 位于 `http://localhost:11434` 的 Anthropic 兼容接口，或直接用一条命令 `ollama launch claude --model qwen3.5:9b` 启动。

作者用一个包含 2 至 3 个类、把任务持久化到文本文件的 Java 控制台任务管理器项目验证了这套配置。结果表明，结合本地模型的 Claude Code 不仅能生成代码，还能在用户批准后自主规划、创建文件、运行程序并修复错误。与速度快、质量最高但需要付费且需上传代码到 API 的云端 Claude 相比，Ollama 方案免费、数据留在本地，适合根据个人硬件条件处理小型任务。

## [Update DB Schema in Production with Flyway like Syntax](https://dev.to/codenameone/update-db-schema-in-production-with-flyway-like-syntax-2lj6)

Codename One 为客户端应用（iOS、Android、桌面、Web）以及 Java 或 Kotlin 后端引入了同一套类 Flyway 语法的数据库模式迁移引擎。SQL 脚本采用带双下划线的 `V1__description.sql` 命名规范以按数值排序版本，并配合在校验和变化时重新执行的可重复脚本 `R__description.sql`。构建阶段会将脚本编译进生成的代码，并在打包前拦截重复版本号或空文件等错误，确保跳过多个版本的旧设备也能按顺序自动升级，同时检测已发布脚本是否遭到篡改。

在客户端，开发者打开数据库后即可调用 `Migrations.migrate(db)`（或由 `EntityManager.open()` 自动触发），将耗时操作移出界面线程，并处理 `MigrationException.FUTURE_SCHEMA` 异常以拒绝打开来自更新版本的数据。在服务端，数据库锁负责协调多实例并发启动，Maven 命令 `cn1:migrate-info` 和 `cn1:migrate-validate` 用于检查与校验部署，而 `sqlite`、`postgresql` 和 `mysql` 目录则分别存放各数据库的方言脚本。作者明确指出了事务边界：SQLite 和 PostgreSQL 可在出错时回滚 DDL，但 MySQL 和 MariaDB 可能部分提交语句，因此修复历史前必须人工检查。该引擎不提供回滚脚本，而是提倡向前修复迁移、为存量数据库显式记录基线，并基于旧版本模式夹具测试升级流程。

## [NumPy for Java: Arrays and Broadcasting with jax4j](https://nablatensor.com/blog/numpy-for-java-jax4j)

NablaTensor 介绍了发布在 Maven Central（`com.nablatensor:jax4j-core:0.2.1`）上的 Apache 2.0 开源库 `jax4j`，将类似 NumPy 的多维数组工作流以及向 Google JAX 看齐的函数变换带入 Java 25 生态。文章借助直接在浏览器中运行的交互式 Java 笔记本，完整演示了对四条包含三个特征的传感器读数进行标准化（其中一列为常数，容易触发 `0/0`），设置 `0.000001` 的标准差下限，用 `matmul` 与 `[3,2]` 权重相乘，按类似 NumPy 从右向左对齐的广播规则加上偏置，用 `relu()` 截断负值，并通过 `sum(0)` 归约汇总各列。

由于 Java 不支持运算符重载，计算需通过 `x.sub(means)` 或 `mul` 等方法显式调用，而 `Jit.apply` 可串联整条计算链并在 `try` 代码块内安全管理中间张量的生命周期。作者强调，浏览器笔记本仅用于借助模拟 OpenJDK 27 和 WebGPU 快速体验；在浏览器外的原生 Java 25 应用中，`jax4j` 通过 Foreign Function and Memory（FFM）API 直接调用原生 GPU 库而无需 JNI 封装（需配合 `--enable-native-access=ALL-UNNAMED` 以及 `jax4j-engine-wgpu` 所需的 `wgpu-native` 等库）。文章还提醒，`jax4j` 并非 NumPy 的直接替代品，广播时可能会物化扩展后的操作数，且 WebGPU 桥接层支持的算子仍在逐步完善中。

## [Steering AI Beyond Automation](https://www.normaltech.ai/p/steering-ai-beyond-automation)

Gabriel Unger 与 Arvind Narayanan 提出了一个核心问题：AI 是否注定只能走向全面替代人类劳动的自动化路线？当前硅谷的主导议程受到短期削减人力成本的动机、偏向资本的税收政策、封闭基准测试的便利性以及将端到端自治系统奉为理想的计算机科学文化共同推动。然而，全面自动化正面临完全自治、高风险场景下的高可靠性与真正通用性三者难以兼得的三难困境，同时它所押注的全民基本收入方案既脱离美国政治现实，也不符合大多数人渴望有意义工作的诉求。

文章并未主张自上而下禁止自动化，而是延续 Licklider 与 Engelbart 的人机交互（HCI）传统，提出自下而上聚焦人类增强与人机协作的研究与行动路线。文中列出四项关键技术难题：通过收集法律、医疗等非编程领域的过程轨迹来构建透明展示中间步骤的“白盒”智能体；将延迟降至实时水平以恢复用户的心流状态；突破轮流问答范式，转向支持持续干预与同步编辑的共享工作空间；以及探索评估人机协作质量的方法来替代静态基准测试。作者还将视野延伸至集体智慧、技能提升、环境常驻智能体以及有针对性的公共政策，以引导 AI 发展方向。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 30 日创建* --

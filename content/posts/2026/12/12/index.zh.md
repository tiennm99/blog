---
title: "Newsletter #144"
date: 2026-12-12
tags: ["AI-Assisted", "AI", "AI-Agents", "Security", "Networking", "MCP", "Architecture"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #144。*

## [500+ Billion Tokens Later: Letting AI Agents Decompile A First-Person Shooter](https://heumann.dev/posts/2026-10-09-game-decompilation/)

在三个月的时间里，Maurice Heumann 与社区成员消耗了 6000 亿至 7000 亿个 token，编排 AI 智能体将一款第一人称射击游戏完整反编译为 C++。最初，团队通过 Claude Code CLI 和 Codex CLI 运行四个智能体，借助 GitHub Issues、Discord 和 Hex-Rays 的 ida-mcp 协作。尽管第一个月游戏就能启动、显示菜单并加载地图，但实际源代码在语义上存在严重偏差：智能体自行杜撰逻辑、弄错函数签名，甚至把全局变量改成了开销高昂的哈希表。由于缺乏客观的正确性标准，负责审查的智能体也漏掉了架构错误，而代码中的注释还无意间诱导审查者接受了这些偏离。

转折点出现在团队改用游戏原始编译器进行逐字节比对之后。自动化脚本会将新编译的目标文件与原始可执行文件对比，排除重定位区域但依然验证符号与偏移量是否一致。有了清晰的通过或失败信号后，团队撤掉了审查智能体，并将规模扩展到 14 个低成本的 Luna 智能体与 2 个 Opus 5.5 智能体。近两个月后，99% 的函数得以重建，其中 83% 实现逐字节精确匹配，游戏运行流畅。文章总结了宝贵经验：必须依赖客观的自动化校验、每小时重新注入指令以防止上下文漂移、在 CI 中对校验脚本做哈希校验以防止作弊，并随时准备好丢弃劣质代码重头再来。

## [Meta launches Muse Wonder and Wonder Full for AI agents](https://www.testingcatalog.com/meta-launches-muse-wonder-and-wonder-full-for-ai-agents/)

Meta 正式推出了面向个人 AI 智能体与专业工作的前沿模型组合 Muse Wonder 和 Muse Wonder Full。目前 Muse Wonder 已上线 Meta Model API 和 Muse Code，Muse Wonder Full 则向 Muse Code 订阅用户开放。两款模型均在吉瓦级 Prometheus 数据中心训练完成，结合了两项核心能力：Active Memory 可在跨会话间保留个人上下文并在需要时检索相关细节；Active Focus 则让模型在面对复杂目标时保持专注，通过尝试多种路径、处理阻碍、适应新信息、在模糊时主动追问以及在重要操作前请求确认来持续推进任务。

在性能表现方面，Muse Wonder Full 在 Artificial Analysis Index 上位列第二，仅落后 Claude Opus 5.5 两分，并在 DeepSWE 上创下 79 分的新纪录。与六周前发布、在 Artificial Analysis Intelligence Index v4.3 上获得 48 分的 Muse Spark 1.3 相比，Muse Wonder 和 Muse Wonder Full 在最高推理强度下分别提升至 52 分和 56 分。依托更大的基础模型，Muse Wonder Full 在增加推理计算量时能很好地泛化到陌生任务，覆盖从小型应用到长期软件项目的开发需求。这是 Meta 历经 14 个月重构 AI 技术栈、迈向个人超级智能的重要里程碑，同时加强了针对网络安全风险与隐私数据滥用的防护层。

## [Why WebMCP matters](https://blog.yoav.ws/posts/why_webmcp_matters/)

Yoav Weiss 分享了他为何花费数月为 Shopify 线上商店完善 WebMCP 并参与推动这一通用标准。在 AI 智能体时代，智能体与 Web 服务交互主要有三种方式：像 MCP 服务器那样直接调用后端 API、将部分网页界面嵌入聊天窗口，以及智能体直接在用户浏览器会话中操作的协同浏览模式。作者认为，协同浏览是唯一能让开发者与用户同时掌控体验、并允许人类随时接管的路径。然而，早期依赖解析 DOM 树或截图的实验往往速度慢、操作笨拙且不够稳定。

WebMCP 通过让网站直接注册带有明确输入模式和清晰描述的 JavaScript 工具来解决这一难题，使智能体能够立即调用。作者将 WebMCP 比作面向 AI 智能体的 Web 性能优化。nekuda.ai 的测试表明，WebMCP 比其他直接交互方式快 2.5 至 7.5 倍，成本最多降低 47 倍；Shopify 结账团队也测得速度提升 2.7 倍、成本降低 58%，且成功率达到 60/60。针对 WebKit 对内容割裂和歧视的担忧，作者认为仅靠 HTML 语义或声明式 WebMCP 不足以支撑多步骤流程，因此需要将命令式工具与 Web Bot Auth 等认证机制结合起来。

## [Celebrating the brilliant pragmatism of TCP/IP, the wiring of the world](https://www.theregister.com/columnists/2026/10/12/celebrating-the-brilliant-pragmatism-of-tcp/ip-the-wiring-of-the-world/5302202)

The Register 专栏作者 Rupert Goodwins 回顾了连接数字世界的基石——TCP/IP 协议族近 40 年充满务实精神的发展历程。文章从 1988 年东伦敦一名年轻程序员的记忆讲起：当时他正与 DOS、NetBIOS 和 OSI 七层模型搏斗以搭建低成本局域网。作者指出，尽管硬件已从软盘演进到 TB 级存储、从拨号调制解调器跃升至千兆光纤，TCP/IP 依然是所有设备的通用语言。其经久不衰的秘诀在于将其拆分为两个独立层次的决定：IP 只负责尽力投递数据包而不保证顺序，TCP 则运行其上以提供可靠字节流并重传丢失数据。正因如此，Homa 等新协议才能在 IP 之上与之并行运行。

正是这种开放精神与技术共识，让 TCP/IP 击败了 IBM 的 SNA 和电信行业的 ATM 等专有对手，其标志性节点便是 1983 年 1 月 1 日 ARPANET 从 NCP 全面切换至 TCP/IP。当互联网随 HTTP 和 Web 爆发式增长时，Van Jacobson 与 Mike Karels 于 1988 年提出的拥塞控制机制化解了网络崩溃的危机。当 IPv4 的 32 位地址空间耗尽且难以在全球同步切换至 IPv6 时，尽管 NAT 被诟病为权宜之计，它仍让大量设备得以共享同一个公网地址。作者认为 TCP/IP 是一项杰出的技术成就，值得在每年的 1 月 1 日加以纪念。

## [Why Your CVE Program Misses Most AI Agent Vulnerabilities](https://aminrj.com/posts/why-cve-programs-miss-most-ai-agent-vulnerabilities/)

OWASP Agentic Top 10 与 MCP Top 10 工作组成员 Amine Raji 指出，基于 CVE 的传统安全体系漏掉了 AI 智能体和 MCP 服务器面临的大多数实际风险。当团队为一个智能体授予 Kubernetes 集群的只读权限时，扫描器报告完全正常，但人工审查却发现了四个重大隐患：读取范围触及 Secrets、共用服务账号导致无法溯源、模型自行填写目标集群名称引发混淆代理人漏洞，以及缺乏数据提取上限。在智能体漏洞的六大类别中，CVE 只擅长描述代码缺陷和宿主审批逻辑错误，而最常见的四类风险位于不安全的默认配置、提示词注入、导致数据泄露的工具组合以及恶意软件包。

此外，单个 CVE 往往只修补报告中的具体实例而非整类漏洞，例如 MCP git 服务器在事后又花了三个月才为另外四个工具补上参数注入防护，且并未产生新的 CVE。CVSS 评分也失去了参考价值，因为实际风险取决于具体部署中的工具权限、身份和外发路径，而 NVD 流程本身也已严重超载。作者提出五项行动方向：盘点开发者电脑上隐藏的 MCP 配置（包括随克隆仓库带来的配置）、同时关注 GitHub Security Advisories、OSV.dev 和 KEV、依据不可信输入与数据外发能力划分优先级、落地双要素规则与跨会话工具定义哈希校验，并在智能体主机之外集中记录日志，同时提前准备欧盟 CRA 法规的披露流程。

## [Redesigning source control at Anthropic](https://www.anthropic.com/research/redesigning-source-control)

在 Anthropic，随着 Claude 以极高速度自动化研究循环并构建服务，编写代码已不再是瓶颈。每日合并的代码变更量从 2026 年 5 月的约 2500 次飙升至 9 月的 30000 次以上。当单一代码库的主分支历史接近 100 GB、压缩工作副本超过 25 GB 且 CI 每天需要 2500 万次检出时，即便公司运行了数百台内部镜像服务器，Git 面向离线场景的分布式架构也开始不堪重负。意识到如今绝大多数客户端都是始终在线的 AI 智能体后，一支七人工程师团队在五个月内自研了源码管理系统 Scion 及代码审查工具 Antique，并完成了全面迁移。

Scion 借鉴了 Google 的 Piper 与 Meta 的 Sapling，围绕客户端始终在线及客户端-服务器不对称原则重新设计。其工作单元是直接写入服务器预写日志的变更集，指向云存储中不可变的内容块，而文件历史等衍生数据则递归计算并存于 Spanner。由 scion-daemon、scion-cache 和 scion-server 构成的三层缓存体系实现了超过 99% 的命中率，将 CPU 与内存占用较旧 Git 集群降低了 200 倍，CI 检出耗时从数分钟缩短至数秒，并释放了 25% 的 CI CPU 算力。尽管 Claude 甚至自行重写了数据导入流水线并将内存占用降低了 20 倍，工程师依然在架构设计、系统约束把控以及审查变更意图方面发挥核心作用。

## [Claude, don’t touch my lump](https://www.experimental-history.com/p/claude-dont-touch-my-lump)

心理学家 Adam Mastroianni 提出了一个大家都很熟悉的问题：AI 真的会抢走人类的所有工作吗？尽管 71% 的美国成年人认为 AI 会在未来 20 年减少就业岗位，但经历数个世纪的自动化之后，如今的失业率仍与 80 年前大体相当。作者用“固定劳动总量谬误”来解释这一现象，即误以为社会需要完成的工作清单是有限且不断缩减的。借用儿童绘本 *If You Give a Mouse a Cookie*，他指出人类的欲望无穷无尽且具有条件性：每当一个需求得到满足，一连串新需求就会立刻涌现。正是这种享乐跑步机效应，让今天大多数人从事着 1940 年根本不存在的职业，也使人类难以被彻底取代。

当前的劳动力市场数据也尚未显现预测中的大规模裁员浪潮：放射科医生的薪资创下新高，印度科技公司的人员规模并未如担忧般下滑，即便有了自动取款机和智能手机，美国依然有超过 32.9 万名银行柜员。作者认为，我们之所以总相信“这一次会截然不同”，是因为人类大脑进化成了一台不断向模糊未来投射的想象机器，却忽略了计算机已经能对话和预订行程的当下。由于我们仍未真正理解人类心理，人类自身的狡黠与不可预测性早已一次次击碎所有关于彻底替代的预言。

## [Intel optimizes IPv6 networking into nothingness, say users](https://www.theregister.com/networks/2026/10/13/intel-optimizes-ipv6-networking-into-nothingness-say-users/5302622)

The Register 的一篇报道披露了与 Intel Connectivity Performance Suite（ICPS）相关的离奇网络故障，该软件常被电脑厂商预装以优化无线连接。一名 Samsung Galaxy Book 用户发现，尽管应用显示已同步，OneDrive 和 OneNote 却反复显示空白笔记本，同时多个网站随机出现连接重置错误。让排查变得异常棘手——甚至连 Microsoft 技术支持也束手无策——的原因在于，IPv4 连接完全正常，因此网页版和手机端丝毫不受影响。深入排查网络层后，用户发现正是厂商预装的 ICPS 版本破坏了 IPv6 数据包，卸载 40.25.926.0 版本并改用通用版 50.26.623.243 后问题立即消失。

该故障并非三星设备独有，Intel 社区论坛上也有多名用户证实了相同遭遇。一名配备 Intel BE201 无线网卡的华硕用户提交报告称，在使用 ICPS 40.25.725.165 时，Chrome、Edge 及 Windows curl 访问 AWS CloudFront 的 IPv6 HTTPS 连接约有 40% 至 60% 被重置，而 IPv4 则完全稳定。Intel 技术支持人员确认无线驱动与 ICPS 属于两个独立安装包，卸载 ICPS 不会影响基础联网功能。令人担忧的是，存在缺陷的版本仍在通过 Microsoft Update Catalog 分发，而 Intel 尚未发布正式公告。文章建议遇到 IPv6 不稳定问题的 Windows 用户尝试更新至最新通用版 ICPS，或直接将其卸载以排查故障。

## [Broadcom Introduces VMware HyperArmor, Expanding Hypervisor Security and Protections for VMware Cloud Foundation](https://investors.broadcom.com/news-releases/news-release-details/broadcom-introduces-vmware-hyperarmor-expanding-hypervisor)

Broadcom 正式推出 VMware HyperArmor，用于强化 VMware Cloud Foundation（VCF）中 VMware ESX 虚拟机监控程序的主动安全防护。随着 AI 辅助的网络攻击在规模、速度和复杂程度方面迅猛升级，传统的被动检测与补丁修复已难以招架。绝大多数针对虚拟化层的入侵源自根管理员凭据泄露以及未及时修补的漏洞。HyperArmor 支持 VMware ESX 8.x 及更高版本，能够在无需重启主机、无需紧急升级软件、也无需在客户虚拟机内安装代理的前提下直击这两大风险。

该方案围绕三大技术支柱展开。第一是在 ESX 主机层提供虚拟补丁，在漏洞被利用前检测并拦截攻击行为，与 VMware vDefend 的网络层虚拟补丁形成互补，使运维团队得以在不中断业务的情况下测试官方补丁。第二是正向主机安全护栏：鉴于 ESX 主机仅运行固定集合的进程，HyperArmor 会自动盘点合法的可执行文件与脚本，并以极低的性能开销拦截任何未经管理员批准的未知文件。第三是在 SSH 登录路径中直接集成多因素认证，通过基于时间的一次性密码使泄露的根密码失效。结合数据加密、vSphere 热补丁、vDefend 与 Avi Load Balancer，HyperArmor 为私有云补齐了纵深防御体系。

## [Can we change an AI model’s architecture without retraining it from scratch?](https://www.amazon.science/blog/can-we-change-an-ai-models-architecture-without-retraining-it-from-scratch)

Amazon Web Services 研究团队发布了名为“priming”的技术，无需从零重新训练即可将预训练 Transformer 转换为更高效的混合架构。随着 AI 智能体的会话越来越长、推理链越来越深，纯 Transformer 的 KV 缓存会随 token 数量线性膨胀。结合注意力层与状态空间模型（SSM）的混合架构能很好地平衡内存与速度，但以往测试每种变体都需要消耗数万亿 token 和数十万 GPU 小时。利用注意力层与 SSM 共享混合矩阵这一特性，priming 分三步复用原 Transformer 的投影权重：筛选仅处理局部信息的层、迁移权重并辅以短时间蒸馏，随后对整个模型进行微调。整套流程仅消耗不到 0.5% 的原始 token 预算，成本降低超过 99%，并适用于 Qwen、Llama 和 Mistral 等模型家族。

在对比三种 SSM 架构时，Gated KalmaNet（GKA）表现居首，其次为 Gated DeltaNet 和 Mamba-2；所有 SSM 均优于滑动窗口注意力，即便后者获得双倍内存预算。GKA 还支持在推理阶段无需重训即可调节迭代次数：从 30 次降至 10 次可让解码提速 10%，而准确率仅下降约 1%。在 320 亿参数规模和 128,000 token 上下文下，GKA 混合模型在 AIME 2025 上保持同等质量的同时实现吞吐量翻倍、KV 内存减半，并可通过状态组合扩展至 256,000 token。AWS 已基于 Apache 2.0 协议开源了 8B 和 32B 模型、训练代码、Triton 内核及 vLLM 插件。

### Bonus

**图片：**
![8 Chunking strategies for RAG-based agents](https://substackcdn.com/image/fetch/$s_!9-Hk!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F88462ca4-b0a1-4441-9537-59dae9d5ef65_2484x3002.png)
![Google Translate: The Ideas Behind Neural Translation](https://substackcdn.com/image/fetch/$s_!PWTF!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc83631a3-ecd6-41ea-94a0-541f02b8908f_2484x3002.png)
![Agent Skills, Clearly Explained](https://substackcdn.com/image/fetch/$s_!YWY0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7f3431f7-a501-473e-9ad0-5dfd0861d3c3_2360x2960.png)

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

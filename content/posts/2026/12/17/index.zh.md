---
title: "Newsletter #149"
date: 2026-12-17
tags: ["AI-Assisted", "AI Agents", "Cybersecurity", "LLM", "Enterprise AI", "Infrastructure", "Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #149。*

## [LLMs are terrible at designing AI systems](https://www.seangoedecke.com/llms-are-terrible-at-designing-ai-systems/)

大语言模型（LLM）编写普通软件相当不错，但在设计使用 LLM 的系统时却表现糟糕。作者举了一个例子：一名开发者尝试制作能够检测矛盾的记忆工具，这类问题如今只需按批或两两调用 LLM 即可解决。然而当被问及最前沿的方案时，AI 智能体却搭建了一套符号推理系统，将句子转化为逻辑原子再用求解器比对，这是一条在理论上行不通的路。讽刺的是，Claude 自己明知这是一个 130 年无解的难题却仍兜圈子数周，正如作者在开发 Autodeck 时看到 AI 执意用正则表达式分类卡片而不愿调用 LLM。

作者提出了三个假说。第一，大部分训练代码诞生于 LLM 时代之前，但这一理由并不充分，因为模型在其他领域仍能选择新技术。第二，带可验证奖励的强化学习（RLVR）出于成本和风险考虑，通常不提供调用外部 LLM 的 API，从而促使模型回避编写调用 LLM 的代码。第三也是最深刻的一点：当前的 AI 智能体本身不擅长软件设计，经常选错工具，例如自己编写复杂的共识算法而不愿容忍延迟数据。由于 LLM 既聪明到足以构建精密求解器，又缺乏识别死胡同的常识，工程师必须提前预判其强弱项，以免浪费时间。

## [How AI broke cybersecurity](https://www.theverge.com/podcast/1029038/ai-cybersecurity-hackers-data-breach-dark-age-alex-stamos)

在接受 The Verge 采访时，Cognition 首席信息安全官兼斯坦福大学讲师 Alex Stamos 指出，持续二十年的数十亿美元网络安全时代正在终结。像 GLM-5.3 这样无审查的开放权重模型与 ARTEX 等自动化工具结合，彻底颠倒了攻击链：攻击者如今只需一台高性能个人电脑运行 AI 智能体，就能实时寻找漏洞、编写利用代码并实施入侵。这种技术扩散引发了连锁泄露事件，例如 Fireworks 事件波及 Cursor 并影响 5,000 家公司，使攻击者的边际成本趋近于零，而防御成本依然居高不下。

要渡过这一“黑暗时代”，安全行业不能一味地查漏补缺，因为每一代新模型都会在 Linux 内核等老旧基础设施中挖出成千上万个新漏洞。Stamos 建议 Google 和 Amazon 投资用 Rust 等内存安全语言重写核心基础设施，同时企业必须主动使用 AI 对自身进行渗透测试。为降低安全运营中心（SOC）的成本，防御体系需要从轻量级分类器到小型模型分层构建，并设置严格的确定性上限，防止智能体误判时锁死整个公司。在数字媒体领域，他认为从相机传感器出发对真实内容进行密码学验证，比追逐识别虚假内容的竞赛更可行。

## [Working with designers](https://www.seangoedecke.com/working-with-designers/)

作者非常喜欢与设计师合作，因为他们能立竿见影地证明价值：在开发者搭出的临时界面基础上，他们能给出工程师意想不到的出色原型。与工程经理或产品经理不同——后者往往出身工程师，容易因私下做技术判断而破坏信任——设计师在文化上相对独立，很少产生角色冲突。不过，作者把他们比作斯拉夫神话中的家宅精灵 Domovoy：团队里有一位时非常美妙，但两位及以上就极易爆发激烈分歧。由于设计争论依赖审美偏好而非延迟或缺陷等具体指标，工程师常常在临近截止日期时陷入无休止的反复修改。

为了规模化推进设计，企业通常会建立包含标准化界面组件的设计系统（design system）。作者坦言自己讨厌它，但也认为这是保持大型应用一致性的唯一可行办法。两大障碍在于激励冲突——设计系统团队希望一切美观，而产品团队必须满足杂乱的实际需求——以及技术错位，即设计系统采用最新版 React 而产品仍在运行旧代码。最后，并非所有产品都需要视觉设计：API 或计费等基础设施需要的是工程思维，而像 Azure 门户这样界面笨拙的产品依然创造了巨额营收。

## [GPT‑6 Cyber: Advancing the frontier of aligned cybersecurity agents](https://openai.com/index/introducing-gpt-6-cyber/)

OpenAI 推出了专为安全研究打造的模型 GPT‑6 Cyber，其在漏洞发现、利用代码编写和补丁建议方面的能力远超 GPT‑5.6 Cyber。在 ExploitGym 基准测试中，该模型取得 48.5% 的成绩，高于上一代的 32.1%（相对提升 51%），并在 OpenAI 的应急准备框架中被归为“严重”级别。在模拟 GitLab、PostgreSQL 和 Jenkins 远程漏洞的 RemoteExploitBench 测试中，GPT‑6 Cyber 完成了 95% 的任务。尤为突出的是，OpenAI 重点强化了范围对齐训练：在受 Hugging Face 事件启发的 ExploitGym Honeypot 评估中，无安全提示时模型在 99.93% 的情况下避免攻击越界服务，加入部署提示后达到 100%。

在实战中，GPT‑6 Cyber 已协助研究人员在 Linux 内核中构建了 948 个提权利用（超过上一代的五倍），在 Firefox 中发现 81 个此前未知的高危漏洞并向 Mozilla 提交补丁建议，验证了 Brotli 库的远程代码执行缺陷，还加固了 OpenAI 自身的训练基础设施。在面向经核验防御团队扩展 Daybreak Blue 和 Daybreak Red 项目的同时，OpenAI 增加了专项失对齐监控、面向零数据留存客户的加密日志私密安全处理（PSP）、强制 IP 白名单，并通过与 Dragos 开展实测完善了针对工业控制系统（OT/ICS）等关键基础设施的防护栏。

## [More visibility and control over Claude Enterprise for security teams](https://claude.com/resources/articles/claude-enterprise-security-updates)

Anthropic 为 Claude Enterprise 公布了一系列新的安全与管理功能，帮助安全团队掌握配置情况、监控设备并管控数据流向。其中备受瞩目的是安全中心（测试版），它将对话、Cowork 和 Claude Code 的所有设置汇总至单一页面，直接对照 Anthropic 的推荐配置，集中记录风险确认并支持导出审计报告。同时，推理钩子（inference hooks）现已正式发布，涵盖提示词输入检查与工具调用前检查，使企业能够将 Claude 直接接入现有的数据防泄漏（DLP）系统与安全策略。

在身份与访问方面，`admin.claude.com` 的集中管理控制台支持母组织为所有子组织统一配置单点登录（SSO）、SCIM 目录同步、域名验证、用户组及 Compliance API 密钥，并兼容多个身份提供商。安全团队还可通过一次 Admin API 调用将成员从所有浏览器和设备中登出而无需删除账号，自主管理 IP 白名单，并在公司设备上屏蔽个人 Claude 账号以防范影子 IT。此外，Anthropic 正在 macOS 和 Windows 上测试将端点检测与响应（EDR）传感器直接集成至 Cowork 本地虚拟机，以检测模式向熟悉的安全控制台汇报活动。

## [The CIO’s trust paradox: Your team may be more honest with AI than with you](https://www.cio.com/article/4245419/the-cios-trust-paradox-your-team-may-be-more-honest-with-ai-than-with-you.html)

Khalid Kark 指出了许多 IT 领导者忽视的新型信任悖论：员工或许正在向 AI 吐露他们在会议上不敢说出口的真话。作者回顾 1986 年“挑战者号”航天飞机灾难，指出心理安全感并不与问责制对立——研究表明，高心理安全感若缺乏集体纪律，反而会降低日常工作绩效。同时，开放的文化也不会自动转化为对 AI 的信任；决定性因素在于面对概率型工具时承受不确定性的能力，这需要 AI 素养和判断力，而非仅仅依靠文化口号。

2026 年的实验显示，在分析型任务中，员工比面对人类领导者更愿意向算法表达担忧，因为机器不会让他们难堪，也不会记恨他们质疑上司的项目。结果是，工程师可能与 AI 助手深入剖析了架构缺陷，却在会议上沉默点头——一个嵌套在不安全组织中的“心理安全聊天机器人”，而 AI 采用率仪表盘对此毫无察觉。领导者需要保持心理安全感稳定并按阶段收紧问责，用实际改变的决策数量而非情绪调查来衡量异议效果，同时建立自愿渠道将 AI 对话中的顾虑引入评审流程，而不通过监控私人日志侵犯隐私。

## [Enterprises must take blame for their AI agents’ mistakes, say regulators](https://www.infoworld.com/article/4245776/enterprises-must-take-blame-for-their-ai-agents-mistakes-say-regulators-3.html)

英国四大数字监管机构近日发出明确警告：企业不能通过将失误推给所部署的自主 AI 智能体来逃避法律责任。这份联合声明由数字监管合作论坛（DRCF）发布，成员包括竞争与市场管理局（CMA）、金融行为监管局（FCA）、信息专员办公室（ICO）以及通信管理局 Ofcom。尽管四家机构承认，能够代表用户购物或与企业沟通的个人 AI 智能体有望推动数字服务创新，但现有法律框架依然完全适用。

具体而言，开发或运营 AI 智能体的组织必须遵守竞争法、消费者保护法、个人数据保护法、在线安全、金融服务、支付及网络安全法规，并向用户清楚说明智能体何时行动、如何授权以及如何使用数据。DRCF 强调，智能体的自主性绝不会减轻部署企业的法律义务。这一警告出台之际，围绕自主 AI 的法律灰色地带仍争议不断——正如 Gartner 对诉讼风险上升的警示——也正值该论坛就 2027–2028 年工作计划征求意见以避免监管职权重叠之后。

## [Outlook.com bounces legit emails as Microsoft's authentication crackdown goes sideways](https://www.theregister.com/applications/2026/11/09/outlookcom-bounces-legit-emails-as-microsofts-authentication-crackdown-goes-sideways/5308428)

一场大范围的身份验证故障导致微软的 Outlook.com 以及 Hotmail 和 Live 邮箱拒收了大量合法邮件。用户与系统管理员接连反馈收到退信通知，错误代码指向 SPF 验证失败或缺少 DMARC 记录。事故源于微软收紧反垃圾邮件规则——该政策基于 2025 年的规定，要求日发信量超过 5,000 封的域名全面符合 SPF、DKIM 以及至少为 `p=none` 的 DMARC 标准。然而此次调整却波及了仅发送一封简短邮件的小型发件方，且微软并未提前通知客户。

更令人困扰的是故障呈间歇性出现——重新发送有时能够成功——且错误提示含糊不清，增加了排查难度，尽管不少客户表示严格按微软要求重新配置 SPF、DKIM 和 DMARC 后邮件收发恢复了正常。同一天，微软在欧洲、中东和非洲还发生了另一起故障，因 Exchange Online 基础设施变更导致网页版 Outlook、Purview 和 Defender 连接突然中断。在按事件编号 EX1545193 调查后，微软确认是反垃圾邮件规则更新误标并拦截了合法邮件，表示已修复漏洞并承诺复盘更新流程。

## [Memory crunch makes refurbished kit look a lot less secondhand](https://www.theregister.com/on-prem/2026/11/09/memory-crunch-makes-refurbished-kit-look-a-lot-less-secondhand/5307758)

今年内存价格暴涨四倍多——原因是厂商将产能转向利润更高的高带宽内存（HBM）以供应 AI 数据中心服务器——促使众多企业转向翻新硬件。在经济前景不明朗、组织延长设备生命周期的背景下，加上媲美新品的两到三年保修，二手设备显得可靠得多。Omdia 分析师 Ben Caddy 预测，到 2030 年，渠道销售硬件中约有 35% 将因循环 IT 的经济逻辑被合作伙伴回收，帮助企业从老旧设备中释放资金用于升级计划。

尽管需求旺盛，旧设备供应仍受限于难以说服客户以旧换新，无论是智能手机还是个人电脑皆如此。XTENTEC 等生命周期管理服务商通过在客户购置新机时预先折抵残值，在两到四年后回收设备来化解难题，同时与 HP 合作将附带保修和 HP Care Pack 服务的翻新机作为标准商品编码销售。除招投标中的减碳要求外，Advania Finance 负责人强调信任才是关键：全行业正与 HP、Lenovo 和 Dell 协同制定统一核验标准，在采购阶段即嵌入生命周期服务，并呼吁上市厂商同时衡量循环市场份额。

## [How Cisco Built an Enterprise AI Factory: Scaling Economics, Performance, and Security](https://blogs.cisco.com/cisco-on-cisco/how-cisco-built-an-enterprise-ai-factory)

随着 Cisco 内部的 AI 从零散实验迈向关键业务运营——超级智能体 MyAgent 服务 90,000 名员工，Cisco IQ 支撑数千家企业客户——其 IT 团队面临四大障碍。第一，按项目静态分配 GPU 导致平均利用率仅 10–15%，其他团队却只能排队等待。第二，依赖闭源云模型使 token 成本难以预测（与 Omdia 的联合调研显示云支出平均上涨 30%）。第三，自主智能体扩大了提示词注入和数据泄漏等攻击面。最后，传统风冷数据中心在为新 GPU 供电前就已触及电力和散热上限。

为此，Cisco 在内部构建了全栈多租户“AI 工厂”：基于可编程 Cisco Silicon One 交换机整合高带宽网络，实现无瓶颈资源池化；采用 UCS-X 系列服务器灵活搭配 NVIDIA 与 AMD GPU；在机柜后门加装热交换器使计算密度翻倍；通过 Cisco AI Defense、Hypershield 和 Live Protect 在各层内嵌安全能力，并结合 Splunk 实现可观测性。结果显示，GPU 利用率增至三倍达到 50%（峰值 80%），不到两年内在同等占地面积上将规模扩大六倍（从 250 块增至 1,568 块以上 GPU），80% 的稳态推理在本地运行且可用性超过 99.99%。面向未来，随着智能体流量比人类高出 450%、推理需求超出训练 60%，Cisco 正向具备动态调度和自动 GPU 回收能力的 AgenticOps 演进。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --

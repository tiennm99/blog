---
title: "Newsletter #97"
date: 2026-04-17
tags: ["AI-Assisted", "Newsletter", "AI Agents", "System Design", "DevOps", "Memory Management", "Career"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #97。*

## [Why we're rethinking cache for the AI era](https://blog.cloudflare.com/rethinking-cache-ai-humans/)

Cloudflare 表示，其网络上 32% 的流量来自自动化来源，其中 AI 机器人每周发出的请求已超过 100 亿次。AI 爬虫的行为与真实用户不同，尤其是多轮迭代以改进 RAG 结果的智能体。它们访问的 URL 中，不重复的比例高达 70–100%，会不断抓取新内容，很少回访看过的页面，深入抓取文档、源代码和媒体文件。它们也不维持会话，每个实例都会被视为一个独立访客。结果是缓存未命中率飙升，预取等传统优化手段的效果减弱，真实用户也受影响。Wikimedia 发现多媒体带宽用量增长了 50%。Read the Docs、Fedora 和 Diaspora 也都因爬虫反复下载大文件而变慢。

短期内，Cloudflare 正试着用 SIEVE 或 S3FIFO 代替 LRU 缓存淘汰算法。初步实验表明，即使混入 AI 流量，真实用户的缓存命中率也能保持不变。Cloudflare 也在开发基于机器学习的缓存算法，以识别不同类型的负载。长期来看，他们打算为 AI 设置独立的缓存层。真实用户继续使用优先保证速度的边缘缓存，RAG 或摘要生成等对延迟敏感的 AI 任务使用中间缓存层，而用于采集模型训练数据、能容忍较高延迟的负载，则下沉到更深的缓存层，或在基础设施过载时排队等待。

## [A Behind-the-Scenes Look at How We Release the Spotify App (Part 1)](https://engineering.atspotify.com/2025/04/how-we-release-the-spotify-app-part-1)

Spotify 回顾了发布团队如何向超过 6.75 亿用户交付 iOS 和 Android 应用，每个版本包含数百项变更。发布经理既要协调各功能团队，也要为整个发布流程开发工具，始终得在速度和质量之间取舍。以 8.9.2 版为例，一个周期约为两周。第一周用于开发，每晚的构建版本会分发给 alpha 测试组。第二周切出发布分支，只接收严重缺陷的修复，再开展 beta 测试和手动回归测试。周末和周一用来稳定版本并提交应用商店，随后在周二和周三逐步扩大推送范围，从 1% 的用户扩到 100%。

提交审核之前，每个版本都要通过质量关卡。每次提交都要通过自动测试，不能有阻碍发布的缺陷，相关团队必须签核，崩溃率要低于规定阈值，还要有足够的内容使用情况测试数据。为了降低风险，有声书等大型功能在 8.9.2 版中单独安排发布时间，并经过细致的崩溃排查。功能开关让代码可以安全合并，暂时对用户关闭。先向 1% 的用户发布，则能在问题扩散前发现严重故障。借助这些措施，每周约有 95% 的计划版本能成功发布给所有用户。

## [Components of A Coding Agent](https://magazine.sebastianraschka.com/p/components-of-a-coding-agent)

Sebastian Raschka 解释说，Claude Code、Codex CLI 这类编程智能体，是包在 LLM 外面的一层软件，让模型成为真正的编程工具。他认为，模型的能力固然重要，但智能体质量很大程度上由运行框架（harness）决定，包括控制循环、运行时基础设施和上下文管理方式。好的运行框架可以让推理模型和非推理模型都表现得比直接用聊天界面好得多。

文章介绍了六个核心组件。第一，直接获取代码库上下文，在处理请求前收集代码结构、Git 状态和项目文档。第二，把提示词分成稳定部分（工具和指令）与动态部分，复用缓存，显著降低计算成本。第三，结构化地访问工具。定义清楚的工具列表配合权限检查，比让模型只用文字建议命令可靠得多。第四，精简上下文，截断较长的输出、去除重复内容，并总结旧的会话记录，控制上下文体积。第五，结构化的会话记忆，并行保存完整记录和精简的工作记忆，让长会话仍能高效运行，也可恢复。最后，使用受约束的子智能体。主智能体可以委派子任务，让子智能体继承上下文，同时严格限定其权限和范围，从而实现可控的并行处理。

## [Say the Thing You Want](https://terriblesoftware.org/2026/04/01/say-the-thing-you-want/)

Terrible Software 的作者给了一个简单却容易忽略的建议：直接跟经理说，你在职业上想要什么。很多工程师在一对一谈话快结束、被问到“还有别的吗？”时，会回答“没有，都挺好”。其实，他们想带一个新项目或换个团队，却怕被认为自大、被评判为还没准备好，或不愿说出一个可能实现不了的愿望。正如文章所说，只把愿望藏在心里，别人就“无从着手”，无法回应、帮忙完善想法或提供帮助。

经理再体贴，也无法读心，还要照顾其他许多人。遇到担任技术负责人的机会，两位工程师能力相当时，说过自己想做的人通常会被选中。说出来也让你有机会得到反馈。经理可以指出你需要补足的技能，就像给你一张“地图”。每个人都有盲点，光靠自我评估很难得到这张图。另外，说出口后，目标变得更真实，也会促使你行动。开始的方式不必复杂，直接问清晋升到资深工程师的路径，或是负责一个项目需要满足哪些条件。如果仅仅说出愿望就会受到惩罚，这也是件值得早点知道的事。

## [Agentic Coding and Microservices](https://www.natemeyvis.com/agentic-coding-and-microservices/)

Ben Borgers 认为，LLM 在封装（encapsulation）严密的代码中表现更好，所以 AI 正在推动我们采用微服务。Nate Meyvis 对这套推论提出了反驳。他认同边界明确能让 LLM 表现更好，但封装的好处早就存在，人、智能体和团队都能从清晰的边界中受益。实际上，AI 反而让他的许多项目变得更像单体应用（monolith）。微服务仍然有服务之间需要共享数据这个老问题，与 AI 一起开发还会更早碰到它。部署单体应用通常比部署整套微服务更快，更适合 AI 辅助的快速迭代节奏。

核心观点是，服务之间的边界对封装而言既非必要条件，也非充分条件。微服务之间仍可能存在隐蔽的交叉依赖，而单体只要遵循规约，也能守住明确的边界。按作者的经验，LLM 倾向于给现有服务加功能，很少提议新建服务。写清楚 `AGENTS.md`，再经常加以提醒，通常就足以让 AI 构建封装良好的子系统，省去分布式系统的运维开销。因此，在优先使用 AI 的环境中，文档完善的单体往往更实用。

## [Garbage Collection: From First Principles to Modern Collectors in Java, Go and Python](https://shbhmrzd.github.io/systems/garbage-collection/memory-management/2026/04/01/garbage-collectors-deep-dive.html)

文章从垃圾回收（GC）的理论讲起，追溯到 McCarthy 于 1960 年发表、首次描述标记清除法的论文，再讲到今天 Java、Go 和 Python 的实现。按 Wilson 在 1992 年综述中的分类，主要有三类算法。标记清除简单，但会产生堆碎片。复制式回收（半空间法）把存活对象复制到堆的另一半，移动指针即可快速分配，但总要留出一半内存。引用计数在计数归零时立即释放对象，但难以处理循环引用。分代假说认为“大部分对象都很短命”。以此为基础，现代回收器优先回收年轻代，大幅减少每轮的工作量。

Go 使用并发标记清除，配合三色标记和混合写屏障，目标是把停顿压到 1 ms 以下，且不对堆做压缩整理（compaction）。Java 的 G1GC 将堆划分为 1–32 MB 的区域，用 SATB 做并行标记。ZGC 把元数据编码到指针未使用的位中（着色指针），并用读屏障延迟更新指针，在数百 GB 的堆上仍能把停顿控制在 1 ms 以下。CPython 主要依赖由 GIL 保护的引用计数，再辅以按 0、1、2 三代运行的循环引用检测器。至于取舍，追踪式回收在服务器运行时更占优势，因为引用计数在每次写入时产生的开销累积得太快。压缩整理堆可以通过移动指针分配内存（bump-pointer），但必须更新指针。省去压缩整理就能避免这个步骤，代价是分配较慢。

## [I told Claude Code to build me an executive assistant](https://x.com/obie/status/2013955736292704342)

ZAR 的 CTO Obie Fernandez 讲述了如何只用一条提示词，就把 Claude Code 变成个人高管助理。他让 Claude 自行设计一套 Markdown 文件系统，帮他成为世界级的 CTO。目录和模板全由 Claude 自己组织。大约三周后，这套系统已处理 82 份会议纪要，仅当月就涉及 47 场会议，跟踪 23 名成员，记录了 264 行详细背景，并积累了 11,579 行组织知识。与此同时，他继续管理 10 名工程师、写代码并履行管理职责。

重要的是，他“从来不去想这套系统”，只需要和 Claude 自然交谈，经常用 Wispr Flow 输入语音，始终保持至少一个 Claude Code 会话打开。多项工作并行时，他会多开几个会话，同时为多场会议做准备。常用指令有“morning sync”，用于汇总日程和优先事项，“prep for 1:1 with Daniel”，用于回顾历史并建议讨论主题，还有“log decision about X”，用于结构化地记录决定。每次会后只需贴上会议记录，Claude 就会创建笔记和待办列表。通过 Rube/MCP 接入 Calendar、Slack、Twitter 和 Linear 至关重要，让 Claude 无须切换上下文就能直接执行操作。Obie 认为，知识工作者迟早都需要类似的系统，犹豫的人会落在后面。

### Bonus

**图片：**
![Monolithic vs Microservices vs Serverless](https://substackcdn.com/image/fetch/$s_!OXGA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6025205d-78d1-4aa9-b2ba-281d1b9fc57e_2484x3002.png)
![CLI vs MCP](https://substackcdn.com/image/fetch/$s_!70vn!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F71e475fe-34fa-44f8-a564-02f946456588_2508x3042.png)
![Comparing 5 Major Coding Agents](https://substackcdn.com/image/fetch/$s_!INti!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F29e4bde9-65ea-4d95-bc99-1802e4f74448_2484x3002.png)
![JWT Visualized](https://substackcdn.com/image/fetch/$s_!ujMG!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1fd50345-af15-4236-ab47-73225d1aa660_800x803.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #95"
date: 2026-04-14
tags: ["AI-Assisted", "Newsletter", "Claude Code", "System Design", "Performance", "AI", "Go"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #95。*

## [12 Claude Code Features Every Engineer Should Know: Subagents, CLAUDE.md, Checkpoints, MCP, and more](https://www.youtube.com/watch?v=E4fzxVMOav4)

ByteByteAI 频道的视频介绍了工程师使用 Claude Code 时应掌握的 12 项功能。Claude Code 是直接在命令行里运行的 AI 编程工具。最值得注意的是 Subagents（子智能体），它能把复杂任务拆成多项小任务，交给不同的智能体并行处理，从而加快工作进度，也让主会话的上下文更精简。CLAUDE.md 是项目指南，用来记录架构、编码约定和团队自己的规则，让 Claude 从一开始就理解项目背景。

Checkpoints（检查点）会记录工作进度，因此 AI 走错方向时，可以回到之前的状态，省去手动修正的工夫。MCP（Model Context Protocol）集成则通过连接数据库、API 或其他开发工具等外部服务，扩展 Claude Code 的能力。这段视频既适合初学者，也适合已经在用 Claude Code、希望用得更熟练的人。

## [Quantization from the ground up](https://ngrok.com/blog/quantization)

ngrok 的 Sam Rose 从基础讲解量化（quantization）。这种方法能把大语言模型压缩到约四分之一大小，速度提高到两倍，而准确率只下降约 5–10%。文章先解释模型为什么这么大。以 Qwen3-Coder-Next 这类 800 亿参数的模型为例，它会占用约 159 GB，因为每个参数通常都用位宽较大的浮点数保存。好在大部分参数的值都非常接近零，用更少的位数也能表示，且不会丢掉太多信息。

作者比较了两种量化方法。对称量化简单，但数据分布不对称时会浪费取值范围。非对称量化引入零点偏移，把平均误差从约 18% 降到了 8.5%。实际使用时，参数会被分成每块 32–256 个值，让异常值的影响限于各自所在的块，以免拉偏整个模型。压缩后的质量用困惑度（perplexity）、KL 散度和 GPQA Diamond 题集衡量。8 位版本几乎没有退化，4 位版本下降约 5–10%，2 位版本的质量则明显下降。相应地，推理速度显著提升，M1 Max 上的 4 位版本从每秒 19.45 个 token 提升到 43.32 个。

## [JPEG compression](https://www.sophielwang.com/blog/jpeg)

Sophie Wang 在文章中配了许多交互式图示，解释 JPEG 图像压缩算法如何利用人类视觉的特点和图像天然平滑的结构。人眼对亮度（luminance）比对色度（chrominance）敏感得多。第一步是把图像从 RGB 转成 YCbCr，将这两种成分分开。接下来，JPEG 做色度子采样（chroma subsampling），让一组相邻像素共用色度值，重建出来的图像依然与原图几乎没有差别。

接着，每个 8×8 像素块通过离散余弦变换（DCT）转换成一组余弦波的组合。这一步没有减少数值的个数，却把大部分信号集中到少数低频系数上，高频系数通常接近零。量化时，将每个系数除以量化表中的对应值，再四舍五入，使很多代表人眼难以察觉的细节的高频系数变成零。最后，按之字形顺序扫描系数，让零值聚在一起，再通过熵编码生成小巧的文件。解压时，过程反向执行，以重建图像。

## [What 81,000 people want from AI](https://www.anthropic.com/features/81k-interviews)

Anthropic 公布了迄今规模最大的多语言定性研究。研究团队用一个版本的 Claude 担任访谈员，以 70 种语言访问了 159 个国家的 80,508 名 Claude 用户（自愿参加的样本），了解他们对 AI 的期待和担忧。主要发现是，人们希望 AI 让生活变得更好，对工作提速的期待也往往服务于这个目标。最常见的愿望包括事业有成（19%）、个人成长（14%）、管理生活（14%）和拥有更多自由时间（11%）。对生产力的追求背后，往往还有更深的愿望。比如，自动处理邮件，归根结底是想多留一点时间给家人。

81% 的参与者说，AI 帮他们离目标更近了，主要是提高生产力（32%）、充当思考伙伴（17%）和帮助学习（10%）。另一方面，每人平均提出 2.3 项担忧，包括可靠性（27%）、失业（22%）、失去自主权（22%）、认知能力下降（16%）和缺乏治理机制（15%）。同一个人往往同时感受到收益和风险。看重 AI 情感支持的人，担心产生依赖的可能性也是其他人的 3 倍。低收入地区的用户更乐观，把 AI 看作机会。较富裕地区的用户则更关心如何打理复杂的生活。

## ~~[Scaling a Monolith to 1M LOC: 113 Pragmatic Lessons from Tech Lead to CTO](https://www.semicolonandsons.com/articles/scaling-a-monolith-to-1m-loc-113-pragmatic-lessons-from-tech-lead-to-cto)~~

文章总结了作者从技术负责人做到 CTO、把一个单体应用扩展到 100 万行代码的过程中学到的 113 条实践经验。贯穿全文的观点是，架构决策比零散的优化重要得多。添加缓存之前，先解决查询效率低或缺少索引等根本问题，因为一条耗时很长的查询就可能让整个系统的性能减半。监控和可观测性要当成系统的核心组成部分，针对性能、N+1 查询和缓存占用情况设置告警，并以“收件箱清零”为错误跟踪的目标，确保每条告警都得到处理。

拆分前后端、并行执行步骤并选对工具，可以把部署时间缩短到 2 分钟以内。故障能及早发现并修复，风险也显著降低。安全方面，作者建议从账号被盗、垃圾信息或 DDoS 等具体威胁出发建立威胁模型，避免套用笼统的方案。最后，人的因素和技术同样重要：避免互相指责，明确期望，并为整个团队营造有心理安全感的环境。

## [Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps)

Anthropic 工程团队的文章讨论了 AI 智能体长时间工作时的两项弱点：随着上下文窗口逐渐填满，模型容易失去连贯性，也容易高估自己的成果。解决办法是一套受 GAN 启发的多智能体运行框架（harness）。Planner 把简短需求扩展成详细规范，Generator 制作成果，Evaluator 独立打分并把反馈传回去。对于前端设计这类带有主观性的工作，团队制定了具体评分标准，跳过“好不好看”这样的模糊问题，并让 Generator 和 Evaluator 迭代 5–15 轮，有时会彻底换一种视觉风格。

团队的实验发现，新开会话并带上交接文档，比压缩上下文更有效，特别是在模型出现“上下文焦虑”（context anxiety）时，也就是它以为上下文快用完了，便匆忙结束工作。在用 Opus 4.5 制作游戏开发工具的例子中，使用单个智能体花了 9 美元和 20 分钟，交付物却有问题。采用完整框架花了 200 美元和 6 小时，才做出真正能运行的应用。另一条重要经验是，每次升级模型后都要重新审视运行框架，因为以前必需的组件可能已经成了多余的负担。

## [Why I Vibe in Go, Not Rust or Python](https://lifelog.my/episode/why-i-vibe-in-go-not-rust-or-python)

作者解释了与 AI 一起编程（vibe coding）时选择 Go 的原因，并比较了 Rust 和 Python。在作者看来，从 AI 生成代码到投入生产，中间需要多道关卡，Go 正好提供五道：编译器、类型系统、显式错误处理、语言强制保持的简单性，最后是人的判断。Python 缺少编译期检查，类型提示只是可选项。当 AI 每天写出数千行代码，结构性错误可能直到运行时才暴露，甚至直接出现在生产环境。

Rust 则走向另一个极端。它为正确性提供了很强的保证，但借用检查器和生命周期迫使开发者把精力花在语言本身带来的问题上，留给架构决策或业务问题的注意力更少。Go 在编译期检查与简单性之间取得了平衡。兼容性承诺让 2024 年写的代码到 2026 年仍然能编译。部署只需要一个二进制文件，省去了 Python 方案中复杂的 Docker 设置。

## [The gold standard of optimization: A look under the hood of RollerCoaster Tycoon](https://larstofus.com/2026/03/22/the-gold-standard-of-optimization-a-look-under-the-hood-of-rollercoaster-tycoon/)

Chris Sawyer 几乎全用汇编写了 RollerCoaster Tycoon。这种低级语言比当时的 C 或 C++ 更容易精确控制性能，游戏至今仍被视为游戏编程的优化标杆。文章分析了它如何在性能较弱的硬件上模拟整个游乐园和数千名游客。每个值都按预期最大取值分配刚好够用的空间，省去统一采用通用数据类型的开销。例如，不同种类的金额使用不同的数据类型，以节约内存。

对于乘以或除以 2 的幂，代码改用位移（bitshift）。值得注意的是，游戏里的公式本身就是为了利用这个技巧而设计的，这种程序员与设计师的协作如今已不多见。算法方面，游客采用半随机的方式四处走动，直到碰到一项游乐设施，省去了复杂的寻路。游戏也完全省略游客之间的碰撞检测。数千人可以站在同一个格子里，过于拥挤时只会降低满意度。

## [Queueing Requests Queues Your Capacity Problems, Too](https://pushtoprod.substack.com/p/queueing-requests-queues-your-capacity-problems-too)

文章指出，队列往往只是掩盖处理能力不足的问题。比如，一个系统每秒能处理 1,000 个请求，流量翻倍后一小时就会积压 360 万个请求，让用户等约 60 分钟，尽管服务器处理每个请求仍只用 1 秒。用户感知延迟（perceived latency）还包括排队时间，而服务器端测量只覆盖处理时间。因此，监控仪表盘依然是“绿”的，客户却在承受严重的延迟。

队列的数学很严苛。只要流量超过处理能力 10% 并持续一小时，系统就会积压 360,000 个请求，额外延迟 6 分钟，因为处理能力的缺口会随时间线性累积。改变排队策略（例如随机或按权重排序）只是在请求之间重新分配延迟，是零和游戏。唯一真正有效的办法是提高处理能力。提高 50% 能在约一小时内清空严重积压的队列，提高 10% 则要花九小时。

## [7 More Common Mistakes in Architecture Diagrams](https://www.ilograph.com/blog/posts/more-common-diagram-mistakes/)

Ilograph 列出了七种会让系统架构图难以理解的常见错误。第一种是资源没有标签。即使已有图标，也应写明每个组件的类型和描述性名称。第二种是组件孤立，未连接任何资源，无法发挥架构图展示关系的作用。第三种是总览图过大。更好的办法是拆成多张各有重点的视图，每张图讲清一件事。

第四种是“传送带综合征”，把行为画成一条简单的直线流程，遗漏实际的来回交互。这种情况应该用时序图。第五种是无意义的动画效果，只会分散注意力。第六种是“扇形陷阱”，也就是一个中间资源掩盖了节点之间的真实连接。最后，作者提醒读者留意 AI 生成的图，它们目前仍然含糊、容易编造信息，也判断不好该保留或省略哪些细节。

## [How to Do AI-Assisted Engineering](https://newsletter.eng-leadership.com/p/how-to-do-ai-assisted-engineering)

文章汇总了 15 位资深工程师和技术负责人的经验，讨论了怎样在编程时有效地使用 AI。他们的共同做法是先把设计想透，再写代码。AI 承担实现后，瓶颈转到了设计，时间也应该投入这里。做得好的工程师会建立有结构的流程，准备可复用的工作流、模板，以及记录项目标准和期望的 CLAUDE.md，省去每次临时编写提示词。

文章也强调职责分离。把生成代码与验证分开，让多个专门的智能体分别从安全性、性能和正确性等角度审查，同时让人保留合并代码或部署等关键步骤的决策权。AI 的第一版输出是草稿，需要从不同角度经过多轮审查，才能成为成品。

### Bonus

**图片：**
![Load Balancer vs API Gateway](https://substackcdn.com/image/fetch/$s_!YJG0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd3e5a12b-4237-4661-b090-d518a6da7f20_2508x3000.png)
![REST vs gRPC](https://substackcdn.com/image/fetch/$s_!LrVm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7a20a0cb-3142-4c32-b772-f002f1a288fd_2880x3862.jpeg)
![Session-Based vs JWT-Based Authentication](https://substackcdn.com/image/fetch/$s_!6SID!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F14a25337-0104-4c6c-b91a-3a2cd6afd6e4_2508x3000.png)
![A Cheat Sheet on The Most-Used Linux Commands](https://substackcdn.com/image/fetch/$s_!LuLK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa8dd9e12-2979-4040-a138-08723094b8cf_2536x3436.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

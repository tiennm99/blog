---
title: "Newsletter #96"
date: 2026-04-16
tags: ["AI-Assisted", "Go", "Garbage Collection", "AI Agent", "Software Engineering", "Clean Architecture", "Algorithms"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #96。*

## [Clean Architecture → Separation of Concerns trong Go](https://vjerci.com/writings/clean/separation-of-concerns/)

文章解释了关注点分离（Separation of Concerns）原则：系统中已经由一处处理的工作，其他地方就不必关心，也不该重复处理。作者先举了一个反例：一个函数既处理 HTTP 请求，又验证数据，还操作数据库。所有事情缠在一起，想改任何一处都得先理解全貌。随着复杂度上升，应用很快就会变得难以维护。

解决办法是把系统分为四层：HTTP 层只接收请求和返回响应，Service 层负责独立于基础设施的业务逻辑，Repository 层处理所有数据库操作，Model 层定义不依赖其他层的数据结构。Go 的结构化类型支持这种组织方式：结构体无需声明继承就能自动满足接口。作者建议，每个包只承担一项一眼就能看懂的职责，并通过构造函数注入依赖，让组件之间的关系直接体现在初始化代码里。文章还建议用 IDE 的「查找所有实现」功能定位实现某个接口的结构体，再用 `var _ MyInterface = (*MyStruct)(nil)` 让编译器检查该实现。

## [The Garbage Collector](https://internals-for-interns.com/posts/go-garbage-collector)

文章深入介绍了 Go 1.26 引入 GreenTea GC 后的垃圾回收器（Garbage Collector，GC）。Go 的 GC 不移动对象，能够并发运行，并采用三色标记清扫算法。对象在整个生命周期内地址不变，因此指针始终有效，与 unsafe 或 C 代码配合也更简单。每个周期分四个阶段：结束清扫、与程序并发执行且约占用 25% CPU 的标记、结束标记，以及按内存分配需要延迟执行的清扫。整个周期只会让程序短暂停顿两次。

GreenTea 的新做法是把整个 span（存放等大小对象的内存区域）放入队列，而不是逐个对象入队。这样就能在扫描前攒下一批已标记对象，更好地利用 CPU 缓存。当一个 span 内已标记的对象超过 12.5% 时，GC 会在 x86-64 上用 SIMD AVX-512 指令，将扫描速度提高到原来的 4～8 倍。Yuasa-Dijkstra 混合写屏障在程序覆写指针时同时标记新旧指针，确保不会遗漏仍然存活的对象。当 goroutine 分配内存的速度超过标记速度时，mark assist 会要求它们协助标记，形成背压。最后，GC Pacer 根据 `GOGC`（默认值为 100，即堆翻倍时触发）和 `GOMEMLIMIT`（运行时所管理内存的软上限）决定何时运行。

## [The Skill of Using AI Agents Well](https://www.lesswrong.com/posts/9xAwybDhtgzGYPnbs/the-skill-of-using-ai-agents-well)

文章分享了与 AI 智能体协作的实践经验，核心判断是，真正的瓶颈是人的注意力，而非 AI 的能力。因此，作者着眼于减少自己的操作负担：始终使用最好的模型并将推理强度设到最高，开启详细日志让 AI 自行排查问题，再用 git worktree 为每个 AI 会话分配单独的分支，让多个会话可以同时运行而不碰彼此的文件。可以并行的工作，例如同时测试五种场景，可以分给多个子智能体。

在权限管理方面，作者建议把显然安全的命令加入允许列表，用另一个 AI 自动评估权限请求，并在智能体需要人回复时播放提示音。新开一个会话做审查，往往能发现原会话漏掉的问题。集中查看所有会话的仪表盘，则能让人迅速找到正在等回复的那一个。作者也把搭建数据库、测试界面等准备工作全权交给 AI，发现模型表现变差时就切换服务商，并尝试跨会话记忆系统，不过还没找到真正满意的方案。

## [The unwritten laws of software engineering](https://newsletter.manager.dev/p/the-unwritten-laws-of-software-engineering)

文章总结了七条软件工程师往往要付出高昂代价才学得会的规则。如果生产环境刚部署就出故障，先回滚再调查，别花几个小时证明自己的改动与故障无关。成功从备份恢复过，备份才算真正存在。你还要知道最多可能丢失哪个时间段的数据、谁有权恢复，以及随着数据增长实际要恢复多久。日志也难以拿捏：有时出了故障才发现信息太少，有时日志冗长，却缺少跨服务追踪所需的统一请求 ID。

凡是涉及数据的改动，都要有经过演练的回滚方案，因为从未执行过的方案很可能在需要时失效。外部依赖迟早会出故障，所以应了解限流条件，测试服务不可用时的行为，并准备缓存、队列或用户通知方案。如果两个可用性都是 99.9% 的系统串联，故障彼此独立且两者必须同时可用，整体可靠性就只有约 99.8%。有风险的操作要遵守「四眼原则」，请另一个人一起检查。把自己的做法讲出来，往往就能主动发现错误。最后，没有什么比临时方案更长久，所以临时方案也应当简单、范围有限、写得干净，尽量避免东拼西凑。

## [Big tech engineers need big egos](https://www.seangoedecke.com/big-tech-needs-big-egos/)

Sean Goedecke 反驳了科技行业容不下强烈自我意识的流行观点。他认为，要在大型公司立足，工程师得有足够强的自我信念。他们每天都要面对自己的错，以及复杂到几乎看不懂的代码库，因此得相信再棘手的问题也能解决。在组织中，自信让工程师能在充满不确定性的情况下保持清晰的技术立场，作出不受欢迎却影响数百名同事的决定，也敢于指出高层的误解。

矛盾之处在于，高效的工程师也得懂得在组织架构面前放下自我。项目被砍、在内部政治争论中落败，或面对含糊不清的决定，都得接受而不心怀怨恨。作者称这种人为「变色龙」：面对同事敢于表态，同时尊重组织层级。他也认为，职业倦怠的根源并非工作太多，而是付出得不到认可，尤其是技术上正确的决定因触犯组织政治而受到惩罚时。这种平衡很难维持，也解释了优秀的资深工程师为何始终稀缺。

## [Sorting algorithms](https://simonwillison.net/2026/Mar/11/sorting-algorithms/)

Simon Willison 分享了用 Claude Artifacts 制作排序算法动画演示的过程。一开始包括冒泡排序、选择排序、插入排序、归并排序、快速排序和堆排序。收到补充 Timsort 的要求后，Claude 自行克隆了 GitHub 上的 CPython 仓库，阅读 `Objects/listobject.c` 中的源码和 `Objects/listsort.txt` 中的文档，再着手实现。但 GPT-5.4 Thinking 审查后认为，这只是一种受 Timsort 启发的简化版自适应归并排序，还称不上完整实现。这说明让 AI 模型相互审查很有价值。

经过几轮界面调整后，演示增加了「Run all」按钮，让七种算法在网格中同场竞速。界面实时显示比较和交换次数，并为不同操作配色：粉色表示比较，橙色表示交换，红色表示枢轴，紫色表示已排序部分。试跑时，Timsort 最先完成，后面是快速排序和归并排序，冒泡排序最慢。文章展示了如今的 AI 工具如何仅靠对话和反复调整，就能快速做出交互式学习内容。

### Bonus

**图片：**
![12 Claude Code Features Every Engineer Should Know](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F438c4c2f-0fa8-4748-9953-b63fd69674f4_2508x3000.png)
![How does REST API work?](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F75e97a13-b186-4f16-ab59-f9a96867f744_1899x1536.jpeg)
![7 Key Load Balancer Use Cases](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0169578f-af50-4b3a-b8ed-542ee7ebf80f_2250x2814.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

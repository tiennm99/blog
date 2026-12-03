---
title: "Newsletter #90"
date: 2026-03-16
tags: ["AI-Assisted", "Newsletter", "Compiler", "AI Agents", "Performance", "System Design", "Nghề nghiệp"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #90。*

## [Against Query Based Compilers](https://matklad.github.io/2026/02/25/against-query-based-compilers.html)

基于查询的编译器（query-based compiler）如今很流行，matklad 在这篇文章里指出了这种设计暗藏的问题。基本思路很简单，把一次编译看成一张函数调用图。某个输入变化时，只需重新计算从该输入到根查询路径上的节点。如果中间结果没有变化，还可以“提前截断”（early cutoff）。不过，更新时需要做的工作量至少要覆盖输出的变化。以哈希或加密等具有“雪崩效应”（avalanche）的运算为例，改一个字符就会改变几乎整个结果，增量计算也就失去了作用。作者认为，这种模型的效果受源语言自身的依赖结构限制。

对比 Zig 和 Rust 就能看清这一点。Zig 要求显式声明所有名称，所以每个文件都可以独立、并行地做语法分析和名称解析。Rust 的宏会生成新代码，名称解析则覆盖整个 crate，因此在 `a.rs` 中加一行就可能改变 `b.rs` 的分析结果。trait 系统甚至依赖其他文件中*不存在*相冲突的 `impl` 块。作者建议在设计语言时，尽量让编译工作能按 map-reduce 的方式切分成彼此独立的大块，只把查询用作备用方案，并尽可能推迟到编译流程的后段才使用。

## [The Great Developer Divide: How AI Is Reshaping the Software Job Market Into Three Tiers](https://itrevolution.com/articles/the-great-developer-divide-how-ai-is-reshaping-the-software-job-market-into-three-tiers/)

IT Revolution 的文章认为，AI 并没有终结编程这个职业，而是正把软件就业市场分成三个层级，而那些年薪 15 万美元、面向“水平不错的 Java 开发者”的稳定岗位正在逐渐消失。**顶层**（25 万至 50 万美元，甚至更高）面向具备战略性系统思维、能协调 AI 并能作出架构判断的人。**混合中层**（15 万至 30 万美元）把技术与产品、设计或运维结合起来，出现了 fleet supervisor（负责监督整队 AI 智能体）和智能体专家等新角色。**容易被自动化的层级**（8 万至 13 万美元，正在收缩）包括重复性的编程工作，同时受到 AI 和全球劳动力的挤压。

在作者看来，AI 并没有直接抢走工作，而是加快了经济力量对岗位的影响，使常规工作越来越不值原来的薪资。这类似制造业曾出现的就业两极分化，只是速度快得多。招聘工程师的需求仍在增长，变的是岗位需要什么样的人。文章强调的技能包括编写提示词、掌握 AI/ML 基础、设计系统、快速阅读代码、判断何时该把任务交给 AI，以及有意识地审视 AI 输出。作者建议开发者主动选择自己想进入的层级，把专门领域的知识培养成竞争优势。

## [Engineering Speed at Scale — Architectural Lessons from Sub-100-ms APIs](https://www.infoq.com/articles/engineering-speed-scale/)

InfoQ 的文章认为，低延迟并非来自对几行代码的微调，而是有意设计的结果，应该像安全性和可靠性一样被当成产品特性。系统规模大时，各个服务多耗费的几十毫秒会叠加起来，拉低转化率。核心工具是**延迟预算**（latency budget），把 100 ms 的目标分配到边缘层、网关、服务逻辑、数据访问和网络等环节。这样，每项新功能都得回答：“哪一层能让出几毫秒？”作者也指出，延迟通常来自网络跳数、JSON 序列化开销、缓存未预热、查询缺少索引以及依赖的服务响应慢，而不是来自“慢代码”。

主要技术手段包括通过 `CompletableFuture` 做异步并行调用（async fan-out），并谨慎设定线程池大小。缓存采用两层，先查本地 Caffeine，再查 Redis，最后才访问数据库，同时制定缓存失效策略并对敏感数据分类。熔断器和超时也要与预算匹配，让请求快速失败，减少无谓等待。可观测性是必备条件，要跟踪 p50、p95、p99 延迟分位数，使用分布式追踪，并根据错误预算消耗速率发出 SLO 告警，以便及早发现性能下降。最后，作者强调，要让系统长期保持速度，靠的是团队文化。整个团队共同对延迟负责，并把性能问题纳入设计审查和发布流程。

## [Can AI Agents Build Real Stripe Integrations?](https://stripe.com/blog/can-ai-agents-build-real-stripe-integrations)

Stripe 想知道 AI 智能体能否独立完成整套支付集成，因为支付集成“基本正确”也意味着失败。他们制作了一套基准测试，包含 11 个模拟真实项目的环境，配有代码、数据库、脚本和测试用 API 密钥，并通过 API 和界面自动测试来评分。任务分三组：仅后端任务（迁移数据、升级 API 版本）、全栈任务（必须通过浏览器提交），以及针对 Checkout 或订阅等单项功能的专项练习（“gym”）。所有模型都在同一套基于 goose 的控制框架中运行，MCP 服务器提供终端、浏览器和文档搜索工具。

结果超出预期。Claude Opus 4.5 在四项全栈任务中的平均得分为 92%。GPT-5.2 则在专项练习组领先，两项任务得分为 73%。智能体把旧的 Card Element 集成升级到 Checkout，自行使用 Stripe Link 完成测试交易，还从已有的 Checkout 界面正确反推出 80% 以上的 API 参数。不过，它们应对模糊情况的表现仍不理想。例如，智能体把虚构数据引发的 400 错误当成端点正常工作的迹象，有时在浏览器操作卡住时就放弃了，尽管刷新页面就能解决。Stripe 在自己的 AI 工具包中公开了这套基准测试，让社区一起改进智能体工具。在制作测试的过程中，它已经帮 Stripe 发现并修复了一些文档错误。

### Bonus

**图片：**
![CPU vs GPU vs TPU](https://substackcdn.com/image/fetch/$s_!SFnp!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdf0d363e-62b7-4b3f-940d-d19f7a55c610_3000x3900.png)
![How OAuth 2 Works](https://substackcdn.com/image/fetch/$s_!ipY-!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2931d40e-cce8-4ecd-a520-b5f80679c315_2528x3626.png)
![How Distributed Tracing Works at the High Level?](https://substackcdn.com/image/fetch/$s_!Ehq9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4f417b56-c66c-45fd-8308-dab9af381ced_2252x2752.png)
![Top 4 API Gateway Use Cases](https://substackcdn.com/image/fetch/$s_!4UUW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0357d808-5db9-4e18-8262-8dee58fd697d_2508x3000.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

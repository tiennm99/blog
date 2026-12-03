---
title: "Newsletter #120"
date: 2026-07-08
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Go", "Java", "Performance", "Security"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #120。*

## [Lessons from building Claude Code: How we use skills](https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills)

Anthropic 的 Claude Code 团队成员 Thariq Shihipar，总结了团队构建和使用数百个内部技能后学到的经验。核心观点是，技能不只是一份写着指南的 Markdown 文件，而是一个完整的目录，可以容纳脚本、资源、参考数据、hook 和配置。这样的组织方式支持渐进式披露（progressive disclosure）。智能体先读 `SKILL.md`，等任务确实需要时再打开补充文档或脚本，从而保持上下文精简。作者把技能分成九类：库和 API 文档、产品验证、数据分析、流程自动化、代码脚手架、代码审查、CI/CD、运维手册，以及基础设施运维。

编写技能时，文章建议略过 Claude 已经知道的内容，着重说明怎样让它跳出默认的思路。尤其要写好 gotchas 部分，在每次遇到实际错误后，逐步记录智能体容易漏掉的问题、约定和例外。应当说明目标，避免僵硬地规定每一步。提供日志或 JSON 文件等记忆机制，以便在会话之间保留状态，再附上辅助脚本，让智能体组合现成的操作，省去靠推理重新实现每个动作的工夫。大型团队可以把技能直接放进仓库，也可以通过内部插件市场分发。大家按需安装，就不会把上下文塞得太满。还可用 hook 跟踪使用情况，从中找出并移除覆盖范围过大或很少调用的技能。

## [Bulkhead Pattern - Go](https://dev.to/kamal_namdeo/bulkhead-pattern-go-362c)

Kamal Namdeo 介绍了 Go 中的隔舱模式（Bulkhead Pattern），按依赖项隔离资源，避免一个服务变慢或出错时耗尽整个系统的 goroutine、连接和等待时间。各后端服务分别拥有自己的隔舱，所有 HTTP 调用不再共用 `http.DefaultTransport`。隔舱有三层：用信号量限制正在处理的请求数（用 `TryAcquire` 在满载时立即拒绝），通过 `MaxConnsPerHost` 设置独立连接池，防止单个主机占满 TCP 连接，以及设置严格的超时，让对端出故障时能及时释放资源。这样，即使认证服务堵塞，支付和 S3 仍能正常运行。

文章也介绍了怎样计算并发限制。利特尔定律（Little's Law）描述平均并发请求数、吞吐量和平均耗时的关系。用 p99 再加 30% 余量，是这篇文章推荐的配置经验，并非定律本身。依赖越慢，为保持相同吞吐量所需的并发槽位就越多。可以用超时限制故障的影响范围，例如 `ResponseHeaderTimeout`（约为 p99 的 1.2 倍）、覆盖请求全生命周期的 `Client.Timeout`、一到两秒的 TCP 握手超时，以及用 SLA 减去下游延迟所得的 `QueueTimeout`。作者还提醒了几个 Go 常见问题。等待网络的 goroutine 不占用 CPU，因此 `runtime.NumCPU()` 不适合用来确定 I/O 任务的并发量。响应体要读完再关闭，才能复用连接。`MaxIdleConns` 应设为各主机空闲连接限额的总和，避免依赖项之间相互挤占连接。

## [Max Consecutive Ones](https://dev.to/jaspreet_singh_86ae1740ac/max-consecutive-ones-13mj)

Jaspreet Singh 讲解了一道基础 LeetCode 题：给出一个二进制数组，求最长连续 `1` 序列的长度，解法用 Java 编写。穷举法是在每个值为 `1` 的位置继续向后扫描，数出当前序列的长度并更新最大值。这个做法在面试里容易说明，却会多次扫描同一个元素，因此时间复杂度为 `O(N²)`，空间复杂度只有 `O(1)`。

最优解基于一个简单观察。遇到 `1`，连续序列才会延长。出现 `0`，序列立即中断。所以只要知道当前序列有多长就够了。维护两个变量，一个记录当前长度，一个记录见过的最大长度。遇到 `1` 就增加计数并更新最大值，遇到 `0` 就把计数重置为零。算法只遍历数组一次，时间复杂度为 `O(N)`，空间复杂度为 `O(1)`，无须嵌套循环。作者认为，认出“维护当前序列、更新最大值、条件不再满足时重置”这个模式，有助于迅速解决其他关于最长连续片段的面试题。

## [double, BigDecimal, or Fixed-Point?](https://blog.frankel.ch/bigdecimal-vs-double/)

Stefano Fago 反驳了“处理金额一律用 `BigDecimal`”或“`double` 有问题”之类的口号。按照 IEEE 754，`double` 是近似表示数值的二进制浮点类型，无法精确表示 `0.1` 等十进制值，这是一项有意的取舍。数据本来就是近似值时，例如在数据分析、机器学习或仿真中，`double` 往往合适，因为速度快，能直接在硬件上运算。应按误差阈值比较，避免直接用 `==`，还要处理 `NaN` 和 `-0.0`。如果要减少累积误差，可以用 Kahan 求和、Neumaier 求和、成对求和或 `Math.fma()`。

需要十进制精度、明确的舍入规则和可审计性时，例如计算税费、开具发票或记账，`BigDecimal` 更合适，代价是需要分配对象并进行任意精度运算。它也有不少易踩的坑。`new BigDecimal(0.1)` 会带入 `double` 的误差，应该用 `new BigDecimal("0.1")` 或 `BigDecimal.valueOf(0.1)`。对象不可变，记得接收返回值。做数值比较时也要注意，`equals()` 还会比较标度（scale），通常应按需要用 `compareTo()`。高性能金融系统可以用 `long` 做定点数，将 `19.99` 存成 `1999` 分，用 `Math.addExact` 或 `multiplyExact` 检测溢出，再在系统边界转回 `BigDecimal`。作者还提醒，JSON 序列化可能会丢失标度，并行 `DoubleStream` 的结果可能无法复现。该选哪种数值类型，要看具体业务的精度要求、舍入规则和性能约束。

## [Can Java Microservices Be As Fast As Go? A 2026 Benchmark Update](https://medium.com/helidon/can-java-microservices-be-as-fast-as-go-a-2026-benchmark-update-e16a2e262fc4)

六年后，Mark Nelson 再次追问，一个小型 Java 微服务能和 Go 一样快吗？作者将用 `net/http` 的 Go 1.26.3，与运行在 Oracle JDK 26.0.1 上、用虚拟线程处理请求的 Helidon SE 4.4.1 比较，另测了一个使用 Leyden AOT 缓存的版本。服务刻意保持精简，使用合成负载。端点生成 7、128、2,048 或 8,192 字节的输入，按 `WORK_FACTOR=10` 执行转大写、转小写、反转字符串和计算 CRC32，再返回 JSON。两边依次运行，分别预热，并关闭日志。正式测量前，作者发现 Helidon 在复用 HTTP/1.1 连接并返回较大响应时，最低延迟约为 44–48 ms。开启 `tcpNoDelay(true)` 后，这一问题就消失了。

结果中最值得看的是性能曲线的形状，而不是“Java 胜过 Go”这个结论。在数据量小、并发度低的情况下，三种配置的性能处于同一水平。并发连接数和数据大小增加时，Java 的扩展性明显更好。数据大小为 2 KB 时，Go 的峰值约为每秒 17,000 个请求，普通 JVM 配置约为 39,500 个，Leyden AOT 约为 41,600 个。Leyden AOT 在所有数据大小下的峰值吞吐量都最高。Go 在数据最小的几个场景中紧随其后，但在任何一个测试组合中都没有领先。作者强调，应该用实际工作负载自行测量，避免仅凭这些数字制定全公司的语言政策。运行时、框架、硬件、预热、日志和套接字设置，往往与语言同样重要。

## [Stop Using Conventional Commits](https://sumnerevans.com/posts/software-engineering/stop-using-conventional-commits/)

Sumner Evans 反对 Conventional Commits，认为这种格式放错了重点。提交消息中最重要的是作用域（scope），也就是被修改的代码区域、子系统、包或服务。阅读提交历史的人通常正在做 rebase、调试或调查故障，需要立刻知道系统的哪一部分刚发生了变化。但 Conventional Commits 把 `fix`、`feat` 和 `chore` 等变更类型放在最前面，作用域则是可选项。变更类型通常从描述中就看得出来，有时还会引发争论，因为一个提交可能同时修复问题、重构代码并加入功能。

文章逐一反驳了 Conventional Commits 承诺的好处。从提交历史自动生成变更日志，效果往往不好。变更日志面向用户，提交日志面向开发者，两者所需的详细程度不同。按语义化版本自动升级版本号，也容易在撤销提交、不兼容改动被较晚发现或后来得到修正时出错。根据提交类型触发流水线还有安全风险，自动化应依据实际改动的文件，而不是人手输入的标题行。作者推荐像 Linux、FreeBSD、Git、Go 和 Node.js 那样，把作用域放在提交消息的开头，采用 `scope: 描述` 这种格式，例如 `net/http/cookiejar: add godoc links`，让作用域反映各项目自身的结构。

## [Stop using JWTs!](https://gist.github.com/samsch/0d1f3d3b4745d778f78b230cf6061452)

Sam Schlinkert 建议浏览器登录优先使用服务端会话，因为相比自行实现无状态 JWT 机制，撤销授权、退出登录和管理会话生命周期通常更简单。不过，gist 中称 JWT 规范只适用于有效期不超过约五分钟的令牌，这一说法有误。RFC 7519 没有设定这个上限。JWT 是承载声明的格式，安全性取决于协议、密钥和验证方式，不能断定所有 JWT 用法都不安全。

文章提醒，在 `localStorage` 中保存凭据，可能扩大 XSS 的影响。采用 Cookie 会话时，`Secure` 和 `HttpOnly` 都是有用的保护措施，但仍需根据架构处理 CSRF、XSS 和会话过期。确实需要 JWT 时，RFC 8725 要求限制可接受的算法，并验证签名和签发者、受众等声明。PASETO 的设计更注重安全，但也无法自行解决所有会话管理问题。对初学者来说，实用的做法是先用框架内置的会话机制，配合带 `Secure` 和 `HttpOnly` 的 Cookie，以及 Redis 或数据库等会话存储。只有存在明确的撤销需求或信任边界时，再加入专用令牌。

### Bonus

**图片：**
![The AI Agent Stack, Explained](https://substackcdn.com/image/fetch/$s_!N2N1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5edb76e4-d060-48d2-bd73-afe04f1cff5a_1284x1536.jpeg)
![Understanding Git Reset Modes](https://substackcdn.com/image/fetch/$s_!wI2g!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F148840a3-d7df-4308-adad-c227f4d280e8_2360x2960.png)
![How NAT Works](https://substackcdn.com/image/fetch/$s_!CKOS!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8d2521b0-1dd8-4b28-afbd-34f2bb44ee50_2360x2960.png)
![SLMs vs. LLMs, Clearly Explained](https://substackcdn.com/image/fetch/$s_!HMwY!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6af9e24b-9be2-4a45-9f81-14ec6f4330ca_2484x3002.png)
![Single Agent vs. Multi-Agent Architecture](https://substackcdn.com/image/fetch/$s_!Z5zI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5233378c-3c59-40b1-9de2-6515b9d3e928_2484x3002.png)
![7 Permission Modes Every Claude Code User Should Know](https://substackcdn.com/image/fetch/$s_!U8C6!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1b849efb-0467-4a5d-b735-f2296b125e9f_2484x3002.png)

**视频：**
[Running LLMs Locally for Learning and Privacy](https://www.youtube.com/watch?v=U8lGbSaCCYI)
> ByteByteGo 的视频解释了为什么在个人电脑上运行 LLM 有利于学习、试验和保护隐私：数据无须发给外部服务，可以离线使用，也更容易控制成本。视频还介绍了 Ollama、LM Studio、MLX-LM、vLLM 和 SGLang 等工具，适用于从个人试验到高性能推理服务的不同目标。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #75"
date: 2025-12-28
tags: ["AI-Assisted", "Newsletter", "System Design", "Microservices", "Linux", "Load Balancing", "High Availability"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #75。*

## [Front-End vs. Back-End vs. System Design – What's the Difference in Interviews?](https://designgurus.substack.com/p/front-end-vs-back-end-vs-system-design)

前端、后端和系统设计面试考察的技能相差很大，因此每一轮都需要采用不同的准备方法。前端面试围绕客户端展开，涉及 HTML、CSS、JavaScript，通常还包括 React 等框架。这一轮对复杂算法的要求较少，更侧重响应式设计、CSS 优先级、浏览器如何渲染页面、JavaScript 异步编程和加载时间优化等专业知识。后端面试更接近传统技术面试，除了数据结构、LeetCode 风格的算法题和复杂度分析，还考查 API、数据库（SQL 和 NoSQL、索引、模式设计）、缓存和消息队列。系统设计面试从全局出发，考查你能否从头设计出一个实用、可扩展、可靠且易于维护的系统。

作者用建房来打比方。前端像室内设计，决定房间看起来如何、给人怎样的感受。后端像结构和地基，决定房子能否稳固并正常使用。系统设计则像规划整个住宅区，决定房屋、道路和配套设施的位置。准备前端面试时，可以自己做几个小项目，复习浏览器和 HTTP 的基础知识。后端准备的重点仍是练习算法并打牢数据库基础。

## [Why Starting with Microservices Can Be Your Biggest Architectural Mistake](https://designgurus.substack.com/p/why-starting-with-microservices-can)

微服务常被视为“标准做法”，但新项目从微服务起步，是一种常见且代价高昂的错误。适合 5,000 名工程师的做法，对五人团队往往有害。作者的主要建议是“单体优先”。单体架构最大的长处是简单，所有代码放在一处，只需部署一次。函数在同一个内存空间中调用，可以立即执行。微服务则带来三个棘手的问题。首先，网络并不可靠，函数调用变成了要处理重试和超时的分布式系统问题。其次，每个服务都有自己的数据库，无法跨库 JOIN，只能在代码中自己拼接数据。最后，10 个服务就意味着 10 条构建流水线、10 台要监控的服务器和 10 处要翻查的日志。

刚起步时，我们也不知道该怎么拆分系统。重构单体只需在目录之间移动文件，重构微服务则需要修改 API 契约、迁移数据库，并协调多次部署。折中的方案是模块化单体，将一个代码库有条理地拆分成 `/src/users`、`/src/orders` 等模块，仍在同一个运行时中运行。这样既能让结构像微服务一样清晰，也能省去它的运维负担。只有在团队规模已经很大（约 100 人）、不同功能有不同的扩展需求，或需要使用多种技术时，才考虑改用微服务。不要过早优化，等到真正感到痛点时再说。

## [The Linux kernel is just a program](https://serversfor.dev/linux-inside-out/the-linux-kernel-is-just-a-program/)

Linux 内核常被视为神秘的“黑箱”。文章用实际实验来解释它。内核本质上提供一层抽象，让程序能方便、安全地使用硬件。它提供与硬件交互的统一 API，管理程序如何使用 CPU、内存和其他资源，并控制访问权限。最贴切的类比是把内核看作计算机的“运行时”。在大多数发行版中，内核就是一个几 MB 大小的压缩文件，例如 `vmlinuz-…`，放在 `/boot` 目录下。

作者把内核文件复制出来，用 QEMU 运行。内核约 2 秒完成启动，然后因找不到根文件系统、无法把控制权交给 init 程序而触发 kernel panic。这正是预期行为。随后，他用 Go 写了一个简单的 init 程序，将其打包到一个最小化的 initramfs 中，再次启动。这次内核以 PID 1 运行了 Go 程序。实验让读者认识几个重要概念。Linux 发行版不过是内核加上程序和配置文件。进程是正在执行的程序，PID 是进程的标识。init 是第一个进程，负责启动其他程序。它也是用户空间中运行的第一个程序，内核启动后会把控制权交给它。这种动手方法有助于建立对 Linux 如何运转的心智模型。

## [Why Your Load Balancer is the Bottleneck (and How to Fix It)](https://designgurus.substack.com/p/dont-let-your-load-balancer-crash)

分布式系统有一个悖论：你添加负载均衡器，让流量均匀分散到应用服务器，但产品快速增长后，它自己又成了瓶颈。应用服务器仍正常运行，数据库还有余力，用户却在抱怨页面缓慢甚至打不开。作者认为，这正是初级开发者和资深架构师的区别。很多人知道如何添加负载均衡器，却很少有人知道，当问题出在负载均衡器本身时该怎么做。文章解释了这种现象的原因，并介绍了大型科技公司采用的五种扩展策略。

其中几种做法包括用 DNS 轮询（DNS Round Robin）在 DNS 层就分散流量，在第 4 层和第 7 层路由之间选择以减少处理量，以及使用直接服务器返回（DSR），让服务器把响应直接发给客户端，无须再经过负载均衡器。每种做法都有取舍。DNS 轮询简单，但变更传播得慢。第 4 层路由比第 7 层快，但功能较少。DSR 节省带宽，但网络配置较复杂。掌握这些策略，可以让负载均衡层与应用服务器一起横向扩展，避免它成为整个系统的瓶颈。

## [The High Availability Blueprint: Designing Systems That Never Sleep](https://designgurus.substack.com/p/the-high-availability-blueprint-designing)

高可用性（HA）是在终究会出故障的硬件之上构建“永不休眠”的系统。除了预防故障，还要在故障发生时让用户感知不到。可用性通常用“几个 9”来衡量。99% 意味着每年约有 3.65 天停机，99.9% 约为 8.76 小时，99.999% 则只有约 5 分钟。每增加一个 9，难度和成本都会大幅增加。核心理念是“假设一切都会出故障，并为此做好准备”。最大的威胁是单点故障（SPOF），也就是某个组件一旦故障，整个系统就会停摆。解决办法是冗余，为关键组件配备副本。

主要技术包括带健康检查的负载均衡，自动将故障服务器从流量分发池中移除，以及 Leader-Follower 模式的数据库复制，出现故障时将 Follower 提升为 Leader。故障切换有两种做法。主备模式（Active-Passive）简单，但备用机器几乎一直空闲，比较浪费。双活模式（Active-Active）能充分利用硬件，但更加复杂。在两台机器的配置下，其中一台故障时，另一台必须能承受全部负载。此外，限流（超出阈值时返回 HTTP 429）能避免流量激增引发连锁故障。要达到五个 9，还需要把服务器分布在不同地理区域，以应对局部灾害。贯穿全文的一句话是“Two is one, and one is none”，也就是任何时候都要有后备方案。

## Bonus

### 图片

![Common Network Protocols Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!ETm5!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2112a03d-cc48-4db5-9740-94adc1a7efbf_2360x2920.png)
![8 Popular Network Protocols](https://substackcdn.com/image/fetch/$s_!5bFA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F722913d5-a10f-44c2-98ed-edc27a92a137_1444x1882.jpeg)
![9 best practices for developing microservices](https://substackcdn.com/image/fetch/$s_!pen8!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F22fdf2d2-5ce5-4c2b-90f9-3bcfcecb5fc1_1370x1536.jpeg)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

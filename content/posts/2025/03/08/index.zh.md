---
title: "Newsletter #6"
date: 2025-03-08
tags: ["AI-Assisted", "Newsletter", "LLMs", "Java", "Redis", "Rate Limiting", "Problem Solving"]
categories: [ "Newsletter" ]
---

*祝所有女生 3 月 8 日国际妇女节快乐，今天过得愉快，往后也一直开心幸福！*
*女孩子生来就是要被爱的 :>*
*欢迎阅读 Newsletter #6。*

## [How I use LLMs as a staff engineer](https://www.seangoedecke.com/how-i-use-llms/)

GitHub 的 Staff Engineer Sean Goedecke 列举了自己在日常工作中实际使用大型语言模型（LLM）的方式。对于在生产环境运行的代码，他主要用 Copilot 做代码补全，效果很好，尤其适合函数参数和数据类型这些重复性的内容。在 Ruby on Rails 等自己擅长的领域，他仍然写得更好。需要在不太熟悉的地方做小改动时，比如修改某个 Go 服务或 C 库，他会更多地依赖 LLM，直接问“这段代码符合这门语言的惯用写法吗”，但一定会请该领域的专家审查。对于用完即弃的代码，比如只在自己电脑上运行的研究代码，他几乎全交给 LLM 写，估计速度能提高到原来的 2 到 4 倍。

在他看来，LLM 最大的价值是在学习新领域时充当随叫随到的导师。他会接着问下去，然后亲自记下刚学到的内容，请模型指出自己理解有误的地方。他也会把 LLM 当作调试的最后一招（只问一次，不来回纠缠），还会请它检查长文档里的拼写和逻辑错误。在自己熟悉的领域，他不会把整个 pull request 交给 LLM 写，也不会让它起草 ADR 或重要的技术文档，而且还没用它来了解大型代码库。

## [Software development topics I've changed my mind on after 10 years in the industry](https://chriskiehl.com/article/thoughts-after-10-years)

亚马逊的软件工程师 Chris Kiehl 用三份短清单回顾了十年的从业经历，接续四年前发表的同主题文章。他改变看法的事情包括以下这些。简单性需要持续维护。能应付复杂性没什么值得骄傲的。对于水平参差不齐的团队，静态类型语言必不可少。Java 的优点恰恰在于它够无聊。大部分编程工作应当在写下第一行代码之前完成。“优雅”算不上真正的衡量标准。优秀的管理者无可估价。如果工作负载刚好符合 DynamoDB 的能力范围，它就是个不错的选择。

他也补充了一些新观点。软件工程主要是沟通。觉得一件事容易，往往说明你还没理解它。应该给年轻开发者留出试错的空间。应尽量避开 ORM，直接写 SQL。把系统建在 Serverless Functions 上，长远来看会后悔。分布式锁仍然难得让人费解。测试代码里的注释永远不嫌多。他仍然坚持的一些看法是，测试覆盖率无法反映代码质量，单体架构（monolith）依然可行，采用微服务需要有理由，不该成为默认选择，而且大多数项目并不需要像人们想象的那样“扩展规模”。

## [Looking Under the Lamppost (On Problem-Solving)](https://edbatista.com/2025/01/looking-under-the-lamppost-on-problem-solving.html)

Ed Batista 用一个老笑话开头。有人把钥匙掉在院子里，却跑到路灯下找，因为“这里更亮”。在他看来，我们解决问题时也常常这样，挑自己想解决的问题，把真正需要解决的问题搁在一边。原因通常不难理解。真正的问题超出了自己的专业范围，或者要花太多时间，而我们想靠划掉几个小任务让自己感觉“有生产力”。还有一种可能是问题没有答案，于是我们害怕失败和丢脸。

作者并不主张自责，但他强调，如果只挑小的、简单的、确定能解决的问题，就永远无法培养其他能力。只有走出舒适区，才能扩大舒适区。他区分了自信和勇气。自信来自对成功概率的判断，勇气则是意识到不尝试的代价大于失败的代价。当我们把失败视为学习的机会，用 Peter Attia 的说法就是“排除一些可能性”，就会发现，一直在路灯下打转才是真正的风险。有意义的问题，其答案只在外面的黑暗里。

## [Sliding Window Log Rate Limiter (Redis & Java)](https://foojay.io/today/sliding-window-log-rate-limiter-redis-java/)

Raphael De Lio 介绍了如何用 Redis 和 Java 构建基于滑动窗口日志（Sliding Window Log）算法的限流器。固定窗口计数器（Fixed Window Counter）把时间划分为固定区段。滑动窗口日志则记录每个请求的时间戳，只计算滑动窗口内的请求（例如最近一秒或一分钟内的请求）。这样就能平滑地应用限额，每个固定区段结束时也不会突然重置。自 Redis 7.4 起，`HEXPIRE` 命令可以为哈希中的单个字段设置过期时间，实现就变得很简单。每个客户端使用一个单独的哈希。每个有效请求对应一个字段，经过一个窗口长度后自动过期，而 `HLEN` 可以查出当前的请求数。达到限额后，新请求会被拒绝。

实现使用 Jedis 库。为了让 `HSET` 和 `HEXPIRE` 一起执行并减少网络往返，代码把这两条命令放在同一个事务中。但读取 `HLEN` 和检查阈值的步骤在事务之外，因此多个并发请求仍有可能同时通过检查。每个字段使用随机 UUID，避免多个请求在同一毫秒到达时发生冲突。文章最后用 Redis TestContainers、JUnit 5 和 AssertJ 编写了一组测试，覆盖限额以内、超过限额、滑动窗口移过之后，以及多个客户端并发访问等情况。

## [Project Loom: Structured Concurrency – Java](https://foojay.io/today/project-loom-structured-concurrency-java/)

Mahendra Rao B 介绍了结构化并发（Structured Concurrency）。这是 Project Loom 的一项特性，最初在 Java 19 中以孵化特性（JEP 428）的形式出现，后来在 Java 21（JEP 453）和 Java 23（JEP 480）中以预览特性的形式提供。核心思路是，主任务拆分出多个并发执行的子任务后，必须等这些子任务完成才能继续。这样就能保留任务的父子关系，减少与取消或终止任务有关的错误。在讲解 API 之前，文章先复习了进程、线程、同步、死锁和信号量等基础概念。

API 的核心是 `java.util.concurrent` 包里的 `StructuredTaskScope` 类。用 try-with-resources 创建作用域，用 `fork` 启动各个子任务，再用 `join` 等待它们完成并处理结果。它有两个现成的子类。`ShutdownOnSuccess` 会在一个任务成功时取消剩下的任务，适用于只需要第一个成功结果的场景。`ShutdownOnFailure` 会在一个任务失败时取消所有任务。你也可以继承这个类来定义自己的策略。调试时，`jcmd <PID> Thread.dump_to_file -format=json <file>` 命令可以用 JSON 格式导出线程信息。主要好处是任务更容易管理，错误处理方式一致，资源会自动清理，也不会再有被遗忘的任务留在后台运行。

## [Taking Out the Trash in Java](https://medium.com/@benweidig/taking-out-the-trash-in-java-19bcc0c7bd0c)

Ben Weidig 概述了 JVM 的垃圾收集（garbage collection，GC）机制。C/C++ 需要手动分配和释放内存，JVM 则会自动找出已无引用的对象并回收它们。不过，这一过程有开销，可能影响性能。文章解释说，堆是存放对象的地方。按分代假说，堆分为年轻代（Eden 和两个 Survivor 区）与老年代。此外，Java 8 起用 Metaspace 取代了 PermGen。栈则是每个线程独有的区域，存放方法调用的栈帧。Minor GC 速度快，往往难以察觉，而 Major GC 可能造成较长的“stop-the-world”暂停。

随后，作者比较了几种垃圾收集器。Serial 适合单线程应用或资源有限的环境。Parallel 优先考虑吞吐量。G1 把堆划分为许多区域，是许多 JDK 版本的默认收集器。ZGC 和 Shenandoah 以极低延迟为目标，代价是占用更多 CPU。Epsilon 完全不做收集，主要用于测量。最后，作者建议减少不必要的对象创建，选择合适的数据结构，使用 try-with-resources，开启 GC 日志，并在调整堆的大小和 JVM 参数前，用 VisualVM 或 JDK Mission Control 等工具做分析。

## [How Precision Time Protocol handles leap seconds](https://engineering.fb.com/2025/02/03/production-engineering/how-precision-time-protocol-ptp-handles-leap-seconds/)

Meta 解释了随着精确时间协议（Precision Time Protocol，PTP）在数据中心时间同步中变得越来越重要，他们如何处理闰秒（leap second）。NTP 的同步精度在毫秒级，Meta 过去使用称作“smearing”的平滑处理技术，按照线性或二次公式逐步调整时钟速率，以消化闰秒。但 PTP 的精度能达到纳秒级，所以即使用线性平滑处理，服务器之间的时间偏差也会过大。

Meta 的办法是在 fbclock 库内部做平滑处理。在平滑期间，每次调用库时，库都会用一种无状态、可复现的算法对返回的时间区间作偏移处理。服务内部仍使用 TAI 时间，但可以向客户端返回 UTC 时间。尽管如此，这种做法仍会在机器之间产生明显偏差，与采用二次平滑处理的 NTP 时间源相比，偏差可能超过 100 微秒。在平滑期间经过 60 秒后，定时任务的调度也可能偏离将近 1 毫秒。因此，Meta 建议尽可能使用 TAI，尽管通常仍得在某个环节转成 UTC。Meta 也支持在 2035 年之后停止增加闰秒的提案，让整个行业可以依赖 UTC，并简化基础设施。

## [Developer philosophy](https://qntm.org/devphilo)

科幻作家兼程序员 qntm 记录了自己在一次面向新入行程序员的演讲中分享的软件开发理念。最重要的一条是，千万别让项目走到从头重写都显得很有吸引力的地步，因为到了那个时候，问题早就出现了。要留意技术债不断累积、简单改动越来越难、难以带新人上手，以及没人理解的错误等迹象。他也建议把目标设为用 50% 的时间完成 90% 的工作，因为写出能运行的代码只走完了一半的路。剩下的工作是打磨细节、处理边界情况、测试和优化性能。

接下来的原则包括，用测试或自动修复工具把好习惯落到自动化流程里，省去人工提醒。始终考虑“异常”的数据，比如永远挂起的请求、十亿行的表或空字符串，因为处理边界情况本来就是程序员的工作。有余裕时，找找有没有更简单的写法。要写容易测试的代码，做到接口清晰，副作用少。还要在微服务和单体架构之间找到平衡，只有确实有收益时才拆分服务。最后，代码在理论上要正确，也要让人一眼看得出它为什么正确，这样以后修改周边代码时才不会变得危险。

## Bonus

### Bonus 1：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[System Design: Why Is Docker Important?](https://www.youtube.com/watch?v=QEzbZKtLi-g)

### Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![JWT 101: Key to Stateless Authentication](https://substack-post-media.s3.amazonaws.com/public/images/fc4c9cac-3046-4b45-9dd8-7dccc79b4e2c_1280x1608.gif)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

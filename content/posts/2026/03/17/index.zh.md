---
title: "Newsletter #91"
date: 2026-03-17
tags: ["AI-Assisted", "Newsletter", "Go", "Performance", "Concurrency", "AI Coding", "Algorithms"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #91。*

## [How Go Slices Work Under the Hood: What Makes Them Stand Out from Other Languages](https://dev.to/ganesh-kumar/how-go-slices-work-under-the-hood-what-makes-them-stand-out-from-other-languages-42o4)

切片是 Go 中最常用的数据结构之一。看起来像个简单的动态数组，但每个切片内部只有三部分，指向底层数组的指针、长度（`len`）和容量（`cap`）。用 `[start:end]` 取子切片时，Go 无需复制数据，只创建一个指向同一底层数组的新切片，开销很低。作者用实例打印每次切分后的 `len` 和 `cap`，也解释了为什么用 `var s []int` 声明的切片值为 `nil`，`len` 和 `cap` 都为 0。

文章重点结合 `runtime/slice.go` 的源码分析 `append` 的扩容算法。切片满了以后，Go 会分配更大的数组。当前容量小于 256 个元素时翻倍，达到 256 后，增长倍数从 2 逐步降到约 1.25。Go 1.18 之前的阈值是 1024。一次追加所需的容量若超过原容量两倍，就直接跳到所需容量，再按内存分配的大小类别向上取整。重新分配很贵，因此如果预先知道所需大小，可以用 `make([]T, len, cap)` 提前分配容量。

## [Why Go Can't Try](https://niketpatel.com/essays/why-go-cant-try)

文章解释了为什么 Go 很难引入 Zig 或 Rust 那样的 `try`，并认为根源不是 Go 团队偏爱显式写法。颇具讽刺意味的是，Zig 更显式。`!Config` 之类的返回类型标明函数可能失败，编译器知道所有可能的错误，并要求全部处理。Go 却允许写 `data, _ := os.ReadFile(path)` 而不报错，`if err != nil` 的显式检查很大程度上只是惯例。Go 团队认为 `try` 会产生阅读时不易察觉的隐式退出点，但作者认为这还没触及根源。

根源是 `error` 类型。它只是一个带 `Error() string` 方法的接口，编译器不知道函数会返回哪些错误。`errors.Is()`、`errors.As()` 和 `fmt.Errorf("%w")` 都只是运行时约定。Zig 的错误集合则有限，由编译器跟踪，每个错误只是一个 16 位整数，没有额外开销，却不能携带额外上下文。Zig 用错误返回轨迹来弥补。不改 `error` 而增加 `try`，仅仅会让语法更简洁，无法获得完备的检查。但若更改 `error`，就会破坏整个标准库和所有现有的 Go 程序。因此，`if err != nil` 还会长期存在。

## [The Scheduler — Understanding the Go Runtime](https://internals-for-interns.com/posts/go-runtime-scheduler)

文章介绍 Go 运行时的调度器。调度器决定下一个运行的是哪个 goroutine，让数百万个 goroutine 在少量操作系统线程上运行。基础是 GMP 模型。G 是 goroutine，初始栈只有 2 KB，操作系统线程的栈则为 1 到 8 MB。M 是负责执行代码的操作系统线程。P 是调度上下文，带有最多容纳 256 个 goroutine 的本地队列，其数量等于 `GOMAXPROCS`。P 与 M 分开后，线程在系统调用里阻塞时，P 可以移交给别的线程，让剩下的 goroutine 继续跑。系统没有中央调度线程。goroutine 会自行暂停，进入通道的等待队列，并在结束时自行清理以供复用。

`findRunnable()` 按顺序找工作。先看 GC 任务，每第 61 次调度时从全局队列取一个 goroutine 防止饥饿，然后检查本地队列、全局队列和网络轮询器，最后再从另一个 P 窃取一半任务。找不到工作的线程会先自旋一会儿再休眠，自旋线程数也有限。文章还谈到抢占机制，包括函数开头协作式检查与通过 `SIGURG` 信号进行的异步抢占。需要保存的状态很少，切换 goroutine 只需约 50 到 100 纳秒，比切换操作系统线程快 10 到 40 倍。

## [Go String Concatenation Performance Benchmark](https://www.winterjung.dev/en/string-concat-performance-benchmark-in-go/)

作者比较了 Go 中不同字符串拼接方法的速度和内存消耗，包括运算符 `+`、`+=`、`fmt.Sprintf()`、`fmt.Sprint()`、`strings.Join()`、`bytes.Buffer` 和 `strings.Builder`，最后一种分调用与不调用 `Grow()` 预分配两种。基准测试分两个常见场景。一是字符串数量固定，比如用几个数据字段拼缓存键。二是数量可变，比如拼查询条件。源码与基准测试代码都已公开，读者可自行复现。

结论相当明确：在大多数测试场景中，调用 `Grow()` 的 `strings.Builder` 和 `strings.Join()` 最快，也最省内存。数量少而固定时，简单的 `+` 足够好，`fmt.Sprintf()` 则慢得多。拼接 256 个字符串时，最快两种办法只需约 2.6 到 2.8 微秒，仅分配一次。循环内用 `+=` 要超过 37 微秒，约用 185 KB 内存、分配 255 次，因为每次拼接都要创建一个新字符串。对初学者的建议是，在循环中拼接时用 `strings.Builder` 或 `strings.Join()`。

## [Message Passing Is Shared Mutable State](https://causality.blog/essays/message-passing-is-shared-mutable-state/)

文章认为，消息传递没有消除共享可变状态，只是把它移到别处。Edward Lee 早在 2006 年就认为“共享内存还是消息传递”是个伪选择，把协调方式从锁换成消息，只会改变错误的形态。Go 提倡“通过通信共享内存”，成了规模最大的实践。2019 年有项研究检查了 Docker、Kubernetes、etcd、gRPC 和 CockroachDB 中的 171 个并发缺陷，发现约 58% 的阻塞缺陷（goroutine 卡住）来自消息传递。Go 内置的死锁探测只能发现试验中 21 个阻塞缺陷里的 2 个。

作者认为，Go 的通道实际上是一个共享的并发队列，没有彼此独立的发送端和接收端。因此，共享状态的典型问题在这里都有对应形式，例如死锁、goroutine 泄漏、多个 goroutine 同时读取造成的竞争，以及向已关闭的通道发送消息等协议违规。Kubernetes 的一个典型缺陷是，超时后没人读取通道，子 goroutine 一直卡住。修复办法只是加入一个容量为 1 的缓冲区。即使是进程完全隔离的 Erlang，也被发现有围绕 ETS 表的竞争。ETS 是为了性能加上的共享内存。

## [Things I've Done with AI](https://sjer.red/blog/2026/built-with-ai/)

作者有约七年职业经验，也自学了约七年。他讲述了对 AI 编程从怀疑到接受的过程。过去他避开 GitHub Copilot，觉得 Cursor 言过其实，很重视架构、类型系统与维护性。转折是他开始问自己，为何需要这些。在公司，重要的是为业务创造价值。测试足够、AI 可以应付时，代码未必需要达到传统意义的“漂亮”。从 2025 年 10 月起，他不再亲自写代码，只写提示词并审查结果。

九个月里，借助 Cursor 和 Claude Code，他完成了十多个个人项目，包括把所有项目放进同一个单体仓库、将 CI 迁到 Buildkite 和 Bazel、开发能协调多个编程智能体的 Clauderon，以及制作 Discord 机器人和移动应用。工作中，AI 帮他写设计文档、开发调查工具和运维自动化。产品经理的小需求几乎可以零成本完成，剩下的工作主要是审查代码和手动测试。尽管如此，他承认这样工作很累，测试和文档也成了新瓶颈，行业需要加大对测试工具的投入。

## [Pushing and Pulling: Three Reactivity Algorithms](https://jonathan-frere.com/posts/reactivity-algorithms/)

文章比较了三种构建响应式系统的算法。系统会在数据变化时自动更新，电子表格就是直观的例子，一个单元格变动，依赖它的单元格就要重算。作者提出四个标准：高效（每个单元格最多重算一次）、细粒度（只更新真正受影响的单元格）、无不一致的中间态（glitchless），以及支持动态依赖。推式算法让每个节点通知依赖它的节点，粒度很细，但节点可能反复重算。除非对整张图做拓扑排序，否则还会暴露中间状态。拉式算法像一串嵌套函数调用，容易做到无中间错乱，也自然支持动态依赖。但它不知道哪个节点变了，只能多算一些，或依赖难以失效的缓存。

推拉结合能兼顾两者。推阶段只把受影响节点标记为“脏”，并记下要更新的输出节点，不依赖遍历顺序。随后拉阶段只重算脏节点，并清除标记。每个节点每阶段最多访问一次，复杂度是 O(n)，n 是需要更新的节点数，四项标准都能达到。限制是两次输入变化之间必须完成整个拉阶段，因此长任务要另行处理。

### Bonus

**图片：**
![Git Workflow: Essential Commands](https://substackcdn.com/image/fetch/$s_!Fevp!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Feb1ae3fa-80a7-464d-97a2-869170caaa2f_2360x2960.png)
![How can Cache Systems go wrong?](https://substackcdn.com/image/fetch/$s_!huHJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9262eb79-a1cc-4308-8f72-01fdf91e429d_1388x1782.jpeg)
![Top Cyber Attacks Explained](https://substackcdn.com/image/fetch/$s_!7p1w!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd5ebb98a-9f98-4c32-9268-2d14086569d8_2360x2960.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #130"
date: 2026-09-08
tags: ["AI-Assisted", "Redis", "Linux Kernel", "Performance", "System Design", "Data Structures", "Distributed Systems"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #130。*

## [How Anthropic runs large-scale code migrations with Claude Code](https://claude.com/blog/ai-code-migration)

把大项目迁到另一门语言，过去动辄要花数年，通常实在没有别的选择才会做。Anthropic 的案例表明，情况已经变了。Bun 不到两周就把 100 万行代码从 Zig 迁到 Rust，消耗约 59 亿输入 token 和 6.9 亿输出 token，按 API 定价约合 16.5 万美元。合并前所有现有测试都通过了，合并后仍发现 19 个回归问题，后来全部修复。二进制文件缩小 19%，性能提高 2～5%，一项内存测量从 6,745 MB 降到 609 MB。另一个案例只花了一个周末，就把 165,000 行 Python 迁成了 TypeScript。

流程分六步：编写转换规则和依赖图；挑一组样本文件验证规则；让多个智能体并行转换全部代码；运行编译循环，由智能体分别修复和复核；做冒烟测试捕捉运行时错误；最后对照原代码的行为。核心经验是，不去修代码，而是修生成代码的循环。错误反复出现时，就更新规则再重新生成，而不是逐个文件手工打补丁。要做到这一点，事先需要编译器或测试套件这样的客观「裁判」，以及能从中断处继续的工作队列。模型成本也应有意识地分配。Sonnet 等较小模型承担批量转换，Fable 或 Opus 等较大模型编写规则和复核结果。

## [The VFS](https://internals-for-interns.com/posts/linux-kernel-vfs/)

不论读取 ext4 上的文件、只存在于内核内存中的 `/proc` 文件，还是通过 NFS 读取另一台机器上的文件，程序都使用相同的系统调用和文件描述符语义。让这一切成为可能的是虚拟文件系统（VFS），它位于系统调用层和实际文件系统之间。文章把 VFS 看作「面向接口编程」的例子。在 C 里，接口就是一个装有函数指针的结构体。VFS 有四类主要对象：superblock 代表已挂载的文件系统；inode 代表其中的文件、目录或链接；dentry 将名称与 inode 关联，因为 inode 本身不知道名字；file 表示进程的一次打开操作，保有独立的读取位置。`super_operations`、`inode_operations` 和 `file_operations` 记录各文件系统特有的行为，未实现的项由 VFS 使用默认实现。

大部分工作其实由 VFS 的共用代码完成。解析 `/etc/hostname` 之类的路径时，内核逐个处理路径分量，只有 dcache 没有答案才调用文件系统的 `lookup`。缓存连不存在的名字也记下来（负 dentry），利用 RCU 可以无锁读取。读取数据也是类似的，大多只是从页缓存复制字节，无需碰磁盘。文件描述符只是各进程自己的 `struct file *` 数组中的索引。

## [Text Editor Data Structures](https://cdacamar.github.io/data%20structures/algorithms/benchmarking/text%20editors/c++/editor-data-structures/)

自己写文本编辑器时，首要问题是怎样在内存中保存文件内容。Cameron DaCamara 先列出要求：高效插入与删除、快速撤销和重做、支持 UTF-8，以及多个光标同时编辑。他据此一一排除方案。单个大字符串简单、好显示，但文件超过 1 MB 后会变慢，重新分配可能让 O(n) 变成 O(n²)，撤销与重做也很费内存。Emacs 使用的间隙缓冲区虽然简单，却不适合多光标。Rope 支持 O(lg n) 操作，但写时复制会让内存膨胀。Microsoft Word 曾使用的传统分片表，在长会话里也会被连续数组拖累。VS Code 的 piece tree 用红黑树结合了 rope 和分片表的优点。

作者沿这条路做了一个不可变的 piece tree，名为 fredbuf。纯函数式红黑树无需父指针，随时可以保存快照，所以撤销和重做可以简化为两条保存树快照的链表。CRLF 处理放在树外，通过 TreeWalker 遍历字符并检查正确性。作者总结了两点：一开始弄清约束可以省下无用功；树的可视化等调试工具能帮助项目收尾，尤其是在处理不可变红黑树上棘手的删除操作时。该库采用 MIT 许可证，只要求 C++20。

## [Scaling to 1 million concurrent sandboxes in seconds](https://modal.com/blog/scaling-to-1-million-concurrent-sandboxes-in-seconds)

Modal 重写了整个沙箱平台，并用一个惊人的数字证明成果：不到 60 秒创建 100 万个沙箱。旧系统和 Kubernetes 一样，依赖整个后端的强一致性。每项决策都需要全局协调，数据库写入也随沙箱数量增长。当需求达到数百万沙箱同时运行、每秒创建数万沙箱时，旧系统已无法水平扩展。

新做法是在多个节点上分散工作。不再用单个中央调度器串行处理，而是由多台调度服务器并行，利用内存中的数据进行负载均衡。每个 worker 都是自身状态的权威来源，定期将状态发布到 Redis，无需写入集中式数据存储。Postgres 也从沙箱创建路径中移除。原先按沙箱数量增长的 RPC 现已合成批量调用。每次创建只需两个网络跳转和一次 CPU 操作，无需中央协调，启动时间中位数低于 500 毫秒，调度延迟只有几十毫秒。工程持续了数月，先由四名工程师集中做原型，而后重新实现全部功能、监控与容器运行环境。过程中还发现并解决了批量启动容器时 Linux 内核的 `rtnl` 锁争用。

## [Making 768 servers look like 1](https://planetscale.com/blog/making-768-servers-look-like-1)

当应用需要在 PB 级数据上处理每秒数百万次查询时，一台数据库服务器已不够用。PlanetScale 指出传统方法的三个限制：副本再多，写入也都集中在一台机器上，因为预写日志（WAL）会成为瓶颈；副本只能复制数据，不能将其分开；备份一个超大型数据库可能花数小时甚至数天。解决办法是分片，将数据和查询分散到多个主库。文中将 1 PB 分成 256 个分片，每片约 4 TB，配一个主库和两个副本，共 768 台服务器。

为了不让应用开发者承担这些复杂性，应用和分片之间有一层代理负责路由：MySQL 用 Vitess，Postgres 用 Neki。它与 PgBouncer 等连接池不同，需要解析 SQL，了解数据怎样分布，决定把查询发到哪些分片，并合并结果。分布规则以 JSON（VSchema）声明，例如用 `id` 列的哈希把 `user` 表分片。应用最终只连到如 `mydb.pscale.com` 这样的地址。DNS 指向网络负载均衡器，由它把连接分给多个路由器，应用无须知道背后有 768 台服务器。

## [Branch‑Avoidant Programming](https://easylang.online/blog/branchless)

现代 CPU 会预测要走的分支，让指令流水线保持充满。猜错就要清空流水线重新执行，开销不小。文章用一个例子说明：从随机数组里筛出小于 500 的数，分支预测器很难猜中。做法是去掉 `if`，无条件把值写入目标数组，再通过 `smlen += (numbers[i] < 500);` 只在条件为真时推进索引。虽然多写了一些数据，代价却远低于预测错误。处理 100,000 个数并重复 1,000 次，在 Apple M1 上，有 `if` 的版本耗时 0.345 秒，无分支版只要 0.036 秒，快了将近 10 倍。在 Intel Xeon 上，两者分别为 0.576 秒和 0.110 秒。机器码显示，跳转指令 `b.gt`（ARM）或 `jg`（x86）变成了条件指令 `cinc` 或 `setle`，控制流得以保持直线。

编译器不会自动这样改，因为它不知道数据的特点，也不能假设原本只在某个条件下执行的写入可以安全地无条件执行。这要由开发者判断。作者建议试试快速排序，因为分区步骤本质上就是围绕枢轴有条件地移动数据。

## [Your Redis Leaderboard Is Probably Breaking Ties Wrong](https://dev.to/trungdlp/your-redis-leaderboard-is-probably-breaking-ties-wrong-39k4)

用 Redis 有序集合做排行榜很常见，但很少有人留意同分的情况。同分时，Redis 按成员名称的字典序排列，也就是由玩家 ID 决定谁排前面。顺序是确定的，却对玩家没有意义。简单修补也有问题：时间戳在同一毫秒内会碰撞，机器之间的时钟也有偏差；将两个值塞进一个 double，则会缩小两者的安全取值范围。

开源排行榜服务 Podium 采用了一条明确规则：同分时，先达到该分数的人排前面。每张榜都有一个计数器，初始值为有符号 64 位整数的最大值。玩家获得新分数时，Lua 脚本将计数器减一，并把 19 位数字加到公开 ID 前。先到的玩家前缀更大，因此排名靠前。脚本原子地更新四部分状态：降序有序集合、升序有序集合（对数字做反序处理，使先到的人仍在前面）、从 ID 映射到内部名称的哈希表，以及计数器。如果提交的分数与现有分数相同，就保留内部名称，因此重新提交仍是幂等的。本地测量中，写入延迟增加约 11～17%，每个成员的空间由 99 字节增至 287 字节。这是为稳定且玩家能够理解的排名规则付出的代价。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

---
title: "Newsletter #109"
date: 2026-06-06
tags: ["AI-Assisted", "AI", "DevOps", "Distributed Systems", "Developer Experience", "Database", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #109。*

## [A History of IDEs at Google](https://laurent.le-brun.eu/blog/a-history-of-ides-at-google)

Laurent Le Brun 在 Google 做了 12 年开发工具。他回顾了编辑器环境如何从各自为政走向全公司几乎共用一套 IDE。2011 年，有人问要不要统一 IDE，得到的回答几乎都是「不要」。Jeff Dean 认为，逼整个团队用同一种编辑器，只会让大家不开心。自由也有代价：Bazel、代码搜索、格式化工具等有用的集成，每种 IDE 都得重新做一遍。大约在 2013 年，网页版编辑器 Cider 出现了，起初只是为了快速修改文档。它的后端却能索引整个庞大的单体仓库，于是先吸引了 Go 开发者，随后又吸引了 Java 开发者。

2020 年，团队决定保留 Google 自己的后端，用 VS Code 的核心替换 Cider 的界面。新版 Cider V 于 2021 年向 5,000 名工程师开放测试，到 2023 年已占主要代码库开发活动的约 80%。大多数工程师用上同一平台后，各团队有了自行编写扩展的动力，仅两年就积累了约 100 个内部扩展。代码建议和自动处理审查意见等 AI 功能也能更快交到所有人手中。作者的结论是，工具标准化能带来很大收益，但前期成本高，也并非每家公司都能走这条路。

## [Finding zombies in our systems: A real-world story of CPU bottlenecks](https://medium.com/pinterest-engineering/finding-zombies-in-our-systems-a-real-world-story-of-cpu-bottlenecks-ea4722e552eb)

2025 年初，Pinterest 在 Ray 上运行的机器学习训练任务频频因网络连接不稳而失败，Kubernetes 平台团队花了三个多月才找到原因。最初的线索是，EC2 上的 ENA 网卡驱动每当发送队列卡住超过 5 秒，就会自动重置，这是 CPU 被占用的信号。更奇怪的是，集群配置看起来完全一样，问题却只出现在一个可用区，而且重启只能管大约一周。在配有 96 个 vCPU 的 GPU 机器上，用 `perf` 看全局数据并无异常。用 `mpstat` 按核逐秒观察后，才发现有一个核的系统态 CPU 使用率连续数秒达到 100%，恰好与驱动重置同时发生。团队随后每隔两分钟自动运行 `perf record`，再用 Netflix 的 Flamescope 定位到故障的确切时刻。

每次重置前，kubelet 的 CPU 使用率都从平时不到 1% 飙到总量的约 6.5%，大部分时间花在内核函数 `mem_cgroup_nr_lru_pages` 上。内核跟踪着近 70,000 个内存 cgroup，实际在用的却只有 240 个。这些「僵尸 memcg」让遍历列表占满一个核，同核上的网络线程因此抢不到 CPU。根源是基础镜像 AWS Deep Learning AMI（Ubuntu 20.04）默认启用了 Amazon ECS 代理。代理无法加入 ECS 集群，反复崩溃，每次都遗留一个 cgroup。解决办法很简单：禁用代理的 systemd 单元，再重启全部机器。那个「健康」的可用区则是因为另一个缺陷，代理根本没运行过。

## [Programming Still Sucks.](https://www.stvn.sh/writing/programming-still-sucks-fqffhyp)

Steven Langbroek 用这篇随笔回答「AI 会不会抢走程序员的工作」这个老问题。他的回答是不会，真正的元凶是贪婪，只不过披上了「自动化」这件新衣。文章从生日聚会上的一句随口提问写起，把编程工作比作一艘着火的船：没有航海图，没有船员，帆装反了，导航系统毫无用处，前任丢下一堆半途而废的「创新」就弃船走了。在他看来，批准裁员的人明知会有什么后果，还是被表格和季度指标推着走，嘴里说「以后再回来修」，而这个「以后」始终没来。

最让人不安的问题是初级开发者该去哪儿。他们的价值不在于今天写的代码，而在于将来会成为熟悉系统每个角落的资深工程师。为了眼下的产出取消带教，几年后就会无人接班。文章最打动人的部分讲的是资深基础设施专家 Sara。她继承了 Ben 的知识，靠一个别人都看不懂的神秘 cron 任务维系公司运转。Sara 退休后，公司需要有人接替她，却已没有机制培养那个人。作者认为，灾难不在技术，而在组织亲手拆掉了自己的根基。

## [How Container Filesystem Works: Building a Docker-like Container From Scratch](https://labs.iximiuz.com/tutorials/container-filesystem-from-scratch)

iximiuz Labs 的 Ivan Velichko 演示了如何只用 `unshare`、`mount` 和 `pivot_root` 等 Linux 自带工具手工搭一个容器。这不是为了取代 Docker，而是帮助读者理解 `docker run` 背后到底发生了什么。基础是挂载命名空间，它隔离的是进程可见的挂载表，即已挂载文件系统的列表，并不隔离物理文件系统本身。在两个命名空间里分别运行 `findmnt` 就能看出差异。作者强调了 private、shared、slave 三种挂载事件传播方式。忽略它们，容器里的挂载可能「泄漏」到宿主机。`pivot_root` 比 `chroot` 更安全，但要求父挂载不能处于 shared 模式。

实践部分贴近 `runc` 的实际流程：从 Alpine 镜像准备 rootfs 目录，创建 mount、pid、cgroup、uts 和 net 命名空间，在适当的限制下挂载 `/proc`、`/dev` 和 `/sys` 这些伪文件系统，再绑定挂载容器自己的 `/etc/hosts`、`/etc/hostname` 和 `/etc/resolv.conf`。用 `pivot_root` 切换根目录后，将 `/proc` 中一些路径设为只读，并用 tmpfs 或 `/dev/null` 遮盖敏感路径。不可信的 rootfs 可能包含指向外部的符号链接，因此实际的容器运行时会用带 `RESOLVE_NO_SYMLINKS` 标志的 `openat2()`，并通过文件描述符操作，以避开 TOCTTOU 漏洞。用 `-v` 把宿主机的卷共享给容器，底层同样用的是绑定挂载。

## [Using AI to write better code more slowly](https://nolanlawson.com/2026/05/25/using-ai-to-write-better-code-more-slowly/)

在「氛围编程」热潮中，Nolan Lawson 反过来问：既然不少人用 LLM 飞快地生成低质量代码，能不能用同样的工具，慢一点写出更好的代码？他的答案是能。他的流程以多模型审查为核心：让 Claude、Codex 和 Cursor Bugbot 各自审查同一个拉取请求，把问题按 critical、high、medium、low 分级，再亲自汇总核实，去掉误报。使用不同模型，并在各轮之间清空上下文，可以降低它们同时「幻觉」出同一个不存在的问题的概率。然后让智能体修复 critical 和 high 问题，反复审查直到这两类问题清零。剩下的再看值不值得修，一旦暴露出架构层面的错误，就放弃整个拉取请求。

有意思的是，他的工作速度并没有变快。审查常常会翻出原有缺陷，让每个新功能都多出写测试、清理旧代码等「支线任务」。如果你正让智能体提交几百行自己还没看懂的改动，他建议把节奏放慢。问智能体代码如何运行、可能在哪里失效，让它写带 Mermaid 图的文档，或使用 Matt Pocock 的 `/grill-me` 技能，直到完全弄明白。这样会多花 token，但你也会更了解系统可能怎样出错，代码库也更健康。

## [How CockroachDB Built Vector Indexing at Scale](https://blog.bytebytego.com/p/how-cockroachdb-built-vector-indexing)

ByteByteGo 分析了 CockroachDB 自行设计的向量索引算法 C-SPANN。团队发现，常用方案都不适合支持事务的分布式数据库。向量没有自然顺序，B-tree 因而派不上用场。所有向量索引都以近似最近邻搜索（ANN）换取速度。CockroachDB 提出了六个条件：无需中央协调节点，不依赖大型内存结构，网络往返少，能够分片，不产生热点，并支持实时增量更新。传统的 HNSW 和 IVF 因此被排除。C-SPANN 使用宽而浅的分层 K-means 树，分支因子约为 100 时，100 万个向量只需三层，100 亿个只需五层。

关键决定是把每个分区存为 CockroachDB 中普通的键值行。索引因此直接继承了范围拆分、负载均衡、复制和多区域能力，无需另外搭建基础设施。RaBitQ 把 1,536 维向量从约 3 KB 压缩到 200 字节（减少 94%），然后用原始向量重排已经缩小的候选集。多租户场景可以用 `(user_id, embedding)` 这类组合键的前缀列为每个用户建一棵树，再结合 `REGIONAL BY ROW`，满足按区域存储数据的要求。代价也很明确：单论延迟，C-SPANN 不及专用向量数据库，预览版也只支持欧氏距离。不过，需要把向量和事务数据放在一起时，它很合适。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

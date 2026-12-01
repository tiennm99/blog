---
title: "Newsletter #20"
date: 2025-05-07
tags: [ "AI-Assisted", "Java", "JDK 24", "Memory Management", "Git", "Vibe Coding", "Algorithms" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #20。*

## [Performance Improvements in JDK 24](https://inside.java/2025/03/19/performance-improvements-in-jdk24/)

Inside.java 的这篇文章汇总了 JDK 24 相比 JDK 23 最值得关注的性能改进，并按 JDK 问题跟踪系统中的条目列出。在核心库方面，Foreign Function & Memory API 的批量操作，如 `MemorySegment::fill`、`copy` 和 `mismatch`，现在会在内存区域足够小时用纯 Java 代码处理，避开通过 Unsafe 切换到原生代码的开销。字符串拼接改用可缓存、可复用的隐藏类（hidden class），无需构造多个中间 `MethodHandle`。SHA3 算法减少了字节数组和 long 数组之间的转换，速度最多提升 27%。迁移到 ClassFile API 的过程也经过优化，以减少对启动时间的影响。

在运行时层面，JEP 491 允许在 `synchronized` 块内阻塞的虚拟线程释放其载体线程（carrier thread），避免被固定在该线程上，让使用 `synchronized` 的代码更容易扩展。在支持 AVX2 的 x64 平台上，`String::indexOf` 的速度约为原来的 1.3 倍。JEP 483（Ahead-of-Time Class Loading & Linking）是 Project Leyden 的首项成果，借助 AOT 缓存，在文中的示例里将启动时间缩短了约 42%。JEP 450 试验仅占 8 字节的对象头，常见工作负载的内存用量可降低 10% 至 20%。此外，RISC-V 平台新增了 CRC32、Adler32 等内建函数，并优化了字符串比较和字节反转。

## [Clean your Memory: From Finalize to Cleaner](https://blog.frankel.ch/java-cleaner/)

Stefano Fago 解释，Java 的垃圾回收器（GC）只管理内存，不会自动释放 socket 或文件句柄等外部资源。管理不当会让应用泄漏资源、逐渐变慢，甚至崩溃。过去的做法是重写 `finalize()`，但该方法已被标记为过时。它的执行时机无法预测，对象需要多经历一轮 GC 才能回收，意外保留对象还可能导致泄漏，而单独的 Finalizer 线程也容易造成资源争用。Java 9 引入了替代方案 Cleaner API。它底层使用 `PhantomReference` 和后台守护线程，但屏蔽了 Reference 类的复杂性。你注册对象及其清理操作；对象不再可达时，清理操作就会进入队列，在后台线程上执行。

Cleaner 可以配合 `AutoCloseable` 使用：`close()` 方法调用 `clean()`，在需要时立即清理，Cleaner 则作为兜底。作者强调，只有在无法通过 try-with-resources 或显式调用 `close()` 释放资源时，才应使用 Cleaner，因为它异步清理，需要后台线程，开销也更大。编写清理操作时，要避免在 lambda 中访问被清理对象的字段，否则很容易意外保留对对象的引用，导致它始终无法回收。清理操作也应简短且不阻塞，因为同一个 Cleaner 上可能同时执行多个操作。

## [5 Hidden Git Tips for Java Developers](https://www.azul.com/blog/5-hidden-git-tips-for-java-developers/)

Luqman Saeed 在 Azul 的博客里用 Java 项目示例介绍了 Git 中五个不太受关注的功能，超出了熟悉的 commit、push 和 pull。第一个是 `git bisect`。如果不清楚哪个 commit 引入了 bug，可以用 `git bisect bad` 标记当前有问题的 commit，再用 `git bisect good <commit-hash>` 标记一个行为正常的旧 commit。Git 会二分查找，依次检出中间的 commit 供你测试，直到定位问题，最后用 `git bisect reset` 结束。接着是 `git blame <tên-tệp>`，它显示每行最后由谁在何时修改；加上 `-L 50,60` 可以只看某个范围，方便在排错或重构前了解背景。如果中途要切换工作，`git stash` 可以暂存未提交的改动，`git stash pop` 则将它们取回。还可以用 `git stash list` 和 `git stash apply <stash-id>` 管理多次暂存。

对于 Maven 或 Gradle 生成的 `.class` 文件或 `target/` 目录等临时产物，`git clean -n` 可以预览将删除的内容，`-f` 删除未跟踪的文件，`-fd` 连目录一起删除，`-x` 还会删除 `.idea/` 等被忽略的文件。最后，git hooks 是在 commit、push 或 merge 等事件之前或之后自动执行的脚本。例如，在 `.git/hooks` 中放置一个 `pre-commit` hook，就能运行 `mvn test`，并在测试失败时取消提交。附加提示：`git checkout -` 可以切回刚刚工作的分支，不必重输分支名，既省时又能避免打错。

## [Simplify Your System by Challenging the Status-Quo and Learning from Other Ecosystems](https://www.infoq.com/podcasts/simplify-system-learning-ecosystems/)

在 InfoQ 的播客里，Red Hat 杰出工程师、JBang 的作者 Max Rydahl Andersen 说，自己离开 Java 一年后再回来，发现社区积攒了太多复杂性，就像“一千道纸割伤”（thousand paper cuts）：每个小功能都有用，加在一起却成了负担。他参与的 Quarkus 颠倒了传统做法，把大部分处理从运行时移到构建时，让应用极快启动。这种速度也改善了开发体验：支持热重载和持续测试，Dev Services 会自动启动 PostgreSQL、Kafka 等服务，还可以在 Dev UI 的聊天界面里通过 LangChain4J 试用 AI 服务。

JBang 的灵感来自 Python 和 Node.js，可以仅凭一个文件运行 Java；如果机器没有装 JDK，它甚至会自动下载。Max 说，如果能找到更容易安装的开发环境，那就是 JBang 的问题。他也认为 AI 无法代替软件工程基础和系统思维，并提醒，AI 会让漏洞（CVE）被更快利用，所以旧系统需要更频繁地更新。这场对话的总体建议是：质疑现状，从其他生态学习，以保持系统简单。

## [About "vibe coding"](https://tryingthings.wordpress.com/2025/03/24/about-vibe-coding/)

Sorin Costea 简短讨论了“vibe coding”，即让 AI 代替开发者写代码。读完《Vibe coding vs Reality》后，他发现持怀疑态度的不只自己。他曾在一个 Java Maven 项目里试用 Cursor，结果工具连一个类都没法改名：有时只改类名却不改文件名，重新要求后又创建了一个使用新名称的空文件，而且这样的情形发生了两次。

他把经历分享到 Hacker News，却只收到“哈哈，Java”之类的回应。他不禁怀疑，Cursor 是不是只针对流行的前端框架训练过，或者支持者根本不关心实际应用。最终他卸载了 Cursor，也更怀疑那些“神奇”的 AI 方案，但没有排除改变看法的可能：“不过明年呢？明年就知道了。”

## [Visual-Focused Algorithms Cheat Sheet](https://photonlines.substack.com/p/visual-focused-algorithms-cheat-sheet)

继之前的数据结构速查表之后，Nick M 整理了一份以图为主的常用算法速查表。每种算法都有日常例子和插图。排序部分从简单但复杂度为 O(n²) 的选择排序和插入排序，讲到复杂度为 O(n log n) 的堆排序和归并排序，以及平均 O(n log n)、最坏 O(n²) 的快速排序，最后介绍结合插入排序与归并排序的混合算法 Tim Sort，Python 和 Java 都用到了它。搜索部分包括 O(log n) 的二分查找，以及按深度和广度遍历图的 DFS 和 BFS。图算法部分则讲解了寻找最小生成树的 Prim 和 Kruskal、寻找最短路径的 Dijkstra 和 Bellman-Ford（后者也能处理负权重）、使用启发式函数的 A*，以及并查集和 Ford-Fulkerson。

后续部分涵盖字符串搜索、数据压缩与编码（Huffman、LZ、傅里叶变换、JPEG 图片压缩）、优化（Simplex、模拟退火）、机器学习、数据科学，以及安全和密码学算法。末尾还提供了面试练习资料，如《14 Patterns to Ace Any Coding Interview》和《5 Simple Steps for Solving Dynamic Programming Problems》，非常适合正在准备面试的初入行开发者。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![3 Steps to Master Your Software](https://substack-post-media.s3.amazonaws.com/public/images/81074d22-5821-4aec-bb2d-0a099d06b6ac_1600x840.png)
![The Ultimate Software Architect Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/67c39b9a-9a91-4e57-9e24-7714b4f806dd_1280x1349.gif)
![How Two-factor Authentication (2FA) Works?](https://substack-post-media.s3.amazonaws.com/public/images/fb1b1cd1-eac3-4b66-a391-9ec73f6c37f3_1280x1502.gif)
![How Amazon S3 Works?](https://substack-post-media.s3.amazonaws.com/public/images/3efae3ad-8c45-4fb2-a79f-6b3387b0751e_1280x1601.gif)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，随后由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日复核。*

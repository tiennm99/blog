---
title: "Newsletter #18"
date: 2025-05-05
tags: [ "AI-Assisted", "Git", "UI Design", "Java", "Distributed Locking", "Markdown", "AI Coding" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #18。*

## [No Longer My Favorite Git Commit](https://mtlynch.io/no-longer-my-favorite-git-commit/)

Michael Lynch 回顾了 David Thompson 在《My favourite Git commit》中称赞过的一次提交。提交说明有六段文字和五段代码，详细讲述了一次排查过程，只为说明为什么要替换一个空白字符。作者承认，说明便于搜索，也能让人看到提交者如何排查故障，但指出了三个缺点：最重要的信息放在最后，根本原因始终没有说清楚，提到外部代码时也没有附链接或 commit 哈希，读者无法复现。作者深入追查后发现，问题是一个 UTF-8 编码的不换行空格意外混入了模板文件 `routes.conf.erb`，而 Ruby 1.9.3 默认按 US-ASCII 读取文件，导致测试失败。

于是，作者用新闻写作中的“倒金字塔”结构重写了说明。开头概括改动，接着交代原因和修复方法，最后在“我是怎么发现的”一节保留原文的大部分内容，并附上引入异常字符的 commit 链接。给初入行开发者的经验是：技术细节值得保留，但要组织得当，让浏览提交记录的人一眼就明白改动做了什么、为什么有必要。

## [Our interfaces have lost their senses](https://wattenberger.com/thoughts/our-interfaces-have-lost-their-senses)

Amelia Wattenberger 认为，数字界面正在变得越来越“平”，调动的感官也越来越少。早期使用计算机时，全身都要参与，要操作打孔卡、接线和开关。后来有了命令行、用按钮模拟实物的图形界面，以及把一切藏在一层玻璃后面的触摸屏。AI 聊天机器人兴起后，我们进一步失去了质感、色彩和形状。修图、改设置或学点东西，都只剩一个文本输入框。作者提醒，消除所有操作阻力也会消除意义。刷社交媒体很轻松，但揉面、演奏乐器或画草图更能带来满足感。她认为，我们把画画变成了打字，本该让打字也有画画的感觉。

她提议设计更适合人体的界面：计算机可以用文字、图像、声音和振动反馈，人则可以用键盘、拖放、触摸滑动、手势和语音输入。真正的潜力在于同时结合多种方式，比如一边说话一边点击。她希望未来的界面能让人围绕可见的成果协作，而非只围绕聊天记录，能同时支持多种操作方式，也会根据周围的情境作出反馈。她用一个实验工具作示范：用户说话或打字时，工具会自动把他们的想法整理成卡片。

## [Labeled Breaks in Java: Useful Tool or Code Smell?](https://www.baeldung.com/java-labeled-break)

Leo Helfferich 在 Baeldung 介绍 Java 中带标签的 `break` 和 `continue`。这项特性从 Java 1.0 就有，之后几乎没有变化。普通 `break` 只能退出最内层的循环，带标签的写法则能直接退出指定名称的外层循环。例如，下方代码中的 `break outer;` 会结束两层嵌套循环。优点是高效：在嵌套列表里搜索时，找到结果就能立即停止，无需标志变量或额外条件，在深层嵌套中也能明确控制退出哪个循环。

```java
outer: // <-- label
for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++) {
        println(i + ", " + j);
        if (j == 2) {
            break outer; // 退出外层循环
        }
    }
}
```

不过，标签容易让代码看起来像在使用 GOTO，给维护者带来理解负担，特别是用 `x:` 之类的随意命名时。在大型项目里，修改带标签的循环也容易破坏依赖它的部分。作者建议采用更清晰的方式，比如把逻辑拆进独立方法，或用 Stream API 的 `flatMap` 和 `anyMatch`。他还与 Kotlin（语法是 `outer@` 和 `break@outer`）及 JavaScript（写法几乎和 Java 一样）作了比较，并得出结论：标签应留给少见而复杂、且不会因此降低可读性的场景。

## [Distributed Locking: A Practical Guide](https://www.architecture-weekly.com/p/distributed-locking-a-practical-guide)

Oskar Dudycz 介绍了分布式锁：当应用跨多台机器或多个微服务运行时，它保证同一时刻只有一个进程操作共享资源。多个进程同时写入同一条记录、消息被多次投递，或者定时任务在多个节点运行时，都可能用到它。基本流程是节点向锁管理器发出请求；如果锁无人持有，就创建锁，完成关键操作后释放锁。节点出故障时，TTL 或临时节点（ephemeral node）会自动清除锁，避免留下“僵尸”锁。作者比较了四种选择：Redis 的 `SET ... NX EX` 简单快速，但遇到网络分区有风险；ZooKeeper/etcd 依靠多数派共识提供强一致性，运维成本却更高；`SELECT ... FOR UPDATE` 或 PostgreSQL 的 advisory lock 之类的数据库锁在只有一个数据库时很方便，却难以扩展；Kubernetes 上只运行一个副本不需要锁，但牺牲了扩展性和高可用性，而且有时仍会短暂出现两个 Pod。

文章还讨论了死锁、锁竞争、单点故障、时钟偏差和网络分区。TTL 只能防止锁永久卡住：锁到期不会自动停止旧进程正在做的工作，因此仍要考虑任务运行过久或连接中断的情况。最后的建议是，能不用就不用分布式锁；需要用时也要克制，因为锁用得太多会降低并行度。选择适合现有基础设施的工具，并始终用带过期时间的锁为故障做好准备。

## [If it is worth keeping, save it in Markdown](https://p.migdal.pl/blog/2025/02/markdown-saves)

Piotr Migdał 开篇指出一个事实：发到网上的内容迟早会消失。网站改版会使链接变化，平台可能关闭，或把内容放到登录和付费订阅之后。即便自托管，也可能因为忘记续期或升级后数据库损坏而丢失内容。作者认为，最耐久的方案是用 UTF-8 编码的纯文本保存为 Markdown。任何计算机都能读它，无需专用软件；而 Markdown 刻意不掌控显示细节，反倒符合“最小能力”原则。他用 Obsidian 记笔记，用静态站点生成器写博客。两者都保存 Markdown 文件，分享和迁移都很方便。

他的做法很务实：遇到值得保存的内容就复制到 Markdown 文件，用 frontmatter 记录发布日期、来源和标签；一旦发现自己需要重新查找某条旧内容，就马上保存，因为值得找一次的内容也值得长久保存。工具包括用于格式转换的 pandoc、面向 Medium 或 Reddit 的专用工具、从 PDF 提取内容的 AI，以及用来版本管理和备份的 Git。他也会定期从在用的服务下载数据，即使还来不及把它们转换成 Markdown。

## [The Software Engineering Identity Crisis](https://annievella.com/posts/the-software-engineering-identity-crisis/)

Annie Vella 分析了 AI 时代软件工程师的身份认同危机。许多人因为享受亲手创造而入行，例如找出棘手的 bug，或者优化慢算法；但 AI 编程助手正在把他们从创作者变成协调者，从构建者变成监督者。变化已经发生：Google 说 AI 生成了超过四分之一的新代码，Y Combinator 的 CEO 则说，其约四分之一的创业公司有 95% 的代码由 AI 编写。Andrej Karpathy 的“vibe coding”把重点放在“做什么”而非“怎么做”，由此引出一个问题：如果彻底忘记代码，我们还是工程师吗？作者联想到自己曾不情愿地转做管理，也引用了 GitClear 关于代码复制量和返工量大幅增长的研究，以及发现人们对 AI 的信任往往起初很高、随后很快下降的研究。

不过，文章并不悲观。就像工业革命时期的工匠，工程师可以适应，而沟通、整体思考和应对模糊问题等持久技能会变得更重要。作者用钟摆作比喻：在直接写代码、协调 AI 和把两者结合之间来回切换。在她看来，AI 并没有夺走工作，反而给了工程师机会，重新承担一度交给其他专业人员的职责，包括理解用户需求和业务影响，以及进行系统设计和运维。

## [Revenge of the junior developer](https://sourcegraph.com/blog/revenge-of-the-junior-developer)

Sourcegraph 的 Steve Yegge 认为，编程正在经历六波相互重叠的变化：传统编程（2022 年）、依靠代码补全建议（2023 年）、依靠聊天（2024 年）、编程 agent（2025 年上半年）、agent 集群（2025 年下半年）和 agent 团队（2026 年）。在他看来，“vibe coding”就是让 LLM 写代码，把结果交还给它并继续提出要求，形成持续的循环。这种做法会贯穿各个阶段。Claude Code 或 Aider 等编程 agent 可以自己阅读工单、查找 bug、提出修复并编写测试，但仍需细分任务并密切监督。他估计每个 agent 每小时约花费 10 至 12 美元。如果开发者同时运行多个 agent，公司就应为每人预留高得多的 LLM 预算。

结尾才揭开“复仇”的用意：与他先前在《The Death of the Junior Developer》里的预言相反，新手接受 AI 的速度远快于资深开发者。很多老手抵触，是因为在现有方式上投入太多，把从头学习视为地位的丧失。他的观点是，不必等 AI 证明它比你强，而是要借助 AI 让自己变得更强。他认为，到年底，软件工程师会更少亲自写代码，主要工作会变成监督 agent，因此越早适应越好。如果不知道从哪里开始，可以问问新手开发者。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![How does SSO Work?](https://substack-post-media.s3.amazonaws.com/public/images/111cec1b-a195-4ff5-963c-714ceecd01ab_1280x1664.gif)
![How Java Virtual Threads Work?](https://substack-post-media.s3.amazonaws.com/public/images/b415d54d-0dbd-428d-a09c-3de0332c0f71_1280x1502.gif)
![Memcached vs Redis](https://substack-post-media.s3.amazonaws.com/public/images/8ef255cc-ebbb-4710-9faf-f366274a2bef_1280x1373.gif)
![The Shopify Tech Stack](https://substack-post-media.s3.amazonaws.com/public/images/2370fff4-b515-484e-a081-4ce73b2c62c2_1280x1566.gif)

## Bonus 2：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣视频

[What Are AI Agents Really About?](https://www.youtube.com/watch?v=eHEHE2fpnWQ)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，随后由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日复核。*

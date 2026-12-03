---
title: "Newsletter #82"
date: 2026-02-19
tags: ["AI-Assisted", "Newsletter", "Web Development", "Engineering Career", "Graphics", "DNS", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #82。*

## [How the Lobsters front page works](https://blog.nilenso.com/blog/2026/01/20/lobsters-front-page/)

Lobsters 是一个分享计算机相关链接的社区。它的源代码是公开的，作者因此仔细研究了首页排名算法。核心公式是 `hotness = -1 × (base + order × sign + age)`，数值越小，帖子排名就越靠前。`base` 是各个标签调整值的总和（每个标签的取值范围是 -10 到 +10，例如 `culture` 和 `rant` 会扣分）。发布者是文章作者时，再加 0.25。`order` 是帖子分数加评论分数后的以 10 为底的对数，所以票数从 0 增到 100 的影响远大于从 1,000 增到 1,100。评论分数按帖子投票的一半计算，上限为帖子自身的分数。`base` 为负时，评论分数完全不计，这样引发争议的低质量帖子就不会靠评论获得更高排名。实际计算中，`sign` 没有影响。`age` 是发帖时间戳除以 22 小时的窗口长度，随时间线性增长，逐渐压过仅按对数增长的票数影响。

作者对算法的评价是相当稳健。新帖有机会露面，帖子也不会占据首页太久。不过，Lobsters 的特色主要来自有明确立场的审核、只聚焦计算机的狭窄范围，以及邀请制。尽管作者与最活跃的那群用户不太合拍，也意识到退出只会让情况更糟，因为一个人早早投出几票，就足以让帖子登上首页。

## [Software engineers can no longer neglect their soft skills](https://www.qu8n.com/posts/most-important-software-engineering-skill-2026)

作者认为，从 2026 年起，沟通已成为软件工程师最重要的技能，超过了写代码、设计系统或深入掌握 Rust 之类的语言。原因是 AI 编程智能体进步很快。作者几乎把所有稍有难度的任务都交给 Claude Code，仅 12 月就花了 500 多美元。搭配 Opus 4.5，开箱即用的 Claude Code 已能解决约 80% 的工作，提示词技巧或选哪个 MCP 已经拉不开差距。瓶颈从实现转移到了写规范。规范越清楚，智能体就越能满足技术和业务要求，但写出好的规范很难。

实际工作中，工单很少写全需求。工程师得会提问，把别人自己都没意识到的假设挖出来，主持关于取舍的讨论，在维持关系的同时拒绝扩大范围，还要自行决定那些没人想到要明确规定的事项。过去，沟通水平一般但代码写得出色的工程师仍能发展得很好，现在这些编程之外的工作也成了必备能力。工程师习惯相信每个问题都有解法和“最佳实践”，而与人共事的情况要复杂得多。沟通做得好，靠的是同理心，这方面 AI 无法代劳，而眼下每个人都更需要同理心。

## [Dithering - Part 2](https://visualrambling.space/dithering-part-2/)

这组可视化文章介绍了抖动（dithering），也就是让图像看起来比实际拥有更多颜色的技术。第二部分聚焦有序抖动（ordered dithering），在把灰度图转成黑白双色图时，用阈值图来确定每个像素的最终颜色。作者从量化讲起。只用一个阈值，所有灰度只能变为黑或白。同时采用多个不同阈值，同一片区域就会混合黑白像素，反映原本的亮度。把阈值图平铺在整张图像上时，若阈值按顺序排列，图像就会照着阈值图的布局出现竖条纹。2×2 Bayer 矩阵通过交错排列阈值来解决这一问题，使黑白像素分布均匀。不过，只有 4 个阈值时，明暗过渡仍然生硬，4×4 Bayer 矩阵的 16 个阈值则让过渡平滑得多。

阈值图的排列方式决定了图像特有的纹理。8×8 Bayer 矩阵有 64 个阈值，能提供更密、更细腻的渐变层次，虽然差别比较小。Cluster Dot 矩阵会形成成簇的圆点，给人一种老式报纸的印刷质感。作者最喜欢的是 Void and Cluster。它以蓝噪声为基础，生成的纹理没那么规整，也更自然地融入灰度图像。下一部分会讲误差扩散，这种抖动方法无须使用阈值图。

## [What came first: the CNAME or the A record?](https://blog.cloudflare.com/cname-a-record-order-dns-standards/)

2026 年 1 月 8 日，1.1.1.1 发布了一次旨在降低内存占用的更新，意外造成大量用户的 DNS 解析出错。问题出在 CNAME 链只有一部分过期时负责合并链的代码。旧代码建立一个新列表，先放 CNAME 记录，再接上 A/AAAA 记录。为减少分配和复制，新代码直接将 CNAME 加到现有应答列表的末尾。许多客户端解析器按顺序处理记录，保存“当前要查找的名称”，等遇到 CNAME 才更新。因此，CNAME 放在末尾时，A 记录会被跳过，响应就会被当成空响应。Linux 上 glibc 的 `getaddrinfo` 函数碰到的正是这个问题，一些 Cisco 交换机甚至反复重启。systemd-resolved 会查遍整个记录集合，因此没有受到影响。
更深层的原因是 1987 年的 RFC 1034 措辞含糊。它只说应答前“可能带有”（“possibly preface”）CNAME 记录。MUST 和 SHOULD 等规范性关键词直到 1997 年才由 RFC 2119 标准化，所以文档里没有使用它们。RFC 明确规定，同一 RRset 内的记录顺序无关紧要，但并未规定消息同一部分内不同 RRset 的顺序，也没有规定 CNAME 链各环节的顺序。Cloudflare 原先就把 CNAME 放在前面，只是没有测试来保证这个行为。他们已经回滚变更，承诺今后维持原有顺序，并向 IETF 提交了一份 Internet-Draft，建议强制要求 CNAME 按正确顺序出现在其他所有记录之前。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

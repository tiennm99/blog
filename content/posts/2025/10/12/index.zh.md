---
title: "Newsletter #60"
date: 2025-10-12
tags: ["AI-Assisted", "Diff Algorithm", "Go", "Write-Ahead Log", "Cloud Platforms", "Engineering Management", "Career Development"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #60。*

## [Diff Algorithms](https://flo.znkr.io/diff/)

Florian Zenker 介绍了用 Go 编写的差异比较库 znkr.io/diff。现有库无法满足需求，他便自己写了一个。它既能比较任意切片，也能比较文本，并可返回结构化结果和常见的 unified diff 格式。核心算法是复杂度为 O(ND) 的 Myers 算法。作者选它是因为它不需要哈希表，连无法用运算符比较的数据类型也能处理。API 包括适用于可直接比较类型的 `Edits()` 和 `Hunks()`，适用于任意类型、可传入自定义比较函数的 `EditsFunc()` 和 `HunksFunc()`，以及输出 unified diff 的 `textdiff` 包。

文章重点讲了优化过程。预处理会去掉相同的开头和结尾，再排除只在一侧出现的元素，在最差情形下也能将运行时间缩短多达 99%。受 patience diff 启发的锚点策略会找到只出现一次的元素，以它们为界将输入分段，耗时还能再减少多达 95%。后处理采用 Michael Haggerty 的缩进启发式规则，让结果更易读。该库提供默认模式（平衡）、快速模式（牺牲最简性）和最简模式（不计开销，找出最短结果）。作者的结论是，同一算法的不同实现也能产生差异很大的结果。差异比较的质量很大程度上取决于实现和后处理的细节，算法选择只是其中一环。

## [Building a Resilient Data Platform with Write-Ahead Log at Netflix](https://netflixtechblog.com/building-a-resilient-data-platform-with-write-ahead-log-at-netflix-127b6712359a)

Netflix 数据平台团队讲述了构建共享预写日志（Write-Ahead Log，WAL）抽象层的缘由。Netflix 的规模下，数据丢失或损坏、不同存储之间的数据不一致（如同时写入 Cassandra 和 Elasticsearch）、跨分区更新、跨区域复制，以及实时数据管道中失败消息的重试，都曾引发故障，或迫使各团队自行开发解决方案。WAL 让每个关键应用都能得到这种保护。它记录数据变更，保证持久性，并将变更可靠地传递给下游系统。

API 保持简洁，只有一个端点 `WriteToLog`。每个命名空间决定数据存到 Kafka、SQS，还是两者组合，也指定重试次数等设置。因配置不同，WAL 可以充当基于 SQS 的延迟队列，在不降低吞吐量的情况下重试失败消息，也可以通过 Kafka 将 EVCache 复制到多个区域，还能用两阶段提交处理键值层的跨分区写入。内部将消息生成与消费分开，便于独立替换。每个命名空间自带死信队列（DLQ）来处理失败，WAL 保证至少一次投递。使用键值层的团队只需打开一个开关，就能获得这些能力。

## [Vercel vs Cloudflare: Two Philosophies of Building for Developers](https://bharath.sh/writing/vercel-vs-cloudflare)

文章把 Vercel 和 Cloudflare 看作服务开发者的两种理念，差别来自各自的出身和商业模式。Vercel 源自前端开发文化，优先考虑使用体验和生产力。基础设施几乎隐形，部署像施了魔法，控制面板也尽量精简，免得碍事。Cloudflare 起家于网络基础设施，更强调掌控和透明，控制面板会展示完整的技术指标。作者概括说，Vercel 优化的是用户的信心，Cloudflare 卖的是承诺。

这种差异与两家的盈利方式一致。Vercel 从开发速度中获益，鼓励开发者先快速做起来，再逐步升级付费套餐。Cloudflare 则通过规模赚钱，也就是用量、带宽和持续使用的计算资源。两家看对方都不免挑剔。Cloudflare 认为 Vercel 隐藏真实成本，Vercel 认为 Cloudflare 增加了不必要的复杂度，但在各自的业务范围内，两种做法都有道理。随着边缘计算和 AI 工作负载的发展，两家逐渐走向相似目标，都想把良好的开发体验与强大的基础设施结合起来。

## [Distracting Software Engineers Is Way More Harmful Than Most Managers Think](https://workweave.dev/blog/distracting-software-engineers-is-more-harmful-than-managers-think-even-in-the-ai-times)

文章认为，打断软件工程师的危害远超多数管理者的想象，COVID 之后远程办公普及，这种情况愈发严重。作者列出多项数据。自 2020 年以来，人均会议数增加 13.5%，线上会议增加 60%，92% 的人会在开会时做别的事，而 Meta 的一项研究发现，工程师每周只有约两次连续一小时的专注时间。进入深度专注状态（心流）大约需要 45 分钟，每次被打断都得重新开始。代码审查和修复缺陷本来都需要深入思考，却往往被匆忙塞到会间。作者认为，即使已经在用 AI 编程工具，专注工作仍能帮助工程师减少错误、加快技能成长。

作者建议，把会议集中到固定时段，设置明确议程，只邀请确有必要的人。同时减少例会，例如 Pylon 工程团队平时让日历保持空白，有事再协调。也可以重新考虑强制交叉审查的规定，信任有能力的工程师直接提交改动。管理者要以身作则，保护专注时间。作者认为，工程师每天需要 4 到 5 个小时不受打扰，才能交付高质量的成果。

## [Common Problems Managing Senior Engineers](https://emdiary.substack.com/p/common-problems-managing-senior-engineers)

文章列出四类常让管理者头疼的资深工程师，以及辅导每一类人的方法。过度设计型偏爱不必要的复杂方案。管理者可以问“最简单且能跑通的方案是什么？”，让他们写决策记录、列清选项和取舍，并设定时间或预算上限。先写代码型跳过设计就开工。要让他们明白，设计草案不完整也可以，设计能帮助评估可行性、估算工期和协调团队，还能借鉴旧项目的成熟模式。遇到模糊就停滞型在需求不清时难以推进。可以引导他们先问清利益相关方、指标和成功标准，再用逆向思考找出会导致项目失败的条件，并采取相反的行动。单干型觉得自己做更快，不愿分派工作。可以教他们按并行工作流制订计划，说明分派任务能腾出时间做影响更大的事，再通过结对编程建立对同事的信任。

这些工程师的问题出在习惯和盲区，而不在能力。正如作者所说：“他们需要的是辅导，不是事无巨细的管控。”

## [Career Advice, or Something Like It](https://brooker.co.za/blog/2025/06/20/career.html)

Marc Brooker 建议远离“负面回音室”，在这些圈子里，抱怨成了群体共同的身份认同。这样的社区能带来归属感，长远看却会损害职业发展和心理健康。作者给自己设了一条线，负面内容达到约 20% 时就离开。他认为，每个人都可以主动选一个方向。要么关注积极的地方和自己能改进的事，专注于职业发展，要么留在当前岗位，把精力放到生活的其他部分，别困在悲观里。

可以把时间花在践行“是的，而且”精神的社群，和那些做着你佩服的事、过着你向往的生活的人待在一起。负面情绪占上风时，社区会走下坡路，维护它就要以身作则，分享建设性的看法，有时还得管理讨论。作者承认，这在人际交往上很难，最起码得亲自示范什么是好的互动。他认为，悲伤和愤怒很少带来真正的变化，具体行动才有这个力量。

## ~~[My Productivity Rules](https://www.16elt.com/2025/10/08/studying-while-busy/)~~

~~这篇文章介绍提高学习效率的实用方法，重点包括计划、精力管理、如实评估投入、每日回顾和减少干扰。可以在前一晚为新的一天做准备，精力不足时休息，诚实审视自己到底付出了多少努力，每天回顾进度，并去掉手机、让人分心的应用等干扰。~~

~~**要点：**~~
~~- 提前一晚制订次日计划，避免早上拖延。~~
~~- 根据一天中的精力变化安排学习强度。~~
~~- 如实评估自己实际投入的努力。~~
~~- 每天回顾进度，改进后续计划。~~
~~- 把容易分心的应用藏到看不见的地方，减少干扰。~~

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片
*今天遇到了一些烦人的问题，都是因为在文章里存了太多收集来的图片。换了台电脑构建这个站点，居然用了 17 分钟多 :v*
```
...
                   | VI
-------------------+------
  Pages            | 587
  Paginator pages  | 130
  Non-page files   | 195
  Static files     |   2
  Processed images | 361
  Aliases          | 236
  Cleaned          |   0

Built in 1043990 ms
...
```
*所以我决定改用图片原来的 URL，省得再把图片加进仓库。缺点是图片可能会被移除，也不会经过压缩处理，加载可能变慢。我也会尽量更新以前文章里的图片，等哪天天气好、我也勤快起来了再说 :3*

![TCP vs UDP](https://substackcdn.com/image/fetch/$s_!KwvJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ac50da4-feb8-4781-8bb2-e74244aa889f_2250x2814.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*

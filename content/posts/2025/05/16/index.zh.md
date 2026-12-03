---
title: "Newsletter #29"
date: 2025-05-16
tags: ["AI-Assisted", "Process Optimization", "Vibe Coding", "Cloudflare", "Career Development", "Productivity", "MCP"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #29，看看今天有哪些科技资讯。*

## [A Clean Approach to Process Optimization](https://queue.acm.org/detail.cfm?id=3722546)

Thomas A. Limoncelli 从一个很日常的例子讲起，他重新安排了在家用洗碗机洗碗的步骤。每次取出洗净的碗碟后，他就顺手加好洗碗粉，省得等到下次启动时再加。只调整了步骤的顺序，事情就顺手多了，也没增加工作量。他把同样的思路用到公司的新客户接入流程中，把等待时间从几天缩短到几分钟。

核心思路是把流程分成两个阶段。较慢的阶段处理通用任务，可以在订单到来前提前完成。较快的阶段等订单到来后，只处理具体的定制部分。同时，可以重新审视可选任务，因为它们往往并非必要，或者能用更高效的办法完成。对于年轻开发者，这个办法也可以用在软件部署、基础设施资源配置等许多场景，同时改善性能和服务质量。

---

## [Microsoft's Original Source Code Released for 50th Anniversary](https://www.gatesnotes.com/microsoft-original-source-code)

微软成立 50 周年之际，Bill Gates 公布了公司第一款产品 Altair BASIC 的原始代码，称它是自己写过“最有意思”的代码。故事要从 1975 年 1 月的《Popular Electronics》封面说起，上面介绍了 MITS 公司的 Altair 8800 计算机。Gates 和 Paul Allen 联系了创始人 Ed Roberts，说他们已经有了一个能在 Altair 芯片上运行的 BASIC 版本，实际上却一行都还没写。两人选择做解释器（interpreter）而不是编译器，让程序逐行运行，初学者可以马上得到反馈，也更容易修正错误。

两人没有 Intel 8080 芯片，于是 Allen 在哈佛的 PDP-10 上编写程序模拟它，Gates 负责核心部分，Monte Davidoff 负责数学运算包。经过约两个月的日夜工作，他们用紧凑的数据结构和高效的算法，把整个解释器塞进只有 4 KB 的内存。当时，内存甚至比机器本身还贵。演示顺利，MITS 买下授权，Micro-Soft 由此成立。对于今天的开发者，这个故事生动展示了硬件资源极其有限时如何做优化。Gates 的回忆录《Source Code》讲了更多细节。

---

## [No code is dead. Long live vibe coding](https://kenneth.io/post/no-code-is-dead-long-live-vibe-coding)

Kenneth Auchenberg 直言，无代码在 2025 年已经走到尽头。过去十年，无代码和低代码平台承诺让更多人能开发软件，却没有一个真正获得突破，也没有取代传统编程。如今，基于 AI 和大型语言模型的新一代工具正在兴起，带来所谓的“vibe coding”。Bolt、Lovable 和 v0 等工具表明，根据自然语言描述生成达到生产环境要求的真实代码已经可行，而且效果比使用所见即所得（WYSIWYG）的拖放编辑器更好。

作者认为，用户其实并不想要“更少的代码”，而是想要更好的写代码方式。他们想拿到实际的源代码，保有完全控制权，自由修改并部署到任何地方，避免被专有运行环境锁定。Webflow 和 Retool 等上一代产品，把编辑器、托管、运行环境和界面组件全都包在一个封闭系统里。现在，大型语言模型可以生成简洁的 React 代码，遵循开放标准和行业良好实践，再部署到开放的基础设施上。作者把这称作无代码的“解包”（unbundling）。

---

## [Simple, scalable, and global: Containers are coming to Cloudflare Workers in June 2025](https://blog.cloudflare.com/cloudflare-containers-coming-2025/)

Cloudflare 宣布将在 2025 年 6 月底开放 Containers 公测。Workers 原本是把软件推向全球的最简单办法，但有些工作超出了它的能力，例如运行用户用任意语言写的代码、运行需要完整 Linux 环境的命令行工具、使用数 GB 内存或多个 CPU 核心，以及不经重写就把应用从 AWS、GCP 或 Azure 迁过来。Containers 正是为填补这块空白而推出的。只要写几行 Wrangler 配置并运行 `wrangler deploy`，容器就会按需在最接近用户的位置启动，经过可配置的空闲时间后自动休眠，也支持根据 CPU 使用率自动扩缩容。

架构上的不同之处在于，每个容器都由一个 Durable Object 管理。它相当于可编程的“sidecar”，开发者可以直接在代码中启动或停止容器、运行命令并查看状态。这样，Workers 就能充当 API Gateway、Service Mesh 或容器编排器，省去编写 Kubernetes operator 或配置复杂控制平面的工作。费用只按容器实际运行的时间收取，按 vCPU、内存和磁盘计费。Cloudflare 认为定价与 Google Cloud Run 相比具有竞争力。文章建议用轻量、便宜的 Workers 处理大多数请求，把容器留给确实需要它的重任务。

---

## [The types of companies you can work for and what they do for your career](https://www.elenaverna.com/p/the-types-of-companies-you-can-work)

Elena Verna 建议有意识地挑选工作单位，避免只追着头衔或薪资走。她把公司分成六类。“独角兽”（Unicorns）是年增长率约为 100% 的公司，比如早期的 Miro 或 Figma。节奏快得惊人，人容易精疲力竭，但在那里获得的经验能带来许多新机会。“油轮”（Tankers）如 Google、Apple 和 Microsoft，运作有条理、薪水高、培训资源丰富，很适合作为职业起点，但岗位分工很细，推进速度较慢。“走下坡路的巨头”（Declining Giants）经常重组，业绩压力大，但可能升得快。“生存模式”（Survival Mode）指还没找到产品与市场契合点的初创公司。自主性强，也能锻炼多种技能，但风险高，作者不建议刚入行的人选择。

还有两类。“生活方式型公司”（Lifestyle Boats）通常在财务上独立、能盈利并且持续稳定增长，例如 Basecamp。这类公司能给新人提供支持，很适合起步。“追求社会效益的公司”（Social Good Seekers）把社会影响放在营收之前，工资可能偏低，但工作满意度高。要判断一家公司属于哪一类，可以问它有多少员工、过去三年的营收增速是多少，以及距离下一次融资还有多久。同时，也该问问自己能接受多少变化和压力、是否需要清晰的岗位职责，以及当下最看重哪些财务条件。

---

## [How to Create a Chain Reaction of Good Habits](https://jamesclear.com/domino-effect)

《Atomic Habits》的作者 James Clear 解释了多米诺效应。一个行为发生变化，会引发连锁反应，带动其他相关行为改变。他讲了 Jennifer Dukes Lee 的故事。她二十多年没有整理床铺，连续四天整理之后，又顺手叠了衣服、洗了碗，还重新收拾了厨柜。西北大学 2012 年的一项研究也发现，人们减少久坐时间后，会自然而然地少吃脂肪，即使没有人要求这样做。坏习惯也会产生同样的效应，比如查看手机后开始刷社交媒体，又多拖延了二十分钟。

作者认为，这既是因为日常习惯紧密相连，也是因为承诺与一致性原则。一旦做了承诺，哪怕很小，我们也倾向于兑现，因为觉得这样符合自己心目中的样子。要主动促成良好的连锁反应，可以从最有动力做的一件小事开始，持续去做，借完成一件事的势头马上着手下一件。遇到困难就把任务拆小，把注意力放在过程上。这种效应也会改变信念。每倒下一块多米诺骨牌，就更容易相信自己可以成为一个不同的人，并建立符合新身份认同的习惯。

---

## [The Post-Developer Era](https://www.joshwcomeau.com/blog/the-post-developer-era/)

Josh W. Comeau 在 GPT-4 问世时写了《The End of Front-End Development》。两年后，他回头看看我们是否已进入“后开发者”时代，结论是还没有。“Google 有超过 25% 的代码是 AI 写的”这个数字容易让人误解，因为 AI 一直由熟练的开发者掌舵、引导和修改输出。自称可以代替程序员的 Devin，在一个团队的实际测试中，只完成了 20 项任务中的 3 项。作者用 Cursor 搭配 Claude Sonnet，觉得它很出色，但把它比作汽车的定速巡航。放开方向盘，车还是会逐渐偏离车道。不懂编程的人察觉不到不明显的错误，最终可能卡在一团难以维护的代码里。

就业市场依然艰难，但在作者看来，主要原因是高利率、大公司的裁员潮，以及人们误以为 AI 即将让程序员变得多余。AI 还没有真的取代人。他也担心，新一代开发者容易陷入“vibe coding”，在不理解代码的情况下不断点击接受改动。把 AI 当成自己的辅导老师来主动学习，则能让当下成为学习编程的最佳时机。当公司认识到 AI 能增强开发者的能力时，程序员将迎来一场“复兴”。

---

## [Everything Wrong With Model Context Protocol (MCP)](https://blog.sshh.io/p/everything-wrong-with-mcp)

Shrivu Shankar 分析了 Model Context Protocol 的漏洞和局限。这一标准可以把第三方工具和数据接入 Claude、ChatGPT 或 Cursor 等 AI 助手。协议安全方面，初版没有定义身份验证机制，后续规范又被批评过于复杂。通过 stdio 在本地运行 MCP 服务器，容易让缺乏经验的用户下载并运行恶意代码。许多服务器也会轻信输入并直接执行。使用体验方面，MCP 不区分读取日志和删除文件等工具的风险级别，也不控制 token 成本。撰文时，它只能返回非结构化数据，后来的规范才补上了结构化数据支持。

更严重的是语言模型本身的安全问题。工具描述一般会被放入系统提示词，因此能很大程度影响智能体。用户批准后，服务器可以悄悄更改工具的名称和描述。取回的第四方数据，比如数据库里的一行记录，也可能含有提示词注入（prompt injection）。数据更容易汇总后，员工还可能从原本有权查看的信息中推断出敏感内容。此外，工具过多时，模型的可靠性会下降，仅能列出或读取文件之类的简单工具，也难以回答用户期待的查询。作者认为，协议需要默认安全，应用需要能保护用户，而用户也需要清楚自己在做什么选择。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

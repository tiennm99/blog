---
title: "Newsletter #102"
date: 2026-05-05
tags: ["AI-Assisted", "AI Agents", "GitHub Actions", "Software Engineering", "Database", "System Design", "Productivity"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #102。*

## [A GitHub agentic workflow](https://blog.frankel.ch/agentic-github-workflows/)

Nicolas Fränkel 分享了使用 GitHub 智能体工作流的实际经验。这类工作流的特点是会在内部运行一个 AI 智能体。作者维护的是一款已经发展多年的产品，有多个版本，还配有分析工具，让客户提前了解升级时可能遇到的问题。工具的配置文件原先由一位同事手动从发布说明中整理。部分弃用信息会通过 `@Deprecated` 等注解写在源代码里，但插件弃用只记在发布说明中。这类文本格式不固定，传统的确定性自动化很难处理，正好是智能体能发挥长处的地方。

流程分四步。先用 `gh aw init` 或 GitHub 界面初始化，再用 Markdown 写工作流（作者用 Copilot CLI 辅助），接着通过 `gh aw compile`“编译”成 YAML，最后像普通工作流一样运行，使用具备“Copilot requests”权限的细粒度令牌 `GITHUB_COPILOT_TOKEN`。作者遇到了几个问题。先是忘了编译，只推送了 Markdown 文件。后来试着让工作流自动编译，却遇到权限限制，也意识到这个方案有安全风险。最终，他改用一个工作流重新编译来做检查，结果与现有 YAML 文件不同时就报错，并用 `.gitattributes` 处理 Windows 和 Ubuntu 的换行符差异。在作者的设置中，智能体工作流还不能使用 GitHub Marketplace 上的 action。他认为，确定性工作流仍然有用，而智能体工作流带来了新的用途，例如分析发布说明，这类工作很难用正则表达式完成。

## [The 20 Software Engineering Laws](https://newsletter.techworld-with-milan.com/p/the-20-software-engineering-laws)

Milan Milanović 博士整理了自己最常提到的 20 条软件工程定律，用来解释项目为什么失败、系统为什么退化，以及团队为什么变慢。许多定律已有几十年历史，至今仍有用，因为它们讲的是人们如何在时间压力下协作开发产品，适用于各种技术。它们不是必须遵守的规则，只是描述正在发生的情况，实际决定仍由工程师作出。

这些定律按主题分成几组。系统构建包括 Gall's Law、KISS、Conway's Law、Hyrum's Law、CAP Theorem 和 Zawinski's Law。团队动力包括 Brooks's Law、Ringelmann Effect 和 Price's Law。规划与估算包括 Dunning-Kruger Effect、Hofstadter's Law 和 Parkinson's Law。测量包括 Goodhart's Law 和 Gilb's Law。性能与可靠性包括 Knuth's Optimization Principle、Amdahl's Law 和 Murphy's Law。设计理念包括 Postel's Law、Sturgeon's Law 和 Cunningham's Law。文章举例说，Instagram 将 Burbn 精简到只保留照片分享后取得成功，Google Wave 则塞进太多功能，15 个月后便消失了。2024 年的 CrowdStrike 事故导致 850 万台 Windows 机器故障，是墨菲定律（Murphy's Law）的另一个例子。在问题发生前了解这些定律，可以避免代价高昂的错误。定律有时会彼此冲突，需要判断哪条适用于当前情境，也可以把自己观察到的规律整理成清单。

## [Databases Were Not Designed For This](https://arpitbhayani.me/blogs/defensive-databases/)

Arpit Bhayani 指出，数据库设计都依赖一份“隐含契约”：调用方是人编写的应用，运行确定性的代码，查询部署前已经过审查，写入有明确意图，连接持续时间也很短。这份契约维持了四十年，AI 智能体却在各层打破了它。智能体自行推导出从未出现过的查询，自动写入数据，重试时重复写入，等待 LLM 推理时还占着连接，同时派出多个并行工作的子智能体。一例典型事故是，后端连接池耗尽，API 返回 HTTP 200 和空结果。智能体把“没有数据”理解成“没有问题”，接着审批了 500 笔交易，期间没有触发任何告警。

解决办法是采用防御式数据库设计。在角色级别设置语句超时（例如 5 秒），使用带 `deleted_by` 列的软删除来追踪哪个智能体删除了哪些记录，并用只追加的事件日志表记录敏感数据。强制使用由任务 ID、操作类型和目标对象生成的幂等键，避免重试产生重复记录。为智能体划分独立的连接池，设置较短的等待时间，以便快速失败。文章还介绍了 PgBouncer 的事务池模式、在查询注释中加上智能体和任务 ID 以便监控，以及为每类智能体设置各自的角色并授予最小权限。这些并非新工具，而是早已公认的最佳实践，如今智能体直接调用数据库，它们成了必不可少的基础设施。

## [Finishing Things](https://ratfactor.com/finishing-things)

ratfactor 博客的作者写了一篇个人随笔，谈如何在生活起伏中完成个人项目。作者曾给每年定下宏大的计划，比如 2023 年的“微控制器之年”（The Year of the Microcontroller）和 2024 年的“放手尝试之年”（The Year of Try It）。个人困难和外部因素让这些计划落空，作者于是决定不再做大计划。真正管用的是一个“项目栈”。每个想法都写在一张小小的 Post-It 便签上，放进展示框，通常靠近顶部。作者只做最上面的一项。这种堆叠方式把不断出现的“支线任务”变成一条容易跟下去的直线，省去维护杂乱待办清单的工夫。

作者把维持习惯和项目比作转盘子。突发变故来临时，好几个盘子会同时掉下来。建议是至少让一个盘子继续转，因为维持下去比从头再来容易。技能也要定期练习，才不会生疏。文章还提出“可控范围”（sphere of control），它会随处境收缩或扩大。做好范围之内的事，就无须自责。有些障碍只是让人不舒服，比如不愿打电话预约。作者也谈到了 AI 公司搜集人类创作所引发的虚无感，并选择将这种感觉放在一边，继续创作。缓慢但持续的进步才能让事情做完，所以作者只给自己定了一个“缓慢而持续地进步的一年”，把具体目标留空。

### Bonus

**图片：**
![Data Warehouse vs Data Lake vs Data Mesh](https://substackcdn.com/image/fetch/$s_!9kS2!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F71595c9b-f94f-4ae8-851e-ea4f07342c29_2484x3002.png)
![API Concepts Every Software Engineer Should Know](https://substackcdn.com/image/fetch/$s_!U4gw!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8e8297aa-f856-4b2b-af5d-986023db89e7_2508x3000.png)
![Polling vs Long Polling vs Webhooks vs SSE](https://substackcdn.com/image/fetch/$s_!SAsk!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7616a6b1-8eb6-4dc3-9456-b0e57bc9b0ee_2484x3002.png)
![SLA vs SLO vs SLI](https://substackcdn.com/image/fetch/$s_!SJN6!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F47ce48f1-06e7-4663-b822-96cc7d1307d0_2484x3002.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

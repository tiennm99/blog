---
title: "Newsletter #83"
date: 2026-02-24
tags: ["AI-Assisted", "Newsletter", "Data Engineering", "PostgreSQL", "AI Agents", "Prompt Engineering", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #83。*

## [How Uber Scaled Data Replication to Move Petabytes Every Day](https://www.uber.com/en-IN/blog/scaled-data-replication/)

Uber 介绍了工程团队如何扩展 HiveSync，一项基于 Apache Hadoop Distcp 的跨区域数据复制服务，以跟上规模已超过 350 PB 的数据湖。仅在 2022 年第三季度，每天需要复制的数据量就从 250 TB 增至 1 PB，HiveSync 管理的数据集从 30,000 个增至 144,000 个，每天的复制任务也从 10,000 个激增至 374,000 个。原因包括主备架构将约 90% 的写入集中到主区域、所有 Hive 数据都纳入了 HiveSync，以及上云计划的推进。在这样的负载下，系统已无法达到复制延迟目标（P100 低于 4 小时、P99.9 低于 20 分钟）。

为了解决这个问题，Uber 对 Distcp 做了四项改进。第一，将 Copy Listing 和 Input Splitting 这两个资源开销较大的步骤，从 HiveSync 服务器移到 Application Master，使任务提交延迟降低了 90%。第二，通过多个线程并行调用 namenode 来处理 Copy Listing，p99 延迟降低了 60%，最大延迟降低了 75%。第三，在 Copy Committer 中并行合并文件，合并时间缩短了 97.29%。最后，“Uber jobs”功能将只有一个 mapper 的任务（占工作负载的 52%）直接放在 Application Master 的 JVM 内运行，省去了 YARN 每天约 268,000 次容器启动。结果是，增量数据复制能力在一年内增长到原来的 5 倍，超过 306 PB 的数据成功迁移到了云端。

## [How to write a good spec for AI agents](https://addyosmani.com/blog/good-spec/)

Addy Osmani 提出了一套为 AI 编程智能体编写规范（spec）的方法，解决一个常见的问题：规范既要足够详细，能给 AI 指明方向，也要控制篇幅，以免塞满上下文窗口。第一条原则是先说清整体愿景，用简短的话说明目标，再让智能体把它扩展成详细计划。第二条是按产品需求文档（PRD）的方式组织规范，覆盖六个方面：运行命令、测试、项目结构、代码风格、Git 工作流程和限制。GitHub 分析了超过 2,500 个智能体配置文件，发现最常见的问题是内容写得过于含糊。

第三条是按模块拆分任务，分别写成短提示词。根据“指令诅咒”现象，模型同时要遵守太多要求时，输出质量会明显下降。第四条是把质量控制纳入规范，设置“始终执行”“先询问”和“绝不执行”三层行为边界，再加上自检步骤。最后，把规范当成持续维护的文档，定期测试，并随需求变化更新。文章也提醒读者避开常见陷阱，比如只说“做点很棒的东西”、堆入大量上下文却不做总结、跳过人工代码审查，以及进展太快，超出了自己能验证的范围。

## [Unconventional PostgreSQL Optimizations](https://hakibenita.com/postgresql-unconventional-optimizations)

Haki Benita 介绍了三种容易被忽略的 PostgreSQL 优化手段。第一种是启用 `constraint_exclusion`，让数据库利用检查约束（check constraint）直接跳过整次表扫描。用户不小心写出与约束冲突的条件时，例如把 `plan = 'Pro'` 中的值写成了大写开头，正确的值是 `'pro'`，PostgreSQL 默认仍会扫描整张表（该示例中约耗时 7.4 ms）。启用这个选项后，查询几乎立即返回。由于完整检查会增加查询规划开销，默认的 `partition` 设置主要考虑继承分区和 `UNION ALL` 的情况。这项优化尤其适合由用户自行编写查询的报表环境。

第二种是为不同取值更少的表达式建立索引。对整个时间戳列建立 B-Tree 索引需要 214 MB，通过 `date_trunc` 只对日期部分建立索引则只需 66 MB，约为原来的三分之一，查询也更快。缺点是，必须写对表达式才能用到索引，因此作者建议和 PostgreSQL 18 的虚拟生成列（virtual generated column）配合使用。第三种是用哈希索引保证 URL 等较大值的唯一性。PostgreSQL 无法创建唯一哈希索引，但可以基于哈希索引设置排斥约束（exclusion constraint），把大小从 B-Tree 的 154 MB 降到 32 MB，约为原来的五分之一。代价是，该约束无法被外键引用，也不支持 `ON CONFLICT DO UPDATE`。

## [Software engineering when machine writes the code](https://www.shayon.dev/post/2026/19/software-engineering-when-the-machine-writes-code/)

Shayon Mukherjee 思考了大部分代码由机器编写时，软件工程这个职业会变成什么样。他接受使用 AI 工具，但担心人们一味追求生产率，会牺牲对系统的深入理解。按照杰文斯悖论，资源的使用效率越高，总消耗量反而会增加。同样，AI 会让我们更快地构建日益复杂的系统，代码量随之增加，人的理解速度却可能赶不上。他区分了亲手写代码和审查 AI 生成的代码。亲手写时，我们通过一连串小决策建立心智模型。审查时，往往只能等一切都写好以后，再重新拼出对系统的理解。接受能跑却没真正看懂的代码，会给调试和维护留下盲点。

他尤其担心刚入行的工程师。如果跳过亲手实现时的摸索、犯错和长时间调试，他们就很难培养出只有实践才能带来的模式识别能力和直觉。作者建议把 AI 当作采用苏格拉底式方法的老师，借它理解概念及其中的取舍，再亲手实现。他还建议按代码的性质划分 AI 的使用范围。核心业务逻辑一定要吃透，尽量少用 AI。常规代码可以更多地借助 AI，样板代码则几乎可以全部交给 AI。
## [A Guide to Effective Prompt Engineering](https://blog.bytebytego.com/p/a-guide-to-effective-prompt-engineering)

ByteByteGo 介绍了提示词工程（prompt engineering），即如何编写指令，以便语言模型返回想要的结果。人人都能写提示词，要稳定得到好结果则需要专门的技巧。一个提示词通常包含四部分：任务描述、背景信息、示例和具体要求。现代 API 还区分系统提示词（规定行为）和用户提示词（给出实际任务）。清晰是最重要的。要准确说清自己想要什么、定义输出格式，别默认模型已经知道要求。提供足够的上下文也有助于减少幻觉。文章提到，模型能从提示词里的示例进行上下文学习，还指出模型通常更容易吸收开头和结尾的指令。

文章介绍了五种主要技术。零样本提示（zero-shot）只给指令，适合简单任务。少样本提示（few-shot）提供两到五个示例，展示期望的行为和格式。思维链提示（chain-of-thought）要求模型逐步推理，以提高复杂任务的准确性。角色提示（role prompting）通过设定角色来引导视角和文风。提示词链（prompt chaining）把大任务拆成一串更易维护的短提示词。实际使用时，应该反复试验，管理提示词版本，用多种输入进行测试，包括边界情况。要避免含糊的指令、过于繁琐的提示词，以及漏掉输出结构。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

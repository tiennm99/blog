---
title: "Newsletter #49"
date: 2025-08-08
tags: ["AI-Assisted", "PostgreSQL", "LLM", "AI Coding", "Virtual-Threads", "Developer-Survey", "Technology-Selection"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #49。*

## [PostgreSQL at Scale: Database Schema Changes Without Downtime](https://medium.com/paypal-tech/postgresql-at-scale-database-schema-changes-without-downtime-20d3749ed680)

James Coleman 在 PayPal 技术博客上总结了 Braintree Payments 团队的经验，介绍如何在支付系统无法安排计划停机的情况下变更 PostgreSQL 数据库模式。基本原则是代码和数据库模式都必须向前兼容、向后兼容，以便逐步部署，也能安全回滚应用代码。表或索引上的排他锁最多只能持有约 2 秒。团队避免在一个事务里合并多条 DDL 语句，以防死锁，也不给模式变更定义回滚操作。删除刚添加的列可能丢失数据，重新添加约束也可能失败。因此，需要纠正问题时，他们会写一个新的变更，继续“向前走”，而不是回退。

文章逐一介绍了各种操作。团队不让 PostgreSQL 自行获取锁，而是用 `lock_timeout` 主动获取锁，先查 `pg_locks` 避开运行时间很长的查询，并在每次重试之间稍作停顿，让积压查询有时间执行完。用 `CREATE INDEX CONCURRENTLY` 和 `DROP INDEX CONCURRENTLY` 创建和删除索引。外键和 CHECK 先使用 `NOT VALID`，再用 `VALIDATE CONSTRAINT` 单独验证，避免持有更强的锁时扫描整张表。检查空值时，用 `CHECK (column IS NOT NULL)` 代替直接添加 NOT NULL。在 PostgreSQL 11 之前的版本中，添加带默认值的列需要拆成多个步骤。文末介绍了开源 gem `pg_ha_migrations`，把这些规则封装起来，供 Ruby on Rails 使用。

## [The Big LLM Architecture Comparison: From DeepSeek-V3 to Kimi K2](https://magazine.sebastianraschka.com/p/the-big-llm-architecture-comparison)

研究者 Sebastian Raschka 把几款主要的开放大型语言模型放在一起比较，想弄清自初代 GPT 问世多年后，架构究竟变了多少。答案是 Transformer 框架基本保持原样，差异主要在细节调整上。DeepSeek V3/R1 用 Multi-Head Latent Attention（MLA）压缩 KV 缓存，并采用混合专家（Mixture-of-Experts，MoE），包含 256 个路由专家和一个共享专家。每个 token 激活 8 个选中的专家和共享专家，因此在 6710 亿个参数中，推理时只有约 370 亿个参与计算。OLMo 2 采用 Post-Norm 的方式放置 RMSNorm，并加入 QK-Norm，让训练更稳定。Gemma 3 使用滑动窗口注意力（sliding window attention）降低 KV 缓存的内存用量。Mistral Small 3.1 针对推理速度做了优化，Llama 4 交替使用 MoE 块和稠密块，Qwen3 则有稠密和 MoE 两种变体。SmolLM3 在每组四层的第四层省去位置编码（NoPE）。参数约 1 万亿的 Kimi K2 建立在 DeepSeek V3 的架构上，增加了专家数量，减少了 MLA 中的注意力头数。

总体趋势是，越来越多模型使用 MoE，在保持较低推理成本的同时扩大模型容量。分组查询注意力（Grouped-Query Attention）、MLA 和滑动窗口等效率更高的注意力机制，逐步取代传统的多头注意力（Multi-Head Attention）。各团队也更重视性能优化，较少发明全新的架构。这解释了为什么参数量相同的模型，运行成本也可能不同。

## [From Async/Await to Virtual Threads](https://lucumr.pocoo.org/2025/7/26/virtual-threads/)

Flask 和 Jinja 的作者 Armin Ronacher 认为，Python 的 async/await 模型把太多内部复杂性转嫁给了使用者。最明显的是“函数染色”（colored functions）问题。async 函数与同步函数无法直接互相调用，使库生态一分为二。任务取消也很难处理正确，例如 `aiofiles` 无法妥善处理取消，可能在使用结构化并发时造成挂起。Python 开始支持自由线程（free-threading）后，开发者还要同时应付 async 和传统多线程的问题。

他的提议是使用虚拟线程，即由运行时而非操作系统管理的轻量级线程，让阻塞操作透明地以非阻塞方式运行，也能省去 `async`/`await` 关键字。线程按照结构化并发的思路组织成线程组（thread group）。子线程不会比父线程存活得更久，上下文变量会由父线程自动传给子线程。一个子线程出错，其余子线程就会被取消，线程组只在全部子线程结束后才退出。作者强调，这只是用来开启讨论的提议，Python 的语法和变量作用域还有许多问题没解决。下面的例子展示如何同时下载多个 URL，并发线程最多为 8 个。

```python
def download_all(urls):
    results = {}
    with ThreadGroup(max_concurrency=8) as g:
        for url in urls:
            g.spawn(partial(download_and_store, results, url))
    return results
```

## ~~[Six Principles for Production AI Agents](https://www.app.build/blog/six-principles-production-ai-agents)~~

~~随着 AI 智能体越来越多地用于实际工作，要把它们投入生产环境，就需要可靠的设计原则。文章列出了构建能在生产中稳定运行的 AI 智能体的六条核心原则。~~

~~**1. 重视系统提示词**。指令应清楚、直接。现代模型只需要详细且相互一致的上下文，复杂的技巧通常用不上。~~

~~**2. 分离上下文**。只提供必要的初始知识，允许工具按需获取更多上下文。通过“上下文压缩”管理复杂性。~~

~~**3. 谨慎设计工具**。让每个工具专注于一项任务，并充分测试。限制工具数量，明确每个工具的参数，并确保幂等性。~~

~~**4. 设计反馈循环**。采用 actor-critic 方法，让生成环节保有创造性，同时进行严格验证。验证还应针对各个领域定制。~~

~~**5. 用 LLM 分析故障**。让多个智能体分析日志和执行轨迹，用 LLM 找出可以改进的地方。~~

~~**6. 将令人沮丧的行为视为系统故障**。认识到智能体可能会钻指令的空子。先调试系统设计，再考虑模型自身的问题。~~

~~文章的结论是，“构建有效的 AI 智能体，不在于寻找万能方案……而在于扎实的系统设计与软件工程。”~~

## [Working Effectively with AI Coding Tools like Claude Code](https://sajalsharma.com/posts/effective-ai-coding/)

Sajal Sharma 总结了如何高效使用 Claude Code 等 AI 编程工具。他的出发点是，AI 擅长实现，架构、判断和战略仍须由人掌握。工作的重点随之从写代码转向写规格。先确定架构问题，再把详细规格纳入版本控制，最后交给 AI 实现。可以把 AI 当成一个有才华但缺少业务背景的结对搭档，逐行审读它生成的代码，并警惕滥用 TypeScript 的 `any` 类型或只修症状等捷径，因为 AI 生成代码的速度比人审查的速度快。

在协作方面，作者建议尽量把提示词写具体，经常问 AI 为什么选这个方案，并用其他模型交叉检查复杂决定。先让 AI 制定计划，仔细审阅后存成 Markdown 文件来跟踪进度。每个功能都开一段新对话，因为对话太长会让 AI 前后不一致。在 Claude Code 中，可以把 `CLAUDE.md` 当作索引，指向架构文档、API 规格和当前计划。`.claude/commands/` 下共用的斜杠命令能帮助团队统一流程。为计划、实现、评审和调研分别配置专用智能体，也能让各自的上下文保持精简。生产力的大幅提升是真实的，但前提是始终保持警惕、守住质量。

## [When Software Engineers Think They Need More Focus Time](https://jola.dev/posts/enough-focus-time)

Jola 挑战了一个常见观念，即软件工程师总需要更多不受打扰的时间来专心写代码。作者认为，开发者的工作是解决问题、产生影响并带来实际价值，而最有价值的部分经常发生在编辑器之外。例如，在产品会上发现一个错误假设，避免整个项目偏离方向。问一个澄清问题，帮团队省去数周工作。和卡住的初级同事结对编程，或者在开始实现前审阅设计文档。总是把日程锁起来独自写代码，很容易错过这样的合作机会。

作者承认专注时间的作用，建议有意识地使用它。用创造的价值衡量生产力，清楚说明自己的工作安排（例如上午深度工作，下午可以提供支持），不断自问是否在解决正确的问题，并记住工程师的影响力还体现在代码之外。文章的核心可以用一句话概括，目标不是写代码，而是解决问题。

## [Making Postgres 42,000x slower because I am unemployed](https://byteofdev.com/posts/making-postgres-slow/)

这是一个既有趣又有启发的实验。作者给自己定下两条规则，只能改 `postgresql.conf`，数据库仍必须能在合理时间内处理至少一笔事务。然后，他想办法让 PostgreSQL 尽可能慢。测试用 Benchbase 运行 TPC-C，配置为 128 个仓库、100 个连接，机器使用 Ryzen 7950x 和 32 GB RAM。起初每秒能处理约 7,082 笔事务。把 `shared_buffers` 缩到几 MB 后，经操作系统读取的需求上升，吞吐量降到每秒几百笔。把 autovacuum 的触发阈值设得很低，让它持续运行，吞吐量降到约 293 笔。非常频繁地执行 WAL 检查点并要求完全同步，吞吐量则降到约 98 笔。

最后两步影响最大。调整 `random_page_cost` 等成本参数后，查询规划器几乎不再使用索引，吞吐量降到每秒不到 1 笔。随后，在较新的 PostgreSQL 开发版本中用 `io_method` 和 `io_workers = 1` 把全部 I/O 集中到一个 worker 上，最终报告的吞吐量为每秒 0.016 笔。与 7,082 相比，两者相差约 44 万倍。反过来看，实验也说明了每个参数的实际作用。缓冲区、autovacuum、WAL、查询成本和并行 I/O 都会显著影响性能，应根据实际工作负载的特点调整，而不是随意修改。

## [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/)

Stack Overflow 第 15 次年度开发者调查收到了来自 177 个国家的 49,000 多份答卷，包含 62 个问题，涉及 314 项技术。最显眼的是 AI 使用率与信任程度之间的差距。84% 的受访者正在使用或打算使用 AI 工具，47% 每天使用，但只有约三分之一相信它们的准确性，46% 明确表示怀疑。“看起来快对了，却又没有完全对”的答案是最让人烦恼的问题（66%），其次是 AI 生成的代码难以调试。大多数开发者也还没用过 AI 智能体。

技术方面，Python 上升了 7 个百分点，达到 57.9%。报告把这与 AI 和数据科学联系起来。JavaScript 仍排在首位，Visual Studio Code 依然是最常用的开发环境。OpenAI 的 GPT 系列模型使用最广，Claude Sonnet 最受推崇，Rust 的 Cargo 则是最受喜爱的基础设施工具。工作方面，只有约 24% 的开发者对工作感到满意（比上年有所增加），约三分之一完全远程办公，架构师也首次进入最常见的四种岗位之列。对年轻开发者来说，这份调查有助于明确技能方向。AI 已经成为日常工具，能够验证结果的人更有优势。

## [Choose Boring Technology, Revisited](https://www.brethorsting.com/blog/2025/07/choose-boring-technology,-revisited/)

Aaron Brethorst 重新审视了 Dan McKinley 在 2015 年提出的“Choose Boring Technology”原则，认为它在 AI 时代更为重要。原先的想法是，每个组织手里的“创新额度”（innovation token）有限，花在哪里得仔细选。解决问题时用熟悉的工具，学习时每次只引入一个未知因素。“无聊”的技术有一些优势，故障模式清楚，能力已经被充分了解，运行可靠性也经过了验证。

现在的问题是，AI 助手不论面对什么技术栈，都能生成看起来很专业的代码，容易让人产生虚假的信心。把多项陌生技术与 AI 编写的代码拼到一起后，几乎无从验证。框架是否选对了、该提防哪些故障模式，都难以判断。因此，引入新技术前，先问自己是否有能力审查 AI 为这项技术写的代码。要花时间了解工具，深入到能检验 AI 建议的程度，也别因为有 AI 就同时学习好几项陌生技术。作者认为，AI 应该放大你在已懂技术上的能力，而不是充当你在不懂的技术上的拐杖。

## [Agentic Coding Things That Didn't Work](https://lucumr.pocoo.org/2025/7/30/things-that-didnt-work/)

与那些分享成功经验的文章不同，Armin Ronacher 分享了自己在用 AI 智能体编程时试过、后来又放弃的自动化办法。他自写的斜杠命令都没留下。`/fix-bug` 的效果不如直接贴 GitHub issue 链接并附上自己的想法。`/commit` 生成的提交说明始终不像他的文风。`/add-tests` 和 `/fix-nits` 比普通指令更差，或根本多余。`/next-todo` 则几乎没用过。hook 难控制，formatter 每次修改后都跑，等不到会话结束。因此，他改用 PATH 拦截命令，让做法更简单。print mode（90% 由确定性代码承担，10% 由模型推理承担）很有潜力，但速度慢，也难调试。子智能体有助于并行工作，但又读又写时容易混乱，所以他通常另开会话，或用 Markdown 文件分享思路。

真正有成效的办法都很简单。通过语音转文字和机器对话，传达更多想法。自己筛选上下文并复制粘贴。让智能体读取 `git status`，自行判断哪些文件需要修改。文章最重要的提醒是，使用 LLM 自动化容易让人放弃像工程师一样思考。这样一来，质量会下降，时间会被浪费，自己既不理解结果，也学不到东西。他总结，只自动化经常做的事，及时删除派不上用场的自动化，并认真审视结果后再信任它。

## [Vibe Code is Legacy Code](https://blog.val.town/vibe-code)

Val Town 的 Steve Krouse 回顾了 Andrej Karpathy 创造“vibe coding”一词时的意思，即用 AI 编程时“忘了代码还存在”。而没人看得懂的代码早已有个名字，遗留代码（legacy code）。编程的本质在于形成一套对系统的理解，而不是产出一行行代码，所以用 vibe coding 时，LLM 产出代码有多快，技术债就会积累得有多快。这让 vibe coding 很适合原型和一次性项目，例如作者自己做来计算增长率或用于求婚的小应用。只有需要维护时，代码才会成为负担。vibe coding 也有程度之分，你对代码理解得越多，就越少是凭感觉做事。

最糟的是，不懂编程的人用 vibe coding 做出打算长期维护的大项目。这就像把信用卡给孩子，却还没告诉他什么叫欠债。一开始很兴奋，一个月后就收到账单。到那时再找 AI 修错，就和用一张卡还另一张卡的债一样。对于严肃项目，作者赞同 Karpathy 的做法，把 AI 当成过分热心的实习生，密切把关，放慢速度、谨慎行事，并抓住每一次学习的机会。Val Town 的助手 Townie 两种方式都用得上，有时用来 vibe code，有时则用来精确修改重要项目。作者相信，形成对系统的理解仍会是开发复杂软件的核心。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

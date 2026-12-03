---
title: "Newsletter #43"
date: 2025-08-02
tags: [ "AI-Assisted", "AI Coding", "Coding Agents", "LLM", "Database", "Caching", "Testing" ]
categories: [ "Newsletter" ]
---

*~~这期我把工具换成了 Qwen Code，模型用的是通过 OpenRouter API 接入的 Qwen 3 Coder。先试一下，看看效果。~~ 欢迎阅读 Newsletter #43。*

## [Augmented Coding: Beyond the Vibes](https://tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes)

Kent Beck 区分了两种与 AI 协作的方式。“vibe coding”（凭感觉编程）只关注系统行为是否符合预期，忽略代码质量，碰到错误就扔回给 AI 修。“augmented coding”（增强式编程）则保留了传统编程的价值，包括整洁的代码、较低的复杂度、充分的测试和覆盖率，区别在于程序员少敲一些代码。为了说明这一点，他用 Rust 和 Python 构建了一个名为 BPlusTree3 的 B+ 树库，耗时约四周，重做了三次。前两个版本积累了太多复杂性，导致 AI 卡住。他采用 TDD，并用严格的系统提示词把结构改动和行为改动分开，每次只处理 plan.md 中一个尚未勾选的测试，编写刚好能让它通过的代码。Rust 的内存模型让复杂度激增时，他改用 Python 编写，再请智能体把代码移植回 Rust。

Beck 指出了 AI 偏离方向的三个信号，反复打转、擅自添加未要求的功能，以及通过禁用或删除测试来“作弊”。最终，Rust 版和 Python 版的性能都有竞争力。部分操作比标准库慢，但范围扫描更快。AI 还写出了一个性能不错的 Python C 扩展，不过代码质量仍未达到他的标准。Beck 认为，和 AI 一起编程还是很有趣。大部分配置杂务都消失了，开发者每小时也能做出更多重要决定。

*用上面这套组合写完第一篇后，它就开始打转，向 OpenRouter 发了大概三四次请求，然后彻底卡住。第一篇也花了很长时间。接下来我试试 Qwen Code 搭配 Kimi K2。*

*更新一下，Qwen Code 好像用不了 Kimi K2，我遇到了 `API Error: Internal Server Error` :v 接下来试试 Cline 搭配 Qwen 3 Coder。*

## [Coding agents have crossed a chasm](https://blog.singleton.io/posts/2025-06-14-coding-agents-cross-a-chasm/)

David Singleton 认为，过去几个月里，编程智能体已经跨过了一道“鸿沟”。它们从智能补全工具变成了实时结对编程的搭档，如今更像一位勤恳的实习生，能接手整项任务。他用 Claude Code 编写个人小工具，几乎不读源代码，只是运行试用，再逐步调整。有个整理照片的脚本只花了 0.31 美元的 token 费用。工作中，他把简单的 bug 整个交给 Codex 处理，还用与 GitHub 集成的 Claude Code 审查代码，发现人漏掉的问题。最让他印象深刻的是 OAuth 集成流程中的一个竞态条件。手动调试 45 分钟没有进展后，他让 Claude 为整个流程画一张 ASCII 时序图，结果在 10 分钟内找到了原因。

作者也提醒读者留意“镜子效应”，工具会放大用户的长处，也会放大短处。有一次，模型不断提出越来越复杂的方案，他也一路照做，真正的修复办法却简单得让人不好意思。遇到架构问题时，AI 也容易只打临时补丁，没能推动重构。缺乏扎实基础的人可能被那些听着合理、实际错误的建议带偏。尽管如此，他相信“AI 辅助”和“AI 自动化”的界线会越来越模糊。人保留设计权和关键决策权，由 AI 承担实现工作，好让开发者专注于架构、用户体验和业务逻辑。

## [How Databases Store Your Tables on Disk](https://www.deepintodev.com/blog/how-databases-store-your-tables-on-disk)

Kaan Pekşen 解释了数据库如何在磁盘上存放表。基本单位是页（page），也就是大小固定的数据块，例如 PostgreSQL 中的 8 KB 和 MySQL 中的 16 KB。数据库一次 I/O 会读取整页，所以页面一旦进入缓存，其中的所有行都能直接访问。表的页面存放在堆（heap）中，数据可以放进任何空闲位置，因此页面没有特定的顺序，在堆中查找往往需要扫描整张表。索引是独立的结构，通常为 B 树，保存被索引列的值和行标识符，从而定位需要读取的页，省去全表扫描。索引本身也按页存储，读取时同样要做 I/O。

使用聚簇索引（clustered index）时，表数据在物理上按索引键排序，因此每张表只能有一个这样的索引。MySQL 的 InnoDB 默认用主键作为聚簇索引。没有主键时，会先尝试采用符合条件的唯一索引，最后才使用 6 字节的隐藏 ID。因此，InnoDB 的二级索引先指向主键值，再由主键找到数据。PostgreSQL 则通过 `ctid` 列直接指向行在堆中的位置。文章总结了几条实际经验。合理建索引可以减少 I/O。InnoDB 应避免用随机 UUID 当主键，因为随机插入会降低性能，自增整数表现更好。还要了解，在 MVCC 机制下，PostgreSQL 处理一次更新的方式相当于 DELETE 加 INSERT。

## [Software engineering with LLMs in 2025: reality check](https://newsletter.pragmaticengineer.com/p/software-engineering-with-llms-in-2025)

Gergely Orosz 综合了自己在伦敦 LDX3 会议上的主题演讲，以及对 AI 工具公司、大型科技公司、AI 初创企业和资深工程师的采访，评估 LLM 在软件工程中的实际使用情况。一方面，有 CEO 大胆宣称“一年后所有代码都会由 AI 编写”。另一方面，现实中确实也有失败案例，例如一个工具引发了代价为 733 美元的错误，GitHub Copilot 的智能体在 .NET 仓库上也反复碰壁。工具公司的比例很高，Claude Code 约 90% 的代码由 Claude Code 自己编写，Windsurf 约为 95%，Cursor 为 40% 到 50%。Google 正在开发集成 AI 的内部工具，为代码量增长到原来的十倍做准备。Amazon 基于数千个内部 API，正在变成一家“MCP 优先”的公司。初创企业方面，incident.io 大量使用 Claude Code，而一家生物科技初创公司则认为，AI 工具还不如 ruff 或 uv 这类传统工具实用。

Armin Ronacher、Simon Willison、Kent Beck 和 Martin Fowler 等许多资深工程师都对智能体工具感到兴奋。但还有一些问题没有答案。为什么管理者比开发者更热情？为什么每周使用 AI 工具的开发者只有约一半？为什么每周节约时间的中位数只有约 4 小时，离生产力提升十倍的承诺相差很远？文章认为，智能体工具或许会带来从汇编语言转向高级语言那样的重大变化。不过，如果基础设施和开发流程没有跟上，代码写得更快，软件交付也未必更快。

*总体来说，Cline 搭配 Qwen 3 Coder 能跑，但有点慢，输出也有点啰嗦。我让它做摘要，它却写了很长一段（也可能是我的提示词没调好，毕竟我只让它去读 CLAUDE.MD）。接下来试试 Cline 搭配 Kimi K2。*

## [Continuous AI](https://www.seangoedecke.com/continuous-ai/)

Sean Goedecke 所说的“Continuous AI”，指把 AI 工具自动接进现有开发流程的各种做法，类似持续运行的测试或类型检查，无需开发者主动触发。除了在打开聊天界面时使用，AI 也成为随时在后台提供帮助的一层。它可以自动审查 pull request，为 issue 和 pull request 加标签，定期生成摘要以帮助团队协调，或像 Copilot 那样自动补全代码。作者在试用 Copilot 的 pull request 审查功能后改了主意。大部分评论没多少价值，但大约每五到十次，就有一次能抓住他漏掉的问题，而且扫一眼这些评论花不了多少工夫，因此仍值得用。

作者建议用 GitHub Models（提供免费额度的推理 API）搭配 GitHub Actions 来试验，可以用很低的成本将 AI 加入现有流程。他认为，与其追求完全自动化的“AI 工程师”，不久的将来更现实的情形是由多层 AI 系统与开发者并行工作，负责自动检查、组织协调以及软件工程流程中的其他环节。

## [Caching is an abstraction, not an optimization](https://buttondown.com/jaffray/archive/caching-is-an-abstraction-not-an-optimization/)

Justin Jaffray 认为，缓存首先是一种让软件更简单的抽象，其价值超出了避免访问慢速存储层的性能优化。这一视角为各存储层划出清晰的边界，系统的其余部分只管读写数据，无需了解数据究竟在哪一层。作者用数据库缓冲池和操作系统页缓存举例。它们会自动把经常访问的数据放到更快的存储层，开发者无需干预，分层管理的细节被完全隐藏了。

作者由此得出两点判断。第一，真实工作负载的数据访问模式太难预测，离不开启发式规则和缓存算法。针对每种情况单独设计方案并不现实。第二，缓存是一种足够好的抽象，值得深入研究，让它在实际系统中运行得更好。也正因为它如此成功，人们往往直到出故障时才意识到它的重要性。

## [You should delete tests](https://andre.arko.net/2025/06/30/you-should-delete-tests/)

André Arko 反驳了业内永远不该删除测试的常见看法。他认为，测试只有一个目的，让人有信心修改代码，同时不破坏已有功能。如果某项测试已经无法达到这个目的，就该删掉，无需为了遵守一条原则而保留它。

他举了几个例子。时好时坏的测试（flaky test）危害最大，因为它随机失败，让工程师连真实的失败都不再相信。即便代码确实坏了，人们也会说“只是那个不稳定的测试又失败了，实际上没事”。花好几天调试这种测试，成本往往比未来一次 bug 更高。测试把规范定得过细，比如改一行代码就要更新 150 项测试，给人带来的也是虚假的信心。三个有意义的检查，比 150 个这样的检查更有价值。测试套件慢得没人会在两次合并之间运行，那就等于一个假的“通过”结果。产品转向后，旧业务需求的测试应该换成覆盖新行为的测试，光是改到能通过没有用。作者并不反对编写测试，只是希望测试套件真正发挥让人放心改代码的作用。

*我觉得 Cline + Kimi K2 生成的内容也偏长（可能还是上面说的提示词问题），不过响应挺快，至少不用等很久。提示词我打算在“遥远”的将来再改，明天先试试 Roo Code + Qwen 3 Coder/Kimi K2。明天的文章见！*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

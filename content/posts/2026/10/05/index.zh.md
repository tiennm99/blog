---
title: "Newsletter #137"
date: 2026-10-05
tags: ["AI-Assisted", "PostgreSQL", "AI Agents", "Software Engineering", "Testing", "Git", "Linux"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #137。*

## [How to name things](https://kolemannix.com/blog/how-to-name-things/)

Koleman Nix 认为，命名是软件工程师最基本的技能之一，因为清晰的语言几乎总是和清晰的思维相伴。每次给变量、函数、端点或数据库列命名，我们都在与同事和 LLM 沟通。模型通常在新建、整洁的代码库里表现很好，但一旦代码中的名称和术语被低质量生成内容搅乱（“slop-fried”），它的表现就会逐渐变差。要长期与模型协作，就得不断精简术语。正确理解 DRY，就是让每个事实只存在于一处，但两个值相等不一定意味着它们代表同一个事实。最大名称长度和队列最大深度同为 64，依然应该各有一个常量。作者反对僵化的命名规则，因为那是在回避思考。真正需要保持一致的是命名过程，先弄清楚对象的本质，再考虑 `src` 和 `dst` 这样的对称关系。

好的命名体现了对他人理解方式的体谅，只顾眼前需求的命名则很自私。`created_at` 适合内部数据，但一份在 2023 年上传的出生证明需要单独的 `uploaded_at` 和 `record_date`。函数 `mergeTargetValuesIntoSourceTemplate` 实际上只是 map 的合并运算 `++`，按具体需求取的名字掩盖了它的通用性。像 `documentDate` 这样的含糊字段，可能在系统的两处被理解成不同的日期，从而引入 bug。作者的结论是，命名要反映事物本身，别局限于眼前用途。

## [Postgres Locks Explained](https://postgreslocksexplained.com/)

Postgres Locks Explained 是一份“从入门到精通”的 Postgres 锁交互式文档，由 Brian（@TheOtherBrian1）制作。他是一名专注于 Postgres 管理和可观测性的客户可靠性工程师。这正是作者希望自己刚学锁时就能看到的资料。Concept 一节用动画解释为什么需要锁。如果一条 `DELETE` 删到一半时，`SELECT` 插进来读取同一行，读到的可能是删了一半的数据。Locks by Example 一节带你用两个会话自己做实验。例如，在尚未提交的事务中执行 `ALTER TABLE`，持有的 `ACCESS EXCLUSIVE` 锁会让另一个会话中的 `SELECT` 一直等着。又如，`FOR UPDATE` 锁可以在两条 `UPDATE` 同时写入同一个值时维护 `UNIQUE` 约束。Lock Blocking Graph 是一个交互式工具，能查看哪些 SQL 操作会阻塞哪些操作，范围从 `SELECT`、`CREATE INDEX CONCURRENTLY` 到 `VACUUM FULL`。

Troubleshooting 一节总结了作者每年查看数千个生产数据库的经验。锁争用比查询未经优化或连接管理不善更少见，也正因为少见，问题发生时很少有开发者知道该怎么发现和处理。文章分析了死锁、需要调高 `max_locks_per_transaction` 的锁内存耗尽错误、锁等待队列，以及一张表被完全阻塞的情况。作者建议启用 `log_lock_waits`，记录等待锁超过 `deadlock_timeout` 的查询。Monitoring 一节演示如何结合 `pg_locks`、`pg_stat_activity` 和 `pg_blocking_pids()` 找出被阻塞的查询和阻塞来源，还介绍了 Datadog 和 pganalyze 使用的锁树查询。

## [A Deep (and Fuzzy) Dive Into Search](https://serenedb.com/blog/fuzzy-search-deep-dive)

SereneDB 首席技术官 Andrey Abramov 重写了六年前关于模糊搜索的分析。当时团队第一次在 IResearch 引擎中推出这项功能，如今 IResearch 已成为 SereneDB 的搜索核心。模糊搜索是一类近似匹配算法的统称，每种算法都有自己的相似度度量。第一种度量是 Levenshtein 距离，即将一个字符串变成另一个字符串所需的最少字符插入、删除和替换次数。Wagner–Fischer 动态规划算法处理每一对词时都需要二次时间，对大词典来说太慢。解决办法是 Schulz 和 Mihov（2002 年）的 Levenshtein 自动机。给定一个词和最大距离，可在线性时间内构建一个只接受该距离范围内字符串的自动机，再让它与词典的 trie 或 FST 求交，剪去不可能匹配的分支。由于状态转移表会迅速膨胀，SereneDB 将 Levenshtein 的最大距离限制为 4，将 Damerau–Levenshtein 限制为 3。后者把交换两个相邻字符算作一次操作。

Levenshtein 距离受词长影响，也处理不了短语中多词或漏词的情况，因此 SereneDB 根据 Kondrak 的研究加入了 n-gram 相似度，以 n-gram 为单位计算最长公共子序列，取代原先的字符单位。阈值只按查询归一化，所以短查询也能找到长字段。在 SQL 中，`ts_levenshtein` 会根据查询长度自动选择距离，并支持拼写纠错，`ts_ngram` 的默认阈值则为 0.7。结论是没有哪种方法绝对胜出，许多实际系统会同时使用两者。

## [email encryption](https://computer.rip/2026-07-19-email-encryption.html)

Computers Are Bad 通讯的作者 J. B. Crawford 回顾了电子邮件加密的漫长历史。电子邮件诞生于 20 世纪 60 年代，依赖通信各方彼此信任，所以直到现在也几乎没有内置的安全或数据完整性机制。OSI 协议族曾推出 X.400，但它输给了互联网电子邮件，只在军队、航空等集中管理的环境中留存。作者称为“电子邮件 2.0”的 MIME 解决了 8 位内容的问题，也为附件铺平了道路。Phil Zimmermann 在 1991 年推出的 PGP，以及后来的 GnuPG，通过信任网分发密钥，但这个模式难以扩展，也不好用，最终未获成功。1996 年推出的 S/MIME 基于 PKI，使用由 CA 签名的证书。它借助 Microsoft Exchange 和 Active Directory 在企业和政府中普及，但很难跨组织使用。

如今，多数电子邮件在服务器之间传输时其实都有加密，主要通过 STARTTLS。它的弱点是采用机会式加密，中间人可以移除 STARTTLS 提议，迫使连接退回明文。补充措施包括基于 DNSSEC 的 DANE、通过 HTTPS 公布 TLS 要求的 MTA-STS，以及与主要合作伙伴预先固定加密要求。作者认为，这套系统生来就没有考虑端到端加密，后来加上的端到端加密始终只是补丁。PGP 和 S/MIME 仍不适合大多数用户，现实中提供保护的是服务商配置的传输层加密。

## [A shell exclamation mark is not for yelling. Be lazy.](https://refp.se/articles/your-shell-and-the-lazy-exclamation-mark)

Filip Roséen 回顾了一项诞生于 20 世纪 70 年代末、却很少有人用的功能，也就是 bash、zsh、csh 和 tcsh 中的事件指示符。程序员到处都被教导要遵守 DRY，到了命令行上，却还是用反复按上方向键的方式重复旧命令。最熟悉的例子是用 `sudo !!` 以 root 权限再执行上一条命令，或者执行 `mkdir /var/mnt/cache` 后用 `cd !$` 进入刚创建的目录。语法遵循 `![event][:word][:modifier]` 的形式。event 部分选择命令行，`!!` 表示上一条，`!-2` 表示倒数第二条，`!ssh` 表示最近一条以“ssh”开头的命令，`!?needle?` 表示最近一条包含“needle”的命令，`^ssh^scp^` 则替换上一条命令中的文字。word 部分选择参数，`!:0` 是命令本身，`!:1` 是第一个参数，`!$` 是最后一个参数，`!*` 是全部参数。modifier 部分转换参数，`:h` 像 `dirname` 一样提取目录，`:t` 像 `basename` 一样提取文件名，`:r` 去掉扩展名，`:s/a/b/` 替换字符串，`:p` 只打印命令，不执行。

对于不支持 `!` 的 POSIX shell，可以用 `fc` 在编辑器中打开旧命令进行修改，也可以用 `fc -e 'sed -i s/prod-01/test-01/g' -3 -1` 调整并重新执行最近三条命令，让它们在另一台服务器上运行。作者建议先掌握 `!!`、`!needle`、`!?needle?`、`!$`、`!:0`、`!$:h` 和 `!$:t`。还没把握的话，可以在 bash 中启用 `histverify` 或在 zsh 中启用 `HIST_VERIFY`，执行前先查看展开后的命令。shell 历史保存的是展开后的命令，事件指示符本身不会保存。如果 `!` 造成困扰，可以用 `set +H` 禁用这个功能，也可以通过 `histchars` 换个字符。

## [A coding agent is six functions in a trenchcoat](https://tidydesign.substack.com/p/a-coding-agent-is-six-functions-in)

Hadley Wickham 解释了 Claude Code、Cursor 和 Codex 这类编程智能体是怎么组成的。智能体由运行框架和读写工具组成，编程智能体的工具则让 LLM 能像人一样探索和修改代码库。多数编程智能体提供六个工具，分别用来读取、写入、编辑和列出文件，以及搜索和运行 shell 命令，此外还有一段很长的系统提示词，说明各种良好实践。为了演示这一点，作者用 R 和 ellmer 库写了一个微型编程智能体，起初只有 `read_file`、`write_file` 和 `run_command` 三个工具，每个函数都只有几行。注册三个函数，附上清楚的描述和基本提示词，就得到一个完整的智能体，可以找到解析日期的函数并为它编写单元测试。shell 工具相当于一张“逃生卡”，什么都能做，从 `ls`、`grep` 到 `git`，但也很危险。

所有操作都依赖 shell 有不少缺点，尤其是很难判断一条 shell 命令是否安全。因此作者单独加上了列出和搜索文件的工具，又用 `safe_path` 函数检查规范化后的路径是否仍在项目目录内，提高了安全性。`list.files()` 默认跳过以点开头的文件，因此含有 API 密钥的 `.Renviron` 也不会暴露。最后，`edit_file` 工具把一段指定文本替换为另一段，让模型只写出改动的几行，省去重写整个 500 行文件的成本，也更安全，因为一次错误的编辑会明确报错，避免悄悄损坏文件。

## [How well do agents use test and verification techniques?](https://danluu.com/agentic-testing/)

Dan Luu 做了实验，想看看只告诉编程智能体使用某种测试技术或特定库，能否提高代码的正确率。任务是用 Rust 实现 Zstd，通过 Codex 运行 GPT-5.6 Sol，分别使用 medium 和 xhigh 推理强度。实验设置了 26 种提示条件，包括默认提示、TDD、“Make no mistakes”、审计、模糊测试、差分测试、基于属性的测试、变异测试，以及 TLA+、Kani、Verus、Lean 4 等形式化工具。作者还试了四个技能。每种条件运行约 160 次，评分时对照全部隐藏测试的通过率与成本。

结果显示，没有哪种条件明显胜出，默认条件的得分也相当高。智能体对这些技术的使用往往流于表面，只是在指定框架中编写普通测试。用 Verus 时，智能体证明的是抽象或无意义的性质，没有验证实际代码。160 次实验中有 159 次编写了 TLA+ 模型，却一次也没有因此改动 Rust 代码。160 次实验中有 135 次做了“差分测试”，却没有一次具备两个独立实现。TDD 表现不佳，经常漏掉四流跳转表的情况。模糊测试主要生成随机字节，反复触发同一个拒绝分支，但有 10 次使用了结构化输入，其中一半找到了真正的 bug。Hegel 技能没有提高正确率，自身体积却让成本增加了 26–41%。问起风险时，智能体能识别容易出问题的地方，却没有对这些地方做充分测试。作者的结论是，只报出技术的名称远远不够。需要给出具体指导，预先搭好合理的测试结构，再根据智能体交出的结果逐步调整。

## [How one connection kills a database](https://planetscale.com/blog/debugging-live-database-connections)

PlanetScale 的 Simeon Griggs 从一道面试题讲起。所有查询都在失败，找出原因。文章回顾了 GitHub 的一次事故。MySQL 的一次 schema 变更需要在表上取得排他锁，但另一个会话已经访问过这张表，事务却没有提交。这个未结束的事务挡住了 schema 变更，之后的查询又都排在等待中的 schema 变更后面。没有死锁，也没有超时，直到有人找到并终止阻塞链开头的那个连接，问题才结束。作者在 Postgres 中重现了这个场景。应用的一个连接执行 `BEGIN`，再用 `SELECT` 读取 `orders` 表，随后遇到未处理的异常，因此始终没有执行 `COMMIT` 或 `ROLLBACK`。那条 `SELECT` 只持有 `ACCESS SHARE` 锁，但迁移语句 `ALTER TABLE orders ADD COLUMN` 需要 `ACCESS EXCLUSIVE`，因此必须等待。Postgres 不让新查询越过正在等待的迁移，结果所有访问这张表的请求都失败或超时。

这一切源于一个未处理的异常，可以用默认禁用的 `idle_in_transaction_session_timeout` 事先防住。手动排查既费劲，在连接槽位用尽时也无能为力。为此，PlanetScale 推出了使用备用管理连接的 Connections 标签页，显示进程、状态、耗时和被阻塞的查询数，并提供三个级别的终止操作，分别是取消查询、结束事务和断开连接。示例中的 `SELECT` 已经运行结束，所以取消查询无法释放锁。CLI 的 `pscale branch connections top` 命令显示阻塞关系树并每秒更新，`show --format json` 命令则供脚本和智能体使用。

## [TODOs Considered Harmful](https://frequal.com/java/TodosConsideredHarmful.html)

Andrew Oliver 提醒，随着编程智能体在越来越少的人工监督下工作，TODO 注释正变得危险。这类注释往往匆忙写成，缺少上下文，如今就像定时炸弹，等着智能体无意间读到并照着做。过去一年，开发者已从把智能体当作随叫随到的 StackOverflow，转向交给它们更大的任务，有时还指望它们自己找出并修复错误。TODO 过去被视为技术债，现在成了自动清理时显眼的目标。既然开发者已经留下了需要修复的记录，何不直接让智能体去做？

问题在于，TODO 很少受到可执行代码那样严格的审查。它们可能写得匆忙、缺少细节，也可能随着其他代码变动而过时甚至变得错误，当然也从来不会经过单元测试、变异测试或集成测试的验证。智能体几乎没有能力判断一条 TODO 是否正确。代码是上下文的一部分，因此智能体可能把 TODO 当成事实，将错误的 TODO 变成真正的代码，造成 bug 或事故。作者说，他亲眼见过这种事在生产环境发生。他建议在编写和审查新代码时尽量少留 TODO，定期清查过时的 TODO。问题重要到值得记录时就立即修复，必须保留时写清原因和上下文，也可以把 TODO 转成带验收标准的 story，以便跟踪和安排优先级。

## [git worktree gotchas](https://www.olafalders.com/2026/09/16/git-worktree-gotchas/)

Olaf Alders 发现，过去被视为小众工具的 git worktree 如今已经普及，但仍有些坑需要留意。每个 Git 检出的目录都是一个 worktree，最初克隆出来的目录是主工作树，另外创建的是链接工作树。所有这些坑都源于一个事实。在链接工作树里，`.git` 不是目录，而是一个指向该工作树专用 Git 目录的文件。自行沿目录向上查找 `.git` 目录来确定仓库根目录的代码，会越过链接工作树的根目录。如果链接工作树在主工作树里面，查找就会停在主工作树，那里没有你的改动。作者将链接工作树放在完全不同的路径下，并建议用 `git rev-parse --show-toplevel` 查找当前工作树的根目录。要找主工作树，例如需要被 gitignore 忽略的 `.env` 文件时，可用 `git rev-parse --git-common-dir`，再用 `dirname` 往上找一级。

第三个坑和链接工作树在 nono、Docker、Landlock 或 Seatbelt 之类的沙箱中运行时使用的 Git hook 有关。Hook 是共享资源，放在主工作树的 `.git/hooks` 下面，而沙箱会阻止访问那里。解决办法是将 hook 放进提交到仓库中的 `.githooks` 目录，再通过 `git config core.hooksPath .githooks` 将其配置为相对路径。Git 运行 hook 前会切换到各自工作树的根目录，所以这个路径总是指向工作树和沙箱内部，只需配置一次就能用于所有工作树。需要记住的是，`.git` 可能是目录，也可能是指针，取决于你位于哪个工作树里。

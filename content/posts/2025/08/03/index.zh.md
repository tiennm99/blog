---
title: "Newsletter #44"
date: 2025-08-03
tags:
  [
    "AI-Assisted",
    "Công cụ lập trình",
    "Cursor",
    "Quy trình phát triển",
    "Kỹ năng chuyên môn",
    "AI Coding",
    "Git",
  ]
categories: ["Newsletter"]
---

_~~就像之前说的，今天我会用 Roo Code 试着写 Newsletter。接下来的几篇会用 Roo Code + Qwen 3 Coder。~~ 欢迎阅读 Newsletter #44。_

## [Cursor Unveils Game-Changing Web App for AI Coding Agents](https://opentools.ai/news/cursor-unveils-game-changing-web-app-for-ai-coding-agents)

AI 编辑器 Cursor 背后的公司 Anysphere 刚推出了一款 Web 应用，可以直接在浏览器里管理 AI 编程智能体。用户无需打开 IDE，只要设备能联网，就可以用自然语言给智能体分派任务、跟踪进展，并合并它生成的代码改动。这款应用是现有 IDE 的补充，而不是替代，发布时仅向 Pro 及以上套餐的用户开放。

文章也介绍了背景。Cursor 的年度经常性收入已经超过 5 亿美元，《财富》500 强中有一半以上的公司在使用它。Anysphere 的首席执行官预测，到 2026 年，AI 智能体将承担软件工程师约 20% 的工作量。社区的反响总体积极，但人们仍担心大型代码库的处理能力、价格和隐私。对年轻开发者来说，这表明给 AI 智能体分派任务并掌控其工作，正在逐渐成为日常工作的一部分。

## [The Heart of Software Engineering Still Beats](https://annievella.com/posts/the-heart-of-software-engineering-still-beats/)

Annie Vella 认为，AI 工具虽然正在大幅改变软件开发方式，但这个职业的核心仍然有价值。在作者看来，写代码本质上是在建模。先对一个流程、系统或想法形成有结构的心智模型，再把它写成计算机能执行的形式。设计也不是一个独立的阶段，而是贯穿于编写代码、测试、调试和实际运行系统的过程。工程师的本领，正是在不断调整这些抽象层的过程中形成的。

文章承认，生成式 AI 正在引发身份认同危机。许多工程师最自豪的工作，是把想法变成代码。如今这部分工作可以自动完成，不少人因此觉得自己成了工作的旁观者。不过，作者把这一变化视为职业的演进，而不是被取代。建模能力正在向上移一层，从编写代码变成给 AI 工具组织上下文，也就是上下文工程（context engineering）。塑造无形系统、看着想法逐渐成形的乐趣依然存在，只是表现形式变了。

## [Expert Generalist](https://martinfowler.com/articles/expert-generalist.html)

Martin Fowler、Unmesh Joshi 和 Gitanjali Venkatraman 认为，软件组织过于看重狭窄的专长，而现代软件开发真正需要的是“通才型专家”（expert generalist），也就是知识面广，又能深入几个特定领域的人。文章描述了这类人的六个特点。他们好奇，愿意了解新的技术和业务。遇到陌生领域时，他们愿意合作，也会虚心向专家学习。他们以客户为中心，让好奇心有明确方向。他们优先掌握原理和设计模式等持久的基础知识。他们的技能组合比 T 型人才模型更复杂。他们也对相邻领域有“同理心”，就像赛车手即使不是机械工程师，也能理解自己的赛车。

对于组织，作者建议把学习速度和协作能力作为招聘依据，避免仅凭对某个工具的经验挑人。鼓励员工在不同领域轮岗，让通才型专家与每项核心技术的几位专才搭配工作，并为通才提供和专才培养一样系统的培训。比如，可以动手做出 Kafka、Kubernetes 或 Delta Lake 的简化版本，了解其中的设计模式。评估晋升时，也应该认可跨领域的能力。

_上面这些文章是用 Roo Code 搭配 Qwen 3 Coder 写的。整体有点慢，请求次数也不少。接下来我试试 Roo Code 搭配 Kimi K2。_

## [Writing code was never the bottleneck](https://ordep.dev/posts/writing-code-was-never-the-bottleneck)

作者反驳了大型语言模型（LLM）已经解决软件工程核心问题的说法。写代码从来就不是真正的瓶颈。耗时最多的，一直是审查代码、交接知识、测试、调试和团队协作。这些工作都需要思考，也需要成员之间有共同的理解。

LLM 能加快代码生成，但验证速度没有相应提高，所以瓶颈只是挪了位置。代码更容易写出来，却更难验证，整个团队未必更快。理解代码如何运行、找出错误和维持质量，仍然要花不少工夫，自动生成的代码有时甚至更难读、更难审查。代码生成速度超过团队的沟通能力时，审查者承受的压力就会加大，质量也容易受影响。写代码的成本可能下降，但让全队都理解系统的成本没有下降，后者才是真正的瓶颈。

## [Building Tiny AI Tools](https://www.seangoedecke.com/building-tiny-ai-tools/)

Sean Goedecke 指出，除了用智能体编程和使用面向大众的 AI 产品，还有一种不太被关注的用途，即自己做些小型的个性化工具，把重复流程自动化。作者区分了“管理式思考”（做战略决策）和“机械式思考”（读取、分析和总结信息）。如今，第二类任务可以交给 AI。

他举了两个例子。gh-standup 是 GitHub CLI 的扩展，可以自动读取 commit 历史，再通过提示词交给 AI，生成比手动回顾更有用的站会报告。另一个是 GitHub Action，把每位工程师的更新合并成全队周报。它只服务于公司内部，却省了很多时间。这类工具太小众，很难面向大众销售，但对内部工作很有价值。最明显的信号是，一旦工具坏了，同事马上就会说出来。作者相信，随着模型进步，这类自动化会更加普遍，而软件工程师最有条件为自己的团队做出这些工具。

## [Modern Git Commands and Features You Should Be Using](https://martinheinz.dev/blog/109)

我们大多每天都用 Git，却只在 `add`、`commit`、`push`、`pull` 几个命令里打转，仿佛还在 2005 年。Martin Heinz 介绍了一些更现代的命令。`git switch`（Git 2.23）接过了 `git checkout` 的分支切换功能，有防止数据丢失的安全检查，还能用 `git switch -` 回到上一个分支。`git restore` 把原先分散在 `reset` 和 `checkout` 里的文件恢复功能集中起来，语法也更清楚。`git sparse-checkout`（Git 2.25）让大型 monorepo 的工作目录只显示需要的目录，配合部分克隆还能减少下载的数据量。`git worktree` 可以在不同目录同时打开多个分支，无需 stash 或再克隆一份。`git bisect` 则通过二分查找定位引入错误的 commit。

```bash
git switch other-branch
git switch -  # 切回上一个分支
git switch remote-branch  # 切换到远程分支并自动建立跟踪关系
```

```bash
# 取消暂存改动
git restore --staged some-file.py

# 取消暂存并丢弃改动
git restore --staged --worktree some-file.py

# 将文件恢复到指定 commit 的版本
git restore --source HEAD~2 some-file.py
```

```bash
git clone --no-checkout https://github.com/example/monorepo
cd monorepo
git sparse-checkout init --cone
git checkout main  # 只检出根目录下的文件
git sparse-checkout set service/common  # 只取需要的目录
```

```bash
git worktree add ../hotfix master  # 从 master 创建新的 worktree
cd ../hotfix  # 独立工作
git worktree list  # 列出 worktree
```

```bash
git bisect start
git bisect bad HEAD      # 当前 commit 有问题
git bisect good abc123   # 最后一个运行正常的 commit
# Git 会自动检出中间的 commit
git bisect good/bad      # 测试并报告结果
git bisect reset         # 回到起始 commit
```

作者的经验是，遇到 Git 问题时，先查最新的官方文档。Git 已经发展了很多，针对手头的问题，很可能有比 StackOverflow 旧答案更简单、更安全的解法。

_试过之后，我发现无论用 Cline 还是 Roo Code，Kimi K2 的响应总比 Qwen 3 Coder 快。Roo Code 发的请求比 Cline 多，但我对两者的结果满意度差不多。OpenRouter 是按请求次数而不是 token 总量限额的，所以每次 Claude Code 用完额度，我大概会先用 Cline + Kimi K2 顶一下。_

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

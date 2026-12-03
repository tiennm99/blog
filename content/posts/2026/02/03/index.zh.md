---
title: "Newsletter #80"
date: 2026-02-03
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Go", "Databases", "Developer Tools", "IntelliJ IDEA"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #80。*

## [The Agent Skills Directory](https://www.skills.sh/)

Skills.sh 是一个开放的 AI 智能体技能目录。每个技能都封装了一项专项能力，例如界面设计流程、React 和 Next.js 的最佳实践指南，或代码审查和调试的方法，一条命令就能安装到智能体中。这样，智能体就能用上已经标准化的流程知识，省去每次做事都从头摸索的工夫。

网站按总安装量给技能排名，还设有 24 小时趋势和热门技能等栏目，方便用户查找并选择符合自己需求的技能。这是一个由社区参与的生态，任何人都可以贡献和分享技能，Vercel、Anthropic、Expo 和 Supabase 等知名团队也提供了各自的技能集。对刚入门的开发者来说，可以方便地在这里为 AI 智能体补充能力，从编写代码、测试，一直覆盖到部署和运维。

## [Results from the 2025 Go Developer Survey](https://go.dev/blog/survey2025)

Go 开发团队公布了 2025 年的调查结果，共有 5,379 人参与。最重要的发现有三项。首先，Go 开发者需要更多帮助来识别和采用良好的实践、充分利用标准库，同时也希望语言和配套工具能增加现代功能。其次，大多数人已经用 AI 辅助编程工具查资料或编写重复性的代码，但满意度一般。最后，经常需要查阅 `go build`、`go run` 或 `go mod` 等基本命令文档的人多得出乎意料，说明 `go` 命令的帮助系统还有很大的改进空间。

从整体感受看，91% 的受访者对使用 Go 工作感到满意，近三分之二“非常满意”，整体满意度自 2019 年以来一直稳定。三大难点是写出符合 Go 惯用风格的代码、缺少其他语言中熟悉的功能，以及难以找到可信赖的模块。AI 工具方面，53% 的人每天使用，但只有 13%“非常满意”，主要是因为生成的代码经常跑不起来或质量较差。最主要的用途仍是编写命令行工具和 API 服务，55% 的人两者都做。超过三分之一从事云基础设施工具开发，11% 涉及机器学习模型、工具或智能体。开发环境方面，60% 在 macOS 上开发，58% 在 Linux 上开发，96% 部署到基于 Linux 的系统上。

## [An Honest Review of Go](https://benraz.dev/blog/golang_review.html)

作者原来用 Rust，在几个小项目里写了几个月 Go 后，分享了自己的初步感受。最突出的优点是并发处理。语言内置 goroutine 和 channel，用起来简单，也避开了许多并发模型都会遇到的“函数染色”（colored functions）问题。Go 的类型系统刻意保持简单，省去了复杂的继承树，结构体嵌入实际上只是简写语法。类型无须显式声明自己实现了某个接口，因此像 `Printf` 这样的函数或模板库，无需宏也很容易编写。作者也喜欢 Go 简洁的语法，以及通过字母大小写决定可见性的规则。

Go 也有明显的缺点。它没有真正的枚举类型（enum）。常量搭配 `iota` 的替代方案无法确保值落在一个封闭的集合内，`switch` 语句也不检查是否覆盖了所有情况。Go 缺少真正的不可变性，因为 `const` 只接受编译时已知的值，用 `var` 声明并从包中导出的变量则谁都能改。最后，`error` 类型只是一个带 `Error()` 方法的接口，容易掩盖错误的具体信息。虽可用 `errors.Is` 和 `errors.As` 做检查，作者仍觉得，用 Rust 的枚举、和类型（sum type）来处理错误更方便。

## [The challenges of soft delete](https://atlas9.dev/blog/soft-delete.html)

软删除是在表中加入 `archived_at` 或 `deleted` 列。作者认为，这一做法起初看似简单，后面却会带来许多复杂性。归档记录中有 99% 再也不会被读取，废弃数据因而在数据库里不断积累。每条查询和每个索引都得记得排除这些记录，迁移数据时也得顾及旧记录。恢复一条记录时，除了设置 `archived_at = null`，可能还要调用外部系统。

作者提出了三种基于 PostgreSQL 的替代方案，都将归档数据与在用数据分开。第一种是在应用层归档。删除时发出事件，由另一项服务保存数据，让数据库更精简，但出错时容易丢失数据，也需要额外的基础设施。第二种是用触发器在删除前把该行以 JSON 格式复制到归档表，让主表保持干净，也便于清理。第三种是用 Debezium 等工具从预写日志（WAL）做变更数据捕获（CDC）。这无须改动应用代码，但运维复杂，而且消费者处理太慢时，可能占满主服务器的磁盘。作者还提出了一个未经验证的想法：使用一个不处理 DELETE 命令的副本。如果从头开始做新项目，作者会选触发器方案，因为它易于设置，不需要额外的基础设施，归档表在需要时也能查询。

## [I got paid minimum wage to solve an impossible problem.](https://tiespetersen.substack.com/p/i-got-paid-minimum-wage-to-solve)

作者是一名计算机科学专业的学生，在 Albert Heijn 超市兼职扫地。他把店面平面图转成网格图，用 Processing 做了一个可视化编辑器，再用 C++ 编写路线优化器，采用模拟退火算法（simulated annealing）和 2-opt 变换。这本质上是旅行商问题的一个变种。第一条“最优”路线的距离近乎最短，却完全走不了，因为里面全是人很难转过去的急弯。算法准确完成了交给它的任务，出错的是问题本身的定义。给成本函数加上“转弯惩罚”后，路线虽然长了一点，却变得平顺、走得通。调整惩罚幅度，就是在纯粹的效率和实际可行性之间做权衡。

作者由此把教训推广到许多领域。社交媒体算法优化的是互动量，用户的幸福感不在目标里。推荐系统追求观看时长，能让人一连 6 小时都在看阴谋论。大语言模型优化的是听起来有多自信，正确性并不是目标。企业追求利润，也可能忽视环境与道德。解错了题，技术上再精确也没有意义。最重要的是从一开始就确定该优化什么。

## [Command completion (..) in IntelliJ IDEA](https://foojay.io/today/command-completion-intellij-idea/)

命令补全（command completion）是 IntelliJ IDEA 的新功能，扩展了熟悉的代码补全机制。它让你直接在编辑器里发现和执行 IDE 操作，省去记快捷键的工夫。输入一个 `.` 时，API 建议和后缀补全旁会显示适用于当前上下文的命令。输入 `..` 则只显示命令列表，还可以在其中搜索。用它处理错误和警告时，可选操作比 `Alt+Enter` 更多。你也可以在空行上直接执行重新格式化代码、优化 import 等文件级操作，还可以创建类、方法和字段，生成 `toString()`，或把类转换成 record，以使用 Java 的现代特性。

你还可以用它进行导航，通过 `..rename` 重命名，提取方法、创建局部变量或添加 JavaDoc。想在只读文件里使用它，只需开启设置中的相应选项。有些命令有别名，例如用 `..change name` 代替 `..rename`，所以不必记住精确的命令名。命令补全并不取代快捷键、后缀补全和实时模板，而是与它们相互补充。它能让你保持工作节奏，专注于自己想完成的操作，少花心思思考怎样触发它，也可能帮你发现以前不知道的强大功能。

### Bonus

**图片：**
![The Must-Know Fundamentals of Distributed Systems](https://substack-post-media.s3.amazonaws.com/public/images/8d53556e-5fbc-4ceb-ac64-cc5f3b211c5d_2250x2624.png)
![What Happens When You Enter Google.com](https://substackcdn.com/image/fetch/$s_!yb_V!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F16cec58a-02f8-4daf-8669-d1208ac5fc18_2360x2960.jpeg)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!LIIv!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F631f49cf-2eff-4941-ba22-b2c482eb24ec_2360x2960.png)
![Symmetric vs. Asymmetric Encryption](https://substackcdn.com/image/fetch/$s_!gxq4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F11498f7e-5457-425f-9d50-90f5ebc31187_2360x2960.jpeg)
![Network Troubleshooting Test Flow](https://substackcdn.com/image/fetch/$s_!XFaF!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5140ecd2-ac9e-46d1-bde6-00f727309778_800x1003.jpeg)


**视频：**
[What Are AI Agents & How Do They Work?](https://www.youtube.com/watch?v=oP6DS_x5K0Y)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

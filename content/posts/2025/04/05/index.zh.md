---
title: "Newsletter #10"
date: 2025-04-05
tags: ["AI-Assisted", "Newsletter", "Engineering Culture", "Git", "Java", "Code Review", "Algorithms"]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #10。*

## [Gaining Years of Experience in a Few Months](https://marcgg.com/blog/2025/02/11/high-growth/)

Drivy 前工程副总裁 Marc G. Gauthier 写这篇文章，继续探讨职业生涯中的学习速度。有些阶段虽然短，却能学到远超平时的东西，仿佛几个月就积累了几年的经验。对作者来说，这段经历发生在 2019 年 Drivy 被 Getaround 收购时。他得在压力大、期限紧的情况下，同时处理技术、架构、沟通、管理、业务和产品方面的问题。他认为，这比单纯“走出舒适区”更进一步，因为挑战超出当下的能力，失败风险更高，也无法长期维持。

为说明这一点，作者把工作分成四个区。舒适区安全，但长期待着容易落后。学习区的挑战适中，职业生涯的大部分时间适合待在这里。在快速成长区，一年抵得上好几年，但难以持续，也并非人人都有机会。如果在快速成长区待得太久，就会进入耗竭区。他建议合理地在这些区之间切换，例如交替学习和快速成长，或者在紧张阶段结束后到舒适区恢复，再回到学习区，只要别在舒适区待太久就好。最后，他建议遇到能进入快速成长区的机会就专心把握，同时留心健康，因为一旦精疲力竭，得到再多也没有意义。

## [Writing Better Commit Messages](https://refactoringenglish.com/chapters/commit-messages/)

Michael Lynch 在《Refactoring English》的一章中指出，提交说明（commit message）常被轻视，于是出现了“Fix bug”或“Update UI”这类没什么信息的说明。作者认为，提交说明最重要的读者是代码审查者，其次才是队友、使用该库的客户、将来排查故障的人，以及发布说明生成器等自动化工具。因此，应采用新闻写作中的“倒金字塔”结构，把最重要的信息放在开头，并用小标题拆分较长的提交说明。

第一行最重要，因为它会出现在 `git log --oneline` 和 GitHub 的变更历史里。可以用它来写变更带来的影响，例如“防止多人同时注册时数据库损坏”，把实现方式留到后面。正文应解释变更对用户的影响。更重要的是说明动机，为什么需要这次变更，又有哪些约束让你选了这个方案。视情况还可补充破坏兼容性的变更、不容易找到的参考链接、添加新依赖的理由、相关 issue、如何测试及测试的局限，以及考虑过的其他方案。代码中已经很清楚的信息、短期讨论和预览链接可以省略。对维护至关重要的细节应直接放在代码里。

## [The Rotation Program That Keeps This Startup's Engineers Learning — and Not Leaving](https://review.firstround.com/the-rotation-program-that-keeps-this-startups-engineers-learning-and-not-leaving/)

First Round Review 采访了 Checkr 工程副总裁 Krista Moroder，介绍了一项让她的组织离职率一直保持在近乎为零水平的轮岗计划。Moroder 曾是教师，她把在教师办公室学到的一招带了过来。在有老师指导的学生姓名旁贴标签，就能看出哪些学生被遗漏了。她用电子表格追踪每位工程师，把这个做法搬到团队里。她认为，工程师两三年后离开，除了股权方面的原因，也因为学不到新东西而觉得无聊。AI 浪潮带来的落后焦虑，又让这个问题更加明显。

计划分三步。首先，建立一张有三列的“贴纸”表，记录是否参与轮岗或跨部门专项小组、是否曾在多个团队工作、是否接受过新岗位的培训，目标是每位工程师在进入第三年之前至少有一格被标记。接着，对照每季度的优先事项，把人员调到需要他们的地方。最后，在正式调岗前充分沟通。大约一半的轮岗最终以留在新团队告终，一个 AI 专项小组也成了正式团队。为了说服管理者放手让最优秀的人才轮岗，她指出，离不开某个人说明接班安排出了问题，而且整个组织都需要一起拿到 A。结果，约 60% 的 Staff 及以上级别工程师已经在这里工作了至少六年。

## [Judge Your Coworkers](https://blog.staysaasy.com/p/judge-your-coworkers)

Stay SaaSy 的文章提醒读者留意一种作者称为“相互确保平庸”（Mutually Assured Mediocrity）的状态。大家表现平平，又怕自己的弱点暴露，就形成了互不批评的默契。作者说，随着公司壮大，这种状态会逐步形成。新部门陆续出现，“你不了解我们的工作，管好你自己的事”成了挡箭牌。领导为了免遭评价，也回避评判他人，最终敢说实话的人反而受到惩罚。

为了避免这种局面，作者建议鼓励员工以健康的方式评价同事，并遵循三条原则。对同事的评价只在私下与直属经理分享，或写在同事互评里。绩效问题一律私下处理。公司无法保证任何人遇到的同事都完美无缺。管理者应该一开始就明确，员工应对同事的表现有自己的看法，然后每隔 6 到 12 个月再问一次。听到赞扬时，可以借机说明什么算表现出色，以及不同职级有什么区别。听到批评时，可以及早发现绩效问题或对岗位的误解，例如把产品经理误当成项目经理。作者最后指出，不要求员工为表现负责，是公司能对员工做的最糟糕的事情之一。软件行业把“不归咎于个人”的文化推得太远了。

## [My LLM Codegen Workflow ATM](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/)

Harper Reed 分享了自己目前用 LLM 生成代码的流程，可以归纳为三步。把想法打磨成规格，制定计划，再分成小轮次执行。对于新项目，他让一个对话模型逐个提问，把想法写成 `spec.md`。然后把规格交给推理模型拆成小步骤，把每一步写成一条给代码生成工具的提示词（prompt），保存在 `prompt_plan.md`，再用待办清单 `todo.md` 在各次会话之间保留进度。整个规划环节约需 15 分钟。执行时，他喜欢直接用 Claude 或 Aider，逐条粘贴提示词并运行测试。通过就进入下一步，失败就用 repomix 打包代码发给模型调试。

对于现有项目，他用 repomix 和 mise 任务打包上下文，再通过提示词审查代码、创建 GitHub issue 或找出缺失的测试。作者承认，这就像滑雪时越滑越快，很容易因为一切发生得太快而失去控制，所以规划和测试必不可少。他也抱怨，这些流程主要适用于单人工作，很难在团队中使用。他还分享了如何利用等待模型运行的时间，例如着手构思另一个项目。

## [Structured Logging in Spring Boot](https://www.javacodegeeks.com/structured-logging-in-spring-boot.html)

Yatin Batra 在 Java Code Geeks 上介绍了如何在 Spring Boot 中实现结构化日志（structured logging）。Logback 默认输出纯文本日志。结构化日志采用 JSON 等格式，让 ELK 或 Loki 之类的日志聚合工具更容易解析、搜索和过滤。作者演示了如何在 `pom.xml` 中加入 Logstash Logback Encoder 库，在 `src/main/resources` 中创建 `logback-spring.xml`，并展示了示例应用生成的 JSON 日志。

进阶部分介绍了如何用 MDC（Mapped Diagnostic Context）添加自定义字段，例如为每行日志附上 `userId`，以及如何向 Logstash 发送日志、如何配置 Promtail 把日志送入 Loki。最后，作者介绍了两种标准格式。Elastic Common Schema（ECS）用于统一 Elastic 生态里的日志结构，Graylog Extended Log Format（GELF）用于向 Graylog 服务器发送日志。文章还列出主要字段，并比较了两种格式各自的优点。这种做法对云端应用尤其有用，因为在那里集中管理日志几乎是必需的。

## [Secret Java Stream Hacks That Will Instantly Improve Your Coding Efficiency](https://gainjavaknowledge.medium.com/secret-java-stream-hacks-that-will-instantly-improve-your-coding-efficiency-8253d57d692b)

Gain Java Knowledge 在 Medium 上介绍了 Java Stream API 中几个较少受到关注的技巧，帮助开发者写出更简洁高效的代码。其中比较突出的是 `Collectors.teeing()`，它能用两个不同的收集器（collector）处理同一个数据流，再合并结果。例如，只遍历一次就能同时算出总和与平均值。文章也提到了 `takeWhile()` 和 `dropWhile()`。前者一直取开头满足条件的元素，直到第一次不满足。后者跳过开头连续满足条件的元素。这两种操作都能简化按条件过滤。

此外，作者还讨论了如何合理使用并行流、优化内存、在 stream 内处理异常，以及组合多项操作。实用建议包括为每种情况选择合适的 collector，避免 stream 操作产生副作用，能用方法引用（method reference）时优先使用，并让操作链保持易读。读者也应理解惰性求值（lazy evaluation）的机制，在处理大型数据集时考虑性能。

## [Death of a Thousand Nits: Code Review Best Practices](https://bitfieldconsulting.com/posts/code-review)

John Arundel 在《Code For Your Life》的节选中讨论了怎样让代码审查（code review）更轻松，也更能帮到人。第一条建议是结对审查。可以直接交谈或共享屏幕，省去在 pull request 的评论框里反复交流。语气和表情能传达多得多的信息，一个十五秒就能问完的问题可能省下几天的评论往返，而且面对面交流时，人们通常也更温和。

必须通过文字审查时，每条评论都应该有助于改进代码。风格差异可以略过，看不懂语法就自己查，弄不清代码为什么这么写就直接问。想提出更好的做法或怀疑存在错误时，也可以用提问的方式表达。作者建议开头指出做得好的地方，结尾给些鼓励，避免居高临下的语气。作为接收意见的人，遇到粗暴的评论，可以先找其中有道理的地方，别急着反击。至于纯粹挑剔风格的评论，可以略过，也可以私下问对方真正的问题是什么。最后，推广友善的代码审查文化，最好的办法是以身作则。

## [Hash Functions Deep Dive](https://www.kirupa.com/data_structures_algorithms/hash_functions_deep_dive.htm)

Kirupa 从基础讲解了哈希函数（hash function）。它接收文本、文件或二进制数据等任意输入，并返回固定长度的输出。它可用于数据存储与检索、密码验证、文件完整性校验、数字签名和数据去重。好的哈希函数需要满足八个条件。结果具有确定性（相同输入总是产生相同输出），分布均匀，计算速度快（通常为 O(1)），具有雪崩效应（输入微小变化就会使输出发生很大变化），输出长度固定，碰撞少，难以逆向推导，而且相似输入的输出之间没有相关性。

为作演示，作者用 JavaScript 写了一个哈希函数。他把字符串的字符编码加起来，再对 37 这样的素数表长取模。“hello”和“olleh”产生了相同的结果，这很快暴露了函数的弱点。加入字符位置权重后，可以解决这个例子里的问题，但函数仍几乎不符合上述任何条件。作者建议始终使用现成的哈希函数。他用 MD5 对照每项条件进行说明。MD5 输出为 128 位，也就是 32 个十六进制字符（如今 MD5 已不适合需要抗碰撞的场景，存储密码也需要专用算法）。哈希函数随处可见，从高速哈希表到密码保护，再到校验下载的文件，都用得上。

## [XOR: A Deep Dive into the Exclusive OR Operation](https://www.chiark.greenend.org.uk/~sgtatham/quasiblog/xor/)

Simon Tatham 深入分析了异或（XOR）运算及其在计算机科学中的应用。基本规则是，两个输入位不同时结果为 1，相同时为 0。它也满足交换律和结合律。作者给出了几种等价的理解方式，包括比较两个位是否“不相等”、有条件地翻转位、模 2 加法，以及判断值为 1 的位有奇数个还是偶数个。

文章从这些性质出发，介绍了多种应用。在密码学中，异或用来把明文与密钥流结合。难点是生成合适的密钥流，而单靠这一步还无法保护消息完整性。在图形处理中，再做一次异或就能撤销像素的改动。作者还介绍了交换两个变量的值、计算两个整数的平均值，以及无进位加法，展示了可以从许多角度理解同一种运算。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![SOAP vs REST vs GraphQL vs RPC](https://substack-post-media.s3.amazonaws.com/public/images/6b437484-1fd8-4b59-ba05-46bb3352b053_2904x2559.jpeg)
![SQS vs SNS vs EventBridge vs Kinesis](https://substack-post-media.s3.amazonaws.com/public/images/3ecf2600-10d8-4180-8328-8d790fbba0cc_1280x1557.gif)
![Top 5 common ways to improve API performance](https://substack-post-media.s3.amazonaws.com/public/images/217bf342-bfd4-4088-bba3-b2734f065a20_1280x1280.gif)

## Bonus 2：来自 [Inside Java](https://inside.java/) 的一些有趣视频

[Project Loom and Virtual Threads: Next Phases](https://inside.java/2025/02/22/devoxxbelgium-loom-next/)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

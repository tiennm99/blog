---
title: "Newsletter #27"
date: 2025-05-14
tags: [ "AI-Assisted", "Vite", "Cloudflare", "Frontend", "AI Coding", "Data Engineering", "Career Development" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #27。*

## ["Just use Vite"... with the Workers runtime](https://blog.cloudflare.com/introducing-the-cloudflare-vite-plugin/)

Cloudflare 发布了 Cloudflare Vite 插件 1.0，并正式支持 React Router v7。过去，Vite 开发服务器总是在 Node.js 中运行服务端代码，即使应用部署在 Cloudflare Workers 上。开发和生产环境因此容易出现难以发现的差异。Vite 6 试验性引入的 Environment API 让新插件可以直接在原生 Workers 运行时（workerd）中运行 Worker 代码，使开发时的表现尽量接近实际运行。

用 React、Vue 或 Svelte 编写的单页应用（SPA）可以通过 `create-cloudflare` CLI 创建新项目。已有项目只需在 Vite 配置中加入 `@cloudflare/vite-plugin`，再创建 `wrangler.jsonc` 文件。修改服务端的 Worker 后，Vite 会更新 Worker 环境，同时保留浏览器端的界面状态。`vite build` 会输出两端的产物，`vite preview` 能在 Workers 运行时预览构建结果，`wrangler deploy` 无需额外打包即可直接部署。对于 Remix 的后继者 React Router v7，只要一个文件即可定义开发与构建时的 Worker，无需独立适配器。插件还支持 KV、D1、Durable Objects、Workers AI 等平台功能。

## [The Best Programmers I Know](https://endler.dev/2025/best-programmers/)

Matthias Endler 记录了自己遇到的优秀程序员有哪些共同点。他希望自己刚入行时就有这样一份清单。第一项基本功是直接读原始参考文档，不靠猜测，也不先去查 Stack Overflow 或问大语言模型。接下来是深入了解手头的工具：它如何诞生、由谁维护、有什么限制、周围的生态如何。优秀的程序员还会认真读错误信息，把难题拆成简单问题，并且不怕深入陌生的代码，最终成为整个团队遇到问题时会找的人。

除了技术能力，他们也乐于帮助别人，擅长写作，因为写法反映思考方式，并且一直学习。有的人过了 60 岁仍远超年轻一代。他们不看重级别，靠广为人知的作品积累信誉，对计算机和人都保持耐心。面对看似随机的错误，他们不会先怪计算机，敢说“我不知道”，信息不清楚时不乱猜，优先写简单的代码。作者强调，这不是一份必须逐项打勾的清单，也不是一场比赛，但练习没有捷径。

## [RDEL #87: How do AI coding tools actually change developer work?](https://rdel.substack.com/p/rdel-87-how-do-ai-coding-tools-actually)

Lizzie Matusov 在 Research-Driven Engineering Leadership 系列中总结了一项为期三周的随机对照试验。Microsoft 和 Institute for Work Life 在一家全球性软件公司招募了 228 名工程师，把他们分为新获 GitHub Copilot 使用权限的组、不用任何 AI 工具的组，以及原本就使用 Copilot 的组，并结合每日记录和遥测数据。试验开始前，有经验的人中有 86% 认为 AI 编程工具有用，没用过的人中只有 44%。尚未尝试的人最常给出的理由是太忙。

三周后，喜欢这类工具的程度和对其用途的评价明显提高。84% 的人说 Copilot 改善了自己的工作方式，少花时间做枯燥的事，对工作也更有兴致。Copilot 除了生成样板代码，还被用来替代网络搜索，以及帮助构思和设计。不过，遥测数据显示，代码行数、PR 数量和写代码的时间没有显著的统计差异，对 AI 生成代码的信任程度也没变。作者建议技术负责人借鉴 SPACE 框架，把满意度和专注状态纳入生产力度量，给团队留出试用时间，让 AI 承担重复劳动，好让工程师集中在设计和学习上。

## [Overclocking dbt: Discord's Custom Solution in Processing Petabytes of Data](https://discord.com/blog/overclocking-dbt-discords-custom-solution-in-processing-petabytes-of-data)

Discord 的数据工程师 Chris Dong 分享了团队如何扩展 dbt（data build tool），让一百多名开发者能够协作处理 2,500 多个模型和 PB 级数据。原来的方案很快不堪重负：每次重新编译整个项目都要 20 多分钟，默认的增量更新策略不适合这种数据量，开发者还经常互相覆盖测试表。为隔离环境，他们重写了 `generate_alias_name` 宏：在本地开发时自动把用户名加到表名中，在 CI/CD 中加上 pull request 编号或 commit ID，在正式环境则保留原名。

为提高性能，他们把按最新时间戳筛选的增量策略换成使用 `start_date` 和 `end_date` 两个变量。旧方案中引起表扫描的是查询时间戳的语句，`is_incremental()` 宏本身并非总会扫描数据。他们还调整了用于部分解析的哈希值，并利用 BigQuery 的分区复制功能。据报告，这组优化使处理速度提升到原来的 5 倍。他们在 `meta` 字段中加入语义化版本来自动回填历史数据：提升主版本就重新加载整张表及依赖它的下游表，提升次版本则按日期范围选择性回填。共享宏库和 Buildkite 上的 CI/CD 会在部署前检查查询成本、依赖关系和影响范围。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，并由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅和修改。*

---
title: "Newsletter #54"
date: 2025-09-10
tags: ["AI-Assisted", "Monorepo", "Uber", "Deployment", "Unicode", "OAuth", "Caching"]
categories: ["Newsletter"]
---

*~~最近个人财务状况不太好，我决定取消 Claude 订阅，也就不再用 Claude Code 了。现在我用 Roo Code 搭配 OpenRouter 上的 Z.AI: GLM 4.5 Air。~~ 希望这期文章的质量能让大家满意。欢迎阅读 Newsletter #54。*

## [Controlling the Rollout of Large-Scale Monorepo Changes](https://www.uber.com/in/en/blog/controlling-the-rollout-of-large-scale-monorepo-changes/)

Uber 把代码放在几个大型 monorepo 中，每门主要语言各用一个仓库。大多数微服务都通过持续部署系统全自动上线。这带来一个问题。一次 commit 就可能改动数千个服务，例如升级几乎所有 Go 服务都使用的 RPC 库。如果这样的改动有 bug，该如何限制影响范围（blast radius）？对 Go monorepo 中 50 万次 commit 的分析显示，1.4% 的 commit 影响超过 100 个服务，0.3% 影响超过 1,000 个服务。每周都有几项改动会波及系统的很大一部分。即使各服务能够自行检测故障并回滚，没检测到问题的服务仍可能把 bug 带到生产环境。

Uber 的办法是协调多个服务的部署。团队在推动 commit 通过各阶段的流程中加入了一个新的关卡（gate）。异步进程为每个影响范围大的 commit 维护一个状态机。服务按重要性分为 tier 5 到 tier 0，更重要的一组要等上一组中达到一定比例的服务部署成功后，才会获准部署。失败率过高时，系统会为该 commit 标记故障、立刻通知改动作者，并暂停推进，直到有修复为止。最初的参数过于保守，tier 1 服务可能被阻拦长达 40 小时。为此，团队用历史部署数据构建模拟器来调参，实现了在 24 小时内放行所有组的目标，实际结果也与预测相符。这套机制还用来逐步部署数百个机器学习模型服务，这些服务之间只有配置不同。

## [String Length](https://hsivonen.fi/string-length/)

Henri Sivonen 反驳了因为 `"🤦🏼‍♂️".length` 返回 7 就嘲笑 JavaScript 的风气。这个 emoji 实际由五个 Unicode 标量值组成，分别是基础字符、肤色修饰符、零宽连接符、男性符号和变体选择符。因此，同一个字符串至少有四种“长度”，17 个 UTF-8 码元（Rust）、7 个 UTF-16 码元（JavaScript、Java）、5 个标量值（Python 3），以及 1 个扩展字素簇（Swift）。对于任何有效字符串，前三个数字都是固定的，无需查表便可计算。字素簇的数量则取决于程序所用的 Unicode 数据库版本，所以两个程序的计数可能不同。

作者认为，记住字符串原生编码的长度完全合理，因为分配内存时必须知道这个数字，拼接字符串时也能更快。其他长度按需计算就够了。他认为 UTF-8 是最好的存储选择，很少真的需要按标量值随机访问，Swift 的办法未必适用所有语言，而 Python 3 的办法最差。最后，文章讨论了为什么需要测量长度。一是估计显示空间，终端借助 East Asian Width 判断宽度，CJK 字符占两格。二是给不同语言制定公平的长度限制。作者用《世界人权宣言》各语言译本的数据，以及 Twitter 把每个 CJK 字符或 emoji 算作两个单位的做法来说明。

## [An Illustrated Guide to OAuth](https://www.ducktyped.org/p/an-illustrated-guide-to-oauth/)

Aditya Bhargava 用插图介绍 OAuth，从它的起源讲起。2007 年，Twitter 想让第三方应用代用户发推文，用户无需把密码交给它们。OAuth 的关键是访问令牌（access token），类似与各个用户绑定的 API key。文章用理财应用 YNAB 连接 Chase 银行的例子说明流程的两个阶段。用户先在 Chase 登录，选择授予的权限范围（scope）。Chase 随后把用户重定向回 YNAB，并附上授权码（authorization code）。URL 可能出现在浏览器历史或服务器日志里，所以这里传的是授权码，而不是访问令牌。接着，YNAB 的后端通过 HTTPS 发出 POST 请求，附带 client secret，用授权码换取访问令牌。

文章介绍了资源所有者（resource owner）、OAuth 客户端（OAuth client）、授权服务器（authorization server）、资源服务器（resource server）和权限范围（scope）等标准术语，也从开发者的角度说明要先注册应用以取得 client ID 和 client secret，再声明 redirect URI，让授权服务器拒绝把用户重定向到恶意网站的请求。作者区分了经过浏览器的前通道（front-channel）与服务器直接通信的后通道（back-channel）。前者的参数出现在 URL 上，谁都看得到，后者通常把参数放在 POST 请求体里。纯前端和移动端应用无法保管 client secret，因此应该用 PKCE，有后端的应用也建议使用 PKCE。文章最后介绍了 implicit flow、令牌刷新流程，以及位于 OAuth 之上、用于通过 Google 登录等功能的 OpenID Connect。作者认为，OAuth 的复杂之处在于每一步都旨在防住一种攻击方式。


## [Professional Development Is a Choice](https://alexchesser.medium.com/professional-development-is-a-choice-e90fb8719259)

有 20 多年开发经验的 Alex Chesser 认为，专业发展有别于在日常工作中自然积累经验，需要有意识地选择。他回顾了自己的经历，从在 Nortel 维护 Perl 脚本，到互联网泡沫破裂后被裁员，再到教了五年书后重返编程行业。他承认，职业生涯的大部分时间里，自己只会为了解决眼前的问题而被动学习。他还指出，公司从上往下推行的职业发展计划常常失败，因为管理者与员工之间的权力差距使人不敢说出真正想要什么。

作者提出了一个四步计划。先每周安排一小时“回顾职业生涯”。接着问自己擅长什么、喜欢什么、什么能带来收入、需要改进什么，以及未来 1 到 3 年、3 到 5 年和 5 到 10 年的目标。然后按 SMART 标准制定目标，也要考虑健康、家庭和工作之外的爱好，避免精疲力竭。接下来，安排时间用深度工作（deep work）或番茄工作法（Pomodoro）专注执行。最后，每周重复这个过程，调整目标。作者强调，选择不投入专业发展也完全可以，前提是你有意识地做出这个决定。

## [Replacing a cache service with a database](https://avi.im/blag/2025/db-cache/)

Avi 问，数据库能否完全替代缓存服务？缓存解决了一个重要问题，以极低的延迟提供预先算好的数据。常见做法是 cache-aside，由应用同时访问缓存和数据库，并自行保持两者同步。为了简化系统，可以把只读副本（read replica）当缓存用。数据库本来就会通过缓冲池（buffer pool）把一部分数据留在内存里。如果应用能接受数据延迟，异步副本就能像缓存一样提供数据，应用还可以复用原有的 SQL，减少独立的缓存失效逻辑。嵌入式数据库能在本地读取，省去网络查询，但同步仍需要单独的机制。Litestream 主要用于持续备份 SQLite，备份本身不会自动成为可处理查询的副本。

不过，缓存仍在不少方面占优。创建和销毁的成本都低，开发者可以主动选择要保存的数据，也能存下复杂 join 等运算的预计算结果。缓存支持 TTL 和淘汰策略，读取几 GB 热数据时无需维护一整个数 TB 的副本，还能承受数十万个并发连接，而建立数据库连接的成本很高。作者认为，要缩小差距，数据库需要支持仅保存部分数据的只读副本，能够承载数量极大的副本，并集成增量视图维护（Incremental View Maintenance，IVM），像 Noria（现在叫 ReadySet）那样预先计算查询结果。目前还没有做到这些。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![A Detailed Guide to Content Delivery Networks](https://substack-post-media.s3.amazonaws.com/public/images/f8993d4d-8879-4eeb-9635-3a5aa13816cc_2250x2624.png)
![CI/CD Pipeline Explained](https://substack-post-media.s3.amazonaws.com/public/images/607358c5-2e0b-41fc-9cdd-a350e1faf144_3780x4096.jpeg)
![What are some of the most popular versioning strategies?](https://substack-post-media.s3.amazonaws.com/public/images/8b1bd4d5-a708-4793-a9e6-aa96db182f54_3000x3900.png)
![The Testing Pyramid](https://substack-post-media.s3.amazonaws.com/public/images/c34a8b8b-feff-4473-9eb1-dd399f5a81eb_2360x2664.jpeg)

*总的来说，我觉得这次试验还挺不错。就是文章写得有点啰嗦，越南语的用词也有几处小错。免费的能做到这样，已经很可以啦 :))) 后面的文章见。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*

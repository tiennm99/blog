---
title: "当 AI 爬虫逛遍我自托管的 Gitea"
date: 2026-10-29
tags: ["AI-Assisted", "Cloudflare", "Self-hosted", "Gitea", "AI Crawler", "Security"]
categories: ["Sharing"]
---

我在一台 OCI Always Free 服务器上自托管 Gitea，用来备份 GitHub 上的仓库。我原以为这只是一个自己偶尔来逛的小角落，直到发现三位“访客”经常光顾，分别是 ClaudeBot、GPTBot 和 Reflectionbot。顺着日志中的几处异常查下去，我发现有一个私有仓库意外公开了。接着，我开始想办法挡住爬虫，同时让各个应用照常运行。这篇文章记录了从发现、处理到事后监测的过程。

## 发现异常

2026 年 10 月 29 日早上，我发现那台在日本运行 Gitea 的服务器异常忙碌。打开 Traefik 的访问日志才发现，日志轮转太快，保留下来的内容只覆盖了约 4.5 小时，也就是 10 月 28 日 UTC 17:55 至 22:22。光是这段时间，就有 **86,765 次请求**。

| User agent | 请求数 |
| --- | --- |
| ClaudeBot（Anthropic） | 39,860 |
| GPTBot（OpenAI） | 26,901 |
| Reflectionbot（Reflection AI） | 16,412 |
| Bun（我自己的 gitea-mirror 正在同步） | 3,587 |
| 其他（DuckDuckBot、OAI-SearchBot） | 5 |

约 95% 的 HTTP 200 响应来自 86 个镜像仓库的 `src`、`commit` 和 `raw` 页面。爬虫把 **每个仓库的每个 commit** 都翻了一遍，每个 commit 又有好几个页面可读。加在一起，请求量很快就上去了。

回看整个月的数据，我发现截至 10 月 10 日，流量几乎为零。10 月 11 日开始，流量突然飙升，之后一直维持在高位。

![Số request theo ngày, từ 30/9 đến 28/10](requests-by-day.png)

一共将近 **1,390 万次请求**，用了 **1.48 TB** 流量，而这个 Gitea 原本只有我一个人在用。

![Tổng quan traffic: request, unique visitor, băng thông, error rate, P95 latency](traffic-overview.png)

**如果你在 VPS 上自托管，也要留意带宽费用。** 机器人下载的数据照样计入服务器流量。具体取决于服务商和套餐，超出额度后可能要多付钱，也可能被限速。好在 OCI 给的流量额度比较宽裕，这次没有产生额外费用。如果 VPS 的额度更低，单是爬虫就跑掉 1.48 TB，可能会多出一笔计划外的开支。

访问量几乎全来自机器人，访问来源也几乎全部位于美国。

![Tỉ lệ loại client: gần như toàn bộ là Bot](client-types.png)

![Traffic theo quốc gia: United States chiếm 13,51 triệu request](traffic-by-country.png)

仅 ClaudeBot 就产生了 1,082 万次请求和 1.4 TB 流量。GPTBot 又贡献了 252 万次请求。

![Bảng AI agents & bots: ClaudeBot và GPTBot](ai-bots.png)

## 排查原因

我首先担心的是账号会不会泄露了。重新检查日志后，我看到下面这些情况。

- 所有请求都是匿名的，日志中没有已登录用户的请求。
- 没有外部应用发送 POST、PATCH 请求、执行 push 或调用 API。所有写操作都来自服务器本身，由 gitea-mirror 同步产生。
- 三个爬虫的来源都能核实。GPTBot 的 IP 在 OpenAI 公布的列表中，ClaudeBot 位于 Anthropic 的 IP 地址段内，Reflectionbot 的反向 DNS 指向 `reflection.ai`。

![Kiểm chứng ba crawler: Reflectionbot, GPTBot và ClaudeBot đều là bot thật](crawler-verification.png)

这些迹象没有显示账号遭到入侵。机器人访问的是 Gitea 向匿名用户开放的页面。日志显示，它们先请求 `/robots.txt`，由于没有这个文件而收到 404，随后继续收集返回 HTTP 200 的页面。回过头看，是我自己没发现门还开着，首先要处理的是自己的配置。

排查时我发现了一件更让人担心的事。**一个私有仓库已经泄露。** GitHub 上的源仓库是私有的，Gitea 上的镜像却是 **公开的**，Reflectionbot 已经从中取得 48 个页面。沿着同步过程查下去，我发现原因出在 gitea-mirror 一直在复用的一条旧记录上：

1. 起初，这个名字属于一个公开仓库。导入仓库时，gitea-mirror 保存了 `is_private = 0` 标记。
2. 后来，这个公开仓库被转移到了另一个命名空间。
3. 我用原来的名字新建了一个**私有**仓库。gitea-mirror 里的记录仍指向那个 URL，并保留着公开标记。因为把它当成同一个仓库，工具没有重新检查可见性。
4. Gitea 继续用 GitHub token 从那个 URL 拉取镜像。结果，新私有仓库的内容被同步进了 Gitea 上的公开镜像。

gitea-mirror 的 `visibility: "private"` 配置也没能防住这件事。它只适用于工具创建的组织，各仓库的可见性仍取决于首次导入时从 GitHub 取得的私有状态。

我逐一排查，找到了 105 个无需登录就能读取的仓库，全部属于我在 Gitea 上的个人账号。其他组织都是私有的。在这 105 个公开仓库中，只有刚发现的那个在 GitHub 上的来源是私有的。

至于 Cloudflare 为什么没有拦下这些机器人，原因更简单。各应用的 DNS 记录都是 **DNS only**（灰云）模式的 `A` 记录。这些请求直接到了源站，没经过 Cloudflare，自然也没有经过它的过滤。

## 处理

**第一件事是防止更多数据泄露。** 我停掉了 Gitea 和 gitea-mirror，然后把泄露的仓库改回私有。

起初我想把所有应用都放到 Cloudflare Tunnel 和 Cloudflare Access 后面。这个方案牵涉不少工作，包括把 Coolify 上的地址改成 `http://`、逐个重新配置应用，还有处理 webhook。我先把这个方案留到以后，选择改动较小的一步，**为 DNS 记录开启代理（橙云）**。记录仍指向原来的 IP，Traefik 和 Coolify 的运行方式也照旧，由中间的 Cloudflare 来过滤机器人。

10 月 29 日下午，我按下面的顺序部署。

1. **将 SSL/TLS 从 Full 切换到 Full (strict)。** 开启代理后，Traefik 继续使用 Let's Encrypt 证书，并通过 HTTP-01 续期。我避开了 Flexible 模式，因为 Traefik 已经把 HTTP 重定向到 HTTPS，两边一起用会陷入重定向循环。
2. **先用一个风险较低的应用试一下。** 我挑了一个 Web 终端，检查 `server: cloudflare` 响应头、页面能否加载，以及 WebSocket 能否连接。
3. **配置 Free 套餐上可用的机器人拦截措施。**
   - **AI bot policies**。把 Training、Agent 和 Search 都设成 Block，因为这些应用无需出现在 AI 搜索结果里。
   - **Bot Preference Sync**（由 Cloudflare 管理的 `robots.txt`）。自动向 `robots.txt` 写入针对 AI 机器人的 `Disallow` 规则。如果应用还没有该文件，就代为提供。
   - **一条自定义 WAF 规则**，补上前面策略可能漏掉的情况。

     ```text
     (cf.verified_bot_category in {"AI Crawler" "AI Assistant" "AI Search"})
     or (http.user_agent contains "Reflectionbot")
     ```

4. **为通配记录 `*.miti99.dev` 开启代理。** 切换一次就能覆盖近 20 个应用，以后使用这条通配记录的新应用默认也会走代理。需要回退时，关掉代理即可。
5. **最后再为 Coolify 开启代理。** 接着检查 push 到 GitHub 后的部署 webhook、第二台服务器上 Sentinel 发回的指标、MCP，以及实时 WebSocket 连接。
6. **配置 Traefik 信任 Cloudflare 的 IP 地址段。** 通过 `forwardedHeaders.trustedIPs` 设置，应用就能收到用户的真实 IP，而不会只看到 Cloudflare 的 IP。

我也特意 **没有开启 Bot Fight Mode**。在 Free 套餐上，它的挑战机制可能阻碍应用的自动访问，而 WAF 规则无法设置例外来绕过它。对我的系统来说，启用后可能会中断 GitHub webhook、Sentinel、MCP、Nextcloud 同步以及 Git。

我用 `curl` 检查时，带浏览器 User agent 的请求收到 HTTP 200，带 GPTBot、ClaudeBot 或 Reflectionbot User agent 的请求则在 Cloudflare 处收到 HTTP 403。做完这一步，我在代理后面重新启动了 Gitea。

经 Cloudflare 转发流量仍有几项限制需要留意。

- 请求体超过 100 MB 就会被拒绝。Nextcloud 分块上传，因此不受这个限制影响。
- 等待响应太久时，大约 100 秒，就可能遇到 524 错误。耗时又不以流式方式返回结果的 LLM 调用尤其值得留意。
- **源站 IP 仍然可以访问。** 已经知道 IP 的机器人可以直接访问 Traefik。代理有助于过滤经过 Cloudflare 的爬虫，但还不能取代访问控制。

## 后续监测

切换后的日志印证了最后这条限制。我在 UTC 09:14，也就是越南时间 16:14，为 Gitea 开启了代理，然后过滤源站的访问日志，看这三个机器人是否还在访问。

```bash
for ua in GPTBot ClaudeBot Reflectionbot; do
  echo "$ua $(grep -c "$ua" access.log)"
done
```

- **ClaudeBot** 在 09:14:20 完全停止，几乎就在 DNS 记录切换之后。
- **Reflectionbot** 又零星访问了约 6 分钟，可能和 DNS 缓存有关。
- **GPTBot** 在接下来一小时内还向源站发送了 **7,056 次请求**，到 10:14 才停。`ClientAddr` 字段记录的是 OpenAI 的 IP，而非 Cloudflare 的 IP。我怀疑机器人缓存 DNS 结果的时间超过了 TTL。
- 从那时到写这篇文章，大约 4 小时，源站记录到这三个机器人的请求数都是 **0**。

为了确认这套配置能否继续奏效，我会再观察下面这些地方。

- **Cloudflare 上的 Security → Events**。看看 AI 机器人是否还在被拦，以及有没有陌生的 User agent 需要补进 WAF 规则里。
- **源站上的 Traefik 访问日志**。按上面的方法过滤。如果爬虫再次出现，而且 `ClientAddr` 不在 Cloudflare 的 IP 地址段内，就说明它在直连源站。到那时，我会考虑用防火墙只允许来自 Cloudflare 的连接，或者回到 tunnel 方案。
- **各主机的 `robots.txt`**。用 `curl https://<app>.example.com/robots.txt` 检查 Cloudflare 为 AI 机器人加上的 `Disallow` 规则。
- **新应用**。Coolify 创建的 DNS 记录默认是 DNS only。使用独立记录的主机需要手动开启代理，漏掉的话，机器人又能直接访问。
- **Cloudflare 的 IP 地址段**。虽然不常变，但发生变动时，我仍需要更新 Traefik 的 `trustedIPs`。

我还有几件事要做，包括启用 `REQUIRE_SIGNIN_VIEW`，要求登录才能查看 Gitea 页面，清理全部镜像，以及更换 gitea-mirror 的 GitHub token。要求登录才能直接解决外部人员读取仓库的问题，代理只是一层额外保护。我也在考虑向 Reflection AI、OpenAI 和 Anthropic 提交删除已收集数据的请求。

## 经验

- **公开数据时，要做好被仔细抓取的准备。** AI 机器人会翻过每个 commit，远不止看看首页。
- **跨系统同步时，需要重新校验可见性。** 一条同名的旧记录，就足以让私有仓库的内容出现在公开镜像里。
- **要让 Cloudflare 过滤流量，就得让流量走代理。** 对我这套小型自托管系统来说，这是拦住爬虫的合适第一步，之后还可以考虑 tunnel。
- **开启 Bot Fight Mode 前，要检查自动连接。** 服务器还要接收 webhook，并为浏览器之外的应用提供服务，拦机器人时也要兼顾这些访问。

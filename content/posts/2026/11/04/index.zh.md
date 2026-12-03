---
title: "2026 年末的工作环境：家里的 DeskMini 和云端的 code-server"
date: 2026-11-04
tags: ["AI-Assisted", "Self-hosted", "Coolify", "Cloudflare", "Linux", "Ubuntu", "Developer Productivity", "Homelab", "code-server"]
categories: ["Sharing"]
---

我想从任何设备打开自己的工作环境，把越来越多的工作交给编程智能体，同时利用能长期免费使用的服务额度。试装又卸载了好多次之后，我在 2026 年末的工作环境剩下三部分。

- **云端。** code-server 在 OCI Always Free ARM 服务器的容器中运行，由 Coolify 从 [tiennm99/composes](https://github.com/tiennm99/composes) 部署。
- **家里。** DeskMini X600 运行 Ubuntu，负责编译、运行容器和编程智能体，供我远程访问。
- **随身带。** ThinkPad 保持轻量，充当瘦客户端，通过 SSH、Tailscale 或 code-server 连接前面两处。

为了搭成现在这样，我试过不少办法，包括更换 code-server 镜像、找能在浏览器里运行的终端，还花了两周折腾远程桌面。有些东西用得顺手，有些只留在了 archive 目录里。

这篇文章用 AI 辅助整理了 Git 历史、计划和笔记，再由我补充各项选择的理由。写作时我没有直接检查 DeskMini。有哪些地方还没验证，或我已经记不清当时的理由，我会在对应的段落说清楚。

## 起点是容器里的 code-server

至少从 2025 年 5 月起，我就一直在自托管 Coolify。2026 年 8 月 14 日，我重组 composes 仓库时，用 LinuxServer 的镜像加了 code-server，下文简称 lsio。Go、Node 和 Python 通过 `DOCKER_MODS` 安装，其他软件包通过 `INSTALL_PACKAGES` 安装。用户 `abc` 的主目录在 `/config`。

在 Coolify 下运行这个镜像有几处不便。每次重新部署都会新建容器，重新下载各个 mod，apt 也得重新处理整个 `INSTALL_PACKAGES` 列表。我不得不缩短软件包清单。如果某个 mod 安装失败，只会留下日志，然后跳过去。编辑器还是能打开，工具却少了一些。工作区的卷刚建好时归 root 所有，所以我得在 Dockerfile 里处理权限。

这些就是我用 lsio 时遇到的问题。我换用 Coder 的官方镜像，是因为想用一个更贴近上游的版本。10 月 6 日，我添加了 `codercom/code-server` 和专用的 Dockerfile，10 月 12 日移除了 lsio 版本并将它归档。

新的 Dockerfile 预装了部署后需要的工具，包括编译工具、bubblewrap、网络、搜索、代码检查和数据库相关的 CLI，以及 gh、Docker CLI、Compose、Buildx、glab 和 gt。这样一来，辅助命令和自动补全也都已经就绪。我用了 `FROM codercom/code-server:latest`，因为这个镜像没有按主版本号提供标签。

为了让 agent-browser 在 ARM64 上以无界面模式运行，镜像里装了 Debian 提供的 Chromium 和所需字体。我也调整了共享内存，避免 Chromium 崩溃。GTK/WebKitGTK 用于 Tauri 的编译和无界面测试。

**各语言的工具链放在主目录里，独立于镜像。** 我保留了 fnm、uv、rustup、从 tarball 安装的 Go，以及 SDKMAN。在镜像里再装一份只会加重构建负担，而且镜像里的版本可能会被主目录里的版本盖过去。分开存放也能避免重新部署容器时悄悄升级我正在用的工具。

在浏览器终端中使用 Claude Code 时，越南语输入仍有问题。到 10 月 18 日那次记录为止，我还没找到官方支持的修法。Backspace 和组合声调符号的输入都要经过浏览器、xterm.js、WebSocket，最后到 PTY。我暂时在外面写好再粘贴进去。

## 在服务器上考察、试用和卸载过的工具

更换镜像的同时，我也在找直接在浏览器里用终端和编程智能体的办法。从 9 月到 11 月初，下面几个工具先后在服务器上装过，又被卸掉了。

- **OpenHands。** 9 月 18 日至 19 日试用了大约一天。
- **opencode web。** 9 月 18 日至 10 月 5 日试用过，目的是在浏览器里使用 shell。
- **Paseo。** 9 月 16 日用到 11 月 3 日，最后一次调整是 10 月 6 日。这个守护进程一度看起来挺合适，但每个智能体 CLI 启动时都需要安装约 200 MB 的内容。我放弃它，是因为 Orca 和 T3 Code 的功能和体验更好。

OpenHands 和 opencode web 的卸载原因，我没有记录下来。

Zellij 的 Web 客户端是我真的想用的东西。10 月 21 日至 11 月 3 日，我把它跑在容器里，可一上来就卡在快捷键上。浏览器占用了 Ctrl+T、Ctrl+W、Ctrl+N 和 Ctrl+Tab，而 Zellij 的各个模式恰好需要这些组合键。使用 Unlock-First 配置时，Ctrl+G 又会打开 Firefox 的查找栏，改成 Alt+G 才能用。每次打开根路径，Zellij 还会创建一个新会话，我没法手动删掉。最后让我放弃的还是快捷键问题。

搭建过程中，我曾用 socat 做中继，也遇到过缺少配置文件时 Zellij 直接退出、没有任何提示的情况。

有时打字也会有延迟，但我没能证实这是 Zellij 的问题。容器几乎没负载，错误的 `TERM` 值、浏览器里的越南语输入法和网络延迟都可能有影响。至于 `TERM=unknown` 导致按 Backspace 时光标向右移的问题，我已经修了。

10 月 24 日，我考察的替代方案是用 ttyd 接入 tmux。tmux 用 Ctrl+B 作前缀，所以默认配置比 Zellij 按模式切换的方式更少和浏览器快捷键冲突。它仍然受浏览器允许使用哪些按键的限制。

我添加了 ttyd 模板，但没有真正试用。后来 Orca 和 T3 Code 已经能满足需求，我就连模板一起移除了。光有一个终端对我还是不够，只想看个文件都得请 Claude 帮忙，未免有点绕。

11 月 3 日，我在同一次 commit 中归档了 Paseo、Zellij 和 ttyd 模板。Zellij 容器已经移除。我现在还用的终端是通过浏览器连接 DeskMini 的 SSH，以及 code-server 自带的终端。

## 家里的 DeskMini

家里的机器是 ASRock DeskMini X600，配有 X600M-STX 主板、8 核 16 线程的 Ryzen 7 8700G、集成显卡 Radeon 780M 和 32 GB 内存。机器有两块 500 GB NVMe 硬盘，一块装操作系统，另一块放工作区。10 月 21 日检查时，它运行 Ubuntu 26.04 桌面版，使用 Wayland 上的 GNOME。

我选 DeskMini 是因为它性能强，还有 GPU，适合当 **家里负责重活、可远程访问的 Linux 机器**。我的 Windows 台式机性能更强，但因为它运行 Windows，我没选它来承担 24/7 运转的任务。在家时我还是坐在 Windows 台式机前。在公司需要用家里那套高性能环境时，我就通过 Tailscale 打开 DeskMini 上的 Orca。

这样，ThinkPad 就能保持轻量。编译、容器、工具链和耗时任务全部交给 DeskMini 或服务器。DeskMini 上没有运行 Coolify，这边的服务用普通 Docker Compose 和 systemd 管理。浏览器访问则经由 Cloudflare Tunnel 和 Access。

从 10 月底起，我逐步补齐了工具链。Node 用 fnm，Python 用 uv，Go 用官方 tarball 安装并设 `GOTOOLCHAIN=auto`，Rust 用 rustup，Java 21 用 SDKMAN。机器上还有 gcc、git、gh、Docker、glab，后来也装了 gt。编写自动化任务时有个容易忘的点，fnm 和 SDKMAN 从交互式 zsh 配置中加载，cron 和 systemd 无法自动找到它们。

从 10 月 22 日起，DeskMini 在 workspace 仓库中有了自己的笔记。当时它还有一个我特别想弄好的用途，通过 Guacamole 直接在浏览器里打开 Linux 桌面。

## 花两周寻找浏览器里的桌面

当时的目标很明确，从任何地方都能用浏览器打开 Linux 桌面，当前使用的设备无需安装任何软件。所以我想走 Cloudflare Tunnel 和 Access，让访问端无需安装 Tailscale。

在 10 月 19 日考察的方案里，Guacamole 免费、可以自托管，访问端无需安装应用，也支持通过 RDP 连接 Linux 和 Windows。Cloudflare 的浏览器 RDP 在比较里排在后面，我却先试了它。10 月 21 日，GNOME Remote Desktop 返回了下面的错误。

> Client did not advertise support for the Graphics Pipeline, closing connection

GNOME 要求 RDP Graphics Pipeline，而当时 Cloudflare 那一侧的 IronRDP 没有声明支持，所以 GNOME 关闭了连接。我读到的 Cloudflare 文档也只把 Windows 机器列为受支持的对象。因此，在我的那次尝试中，这条路无法连接 GNOME。

VNC 也在考察范围内，不过我没装来试。我的 Ubuntu 26.04 上的 GNOME 配置只剩 Wayland，以及提供 RDP 的 GNOME Remote Desktop。我看过的 VNC 方案需要 X11 或 wlroots，而那些在 GNOME 中有开关可以启用 VNC 的教程，已经和我用的版本对不上了。

我改用 Guacamole，在 10 月 21 日至 22 日这两天用 Docker 搭在 DeskMini 上，包括 guacamole、guacd 和 PostgreSQL。我把版本固定在 1.6.0，因为这是第一个支持 Graphics Pipeline 的正式版本。当时的 `latest` 标签是开发版，只有 amd64。

连接能建立，工作会话却会半途断开。QUIC 和 HTTP/2 都会遇到同样的问题，断开时 cloudflared 也没有对应的日志。换 tunnel 协议解决不了这个问题。在记录下来的日志中，guacd 在 15 秒没有收到响应后报出 `User is not responding.`，然后关闭 RDP。这些 15 秒的超时阈值编译时就定好了，无法通过配置调整。

**我还没查明原因。** 最初我怀疑浏览器会限制后台标签页的计时器，但我眼前开着的标签页也会断开。当时最符合现象的假设是 Guacamole 1.6.0 引入的几个问题，包括 GUACAMOLE-2118、重复报告的问题，以及 GUACAMOLE-2081。这些问题已经在 1.6.1 分支上修复，但考察时该版本还没有发布。

我还没有绕过 tunnel、通过局域网直连的测试结果。有一次，SSH 和 RDP 虽然分别运行在两个独立的 guacd 进程里，却同时卡死了。上面的假设也很难解释这个现象。

通过 Guacamole 使用 SSH 时，后果更难受。shell 绑定在浏览器连接上，一次断开就可能丢掉正在运行的命令和未保存的状态。所以我想把终端从 Guacamole 里拆出来。Zellij 模板从 10 月 21 日就有了，早于这次排查。SSH 断开这件事进一步说明，我需要让终端会话独立于浏览器标签页存在。

最初我打算先留在 1.6.0，等 1.6.1 发布，只有断得太频繁才退回 1.5.5。降级方案需要备份 PostgreSQL 并准备 1.5.5 的数据库 schema，因为 Guacamole 无法逆向迁移。

到了 11 月 3 日，我因为连接不稳定停用了 Guacamole，把它归档了。Cloudflare 的浏览器 SSH 已经够我用终端。需要桌面时，我用 Tailscale 配合 Windows 官方 RDP 客户端。最初想让所有东西都能在浏览器里打开，不过到最后，桌面这部分我还是接受了单独使用 RDP 客户端。

## DeskMini 现在运行的服务

按写作时记录的状态，浏览器 SSH、code-server、T3 Code 和 Orca 都可以经由 **Cloudflare Tunnel 和 Access** 访问。Tailscale 则把我的设备连在一起。

**code-server** 通过 `.deb` 包安装，由 systemd 运行，从 10 月 22 日起就有记录。由于无法使用 VS Code Settings Sync，我计划把配置和扩展列表（Claude Code 和一个主题）放进 dotfiles，再手动运行脚本来应用。这部分 dotfiles 还没应用到 DeskMini 上。

**Orca 和 T3 Code** 刚从打开桌面应用的运行方式改成 systemd 用户服务。10 月 27 日，我安装了 Orca（`stablyai/orca`），用的是 `.deb` 包。T3 Code 的安装日期已经找不到记录了。按笔记所说，11 月初这次切换的目的是让它们随系统启动，省去打开桌面应用这一步。Orca 在使用 `--supervise` 时，如果已经有另一个 Orca 实例为同一个 profile 提供服务，就会等待。因此，先打开桌面应用可能会让服务进入等待状态。

在 11 月 2 日的比较里，Orca 被描述为围绕 Git worktree 组织的桌面工作区，直接在终端里运行智能体 CLI。T3 Code 按对话线程组织工作，通过适配器控制智能体，并提供轻量的访问界面。那次比较依据的是文档，还没实际对测，给出的建议是保留 Orca，需要在手机或浏览器上操控服务器里的智能体时再试 T3。现在两者都以服务形式运行，我用得最多的还是 Orca。

**Tailscale 和 cloudflared** 各有分工。Tunnel 和 Access 负责远程登录以及 Web 界面，Tailscale 负责我各台设备之间的其他连接。我选这个方案是因为用起来比 WARP-to-WARP 简单。关于 GNOME Remote Desktop，考察时区分了在登录屏幕远程登录和已经登录后共享桌面这两种方式。我没有记录这部分的测试结果。

**Gitea 和 gitea-mirror** 从 composes 仓库部署，在 DeskMini 上给 GitHub 做备份。爬虫访问 Gitea 的事，我已经在 [2026 年 10 月 29 日的文章](/zh/posts/2026/10/29/) 里说过了。

备份也出过问题。Gitea 默认的超时阈值会中断几 GB 的克隆操作，Bun fetch 则会断开 5 分钟没有数据传输的连接，留下克隆到一半的仓库。我提高了超时阈值来处理。健康检查没带 token，还过于频繁地调用 GitHub API，触发了匿名请求的速率限制，所以我降低了检查频率。tea 在上游被归档、gt 到了 1.0.0 后，CLI 从 tea 换成了 gt。至于为什么把备份搬回家，我没有记录，无法确定是出于哪一次具体的故障。

## 远程开机，从 RTC 到智能插座

远程开机原本不在计划范围内。考察时有过一个想法，让 ESP32 接收 Telegram 命令来唤醒 PC，不过我还没实施过。

从 10 月 28 日起，我通过 systemd 用 `rtcwake` 设置 RTC 唤醒，让 DeskMini 定时开机。缺点是，如果遇到停电或强制关机，机器可能来不及设置唤醒计划。

到了 11 月 3 日，我移除了操作系统里的 RTC 定时设置，改为考虑用智能插座，靠 BIOS 实现恢复供电后自动开机。我没有留下放弃 RTC 的原因。计划中的流程如下。

1. 先通过操作系统关机，避免在 PC 运行时切断电源。
2. 关闭插座约 30 秒，再重新打开。

**这部分还没完成。** 我还得在 BIOS 里关闭 RTC alarm，把 restore on AC loss 设为 power on，再完整测试插座断电、通电的过程，以及停电的情况。现在还不能说我已经用这个办法成功远程开机了。

## Coolify 和两台 Always Free 服务器

云端由 Coolify 管理两台 OCI Always Free 服务器，运行在 ARM 上，使用 Ubuntu 24.04 Minimal，配合 Traefik v3 和 Let's Encrypt。我选 OCI 是想长期使用免费额度。我选 Coolify 是因为自己觉得它比 Dokploy 稳定，这是个人感受，还没有对比数据或实测结果。我仍然在 compose 文件里保留了供 Dokploy 使用的部分。

通用的部署配置放在公开的 composes 仓库里，采用 Apache 2.0 许可证。每个服务都有自己的目录，包含 `compose.yml`、`README.md` 和环境变量示例文件，也各有一个带独立 webhook 的 Coolify 应用，避免彼此触发重新部署。配置里的注释解释它会做什么，README 则记录选择的理由。我自己写的工具把 compose 文件放在各自的仓库里。

archive 目录方便回顾我试过什么、又是什么时候移除的。还缺的是理由，我并非每次放弃某个东西时都记了原因。

## 让各台机器保持一致

帮我和智能体在这么多机器之间理清头绪的，是一份在多处检出的 workspace 仓库。它从 7 月 25 日开始，最初只是存放几个审计 GitHub 的技能，后来才逐步扩充。到 10 月底，我重新按设备整理了笔记，让智能体读到对应的上下文。Claude Code 和 Codex 共用一套规则，我主要用 Claude Code。AgentKit CLI 会把工具包安装到各智能体的主目录。

我按使用方式来组织上下文。规则每次会话都会加载，技能按任务读取，memory 则有一个始终加载的目录，指向相关文件。Hook 拦下代价高的失误。笔记和计划记录待办，Git 历史和文档记录发生过的事。memory 也由 Git 跟踪。我得记住，只有规则能保证加载。把行为指示写进 memory，智能体可能会忽略它。

通过 dotfiles 同步配置这部分，**还没有应用到任何一台机器上**。我在 10 月 29 日的比较中选了 chezmoi，它是考察范围内唯一一个有可执行文件能直接在 Windows 上运行的方案。它支持按机器使用配置模板、一次性询问信息、在应用时集成 sops，以及预览改动。dotter 在比较里排在后面。Ansible 需要 WSL 才能从 Windows 发起控制，而且对我的需求来说，配置比直接管理文件更重。

工具链的计划也改过。10 月 30 日，我从计划里移除了 mise，改成用各自生态的工具，包括 rustup、uv、fnm、SDKMAN 或通过 winget 安装的 Temurin，以及设置了 `GOTOOLCHAIN=auto` 的官方 Go。我没有记录到 mise 的具体问题。

shell 方面，我计划用 zsh、zimfw 和 Starship 替换 oh-my-zsh 与 powerlevel10k。在比较过的稳定选项中，zimfw 最流行，在有记录的测试中也最快，自带的自动补全几乎覆盖了我的需求。powerlevel10k 的 README 则说，能得到的支持非常有限。这仍然只是计划，服务器上还在用 oh-my-zsh。

## 还没做完的事和一些经验

截至 2026 年 11 月 4 日，还有两件事没做完。

- 调整 DeskMini 的 BIOS，测试用插座开机，包括停电后恢复供电的情况。
- 把 dotfiles 应用到各台机器。

回看这几次变动，我有几点体会。

- **记录做了什么，也要记录为什么。** Git 历史可以还原改动，却不会自动解释动机。在做决定时就记下理由，写这类文章时就不用再苦想。
- **浏览器里的桌面要用实际的系统测试。** 我的 GNOME Wayland 环境要求 Graphics Pipeline，导致有一条 RDP 连接方式用不了，旧的 VNC 教程也不适用。
- **关掉标签页后，会话也应该能继续跑。** 把会话绑在浏览器连接上，一次掉线就可能带走正在运行的工作。
- **把工具链和镜像分开，升级更可控。** 重新部署容器时，正在使用的工具不该悄悄被换掉。
- **按用途分配访问方式，用起来更顺手。** Tunnel 和 Access 负责登录和 Web 界面。我的设备之间的其他连接都走 Tailscale。

这套工作环境大概还会变。现在我用得最多的是 Orca，留着 code-server 在浏览器里打开工作区，重活就交给 DeskMini 和服务器。那些放弃了的东西，也让我更清楚下次搭建时自己需要什么。

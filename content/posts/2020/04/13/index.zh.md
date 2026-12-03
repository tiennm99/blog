---
title: "在 Arch Linux 上安装 AUR 软件包"
date: 2020-04-13
tags: [ "Arch", "Linux", "yay", "AUR" ]
---

Arch User Repository（AUR）是一个让任何用户都可以制作自己的软件包、分享给其他人使用的地方。这让 Arch 用起来很方便，
也是用户选择 Arch 作为自己所用的发行版的原因之一。

可以说，你在其他发行版上能找到的大多数软件包，在官方仓库或 AUR 里也能找到。一些大家熟悉的软件包也会有 AUR 版本。
比如我最喜欢的输入法 `ibus-bamboo`，这里就有。

另外，对于开源软件，或那些提供源代码、让用户自行构建的软件（比如在 GitHub 上发布的），
从 AUR 安装要容易得多，管理起来也更方便。

我写这篇文章时，官方仓库有 11278 个软件包，这已经很可观了。AUR 则有足足 59729 个软件包，
这个数字够惊人吧 :D

这个优点也带来了一个缺点。谁都可以往 AUR 添加软件包，所以它也常被认为容易让软件作者给你的电脑“附赠”几个病毒或恶意软件 :v。
因此，安装时要谨慎，尽量选来源可信的软件包。比如可以选 Arch Wiki 或软件主页上提到的包，
ibus-bamboo 就明确列出了适用于 Arch 和基于 Arch 的发行版的 AUR 包。也可以选得票多、
人气高的软件包。

## 从 AUR 安装软件包（以 yay 为例）

这里我会介绍如何安装 yay，它是一个比较有名的 AUR 助手。这是基础教程，我会略过构建配置之类的细节，
只讲 3 个主要步骤。

首先，建议先安装 base-devel。它包含构建软件包时会用到的许多工具。

```shell
sudo pacman -S base-devel
```

接着，从 AUR 的链接克隆软件包，这里以 yay 为例 (<https://aur.archlinux.org/packages/yay/):>

```shell
git clone https://aur.archlinux.org/yay.git`
cd yay
makepkg -si
```

这样就装好了 :D，很简单吧？之后可以像管理普通软件包一样用 pacman 管理它。不过 pacman 无法更新 AUR 软件包，
如果要更新，你得自己留意新版本，再手动重复上面的步骤。为了解决这个麻烦，我们需要借助 AUR 助手，
这里我用 yay。

## yay（Yet another Yogurt）

如前面所说，从 AUR 安装软件包很简单，主要就 3 步，不过无法自动更新。所以这里我想介绍一下 yay。
用 yay 从 AUR 安装软件包只需要一条命令，和用 pacman 一模一样 :v（毕竟 yay 就是 pacman 的封装工具之一 :D）。
安装过程也只多了构建软件包这一步，所以比平常稍慢一些。另外，yay 还集 yaourt、apacman 和 pacaur 的长处于一身。
如果你知道这些工具，就会明白这几个名字来头不小 :v。yaourt 虽然已经“停更”，yay 正是用来接替它的。

不啰嗦了，上面已经讲过怎么安装 yay，这里就不再重复了 :v

至于用法……嗯，yay 的语法和 pacman 一样，也可以略过不讲了 :v。想安装软件包 X，
用 `yay -S X` 就行 :v。之后可以看看它给出哪些提示，再做选择。要是懒得看，就一直按 Enter，十次有九次能装上 :v

还有个小窍门，要更新系统，只需运行 `yay`（它可以代替 `yay -Syyu`，就像
`sudo pacman -Syyu` 一样 :v）。所以不用搞复杂，直接用 `yay` 就好 :D

---
title: "在 Arch Linux 上用 Steam 玩游戏"
date: 2020-05-04
tags: [ "Arch", "Linux", "Game", "Steam" ]
---

Steam 算是少数照顾 Linux 的游戏平台。多数平台不支持 Linux，而 Steam 甚至有专为玩家做的 Linux 系统 SteamOS，也官方支持 Ubuntu。《Dota 2》《CS:GO》等不少游戏让 Steam 名声大噪。最近我也试了挺好玩的《Dota Underlords》，还玩上了瘾，不过已经下决心戒掉了 ^^。现在我只和对象一起种种田，玩《Farm Together》:v。总之，如果不算大多不太吸引我的 Linux 原生游戏，Steam 是我觉得目前最好的 Linux 游戏平台。

## 启用 multilib

安装 Steam 前，先启用 Arch 的 `multi-lib` 仓库。里面有 Steam、Wine 等平台需要的 32 位库。打开 `/etc/pacman.conf`，取消下面两行的注释：

```shell
[multilib]
Include = /etc/pacman.d/mirrorlist
```

然后更新系统：

```shell
yay (hoặc sudo pacman -Syyu)
```

## 安装 Steam

接下来就可以安装 Steam 了：

```shell
yay -S steam
```

## 用独立显卡玩游戏

用 Linux 笔记本的人通常不太在意独显，而且装 Linux 还打游戏，在当时也有点「少见」:v。不过，可以在 Steam 的游戏启动选项里设置使用独显：

```shell
DRI_PRIME=1 %command%
```

## 提高游戏性能的小技巧

还可以装上 gamemode，让它在游戏运行时调整系统配置：

```shell
yay -S gamemode
```

然后启动 gamemoded 服务：

```shell
systemctl start gamemoded --user
```

要使用它，给游戏设置以下启动选项：

```shell
gamemoderun %command%
```

终于可以开游戏了，玩起来吧！

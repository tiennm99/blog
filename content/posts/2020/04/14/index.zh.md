---
title: "在 Arch Linux 上调校 Cinnamon"
date: 2020-04-14
tags: [ "Arch", "Linux", "Cinnamon" ]
---

一眼就能看出来，Linux Mint 自带的 Cinnamon 比你刚装好的这个好看多了。哎呀，刚装好的这个也太丑了。
所以我们就来把它打扮得和 Mint 里一样吧！😀

## Slick-greeter

这是 Mint 中 LightDM 的登录界面，Arch 默认装的是 GTK+ Greeter。运行下面的命令来安装：

```shell
yay -S lightdm-slick-greeter
```

再装一下这个，就可以用图形界面（GUI）调设置了。要不然也可以继续折腾那几个 .conf 文件 :v

```shell
yay -S lightdm-settings
```

按下面的方法修改 /etc/lightdm/lightdm.conf：
在 `[Seat:*]` 一节下找到 `greeter-session=example-gtk-gnome` 这一行，取消注释，
改成 `greeter-session=lightdm-slick-greeter`。

## 主题和图标

Cinnamon 一开始用的是 GNOME 的 Adwaita，看起来比较朴素。现在来装上 Mint 的主题和图标：

```shell
yay -S mint-themes mint-x-icons mint-y-icons
```

然后进入 Settings，在 Appearance -> Themes 里更换主题和图标吧！

## 声音

一开始一点声光效果都没有，我用下面这些软件包来补上：

```shell
yay -S cinnamon-sound-effects mint-sounds
```

进入 Settings，在 Hardware -> Sound 的 Sounds 选项卡里调整一下就能用了！
（如果没效果，可以试着重启 Cinnamon。）

## 必备软件

刚装好的 Cinnamon 几乎没什么软件可用 :/，所以我才建议先装 gnome 软件包组，再装 Cinnamon。
常用的有截图工具、终端和软件管理器：

```shell
yay -S gnome-screenshot gnome-terminal gnome-software
```

不过，装 gnome 也会“附赠”不少其他软件 :v。Arch 讲究的是“Keep It Simple”，所以不装 gnome 也没关系，
需要什么就装什么。

这也是 Arch 上的 Cinnamon 有点让人遗憾的地方。其他桌面环境通常有配套的额外软件包组。`deepin` 有 `deepin-extra`，
`gnome` 有 `gnome-extra`，`mate` 有 `mate-extra`，连以“轻量”著称的 `xfce4` 都有 `xfce4-goodies`，
`cinnamon` 却还没有。如果你想给 Cinnamon 配一套软件，我觉得装下面这些就基本够了：

```shell
yay -S xed xviewer xreader xplayer pix blueberry
```

## Nemo-fileroller

这个软件包会在 Nemo 中加入“解压到此处”（“extract here”）选项。安装命令如下：

```shell
yay -S nemo-fileroller
```

之后重启 Nemo：`nemo -q`

这篇只是把它装得像 Mint。至于怎么让 Arch 上的 Cinnamon 更有个性、更花哨，就留到另一篇再聊吧。
大家再见，下次见。

---
title: "Arch Linux 安装后的配置"
date: 2020-04-08
tags: [ "Arch", "Linux" ]
---

接上一篇安装 Arch Linux 的文章，下面是我觉得重启前值得做的几项配置。

## 为 Arch Linux 安装桌面环境

上一篇的步骤做完后，Arch Linux 已经能用了，不过只有控制台。要安装桌面环境，可以按下面的步骤做。这时候还在 `arch-chroot` 里哦。

```shell
pacman -S xorg-server
pacman -S cinnamon
```

我的桌面环境（DE）选的是 Cinnamon，后面的教程也只会讲 Cinnamon。Arch 支持的桌面环境很多，列表在 <https://wiki.archlinux.org/index.php/Desktop_environment,>。你可以挑 GNOME、KDE 等更适合自己的。Arch 也支持 i3，可以说很「适合程序员」，看着很酷，不过我还没那么熟练，没用上 :v。Cinnamon 同样基于 GTK，有需要的话也可以装 GNOME，多一些配套应用。

```shell
pacman -S lightdm lightdm-gtk-greeter
```

我用 LightDM 做显示管理器。如果你用 GNOME，默认已经装了 GDM。

```shell
systemctl enable lightdm
```

这样 LightDM 服务就会开机启动。用其他显示管理器的话，把服务名换成对应的即可。

```shell
systemctl enable NetworkManger
```

（这是网络管理服务，主要是方便连接 Wi-Fi。）

## 添加用户

系统默认只有 root 用户，日常登录最好另外建一个账号：

```shell
useradd -m -G wheel -s /bin/bash tien
```

（-m 让系统给你建主目录，例如 /home/tien。-G wheel 把你加入 wheel 组，后面会通过这个组授予 sudo 权限。-s /bin/bash 选择 shell，我这里用 Bash。之后会另外介绍更容易定制的 Zsh。tien 是要创建的用户名，我叫 Tiến，就用了 tien :v。）

### 授予 sudo 权限

```shell
pacman -S sudo
```

（当然，得先装 sudo 才能授权嘛 :v。）

```shell
pacman -S neovim
```

（我用 Neovim 来编辑文件。你也可以按喜好选 Vim、vi 或 nano，我只是比较喜欢 Neovim :））
`EDITOR=nvim visudo`（visudo 默认使用 vi，要用 Neovim 就指定 EDITOR。）

取消 `wheel ALL=(ALL) ALL` 那行的注释，保存退出就好了 :D。

## 安装终端

如果只装了 Cinnamon，起初还没有终端应用。要输入命令，就得切到另一个 TTY（Ctrl + Alt + Fx，x 是 2 到 6）。我这里装 Terminator：

```shell
pacman -S terminator
```

这样就有了一套「能用了」的系统。以后还会写怎么美化、调整 Arch。下篇见！

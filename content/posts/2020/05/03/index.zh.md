---
title: "为 Arch Linux 设置启动画面"
date: 2020-05-03
tags: [ "Arch", "Linux", "Plymouth" ]
---

这篇文章教大家在 Arch Linux 上用 Plymouth 显示启动画面。效果就像 Windows 上转来转去的小圆点、Ubuntu 上白色和橙色的五个点（20.04 版已经换掉了），或者 Fedora 上转动的圆圈。

**说明：** 这里我只介绍怎么设置。我自己已经不用了，因为感觉它会让开机变慢。

## 安装 Plymouth

```shell
yay -S plymouth
```

编辑 `/etc/mkinitcpio.conf`，在 HOOKS 那一行把 plymouth 加到 base 和 udev 后面，如下所示。

```shell
HOOKS=(base udev plymouth ...)
```

接着，在 /etc/default/grub 文件中按下面的示例修改内核参数。

```shell
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash loglevel=3 rd.udev.log_priority=3 vt.global_cursor_default=0"
```

然后记得更新 GRUB！

上面的设置只是个示例。想了解更多静默启动的内容，可以看 <https://wiki.archlinux.org/index.php/Silent_boot>。

接下来重新生成 initramfs。

```shell
sudo mkinitcpio -P
```

## 安装主题

AUR 里已经有不少主题，也可以去 GitHub 等地方找。找到之后，把主题复制到 `/usr/share/plymouth/themes` 目录里。

用下面的命令列出本机已有的主题。

```shell
plymouth-set-default-theme -l
```

Plymouth 默认会安装下面这些主题。

```shell
details glow solar spinner tribar fade-in script spinfinity text
```

下面以切换到 script 主题为例。

```shell
plymouth-set-default-theme -R script
```

想让 Plymouth 更早出现，可以编辑 `/etc/plymouth/plymouthd.conf`，把 `ShowDelay=5` 中的 5 改成 0！

想让画面切换得更顺畅，可以换一下显示管理器，比如把 `lightdm` 换成 `lightdm-plymouth`！

使用加密的话，还有几项设置可以调。我想这里用到的人不多，就先不介绍了。如果你需要，可以到我的粉丝专页给我发私信！下次见。

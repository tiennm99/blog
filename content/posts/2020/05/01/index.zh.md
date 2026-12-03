---
title: "给 GRUB 换个主题"
date: 2020-05-01
tags: [ "Arch", "Linux", "GRUB" ]
---

想让 GRUB 的界面更好看吗？今天分享一点美化方法。这里以 Arch 仓库里已有的 litarvan 主题为例：

```shell
yay -S grub-theme-vimix
```

然后在 `/etc/default/grub` 里加上这一行：

```shell
GRUB_THEME=”/usr/share/grub/themes/Vimix/theme.txt”
```

更新 GRUB，重启看看效果吧！😀

```shell
grub-mkconfig -o /boot/grub/grub.cfg
```

不喜欢这个主题的话，也可以下载别的，或自己做一个。注意放到系统不用用户权限就能访问的目录，例如上面的 `/usr/share`。

祝你也有个漂亮的 GRUB！下篇见。

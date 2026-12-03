---
title: "GRUB にテーマを入れる"
date: 2020-05-01
tags: [ "Arch", "Linux", "GRUB" ]
---

GRUB の見た目をもっときれいにしたいと思いませんか？今日は少しきれいにする方法を紹介します。ここでは Arch のリポジトリにある litarvan テーマを例にします。

```shell
yay -S grub-theme-vimix
```

続いて `/etc/default/grub` に次の行を追加します。

```shell
GRUB_THEME=”/usr/share/grub/themes/Vimix/theme.txt”
```

GRUB を更新し、再起動して見てみましょう！😀

```shell
grub-mkconfig -o /boot/grub/grub.cfg
```

このテーマが好みに合わなければ、別のテーマを入手するか、自作することもできます。上の `/usr/share` のように、ユーザーの権限を借りなくてもシステムが読める場所に置いてください。

すてきな GRUB になりますように。また次回！

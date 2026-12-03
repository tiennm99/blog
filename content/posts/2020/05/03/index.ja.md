---
title: "Arch Linux のスプラッシュ画面"
date: 2020-05-03
tags: [ "Arch", "Linux", "Plymouth" ]
---

この記事では、Arch Linux のスプラッシュ画面に Plymouth を使う方法を紹介します。Windows でくるくる回る点や、Ubuntu の白やオレンジの 5 つの点（20.04 では変わりました）、Fedora で回る輪のようなものです。

**補足**：設定方法は紹介しますが、私は起動が遅くなったように感じたので、今は使っていません。

## Plymouth をインストールする

```shell
yay -S plymouth
```

`/etc/mkinitcpio.conf` を編集し、HOOKS の行で base と udev の後に plymouth を追加します。例えば次のようにします。

```shell
HOOKS=(base udev plymouth ...)
```

/etc/default/grub で、カーネルパラメーターを次のように変更します。

```shell
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash loglevel=3 rd.udev.log_priority=3 vt.global_cursor_default=0"
```

その後、GRUB を更新します！

上の設定は一例です。Silent Boot について詳しくは、こちらを見てみてください。<https://wiki.archlinux.org/index.php/Silent_boot>

initramfs を再生成します。

```shell
sudo mkinitcpio -P
```

## テーマをインストールする

AUR にはたくさんのテーマがあります。GitHub など、ほかの場所で探しても構いません。見つけたテーマは `/usr/share/plymouth/themes` ディレクトリにコピーします。

インストール済みのテーマを一覧表示します。

```shell
plymouth-set-default-theme -l
```

Plymouth をインストールすると、デフォルトで次のテーマが入ります。

```shell
details glow solar spinner tribar fade-in script spinfinity text
```

例えば script テーマに切り替えるには、次のようにします。

```shell
plymouth-set-default-theme -R script
```

Plymouth を早めに表示するには、`/etc/plymouth/plymouthd.conf` を編集し、`ShowDelay=5` の 5 を 0 に変更します。

画面の切り替えを滑らかにするには、ディスプレイマネージャーを変更します。例えば `lightdm` を使っているなら、`lightdm-plymouth` に切り替えます。

暗号化を使っている場合に向けた調整もいくつかありますが、使っている方はあまり多くないと思うので、ここでは省きます。必要なら私のファンページにメッセージを送ってください！ それではまた。

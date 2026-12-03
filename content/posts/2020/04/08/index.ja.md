---
title: "Arch Linux をインストールした後の設定"
date: 2020-04-08
tags: [ "Arch", "Linux" ]
---

Arch Linux のインストール記事に続いて、再起動する前にやっておくとよいと思う設定を紹介します。

## Arch Linux にデスクトップ環境を入れる

前の記事の手順を終えると Arch Linux は使えますが、画面はコンソールだけです。デスクトップ環境を入れるには次のようにします。まだ `arch-chroot` の中で作業します。

```shell
pacman -S xorg-server
pacman -S cinnamon
```

私はデスクトップ環境（DE）に Cinnamon を選びました。今後の手順も Cinnamon 向けです。Arch が対応するデスクトップ環境は <https://wiki.archlinux.org/index.php/Desktop_environment,> にたくさん載っています。GNOME や KDE など、好みに合ったものを選んでください。プログラマー向けと言えそうな、かっこいい i3 も使えます。私はまだそこまで使いこなせません :v。Cinnamon も GTK ベースなので、GNOME を入れて追加のアプリを使うこともできます。

```shell
pacman -S lightdm lightdm-gtk-greeter
```

ディスプレイマネージャーには LightDM を使います。GNOME を使う場合は、既定で GDM が入っています。

```shell
systemctl enable lightdm
```

これで LightDM のサービスがシステムの起動時に立ち上がります。別のディスプレイマネージャーなら、そのサービス名に置き換えてください。

```shell
systemctl enable NetworkManger
```

（ネットワークを管理するサービスです。主に Wi-Fi へつなぎやすくするために使います。）

## ユーザーを追加する

デフォルトでは root ユーザーしかいないので、普段のログイン用に別のユーザーを作ります。

```shell
useradd -m -G wheel -s /bin/bash tien
```

（-m は /home/tien のようなホームディレクトリを作る指定です。-G wheel は wheel グループに追加する指定で、あとで sudo 権限を付けるときに使います。-s /bin/bash はシェルの指定で、ここでは Bash を使います。カスタマイズしやすい Zsh については別の記事で紹介します。tien は作りたいユーザー名で、私は Tiến なので tien にしました :v。）

### sudo 権限を付ける

```shell
pacman -S sudo
```

（当然ですが、権限を付けるにはまず sudo が要ります :v。）

```shell
pacman -S neovim
```

（ファイルの編集に使うエディターです。Vim、vi、nano でも好みでかまいません。私は Neovim が好きなので入れます :））
`EDITOR=nvim visudo`（visudo は通常 vi を使うので、Neovim にするには EDITOR を指定します。）

`wheel ALL=(ALL) ALL` の行をコメント解除し、保存して終了すれば完了です :D。

## ターミナルを入れる

Cinnamon だけを入れた場合、最初はターミナルがありません。コマンドを使うには別の TTY に移ります（Ctrl + Alt + Fx、x は 2 から 6）。ここでは Terminator を入れます。

```shell
pacman -S terminator
```

これで「使える」システムができました。Arch の見た目や細かい設定を整える記事も、いずれ書きます。また次回！

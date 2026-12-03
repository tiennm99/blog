---
title: "Arch Linux の Cinnamon を調整する"
date: 2020-04-14
tags: [ "Arch", "Linux", "Cinnamon" ]
---

Linux Mint を入れたときの Cinnamon と見比べると、さっき入れたほうは、いやはや、かなり見た目がいまいちです。そこで Mint のように整えてみましょう！😀

## Slick Greeter

Mint で LightDM に使われているログイン画面です。Arch の初期設定は GTK+ Greeter です。次のコマンドでインストールします。

```shell
yay -S lightdm-slick-greeter
```

こちらも入れておくと GUI で調整できます。もちろん、.conf ファイルを直接いじってもかまいません :v。

```shell
yay -S lightdm-settings
```

/etc/lightdm/lightdm.conf を編集します。`[Seat:*]` セクションで `greeter-session=example-gtk-gnome` を見つけ、コメントを外して `greeter-session=lightdm-slick-greeter` に変更します。

## テーマとアイコン

最初の Cinnamon は GNOME の Adwaita を使っていて、少し素っ気なく見えます。Mint のテーマとアイコンを入れましょう。

```shell
yay -S mint-themes mint-x-icons mint-y-icons
```

インストールしたら、設定の Appearance → Themes でテーマとアイコンを切り替えてください。

## サウンド

最初は効果音もなく寂しいので、次のパッケージを追加します。

```shell
yay -S cinnamon-sound-effects mint-sounds
```

設定の Hardware → Sound にある Sounds タブで調整してください。（反映されなければ Cinnamon を再起動してみてください。）

## あると便利なソフトウェア

入れたばかりの Cinnamon には、ほとんど何もありません :/。だから先に gnome グループを入れるのを勧めました。スクリーンショット、ターミナル、ソフトウェア管理など、まず必要なのはこのあたりです。

```shell
yay -S gnome-screenshot gnome-terminal gnome-software
```

ただ、GNOME にはほかのソフトも結構「おまけ」で付いてきます :v。Arch の合言葉は「Keep It Simple」なので、GNOME を丸ごと入れなくても大丈夫です。必要なものだけ入れましょう。

Arch の Cinnamon はここが少し残念です。ほかのデスクトップ環境なら追加パッケージが用意されています。`deepin` には `deepin-extra`、`gnome` には `gnome-extra`、`mate` には `mate-extra` があります。軽量といわれる `xfce4` にさえ `xfce4-goodies` があるのに、`cinnamon` にはまだありません。Cinnamon 用にひと通りそろえたいなら、ひとまずこのあたりで十分だと思います。

```shell
yay -S xed xviewer xreader xplayer pix blueberry
```

## Nemo-fileroller

Nemo で「ここに展開」を使えるようにするパッケージです。次のコマンドでインストールします。

```shell
yay -S nemo-fileroller
```

そのあと `nemo -q` で Nemo を再起動します。

今回は Mint 風にしただけです。もっと個性的で色鮮やかな Arch Cinnamon にする方法は、別の記事に取っておきます。それではまた！

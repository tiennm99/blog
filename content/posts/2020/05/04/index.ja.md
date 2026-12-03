---
title: "Arch Linux で Steam のゲームを遊ぶ"
date: 2020-05-04
tags: [ "Arch", "Linux", "Game", "Steam" ]
---

Steam は Linux を大事にする数少ないゲームプラットフォームです。ほかの多くが Linux に対応しないなか、Steam にはゲーム用の独自 Linux OS、SteamOS があり、Ubuntu も公式にサポートしています。『Dota 2』や『CS:GO』など、Steam を有名にした作品もたくさんあります。最近は『Dota Underlords』を試してすっかりはまりましたが、やめると心に決めました ^^。今は恋人と、のんびり農場を作る『Farm Together』だけ遊んでいます :v。Linux ネイティブのゲーム（個人的にはあまり惹かれないものが多いです）を別にすれば、今の Linux では Steam が一番だと思います。

## multilib を有効にする

Steam の前に Arch の `multi-lib` リポジトリを有効にします。Steam や Wine が使う 32 ビットのライブラリが入っています。`/etc/pacman.conf` を開き、次の二行のコメントを外します。

```shell
[multilib]
Include = /etc/pacman.d/mirrorlist
```

続いてシステムを更新します。

```shell
yay (または sudo pacman -Syyu)
```

## Steam をインストールする

これで Steam をインストールできます。

```shell
yay -S steam
```

## ディスクリート GPU で遊ぶ

ノート PC で Linux を使う人は、たぶんディスクリート GPU をあまり気にしないでしょう（そもそも Linux を入れてゲームをするのも少し変わっていますよね :v）。ただ、Steam のゲームの起動オプションを次のように設定すれば、ディスクリート GPU を使えます。

```shell
DRI_PRIME=1 %command%
```

## ゲームの性能を上げる小技

gamemode を入れ、ゲーム中のシステム設定を調整してもらうこともできます。

```shell
yay -S gamemode
```

次に gamemoded サービスを起動します。

```shell
systemctl start gamemoded --user
```

使用するには、ゲームの起動オプションを次のように設定します。

```shell
gamemoderun %command%
```

これでゲームを起動して遊べます！

---
title: "LightDM で起動時に Num Lock を有効にする"
date: 2020-05-02
tags: [ "Linux", "Display Manager" ]
---

numlockx をインストールします。

```shell
yay -S numlockx
```

`/etc/lightdm/lightdm.conf` を開いて、次の内容を追加します。

```shell
[Seat:*]
greeter-setup-script=/usr/bin/numlockx on
```

これで完了です！

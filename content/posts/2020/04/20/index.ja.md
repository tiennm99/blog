---
title: "SSD の TRIM を自動実行する"
date: 2020-04-20
tags: [ "Arch", "Linux", "SSD" ]
---

`util-linux` パッケージには `systemd` 用の `fstrim.service` と `fstrim.timer` が含まれます。`fstrim.timer` を有効にするだけで使えます。次のように実行します。

```shell
sudo systemctl enable fstrim.timer
```

既定では一週間に一回です。

またお会いしましょう！

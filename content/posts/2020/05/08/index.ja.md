---
title: "systemd-swap"
date: 2020-05-08
tags: [ "Arch", "Linux", "Systemd" ]
---

使い方に合わせてスワップを動的に作るサービスです。初めは 512 MiB ですが、使用中に**自動で**増えます。次のようにインストールします。

```shell
yay -S systemd-swap
```

`/etc/systemd/swap.conf` を次のように設定します。

```shell
swapfc_enabled=1
```

そのあと systemd-swap サービスを有効にします。

```shell
sudo systemctl enable systemd-swap
```

これで完了です！

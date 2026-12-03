---
title: "バッテリーを長持ちさせる"
date: 2020-05-07
tags: [ "Linux", "Battery" ]
---

#### TLP をインストールする

```shell
yay -S tlp tlp-rdw
```

私は比較的新しい ThinkPad を使っているので、次の二つのパッケージも入れました。

```shell
yay -S acpi_call-dkms tpacpi-bat
```

起動時に TLP を動かします。

```shell
systemctl enable tlp-sleep.service
```

ほかに勧められている設定もいくつかあります。

```shell
systemctl enable NetworkManager-dispatcher.service
systemctl mask systemd-rfkill.service
systemctl mask systemd-rfkill.socket
```

`cpupower` や `thermald` も便利なので、調べてみてください。

これで終わりです。また次回！

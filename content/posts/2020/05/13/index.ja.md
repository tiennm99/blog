---
title: "ルーターのログインページが開けない（Inet Center の例）"
date: 2020-05-13
tags: ["Issue", "Docker", "Networking"]
---

今はホーチミン市国家大学の A 地区の寮に住んでいて、Inet Center の回線を使っています。寮に戻ってネット利用カードを買ったのですが、ログインページが `ERR_CONNECTION_REFUSED` で開けず、ネットに接続できませんでした。私の場合の解決方法を紹介します。

私の場合は、Docker がルーターのページの IP アドレスを使っていたのが原因でした。次のコマンドを実行します。

```shell
sudo ip link set dev docker0 down
sudo systemctl disable docker
```

あとは再起動すれば直ります。

Docker のサービスは自動起動を切っておいて、必要なときだけ起動すれば十分です。そうすれば、不要なサービスにマシンのリソースを取られずに済みます（Windows みたいに :v）。

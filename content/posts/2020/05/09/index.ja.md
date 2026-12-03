---
title: "Docker で GUI が必要なアプリを動かす"
date: 2020-05-09
tags: [ "Linux", "Docker" ]
---

私の場合は `matplotlib` を使う Python アプリを開発していました。画面を表示できるように、まず Arch のホストに xhost を入れます。

```shell
yay -S xorg-xhost
```

`xhost local:root` または `xhost +` を使います。詳しくは分かりませんが、後者は誰でもディスプレイにアクセスできるようにするもので、個別のアプリだけに許可を分ける方法は分かりません。

次に `–env="DISPLAY"` を追加して Docker を動かします。たとえば次のようにします。

```shell
docker run -it –rm –net=host –env="DISPLAY" –workdir=/workspace –volume="$HOME/Dropbox/PP:/workspace:rw" ubuntu bash
```

そのあと Docker コンテナ内で `python3-pip` パッケージも入れます。

うまくいきますように！

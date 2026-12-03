---
title: "Firefox のちょっとした設定変更"
date: 2020-04-18
tags: [ "Arch", "Linux", "Firefox" ]
---

## キャッシュを RAM に置く

Firefox は既定で RAM とディスクの両方にキャッシュを置きます。RAM に置くとキャッシュへのアクセスが速くなり、ディスクへの書き込みも減ります。SSD には特にうれしいですね。設定は次のとおりです。
Firefox のアドレスバーに `about:config` と入力します。  
`browser.cache.disk.enable` を `false` にします。  
`browser.cache.memory.enable` が `true` になっていることを確認します。  
`browser.cache.memory.capacity` でキャッシュ用の RAM 容量も設定できます。既定の -1 のままにすると Firefox が自動で選びます。

## Pocket を無効にする

Firefox には Pocket が付いてきますが、私はほとんど使わないので無効にします :D。先ほどの `about:config` で `extensions.pocket.enabled` を探し、false にします！😀

## tmpfs でプロファイル全体を RAM に置く

**プロファイルが収まるだけの空きメモリを確保してください。足りないとメモリ不足になります！**

tmpfs（`tmp.mount` サービス）は既定で起動します。/tmp を RAM にマウントしているのを生かして、Firefox のプロファイル全体も tmpfs に置けます。まず Profile-sync-daemon をインストールします。

```shell
yay -S profile-sync-daemon
```

次に `~/.config/psd/psd.conf` を編集し、BROWSERS の一覧に firefox を追加します。たとえば次のようにします。

```shell
BROWSERS=”firefox”
```

Profile-sync-daemon は google-chrome にも対応しています。詳しくは同じファイルで確認できるので、使っているブラウザーを一覧に追加してください。
Profile-sync-daemon がシステムの起動時に動くようにします。

```shell
systemctl --user enable psd.service
```

これで完了です。ほかの設定は <https://wiki.archlinux.org/index.php/Firefox/Tweaks> も参考にしてください。

また別の記事でお会いしましょう！

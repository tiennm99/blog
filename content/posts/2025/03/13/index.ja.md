---
title: "Coolify でデプロイした Nextcloud にクライアントからログインできないとき"
date: 2025-03-13
tags: [ "Nextcloud", "Coolify", "Self-hosted"]
---

*Coolify については別の記事で詳しく紹介するかもしれません。今日は私が遭遇した問題の解決に絞ります。*

## 問題

Coolify で Nextcloud のセットアップが済むと、IP アドレスやドメイン名でウェブ画面を普通に開けます。ところが Nextcloud クライアントでログインすると、次のエラーが出ます。

*The polling URL does not start with HTTPS despite the login URL started with HTTPS. Login will not be possible because this might be a security issue. Please contact your administrator.*

![](img/1.png)

## 対処方法

1. Nextcloud のターミナルに接続します。
2. 次のコマンドで Nextcloud の設定ファイルを開きます。

```bash
nano /config/www/nextcloud/config/config.php
```

3. 次のように設定を更新します。

```
'overwrite.cli.url' => 'https://yourdomain.com',
'overwriteprotocol' => 'https',
```

*`yourdomain.com` は自分のドメイン名に置き換えてください。*

4. ファイルを保存して Nextcloud を再起動します。

5. クライアントから再度ログインしてみます。

お読みいただきありがとうございます。うまくいきますように！

---
title: "Linux でホーチミン市工科大学の Wi-Fi「HCMUT01」に接続する"
date: 2020-05-14
tags: [ "Linux", "Wifi" ]
---

Windows では接続時にユーザー名とパスワードの入力欄が表示されます。ここでは Linux での接続方法を紹介します。

次のように設定します。

```shell
Security: WPA & WPA Enterprise
Authentication: Tunneled TLS
Anonymous identity: （myBK にログインするときのユーザー名）
Domain: hcmut.edu.vn
CA cerificate: (None)
CA certificate password: （空欄）
Show passwords: （チェックしない）
No CA certificate is required: （チェックする）
Inner authentication: PAP
Username: （上の Anonymous identity と同じユーザー名）
Password: パスワード
```

設定はこれで完了です。あとは接続するだけです。うまくいきますように。

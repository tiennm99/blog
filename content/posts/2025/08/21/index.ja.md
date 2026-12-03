---
title: "Coolify で HTTP タイムアウトに対処する方法"
date: 2025-08-21
tags: ["Coolify", "Traefik", "Issue", "Troubleshooting"]
---

*[ByteByteGo](https://bytebytego.com/) の画像を何日か載せてきたので、今日は気分を変えて別の話をします。*

GitLab や Gitea を Coolify にデプロイして使っていると、次のようなエラーに遭遇することがあります。

```
git -c diff.mnemonicprefix=false -c core.quotepath=false --no-optional-locks push -v <remote của bạn> <nhánh trên local>:<nhánh trên remote>
POST git-receive-pack (chunked)
error: RPC failed; HTTP 504 curl 22 The requested URL returned error: 504
send-pack: unexpected disconnect while reading sideband packet
fatal: the remote end hung up unexpectedly
Pushing to <url git của bạn>
Everything up-to-date
Completed with errors, see above.
```

検索すると、次のように Git のチャンク用バッファーを調整する方法が見つかるかもしれません。

``` shell
git config --global http.postBuffer <một số gì đó khá là to>
```

## なぜ git config http.postBuffer では解決しないのか？

**Git の http.postBuffer とは？**
- Git が HTTP POST でデータを送信するときに使うバッファーのサイズです。
- 私は、デフォルトでは Git が小さなチャンク（通常 1 MB）に分けてデータを送ると考えていました。
- この考え方では、postBuffer を大きくするとチャンクが大きくなり、リクエスト回数が減ります。

**このケースで効果がなかった理由**

このとき私が原因と見たのは、Git の送信方法ではなく、**Coolify のプロキシで起きる HTTP タイムアウト**です。

1. **Git は正常にデータを送信でき**、データは Traefik プロキシまで届きます。
2. **Traefik プロキシは Git サーバー**（GitLab／Gitea）**からの応答を待ちます。**
3. **Git サーバーではデータの処理**（圧縮、インデックス作成、検証など）**に時間がかかります。**
4. **Git サーバーが応答する前に Traefik がタイムアウトし**、HTTP 504 が返ります。

この見立てでは、Git が送るチャンクの大きさを変えても、Git サーバー側の処理にかかる時間は変わりません。そのため、postBuffer を大きくしてもプロキシ側のタイムアウトは解消しません。

## 構成とエラーの原因

**git push の流れ**

```
Git Client → Traefik Proxy → Git Server (GitLab/Gitea)
     ↑                ↑              ↑
  postBuffer    readTimeout     Processing time
```

**各ステップの詳細**

1. **Git クライアント**が HTTP POST でデータを送ります（大きなリポジトリでは数秒かかることがあります）。
2. **Traefik プロキシ**がリクエストを受け取り、Git サーバーへ転送します。
3. **Git サーバー**が処理を始めます。
   - オブジェクトを展開する
   - 整合性を確認する
   - refs を更新する
   - Git フックを実行する（設定されている場合）
4. 私の見立てでは、**Traefik は応答を待ちます。** 待機時間は `readTimeout`（デフォルトで約 30 秒）までです。
5. **Git サーバーの処理がそれより長引くと**、Traefik が HTTP 504 を返します。

**なぜ Coolify で起きるのか？**
- Coolify は Traefik をリバースプロキシとして使います。
- 当時の見立てでは、Traefik のデフォルトの `readTimeout` はかなり短めでした。
- 大きなファイルやリポジトリを扱う Git の操作では、処理に 30 秒以上かかることがよくあります。
- Git のほかにも、処理に時間のかかる HTTP サービスで同じエラーが起こり得ます。

## 解決方法

`Server > (server của bạn, thường là localhost) > Proxy > Configuration` を開きます。対象のサーバーは通常 localhost です。

![1](img/image.png)

`services.traefik.command` に次の行を追加します。

``` yaml
- '--entrypoints.http.transport.respondingTimeouts.readTimeout=600s'
- '--entrypoints.https.transport.respondingTimeouts.readTimeout=600s'
```

**設定値の説明**
- この診断では、`readTimeout` を Traefik がバックエンドからの応答を読み取るまでの最大待機時間と捉えました。
- `600s`（10 分）は、大きな git push を処理するための目安です。
- リポジトリのサイズやネットワーク速度に合わせて調整できます。

設定全体の例です。今後の Coolify のバージョンで変わる可能性があるので、行の追加方法だけを参考にしてください。

``` yaml
name: coolify-proxy
networks:
  coolify:
    external: true
services:
  traefik:
    container_name: coolify-proxy
    image: 'traefik:v3.1'
    restart: unless-stopped
    extra_hosts:
      - 'host.docker.internal:host-gateway'
    networks:
      - coolify
    ports:
      - '80:80'
      - '443:443'
      - '443:443/udp'
      - '8080:8080'
    healthcheck:
      test: 'wget -qO- http://localhost:80/ping || exit 1'
      interval: 4s
      timeout: 2s
      retries: 5
    volumes:
      - '/var/run/docker.sock:/var/run/docker.sock:ro'
      - '/data/coolify/proxy/:/traefik'
    command:
      - '--ping=true'
      - '--ping.entrypoint=http'
      - '--api.dashboard=true'
      - '--entrypoints.http.address=:80'
      - '--entrypoints.https.address=:443'
      - '--entrypoints.http.http.encodequerysemicolons=true'
      - '--entryPoints.http.http2.maxConcurrentStreams=250'
      - '--entrypoints.https.http.encodequerysemicolons=true'
      - '--entryPoints.https.http2.maxConcurrentStreams=250'
      - '--entrypoints.https.http3'
      - '--providers.file.directory=/traefik/dynamic/'
      - '--providers.file.watch=true'
      - '--certificatesresolvers.letsencrypt.acme.httpchallenge=true'
      - '--certificatesresolvers.letsencrypt.acme.httpchallenge.entrypoint=http'
      - '--certificatesresolvers.letsencrypt.acme.storage=/traefik/acme.json'
      - '--api.insecure=false'
      - '--providers.docker=true'
      - '--providers.docker.exposedbydefault=false'
      - '--entrypoints.http.transport.respondingTimeouts.readTimeout=600s'
      - '--entrypoints.https.transport.respondingTimeouts.readTimeout=600s'
    labels:
      - traefik.enable=true
      - traefik.http.routers.traefik.entrypoints=http
      - traefik.http.routers.traefik.service=api@internal
      - traefik.http.services.traefik.loadbalancer.server.port=8080
      - coolify.managed=true
      - coolify.proxy=true
```

## 変更を適用する

1. **Save** で Traefik の設定を保存します。
2. **Restart Proxy** でプロキシを再起動し、新しいタイムアウト設定を適用します。
3. **動作確認**。プロキシが再び動き始めるまで待ちます（通常は 30〜60 秒）。

## 注意点

- **タイムアウトを長くしすぎないようにします。** 実際にエラーが起きたとき、接続が長時間止まったままになることがあります。
- **まず小さなリポジトリで試します。** 設定が正しく動くことを確認します。
- **ログを確認します。** 必要に応じて Coolify と Traefik のログを調べます。

うまくいって、早くコードを push できるようになりますように！

---
title: "Docker 上の OpenClaw に接続するときの Pairing Required エラーを直す"
date: 2026-04-05
tags: ["AI-Assisted", "OpenClaw", "Docker", "Self-hosted"]
categories: ["Sharing"]
---

Docker で [OpenClaw](https://github.com/open-claw/open-claw) をセルフホストしていて、ブラウザーからアクセスすると **「disconnected (1008): pairing required」** が出る場合に、すばやく直す方法を紹介します。

## 問題

Ubuntu で Docker を使って OpenClaw をセットアップすると、ブラウザーに次のエラーが表示されました。

```
disconnected (1008): pairing required
```

CLI でデバイスを承認しようとしても **「gateway token mismatch」** が出ます。Docker コンテナ内の CLI が設定ファイルから認証トークンを正しく取得できていません。

## 原因

ホストと Docker コンテナで使う認証トークンが食い違っています。コンテナ内の CLI が `openclaw.json` から正しいトークンを読み取れず、デバイスの一覧表示や承認ができません。

## 対処方法

### 手順 1：ホストのゲートウェイトークンを取得する

```bash
cat ~/.openclaw/openclaw.json | grep -A5 '"auth"'
```

`gateway.auth` にあるトークンの値をコピーします。

### 手順 2：コンテナ内のトークンを確認する

```bash
docker ps  # openclaw-gateway の CONTAINER_ID を調べる
docker exec -it <CONTAINER_ID> cat /home/node/.openclaw/openclaw.json | grep -A5 '"auth"'
```

ホストとコンテナのトークンが一致するか確認します。

### 手順 3：トークンを上書きしてデバイスを一覧表示する

コンテナ内でコマンドを実行する際に、`-e` で環境変数としてトークンを直接渡します。

```bash
docker exec -e OPENCLAW_GATEWAY_TOKEN=<YOUR_TOKEN> -it <CONTAINER_ID> \
  openclaw devices list
```

このコマンドを実行すると、承認待ちのデバイスが **Request ID** とともに表示されます。

### 手順 4：デバイスを承認する

```bash
docker compose exec openclaw-gateway \
  openclaw devices approve <REQUEST_ID>
```

### 手順 5：動作を確認する

ブラウザーで `http://localhost:18789` をもう一度開くと、ペアリングのエラーが解消されます。

## 注意点

この方法の要点は、コマンドラインオプションで渡すのではなく、環境変数（`-e OPENCLAW_GATEWAY_TOKEN=...`）でトークンを渡すことです。Docker 内の CLI はトークン用のコマンドラインオプションを正しく処理できないためです。

## 参考資料

- [Fixing OpenClaw Docker's "Pairing Required" Dead End on Ubuntu - Rik Banerjee](https://www.linkedin.com/pulse/fixing-openclaw-dockers-pairing-required-dead-end-ubuntu-rik-banerjee-j09de/)

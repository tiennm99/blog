---
title: "Newsletter #111"
date: 2026-06-11
tags: ["AI-Assisted", "Newsletter", "Rust", "PostgreSQL", "LLMs", "AI Agents", "Infrastructure"]
categories: ["Newsletter"]
---

*Newsletter #111 をお楽しみください。*

## [Learnings from 100K Lines of Rust with AI](https://zfhuang99.github.io/rust/claude%20code/codex/contracts/spec-driven%20development/2025/12/01/rust-with-ai.html)

Cheng Huang は、Claude Code、Codex CLI、Copilot などの AI エージェントを使い、Azure の multi-Paxos 合意エンジンである Replicated State Library（RSL）を Rust で刷新した経緯を紹介します。最終的にコードは約 13 万行、テストは 1,300 件を超えました。このような複雑な分散システムを AI に正しく書かせるために、著者は「コード契約」（code contracts）を使いました。AI 自身に重要な関数の事前条件、事後条件、不変条件を書かせ、テスト中は `assert` として使い、狙いを定めたテストとプロパティベーステストを生成する土台にもしました。その結果、Paxos の安全性を破る見つけにくいバグを、本番に入る前に検出できました。

2 つ目の手法は、簡素な仕様駆動開発です。厳格な要件書と設計書一式を維持する代わりに、spec-kit の `/specify` で受け入れ基準付きのユーザーストーリーを作り、`/clarify` で AI に自ら内容を検討させます。各ユーザーストーリーが、エージェントに任せやすい大きさの作業単位になります。3 つ目は性能の最適化です。約 3 週間で、AI がレイテンシを測る仕組みを組み込み、ベンチマークを実行し、ボトルネックを分析して、メモリ割り当ての削減、ゼロコピー、ロック競合の軽減などを提案しました。Rust のメモリ安全性を保ったまま、スループットは毎秒約 2 万 3,000 操作から 30 万操作に伸びました。著者は、アーキテクチャの監督には引き続き人間が必要としつつ、AI がいずれユーザーストーリーを一通り自分で進め、契約を使う工程を自動化し、さらに大規模なコードの性能も自力で最適化できるようになることを期待しています。

## [Always Be Blaming](https://matklad.github.io/2026/05/18/always-be-blaming.html)

matklad は、コードを複数の「次元」から読み解く方法を提案します。2 次元の読み方では、まず自分で解法を思い描き、実際のコードと照らして不自然な箇所を探します。3 次元では、コードが時間とともにどう変化したかをたどります。現実のコードの多くはマルコフ的で、今日の形は問題そのものに加え、昨日の形にも依存しているからです。第 4 の次元であり最終目標でもあるのは、元の書き手が何を考え、なぜそのように書いたかを再現することです。コードを読むときに「心の理論」（theory of mind）を応用するということです。

そのために、著者は git の履歴を第一級の調査ツールとして扱います。GitHub では `y` キーで URL を特定のコミットに固定し、blame を開いて「blame prior to change」を繰り返し選びます。関連コミットを新しいタブで開き、その時点の周辺ファイルを読みます。ローカルでは独自のショートカットを使います。`,b l` で現在の行を作ったコミットをチェックアウトし、`,b p` で親コミットへ移動し、`,b u` で直前の調査地点に戻り、`,b w` で GitHub のリンクをコピーします。その場で blame をたどる方法なら、LSP やテストコマンド、`rg` のような検索ツールも普段どおりに動きます。一方、貴重な情報源であるコードレビューのコメントは、git リポジトリに含まれず、外部サービスのデータベースに閉じ込められていると指摘しています。

## [Scaling PostgreSQL to power 800 million ChatGPT users](https://openai.com/index/scaling-postgresql/)

Bohan Zhang は、OpenAI が ChatGPT と API の約 8 億人の利用者を支えるため、PostgreSQL をどうスケーリングしたかを紹介します。わずか 1 年で負荷は 10 倍以上になりましたが、すべての書き込みを受け付ける Azure 上の単一プライマリーと、複数リージョンに分散した 50 台近い読み取りレプリカという構成を維持しています。最大の弱点は書き込み量です。PostgreSQL の MVCC は更新のたびに行全体をコピーするため、書き込みと読み取りの増幅が起き、テーブルとインデックスが膨らみます。そこで、書き込みが多く分割しやすいワークロードを Azure Cosmos DB に移し、既存の PostgreSQL クラスターに新しいテーブルを加えないことで、プライマリーの負荷を極力減らしました。シャーディングには数百のエンドポイントの修正が必要なので、急いで進めていません。

過負荷による障害の大半は同じ経過をたどります。大量のキャッシュミス、高コストな JOIN クエリ、新機能リリース時の書き込みの集中など、上流の要因でレイテンシが上がります。リクエストがタイムアウトすると、リトライが負荷を増幅し、悪循環になります。OpenAI はこれを断つため、クエリを最適化し、PgBouncer で接続をプールし、キャッシュロックでキャッシュミスの集中を防ぎ、優先度ごとにワークロードを分離し、複数の層でレート制限をかけています。スキーマ変更は最大 5 秒に制限し、バックフィルも制御された形で実行します。プライマリーの WAL 送信負荷を増やさずレプリカを増やすため、Azure とカスケードレプリケーションも試しています。その結果、PostgreSQL は毎秒数百万件のクエリを処理し、クライアント側の p99 レイテンシを数十ミリ秒、可用性をファイブナインに保っています。

## [Scaling Managed Agents: Decoupling the brain from the hands](https://www.anthropic.com/engineering/managed-agents)

Anthropic は、自社で運用する長時間稼働の AI エージェントサービス、Claude Managed Agents のアーキテクチャを解説します。出発点は、ハーネスにはモデルがまだできないことについての前提が組み込まれがちで、モデルが強力になると、その前提はすぐに古くなるということです。Anthropic はモデル、ハーネス、サンドボックス、セッションを同じコンテナにまとめる代わりに、OS がハードウェアを仮想化するのと同様に、安定したインターフェースを持つ 3 つの構成要素に分けました。セッションは追記専用のイベントログ、ハーネスは Claude とツール呼び出しを調整するループ、サンドボックスはコードの実行環境です。各要素は `execute()`、`emitEvent()`、`getSession()`、`getEvents()` などの関数を通じてやり取りします。

この分離により、コンテナは手作業で世話をする「ペット」から、交換可能なリソースに変わります。サンドボックスが壊れてもツール呼び出しが 1 回失敗するだけで、作り直せます。ハーネスは状態を持たないため、再起動してイベントログから処理を再開できます。1 つのハーネスは複数のサンドボックスを扱え、ネットワークピアリングなしで顧客の VPC に接続することもできます。セキュリティ面では、信頼できないコードが動くサンドボックスに認証情報を置きません。トークンは初期化時にリソースに結び付けるか、保管庫に保持してプロキシ経由で使うため、プロンプトインジェクションで盗まれにくくなります。コンテナの作成を待たずに推論を始めるので、レイテンシも大きく改善します。最初のトークンが返るまでの時間は p50 で約 60％、p95 で 90％ 超短縮されました。

### Bonus

**画像：**
![How does Claude Code keep long sessions from running out of context?](https://substackcdn.com/image/fetch/$s_!fap_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc111a2c6-71bd-45a7-8938-e8bb4f772cbc_1378x1390.png)
![How does a request actually travel through Claude Code?](https://substackcdn.com/image/fetch/$s_!VfjL!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F38f19060-e838-440a-971d-bdc1f2d3a167_1280x1546.jpeg)
![Forward Proxy, Reverse Proxy, and API Gateway Explained](https://substackcdn.com/image/fetch/$s_!cqW0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e0de719-d0ac-497e-8f9c-b9c841422db8_2484x3002.png)
![RAGs vs Agents](https://substackcdn.com/image/fetch/$s_!eLEi!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F52ccd4c2-dc53-4b9a-95b9-d87d6c353f88_2484x3002.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直されました。*

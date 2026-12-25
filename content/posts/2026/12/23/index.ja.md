---
title: "Newsletter #162"
date: 2026-12-23
tags: ["AI-Assisted", "Go", "Performance", "AI Agents", "System Design", "Networking", "Code Review"]
categories: ["Newsletter"]
---

*Newsletter #162 をお楽しみください。*

## [`<input type="password" maxlength="20">` prevents me from logging into Vanguard](https://tanin.nanakorn.com/input-type-password-maxlength-20-is-considered-harmful-and-why-i-couldnt-login-into-vanguard/)

著者は、パスワードを約 3 回リセットしたにもかかわらず、1 年間ずっと Web ブラウザから Vanguard アカウントにログインできず、モバイルアプリの QR コード読み取りで入るしかなかった体験を紹介しています。根本原因は、パスワードリセットフォームの `<input type="password">` 要素に設定された `maxlength="20"` 属性でした。

1Password で 20 文字を超える 4 単語のパスワード（たとえば 26 文字）を生成し、新しいパスワード欄と確認欄の両方に貼り付けたところ、Chrome が超過分をサイレントに切り捨て、本人の知らぬ間に先頭 20 文字だけを保存していました。一方、ログイン画面のパスワード欄には `maxlength="20"` がないため 26 文字すべてがそのまま入力され、毎回パスワード不一致になっていたのです。この事例を踏まえ、記事ではパスワード入力欄に `maxlength` 属性を使わず、JavaScript またはバックエンドで長さを検証して、ユーザーの入力文字列を正確に処理し明確なエラーを返すよう推奨しています。

## [gRPC vs REST Is the Wrong Question](https://buf.build/blog/grpc-vs-rest-is-the-wrong-question)

gRPC か REST（HTTP/JSON）かという定番の議論は、「公開 API やブラウザ向けは REST、マイクロサービス間は gRPC」という二分法で終わりがちです。Buf の Kevin McDonald 氏は、Connect プロトコルを使えば単一のサービスで両者の利点を兼ね備えられるため、この対立構図自体が誤りだと指摘しています。標準の gRPC はブラウザが JavaScript に公開していない HTTP/2 の trailers などに依存しており、公式の `grpc/grpc-web` プロジェクトも新機能開発を終了して gRPC-Gateway への移行を推奨しています。しかし gRPC-Gateway や Envoy を導入すると、追加のプロキシ層の運用や `google.api.http` アノテーションによる手動マッピングが必要になります。

Connect サーバーはプロキシなしで同じポート上で gRPC、gRPC-Web、Connect の 3 プロトコルを同時に処理できます。Unary 呼び出しでは `curl` から通常の JSON `POST` を送って標準の HTTP ステータスコード（trailer 内の `grpc-status` を伴う HTTP `200` ではなく、`NotFound` なら `404`）を受け取れ、`idempotency_level = NO_SIDE_EFFECTS` を指定すれば `GET` 呼び出しでブラウザや CDN の `Cache-Control` も活用できます。同時に Protobuf のスキーマ駆動ワークフローもそのまま維持され、Protobuf-ES による TypeScript 型チェック付きクライアント生成、`useBinaryFormat: true` だけでのバイナリ形式切替、async iterable によるサーバーストリーミング（ブラウザの `fetch` 制約によりクライアント／双方向ストリーミングはサーバー側のみ）、`buf breaking` による破壊的変更の早期検知がすべてのクライアントに適用できます。

## [LZ in OpenZL](https://openzl.org/blog/2026-09-29-lz-in-openzl/)

圧縮ライブラリ OpenZL は v0.2.0 から独自のネイティブ LZ エンジンを搭載し、Zstandard や LZ4 を上回る展開速度を実現しています。OpenZL v0.3.0（AMD Turin マシン上で `clang-21.1.0` によりコンパイル）の計測では、圧縮レベル 1〜7 の全域で Zstandard の 2 倍超の展開速度を達成し、バックエンドのエントロピー圧縮を無効にした場合は LZ4 より最大 50% 高速です。高圧縮レベルでは repeat offsets に未対応な分だけ圧縮率が Zstandard にわずかに劣るものの、後方互換性に縛られない新しいワイヤーフォーマットと、データに応じてエントロピー圧縮器を差し替えられるモジュラーグラフ設計が強みです。内蔵トレーナー（`zli train --profile lz --pareto-frontier`）はパレートフロンティアを自動構築し、`zstd.log` ではオフセット配列に FieldLZ コーデックを適用して 40 倍超の圧縮率を達成しました。

記事は 2 つの主要な最適化を取り上げています。1 つ目はエントロピー符号化器を使わないオフセット符号化で、Zstandard のように 2 のべき乗へ分割して FSE で圧縮する代わりに、V-optimal ヒストグラムでオフセットを 16 または 32 個のバケットに動的分割し、4 または 5 ビットのバケット ID とバケット内位置をパックすることで、オフセット復号を 2〜3.5 倍高速化しています。2 つ目は Marcin Żukowski 氏による PivCo Huffman で、内部ノードにビットマップを保持してボトムアップに復元する SIMD 向けレイアウトです。v0.3.0 からデフォルトで有効化され、従来実装の 2〜3 倍の速度で展開でき、LZ 展開 CPU 時間の 50% 超を占めていたボトルネックを解消しています。

## [Redesigning source control at Anthropic](https://www.anthropic.com/engineering/redesigning-source-control)

Claude が人間の速度をはるかに超える規模でコードを書くようになり、従来の開発インフラが Anthropic 最大のボトルネックとなりました。モノレポへの 1 日あたりのマージ数は 2026 年 5 月の約 2,500 件から 9 月には 30,000 件超へと 10 倍以上に急増しました。main ブランチの履歴は 100 GB に迫り、圧縮済みの作業コピーも 25 GB を超え、CI は 1 日約 2,500 万回のチェックアウト（通常の Git なら 600 PB 超のトラフィックに相当）を行うため、数百台の社内 Git ミラーが限界に達しました。そこで 7 人のエンジニアチームが自社製バージョン管理システム Scion とコードレビューツール Antique を開発し、5 か月でモノレポ全体を Git から完全移行しました。

Google の Piper や Meta の Sapling/Mononoke に着想を得た Scion は、クライアント常時オンラインを前提とした非対称設計を採用しています。サーバーが履歴・コミット・マージ・API を担い、クライアントはスパースまたは仮想化された作業コピーをオンデマンドで取得します。保存単位は先行書き込みログ上の changeset で、packfile やグローバルロックを持たず、Spanner 上に再帰計算される派生データを組み合わせています。階層キャッシュ（`scion-daemon`、`scion-cache`、`scion-server`）は 99% 超のヒット率を達成し、Git ミラー群と比べて CPU・メモリ資源を 200 分の 1 に削減、CI のチェックアウトを数分から数秒へ短縮し、CI の CPU 容量を 25% 節約しました。また Claude Mythos Preview で取り込みパイプラインのメモリを 20 分の 1・速度を 4 倍に最適化し、テレメトリを常時監視する「superfan」エージェントも運用しています。

## [Intel optimizes IPv6 networking into nothingness, say users](https://www.theregister.com/networks/2026/10/13/intel-optimizes-ipv6-networking-into-nothingness-say-users/5302622)

The Register は、Windows ノート PC に OEM プリインストールされることの多い無線最適化ソフト Intel Connectivity Performance Suite（ICPS）に起因する厄介なネットワーク不具合を報じています。Samsung Galaxy Book のユーザーは、OneDrive や OneNote が最新と表示されているのにノートブックが空になる現象や、さまざまな Web サイトでのランダムな接続リセットに悩まされていましたが、IPv4 やスマートフォンでは正常でした。調査の結果、ICPS が IPv6 パケットを壊していることが判明し、Samsung 版 ICPS（`40.25.926.0`）を削除して汎用版（`50.26.623.243`）を入れたところ完全に解消しました。

Intel のコミュニティフォーラムでも同様の報告があり、Intel BE201 Wi-Fi アダプタ搭載の ASUS 機で ICPS `40.25.725.165` を動かしていたユーザーは、Chrome・Edge・`curl.exe` で AWS CloudFront 宛ての IPv6 HTTPS 接続の約 40〜60% がリセットされる一方、IPv4 は完全に安定していると報告しています。Intel サポートは Wi-Fi ドライバと ICPS を分離して導入できると認めたものの、7 月時点で公式の公開アドバイザリはありません。さらに Microsoft Update Catalog が問題の ICPS 版を配布し続けているため、IPv6 の不具合に遭遇した場合は最新の汎用版へ更新するか ICPS 自体をアンインストールすることが推奨されています。

## [Human PR Review Is Next](https://scienceisneato.substack.com/p/human-pr-review-is-next)

William Martin 氏は、コード記述の大半を AI に委ねた今、人間による 1 行ずつの Pull Request レビューこそが次に変わる工程だと論じています。コード生成速度が跳ね上がる中、人間がすべての diff を目視確認するやり方は非効率なボトルネックになっています。著者は安全網を外すのではなく、3 層の自動化で置き換えています。コード生成前のルールとガードレール（AI 特有の失敗パターンを遮断し、シークレット検知・依存関係チェック・エージェントによるガードレール無効化の防止を行う自作ツール `slop-mop` など）、作成者とは異なる複数モデルによるクロスレビュー（Copilot、Cursor Bugbot、CodeRabbit を併用）、そして作成・レビュー・修正の自動ループです。

これによりエンジニアの役割はより上位の層へ移ります。ユーザーストーリーを書き、要件を厳密に管理し、実装の読み解きではなく「何をするか」を検証するため自らユーザー受け入れテスト（UAT）を実行し、取り消せない操作には被害上限（ポジション上限、キルスイッチ、最小権限）を設けます。著者は Kalshi の自動売買ボットに自己資金約 127 ドルを投じ（約 3 週間で約 1,500 件の取引を行い現在約 158 ドル）、実装コードを読まずに実証しました。価格の丸めバグで 95.5 セントの注文が 96〜99 セントの購入帯に紛れ込み一時約 122 ドルまで減少（不正注文で約 30 ドル損失、正規注文で約 25 ドル利益）しましたが、根本原因はコード未読ではなく端数セントの要件漏れでした。インシデントの所有責任はなお人間にあり、シニアエンジニアの力量は構築した要件・ガードレール・テストの体系で測られます。

## [solidping/solidping: The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings your monitors over in one command. Self-hostable, 47 check types, in a single Go binary.](https://github.com/solidping/solidping)

SolidPing は、Uptime Kuma の次の一歩として位置づけられた分散型・オープンソース（AGPL-3.0）・セルフホスト可能な稼働監視プラットフォームです。システム全体が Node や Redis に依存しない単一の Go バイナリに収まっており、Docker や各種ネイティブパッケージ（Linux、macOS、Windows、FreeBSD、Helm）からデフォルトの SQLite で手軽に起動でき、本番環境では PostgreSQL へ拡張できます。保存されるシークレットは初回起動時に自動生成されるマスターキーで暗号化されます。

プロジェクトのドキュメントによると、SolidPing は 50 種類のチェックに対応しています。HTTP/HTTPS、TCP、UDP、ICMP、DNS、WebSocket、SSL/TLS、ドメイン有効期限、各種データベース（PostgreSQL、MySQL/MariaDB、MongoDB、Redis、MSSQL、Oracle、ClickHouse）から、メッセージキュー（Kafka、RabbitMQ、MQTT）、インフラ（Docker、Kubernetes、systemd、Prometheus、ホストリソース）、Heartbeat、サンドボックス化された JavaScript スクリプト、Headless Chrome まで幅広く網羅します。複数リージョンのワーカー配置、NAT 配下のプライベートエージェント、タイムライン付きインシデント管理、オンコールエスカレーション、メンテナンスウィンドウ、独自ドメインのステータスページ、SSO も備えています。さらに REST API（OpenAPI）、`sp` CLI、Terraform、Ansible、4 言語 SDK（Go、Python、TypeScript、PHP）、AI エージェント向け内蔵 MCP サーバー、Uptime Kuma・Gatus・UptimeRobot・Better Stack からのワンコマンド移行インポーターも提供します。

## [LLM Prompt Caching Versus Semantic Caching](https://blog.bytebytego.com/p/llm-prompt-caching-versus-semantic)

ByteByteGo は、LLM アプリケーションのトークンコストとレイテンシを抑える 2 つのキャッシュ手法、プロンプトキャッシュ（prompt caching）とセマンティックキャッシュ（semantic caching）を詳しく解説しています。プロンプトキャッシュは入力処理（prefill）フェーズで動作し、システム指示や製品マニュアルなどリクエスト先頭で繰り返されるプレフィックスのキー・バリュー（KV）状態を保存します。因果言語モデルは先行文脈に基づいてトークン表現を計算するため、固定部分は先頭に配置し完全一致させる必要があり、先頭にタイムスタンプやリクエスト ID が変わるだけでも再利用できなくなります。Anthropic の料金ではキャッシュ読み取りは通常入力の 10 分の 1（5 分書き込みは 1.25 倍、1 時間書き込みは 2 倍――1 ドルのプレフィックスなら書き込み 1.25 ドル、読み取り各 0.10 ドル）で済みますが、出力トークンは通常料金のままです。

一方、セマンティックキャッシュは LLM の手前のアプリケーション層に置かれ、埋め込みモデルで質問をベクトル化し、言い回しが異なっても同義の問い合わせに保存済み回答を返すことで、ヒット時は LLM 呼び出し自体を省きます。最大の難所は類似度しきい値の設定で、語句が近い 2 つの質問（出荷前と出荷後の注文キャンセルなど）が正反対の答えになる場合があるため、メタデータによる絞り込み（顧客、権限、言語、バージョン）や TTL・バージョニングによる無効化が欠かせません。両手法は相補的であり、完全一致キャッシュ、セマンティックキャッシュの順に確認し、ミス時のみプロンプトキャッシュ付きで LLM を呼ぶ構成が効果的です。

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

Jesús Espino 氏は、アセンブリを手書きせずに Go で直接 SIMD（Single Instruction, Multiple Data）を活用する方法を、`GOEXPERIMENT=simd` で有効化される 2 つの実験的パッケージを通じて解説しています。1 つ目は CPU アーキテクチャ固有の 128・256・512 ビットベクトルレジスタに密接対応する `simd/archsimd`（Go 1.26、`float32` 8 レーンの `Float32x8` など）、もう 1 つは幅を固定しないポータブルな `simd` パッケージ（Go 1.27、`Float32s` など）です。SIMD コードはベクトルの読み込み（`Load`）、レーン単位の並列演算（垂直演算）、メモリへの書き戻し（`Store`）または 1 レーン抽出（`GetElem`）というサイクルが基本になります。記事では定数を複製する `Broadcast`、乗算と加算を 1 命令にまとめる `MulAdd`（FMA）、比較からマスク（`Mask32x8`）を作り `IfElse`/`Masked` で `if/else` を置き換える手法、レーンを入れ替える `Permute`、隣接レーンを水平加算する `ConcatAddPairs`、割り切れない端数を扱う `LoadFloat32x8Part` などの主要操作を紹介しています。

Go 1.27 コンパイラ内部では、`archsimd` のメソッドは本体のないイントリンシックとして扱われ、関数呼び出しコストなしに `VADDPS` や `VFMADD213PS` といった機械語命令へ直接変換されます。一方、ポータブルな `simd` パッケージは `midway` コンパイルパスで複数バリアント（`@simd128`、`@simd256`、`@simd512`、純 Go 版 `@simd0`）を生成し、起動時のディスパッチャが最適な版を選択します（`GODEBUG=simd` で指定可能）。AMD Ryzen AI Max+ 395 上で 4,096 要素の `float32` スライス 2 本の内積を計算した例では、SIMD により約 3.9 µs から約 0.41 µs へ約 9 倍高速化されましたが、保守コストも上がるため十分に計測したホットループに限定して使うべきだとまとめています。

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

Alex Rios 氏は、Go で `atomic.Bool` を使って 8 行ほどで書ける自作スピンロックが、標準ライブラリに存在しない `cpuRelax()` の 1 行に複雑な「上限付きの賭け（bounded bet）」を隠している理由を解説しています。すでに保持されているロックに遭遇した goroutine には 2 つの選択肢があります。1 コアの CPU を 100% 消費しながらスピンしてナノ秒単位で反応するか、パークしてスケジューラに CPU を譲りマイクロ秒単位の起床コストを払うかです。スピンが有利になるのは、ロック保持時間がコンテキストスイッチのコストより短く、かつ Go の G–M–P スケジューラにおける暗黙条件――ロック保持側の goroutine が別の論理プロセッサ（P）上で実際に動作中であること――が成り立つ場合に限られます。

もし保持側の goroutine がスピンしている側と同じ P の実行キューで待機していると（`GOMAXPROCS=1` や全 P が高負荷な状況）、スピンループ自身がロック解放を妨げ、`sysmon` スレッドが `forcePreemptNS`（10 ms）経過後に強制プリエンプトするまで進みません。Go 1.26.7（arm64、`GOMAXPROCS=1`）で 50 µs のクリティカルセクションを 30 回計測したところ、`SpinLock` の待機時間中央値は 161.61 ms（最大 1.01803 s）だったのに対し、`sync.Mutex` の中央値は 50 µs と 3 桁もの差がつきました。CPU を休ませる命令もハードウェア依存で、amd64 の `runtime.procyield` が使う `PAUSE` 命令は Intel Skylake 以降でレイテンシが約 10 サイクルから約 140 サイクルへ跳ね上がり、arm64 では `YIELD` が無視されがちなため `ISB` とタイマーを組み合わせています。ロックワード自体は 1 ビットの状態しか持たずスケジューラの文脈を見られないため、上限付きスピンの判断は `sync.Mutex` と Go ランタイムに委ねるべきです。

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

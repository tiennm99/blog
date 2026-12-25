---
title: "Newsletter #146"
date: 2026-12-14
tags: ["AI-Assisted", "Go", "Kubernetes", "Performance", "Concurrency", "Security", "Testing"]
categories: ["Newsletter"]
---

*Newsletter #146 をお楽しみください。*

## [Deploy & Scale Containerized Applications](https://master.dev/courses/kubernetes/)

Master.dev で講師の Erik が担当するこの実践的な Kubernetes コースは、実環境でコンテナ化アプリケーションをデプロイ・運用するための基礎的なメンタルモデルを構築するのに役立ちます。カリキュラムはローカル検証、開発チーム向けの安定した宣言的構成の作成、自動スケーリングを備えた本番環境への移行という 3 段階で構成されています。基礎編では、望ましい状態と実際の状態を継続的に調整するリコンシリエーションループを理解し、Docker 上の Kind でローカルクラスタを作成したうえで、pod、deployment、自己修復機能、service、Postgres の永続ストレージ、etcd 内部の Raft 合意アルゴリズムを学びます。

手動のコマンドライン操作から進み、Git に保存した YAML ファイルによる宣言的なインフラ管理へと移行し、ラベル、セレクタ、ヘルスチェック、ConfigMap、Secret、ルーティング標準の Gateway API を組み合わせます。本番運用に向けて、永続データベース用の CloudNativePG Operator、Kustomize による環境別設定の整理、Horizontal Pod Autoscaler による自動スケール、最小権限の RBAC、Argo CD と Sealed Secrets を用いた GitOps ワークフローを深掘りします。最後にクラスタを Amazon EKS へ移行し、EBS CSI 動的ストレージ、AWS ALB ロードバランサ、プラットフォームの可観測性、意図しない課金を防ぐクラウド資源の削除手順まで解説しています。

## [crypto/x509: mitigation for security concerns with a specific Certificate Authority · Issue #82345 · golang/go · GitHub](https://github.com/golang/go/issues/82345)

Go 公式リポジトリの Issue #82345 では、標準パッケージ `crypto/x509` における特定の認証局に関する緊急セキュリティ緩和策が公表されています。Go 開発チームは、一部の中間証明書の運用に深刻なセキュリティ上の懸念があることを確認し、それらへの信頼を遮断する決定を下しました。これにより、検証関数 `Verify` は対象の中間証明書を含む証明書チェーンを自動的に除外し、アプリケーション側の呼び出し元へ返されないようにします。

この事象は CVE-2026-111943 として管理され、Go プロジェクトの緊急セキュリティトラックで対応されており、接続の安全性を保つため最新版へ直ちにアップグレードすることが強く推奨されています。メインブランチへのパッチ適用後、自動化によって Go 1.26 と Go 1.27 の両リリースブランチ向けのバックポート要求が作成されました。`crypto/x509` での信頼取り消しという技術的変更に加え、メンテナはこの独自ブロック機構を導入した理由を明記したドキュメントも追加し、開発者が背景を理解して Go エコシステムのセキュリティ更新を透明に追えるようにしています。

## [runtime/pprof: add a process memory profile type (procmem) · Issue #79179 · golang/go · GitHub](https://github.com/golang/go/issues/79179)

Proposal #79179 は、障害対応やコスト最適化に向けて Go プロセスのメモリ消費全体を把握するため、`runtime/pprof` に新しいメモリプロファイル種別を導入する提案です。既定の `GOGC=100` では、使用中ヒーププロファイル（`inuse_space`）は回収待ちのデッドヒープ、goroutine スタック、ランタイム内部オーバーヘッド、さらには実行ファイル、共有ライブラリ、`mmap` 領域、cgo 割り当てといった Go 以外のメモリを含まないため、実際のメモリ使用量の半分未満しか示さないことがよくあります。従来はエンジニアが OS の RSS 指標、ランタイムメトリクス、ヒーププロファイルを手作業で突合する必要がありました。

新しいプロファイル（当初は `memory` と名付けられ、Go 1.28 に向けて `procmem` への改称が検討中）は、ガベージコレクタのマーク終了時点で一貫したスナップショットを取得し、Go メモリ全体をライブヒープ、スタックトレース付きデッドヒープ、空き領域、goroutine スタック、メタデータに分類します。Linux の `/proc/self/statm` や macOS の `task_info` のように OS が RSS 読み取りに対応している場合は Go 以外のメモリ分岐も追加され、Linux ではファイル共有ページと匿名メモリを分離します。仮想メモリと物理メモリの差異はあるものの、単一ツールで RAM 増加の原因を素早く特定でき、ストップ・ザ・ワールド遅延を抑えつつ環境変数で無効化も可能です。

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

この記事では、Go 1.26 の実験的パッケージ `simd/archsimd` と、Go 1.27 で `GOEXPERIMENT=simd` により有効化できるポータブルな `simd` パッケージを使い、手書きアセンブリなしで SIMD（単一命令複数データ）ハードウェアを活用する方法を解説しています。`float32` のペアを順に足す代わりに、128・256・512 ビット幅のベクタレジスタを並列レーンに分割し、ロード・垂直演算・ストアのサイクルに沿って 1 命令で同時処理します。定数のブロードキャスト、融合積和（`MulAdd`）、マスクを生成する比較、`if/else` に代わる条件ブレンド、レーンの並び替え、ペアごとの水平加算、末尾の端数要素を扱う部分ロードといった定番操作が図解されています。

コンパイラ層では、`simd/archsimd` のメソッドは本体のない組み込み関数として直接 SSA 演算や amd64 の `VADDPS` などの機械語命令に変換され、不正命令エラーを避けるための CPU 機能チェックは利用者の責任となります。一方、`simd` パッケージは midway と呼ばれる書き換えパスで 128・256・512 ビット版と純 Go フォールバック版をまとめて生成し、起動時に最適なものを自動選択します。4096 個の浮動小数点数による内積の例では SIMD 版が通常ループの約 9 倍高速になりましたが、可読性や保守性が下がるため、十分に計測したうえでホットループに限定して使うべきだと注意喚起しています。

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

本記事では、Go におけるスピンロックの本質と、わずか 8 行のアトミックコードで自作したロックに最も重要な待機ポリシーが欠けている理由を分析しています。goroutine が保持中のロックに遭遇した場合、CPU コアを丸ごと消費してナノ秒単位で反応するスピンか、スケジューラに起床を任せてマイクロ秒単位のコンテキストスイッチ費用を払うパークかの二択になります。スピンはロック保持時間が起床コストより短いことに賭ける行為ですが、ロック保持側が別のコアで実際に並列実行されているという隠れた前提条件があります。

筆者は Go の G-M-P スケジューラモデルに基づき、`GOMAXPROCS=1` の場合や全 P が忙しく保持側が同じ P の実行キューにいる場合、スピン自体が相手のロック解放を妨げてしまうことを示します。50 マイクロ秒のクリティカルセクションを用いた実験では、自作スピンロックの待機時間は中央値 161 ミリ秒、最大 1 秒超となり、10 ミリ秒ごとのタイムスライス経過後に `sysmon` の強制プリエンプションを待つため `sync.Mutex` より千倍遅くなりました。さらに amd64 の `PAUSE` 命令は CPU 世代で遅延が大きく変わり、arm64 では別機構が使われます。単一のロックビットではスケジューラやハードウェア状態を把握できないため、上限付きスピン戦略を内蔵する `sync.Mutex` を信頼すべきだと結論づけています。

## [ConcurrentML: Improving on Go's concurrency model](https://nikhilism.com/post/2026/golang-racket-concurrency/)

この記事では、Racket 言語を通じて Go の CSP ベース並行モデルと Concurrent ML（CML）を比較し、Go のチャネルと `select` 文の制約を CML がどう克服しているかを解説しています。Go ではチャネルの送受信が即座に実行され、遅延記述の形式は `select` 内部にしか存在しないため、再利用可能な関数としてカプセル化や合成ができません。CML の核心は、通信操作を実行時点から分離された「イベント」という値へ昇格させる点にあり、変数への代入、関数からの返却、`choice-evt` による選択の合成が可能で、`sync` に渡されたときに初めて実行されます。

筆者は印刷サービスの例を用いて、コミット後の処理を付ける `handle-evt`、待機前の初期化を行う `guard-evt`、キャンセルを担う `nack-guard-evt` などのコンビネータを紹介しています。Go のように `context.Context` を全階層へ引き回すのではなく、CML はキャンセル通知イベントをランタイムに組み込むことで、API を変えずに呼び出し側の放棄をサービスへ自動伝達します。また CML と Racket では、永久にブロックされたスレッドと関連イベントへの有効な参照がなくなった際にガベージコレクタが回収できるため、リーク検出ツールに頼る Go とは異なり goroutine リークを根本から解消できます。

## [Cutting objgit’s RAM usage](https://www.tigrisdata.com/blog/objgit-ram/)

AI エージェントが予測不能な頻度でコードのプッシュやプルを繰り返す中、Git サーバーには大きな負荷がかかり、RAM が最も高価な資源になっています。筆者は Go 製オブジェクトストレージ Git サーバー `objgit` を `golang/go` や Linux カーネルのような大規模リポジトリで検証し、`pprof` を用いてメモリ消費を大幅に削減した過程を共有しています。プッシュ処理を各フェーズに分け、ピーク更新のたびにメモリプロファイルを採取した結果、v1.13.0 のインデックス作成フェーズで一時パックの保存方法が非効率なため 279 MiB のライブメモリが残留し、RAM が無制限に膨張して 128 GiB RAM の開発機すら停止させていたことが判明しました。

`git index-pack` に相当する仕組みを独自実装したところ、検証用リポジトリのプッシュでピーク RSS は 617 MiB から 199 MiB へ、所要時間は 9.5 秒から 1.2 秒へ短縮され、`golang/go` での `objgit` の RAM 使用量は本家 `git` の約 2 倍水準まで近づきました。さらに Linux カーネルの 50 段デルタチェーンを壊していた `>=` と `>` の誤記を修正し、メモリ上のオブジェクトインデックスを 1 件あたり約 390 バイトから SHA-1 ハッシュと 40 バイト記録からなる固定 60 バイトのソート済みテーブルへ圧縮しました。これにより 1,000 万オブジェクトを抱える Linux カーネルのインデックスメモリが約 4 GB から約 600 MB へ削減され、今後のディスクマップやデータベース移行への道が開けました。

## [Go CPU and Memory Requests and Limits in Kubernetes](https://learnkube.com/go-kubernetes-requests-limits)

本記事は、cgroup v2 を用いる Linux コンテナでの実測を通じて、Kubernetes 上の Go サービスに CPU とメモリのリクエストおよびリミットを設定する方法を解説しています。Go 1.27 以降、ランタイムはデフォルトでコンテナの CPU リミットを読み取り、再起動なしで `GOMAXPROCS` を自動算出・定期更新し、インプレースのリソース変更にも追従します（2 コア以上のホストでは下限 2 スレッド）。ただしこの挙動は `go.mod` のバージョン宣言や `GODEBUG` フラグに依存し、`requests.cpu` は考慮しません。実験では、CPU 上限に対して `GOMAXPROCS` が高すぎると 100 ミリ秒周期のクォータを急速に使い切り、継続的なスロットリング、スループット低下、p99 レイテンシ急増を招くことが示されています。

メモリ面では、`GOMEMLIMIT` は Go 管理下のメモリのみを対象とし、実行ファイル、cgo、直接 `mmap`、Linux カーネルのページキャッシュを含まないため、`limits.memory` から自動設定されません。`GOMEMLIMIT` をハードリミットに近づけすぎたり外部メモリを見落としたりすると、ヒープが正常に見えても Linux カーネルが `SIGKILL`（OOMKilled 終了コード 137）でプロセスを即座に終了させます。また数万個の待機 goroutine がヒーププロファイルに表れない数百 MiB のスタックを消費することもあります。筆者は実トラフィック計測に基づく 8 ステップの手順を推奨し、`GOMEMLIMIT` を `limits.memory` より 5%〜10% 低く設定して GC コスト、CPU スロットリング、遅延を検証する重要性を説いています。

## [Dancing backwards with Go: why TDD is weird](https://bitfieldconsulting.com/posts/dancing-backwards)

著者の John Arundel は、ダンサーの Ginger Rogers が後ろ向きに踊る比喩を用い、Go におけるテスト駆動開発（TDD）をユーモラスかつ親しみやすく紹介しています。先に関数を書いてからテストするのではなく、スライスがソート済みかを判定する `IsSorted` 関数がすでにあると仮定し、望ましい振る舞いを一文で表したテストを最初に書きます。次にコンパイルが通る最小限のコードだけを書いてテストが失敗することを確認し、テスト自体が意味なく常に成功するのではなく本当にバグを検出できることを検証します。

記事はレッド・グリーン・リファクタリングの各段階を丁寧にたどり、テストを通す最も単純なコードから始め、類似ケースを `t.Parallel()` と `t.Run` で並列実行するテーブル駆動テストへまとめます。先頭要素が負数の見落としや、空スライスでクラッシュする顧客からの不具合報告に直面しても、必ず失敗するテストを先に加えてからコードを修正し、バグを再現・固定化する原則を徹底します。最後に同僚から手書きループ全体を標準ライブラリの `slices.IsSorted` 呼び出し 1 行へ置き換える提案が出た際も、既存のテスト群と `gotestdox` によってリファクタリングの安全性が一瞬で裏付けられます。

## [Desktop apps in Go, with native UI or a web frontend](https://mygo.run/)

MyGo は、cgo を使わずに Go でクロスプラットフォームのデスクトップアプリを構築できる MIT ライセンスのオープンソースフレームワークです。最大の特徴は、ブラウザを内蔵せず Go だけで記述して Metal・Direct3D・Vulkan 経由で GPU 描画するネイティブ UI と、OS 標準の webview（WKWebView、WebKitGTK、WebView2）上で動作する Web フロントエンドの 2 方式を選択または併用できる点にあります。ブラウザを同梱しないため、macOS 向けの基本アプリは実行ファイル約 7 MB、メモリ消費はネイティブ UI で約 44 MB・webview 利用時で約 62 MB に抑えられ、待機時の CPU 使用率はほぼゼロです。

Web フロントエンドでは Go サービスをバインドするだけで完全な型付き TypeScript クライアントが自動生成され、チャネルやイベントによる非同期ストリーミングにも対応します。ウィンドウ管理、メニュー、トレイアイコン、ダイアログ、通知、ウィンドウなしの UI テスト、インストーラ作成、コード署名、macOS・Windows・Linux 向けの署名付き自動更新までデスクトップ API 群を網羅しています。同じ Go コードベースは iOS や Android にも展開でき、ネイティブ UI は WebAssembly として WebGL 2 経由でブラウザ上でも動作するほか、AI エージェントがアプリを操作・検証できるスキルと `mygo-automation` ツールも標準で備えています。

### Bonus

**画像：**
![RAG vs Agentic RAG](https://substackcdn.com/image/fetch/$s_!kwn1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F406f8bb0-c31d-4fdf-a4b4-ec8242af7c33_2484x3002.png)
![OAuth (authorization) + OIDC (authentication layer)](https://substackcdn.com/image/fetch/$s_!0jRI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2557767f-78ba-4262-af26-7d924110f1c0_2484x3002.png)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!eut4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ba580b5-8ba1-4e11-96a9-66430ec89ed6_2360x2960.png)

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

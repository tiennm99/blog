---
title: "Newsletter #148"
date: 2026-12-16
tags: ["AI-Assisted", "Go", "Event-Driven", "JSON", "Security", "Observability", "AI Agents"]
categories: ["Newsletter"]
---

*Newsletter #148 をお楽しみください。*

## [Go Event-Driven - Learn Event-Driven Architecture in Go](https://threedots.tech/event-driven/)

Watermill ライブラリの作者でもある Three Dots Labs の創設者らが手掛ける実践トレーニング *Go Event-Driven* は、拡張性と自己修復性に優れたバックエンドシステム向けのイベント駆動アーキテクチャを Go 開発者が習得するための講座です。受動的に動画を視聴するのではなく、普段使いのエディタ上で Redis Streams、Kafka、PostgreSQL、外部サービスを組み合わせたチケット集約システムを実際に構築します。付属の CLI ツールは本番環境を再現したテストを実行し、たとえば 20 件の同時予約リクエストを送信してオーバーブッキングの不具合を検出し、数秒でフィードバックを返します。

カリキュラムはテーマ別の小さな演習に分かれており、goroutine とリトライによる非同期処理から始まり、メッセージブローカーの統合、メタデータヘッダーを含むイベント構造の設計、ログ出力や相関 ID 伝播を担うミドルウェアの構築へと進みます。さらに、データベースから Pub/Sub システムへメッセージを転送する Outbox パターン、CQRS による読み書き分離、不正メッセージのエラー処理、データ損失を防ぐグレースフルシャットダウン、コンポーネントテストの作成まで実践できます。AI コーディングアシスタントとの併用にも対応しており、チケットごとの冪等性キー設計など中核となるアーキテクチャ判断を学習者自身が主導できる構成になっています。

## [How //go:embed Works: From Source Files to Binary](https://internals-for-interns.com/posts/how-go-embed-works/)

この記事では、`//go:embed` ディレクティブが Go ソースコード内のコメント行として書かれてから最終的な実行バイナリに組み込まれるまでの仕組みを詳しく解説しています。Go 1.16 で導入されたこの機能により、静的ファイルを文字列、バイトスライス、または `fs.FS` インターフェースを満たす読み取り専用ファイルシステム `embed.FS` として埋め込めるようになり、デプロイ時のパス問題が解消されます。著者は 3 つの独立したプロセスにわたる 6 つのビルド段階を追跡し、`go` コマンドがパッケージを走査して `embed` インポート時に字句解析器で `//go:embed` を検出し、`resolveEmbed` がパターンを実ファイル一覧へ展開してコンパイラ向けの JSON ファイル `embedcfg` を生成する流れを示しています。

続く段階では、構文解析器がディレクティブと変数宣言を抽象構文木の同一ノードに結び付け、コンパイラがルールを検証してファイル内容を読み取り、読み取り専用データとして配置したうえで、リンカが全パッケージと Go ランタイムを結合して `rodata` セクションにデータを収めた単一バイナリを生成します。実行時、`embed.FS` はシステムコールではなくソート済みファイル一覧への二分探索を行い、`Open` は追加割り当てなしでストリーミング読み取りを行う一方、`ReadFile` は呼び出しごとに全内容をヒープへコピーします。著者はバイナリから容易に抽出できるため秘密情報を埋め込まないよう警告し、テストには `testing/fstest` を活用し、開発時に実ディレクトリへ切り替えやすいよう `embed.FS` ではなく `fs.FS` を受け取る設計を勧めています。

## [Go 1.28 Release Notes](https://tip.golang.org/doc/go1.28)

2027 年 2 月のリリースが予定されている Go 1.28 のドラフトリリースノートでは、言語仕様、ビルド速度、実行時パフォーマンス、セキュリティにわたる多数の強化が紹介されています。言語面では、代入文脈から型を推論できる場合に複合リテラルの型名を省略できるようになり、整数から文字列への変換は `byte`、`rune`、型なしルーン定数のみに制限されます。型データの早期エクスポート、ジェネリクスのコンパイル処理削減、オブジェクトファイルの約 20% 小型化などによりビルドは約 20% 高速化され、ビルドキャッシュの自動整理も賢くなりました。信頼できないコードのビルド時に外部ツール実行を抑止する `GORESTRICTEDBUILD` に加え、`go test` 実行時にパッケージ定義の静的解析器を自動実行する `GOEXPERIMENT=vetfiles` と、C コンパイラ不要でビルド済み C ライブラリを呼び出せる `GOEXPERIMENT=cgobindings` の 2 つの実験機能も追加されています。

標準ライブラリとランタイムでは、ハードウェアのベクトル命令を活用する `simd` および `simd/archsimd` パッケージ、多数の goroutine による同時加算時の競合を抑えるシャーディング型 `sync.Counter`、実際のプロセス使用メモリをより正確に捉える `procmem` プロファイルが登場します。`net/http` ではクエリやフォームのサイズ制限とアクセス方法の分離が導入され、`Transport` の接続プールも全面刷新されて HTTP/1 と HTTP/2 で一貫した上限管理が可能になります。さらに、`sum.golang.org` への ML-DSA-44 導入による耐量子暗号の強化、UPKI を用いた TLS 証明書失効の自動検証、Linux 向け子プロセスでの Landlock 対応、32 ビット WebAssembly ポート `wasip1/wasm32` も盛り込まれています。

## [[experiment] support App Router route.go handlers by timneutkens · Pull Request #100130 · vercel/next.js · GitHub](https://github.com/vercel/next.js/pull/100130)

Next.js リポジトリに提出されたこの実験的 Pull Request は、`experimental.goRoutes: true` フラグと Turbopack を有効にすることで、`route.go` ファイルを使って App Router のルートハンドラを Go で直接記述できる仕組みを導入します。開発者は `package main` に `func GET(w http.ResponseWriter, r *http.Request)` や `POST` といった標準関数を定義するだけでよく、システムが HEAD や OPTIONS に対応するディスパッチ層を自動生成し、Go コンパイラがハンドラのシグネチャを検証します。Go ソースの探索、宣言解析、コンパイル、永続キャッシュ、コンパイラのライフサイクル管理は `turbopack-go` 側で実装され、この PR では Next.js のルート規約、生成 HTTP エントリポイント、エンドポイントメタデータ、ランタイム統合を追加しています。

ローカル開発およびセルフホストの `next start` 環境では、ルーティング、リライト、`proxy.ts` は引き続き Node.js 側で動作し、監視下の Go ワーカープロセスへリクエストを転送します。この構成によりストリーミング、HTTP ヘッダー、cookie、パラメータ、リクエストキャンセルに加え、コード編集後やプロセス障害後の自動復旧も維持され、本番環境ではワーカー起動の一時的な失敗も自動リトライされます。デプロイアダプタには `runtime: 'go'` と amd64 や arm64 など対象アーキテクチャ向け実行ファイルのパスが渡されるため、Next.js や Go ツールチェーンを入れずにスタンドアロンサーバーとして実行できます。

## [collection/...: generic collection types · Issue #80590 · golang/go · GitHub](https://github.com/golang/go/issues/80590)

Go のプロポーザルレビューグループに正式承認されたこの包括提案は、ジェネリクスとイテレータを活用したコレクションデータ構造群を `golang.org/x/exp` に追加し、実践的なフィードバックを経て将来的に標準ライブラリへ取り込むロードマップを示しています。これまで Go にはコレクション型が少なく、開発者は `map[T]struct{}` で集合を代用せざるを得ず、平衡木に基づく順序付き構造も存在しませんでした。ワーキンググループは Linux コンテナとの混同を避けるため `collection` プレフィックス配下に、比較可能要素向けの `set.Set[T]`、カスタムハッシュ関数 `hash/maphash.Hasher` を使う `hashed.Map` と `hashed.Set`、範囲クエリ対応の `sorted.Map` と `sorted.Set`、扱いにくかった従来版を置き換える `heap.Heap`、そして挿入順を保持するハッシュマップを提案しています。

設計面では、複数のコレクション型間でメソッド名とシグネチャの一貫性を保つために非公開の再帰的制約インターフェースを用いていますが、早計な固定化を避けるため現時点では公開していません。和集合・積集合・差集合といった基本演算には、安全に新しい集合を返す純粋関数版と、メモリ割り当てを抑えるためその場で変更する `With` 版の 2 種類を用意し、木構造での計算量悪化を防ぐため条件付き削除 `DeleteFunc` も維持しています。また `encoding/json/v2` での JSON シリアライズ仕様も定義されており、マップは組み込みマップと同様に扱われて決定論的順序オプションに従い、集合は JSON 配列として出力され、ヒープには既定のシリアライズ挙動を設けません。

## [The MustCreate Pattern for Go Tests](https://mtlynch.io/notes/go-must-create-pattern/)

この記事では、エラーを返し得るコンストラクタを呼ぶ際の冗長なボイラープレートを削減し、Go のテストコードを読みやすくするシンプルなパターンを紹介しています。`NewUsername(raw string) (Username, error)` で生成した `Username` を受け取る業務ロジックをテストする際、テスト入力が有効だと分かっていても `if err != nil` と `t.Fatalf` を毎回書き連ねる羽目になりがちです。著者は以前、型ごとに `MustCreateUsername` のような個別のヘルパー関数を用意していましたが、似た構造の `MustCreateFoo` や `MustCreateBar` がリポジトリに溢れる問題に直面しました。

そこで Go 1.18 で導入されたジェネリクスを活用し、`testing.TB`、コンストラクタ関数 `create`、生の入力値を受け取る単一の汎用ヘルパー `MustCreate[RawInput, CreatedValue any]` へと集約しています。関数内部では `t.Helper()` を呼んで失敗行を正確に示しつつコンストラクタを実行し、エラーがあれば `t.Fatalf` でテストを即終了させ、成功時は生成された値をそのまま返してテスト対象へ直接渡せるようにしています。Go の型推論により型引数を明示せず `testutil.MustCreate(t, NewUsername, "joe123")` と簡潔に記述でき、`NewRange(start, end)` のような 2 引数コンストラクタ向けにも `MustCreate2` を用意することで、不要な繰り返しを省き期待結果の検証に集中できるテストを実現しています。

## [Sandboxing Subprocesses with Landlock in Go 1.28](https://abdolirad.me/articles/go-1-28-landlock-subprocess-sandboxing/)

この記事では、Go 1.28 で `syscall.SysProcAttr` に Linux のセキュリティ機構 Landlock が直接統合されたことで、子プロセスをより簡潔に隔離できる方法を解説しています。通常、Go アプリケーションが `os/exec` で外部コマンドを実行すると、子プロセスは親プロセスと同じファイルやディレクトリへのアクセス権をすべて継承するため、自動化ツールや開発ツールではセキュリティリスクになります。Landlock は Linux 5.13 で導入されたセキュリティモジュールで、root 権限なしに許可リスト方式で自身のアクセスを制限できます。Go 1.28 以前は、Go ランタイムが複数の OS スレッドを管理する都合上、親プロセスを制限せず子プロセスだけに適用するのは煩雑で、専用のランチャープログラムを挟む必要がありました。

Go 1.28 では、`cmd.SysProcAttr` に新設された `NoNewPrivs`、`UseLandlock`、`LandlockFD`、`LandlockFlags` の各フィールドを設定するだけで、対象プログラムの実行前に Go が子プロセスへルールセットを適用してくれます。著者は `golang.org/x/sys/unix` から `SYS_LANDLOCK_CREATE_RULESET` システムコールを呼び出してディレクトリ作成（`LANDLOCK_ACCESS_FS_MAKE_DIR`）を禁止する完全なサンプルを示し、子プロセスの `mkdir` が権限エラーで拒否される一方で親プロセスは通常通りディレクトリを作成できることを実証しています。Go 1.28 が担うのはルールセットの適用のみで作成自体は開発者側で行う必要があり、ポリシー適用に失敗した場合は子プロセスの起動自体が中止されます。著者はまた、Landlock は Linux カーネルのバージョンに依存し、継承されたファイル記述子までは防げないため、要件によっては他の隔離手法との併用が必要だと注意を促しています。

## [GoLand 2026.3 Is Now Available!](https://blog.jetbrains.com/go/2026/11/05/goland-2026-3-is-now-available/)

GoLand 2026.3 は IDE 内に JetBrains Air を標準搭載し、AI コーディングエージェントを活用した開発ワークフローへと大きく舵を切りました。このレイヤーにより、Claude Agent、Codex、Gemini、GitHub Copilot、OpenCode、無料の Junie Lite といった複数エージェントを ACP プロトコル経由で実行・追跡・検証でき、JetBrains AI のサブスクリプションがなくても手持ちの契約や API キーをそのまま利用できます。プロジェクトの文脈と並べてエージェントの変更差分をレビューし、特定の行にフィードバックを紐付けて返せるほか、組み込みのプロファイラスキルを使えばエージェントに実行プロファイルを収集させ、リソース消費の大きい関数を特定させることも可能です。

今回のリリースでは Git worktree を使った並列開発も大幅に強化され、`.idea` 配下のローカル設定を自動コピーし、`.worktreeinclude` で追加コピー対象を指定できるほか、ワークツリー作成時に依存関係インストール用スクリプトを自動実行できます。SSH 経由のリモート開発はハードウェアセキュリティキー対応の OpenSSH ベースとなり、リモート IDE のダウンロード完了前でも Linux バックエンド上でファイル編集・検索・ターミナル操作を始められる Light モードが加わりました。さらに、主要な UI フリーズの修正、バックグラウンドタスクやエージェント向けのサウンド通知、デザイン情報を直接エージェントへ渡せる Figma Connect 対応、Kubernetes Pod 内のファイル編集やデータベース接続機能、単体ファイルを素早く開けるシンプルな Home ウィンドウも追加されています。

## [Observability your agents can operate.](https://pitot.dev/)

Pitot は、ソフトウェアエンジニアと AI エージェントの双方が直接操作できるよう設計された Apache-2.0 ライセンスのオープンソース可観測性プラットフォームです。システム全体が単一バイナリと 1 つのデータディレクトリに収まり、OpenTelemetry（OTLP）形式のトレース・ログ・メトリクスをすべて受け入れ、ユーザー自身が管理できる Parquet ファイルとして保存します。コンパクトな構成ながら、8 vCPU のサーバー上で 5 分超にわたり実施した実測テストでは毎秒平均 507,311 件のテレメトリ（6 万 1 千件超のスパン、22 万 4 千件のログ、22 万 1 千件のメトリクスポイント）を処理する高いスループットを記録しています。

Pitot 最大の特長は、組み込みエージェントまたは MCP プロトコル経由の外部エージェントと自然に連携できる点にあります。自然言語で一文指示するだけで、サービスごとのリクエスト率、エラー率、p95 レイテンシ、依存関係マップ、最も遅いトレースをまとめた概要ダッシュボードをエージェントが自動構築し、各パネルを検証したうえで保存します。障害発生時には原因を直接尋ねるだけで、エージェントがテレメトリを照会してトレースを突合し、具体的な根拠付きで状況を説明してくれます。クエリやダッシュボード保存の操作はすべて型付きの MCP ツールとして公開されており、Claude Code などのアシスタントから簡単に接続し、ブラウザ上で認証を完了できます。

## [A new Go API for JSON](https://go.dev/blog/jsonv2)

コミュニティと約 6 年間にわたり議論・検証を重ねた末、`encoding/json/v2` と `encoding/json/jsontext` の 2 つのパッケージが安定版となり Go 1.27 で正式リリースされ、初代 `encoding/json` の根本的な課題を解消しました。旧版には Go 1 互換性保証のもとで修正できない欠陥が数多くあり、不正な UTF-8 やセキュリティリスクとなる重複キーの許容、nil スライスやマップの `null` 変換、大文字小文字を区別しない構造体フィールド照合、カスタム変換処理へオプションを伝播できない仕様などが問題視されていました。性能面でも、従来のインターフェースはストリーミング処理ではなくメモリ確保と全量バッファリングを強制し、再帰呼び出し時には計算量が二乗に膨らむ弱点がありました。

新設計では 2 つの層を明確に分離し、`encoding/json/jsontext` がリフレクションやトークンごとの余分な割り当てを行わない純粋なストリーミング構文処理を担い、`encoding/json/v2` が JSON と Go の型の意味的マッピングを担当します。`MarshalWrite` や `UnmarshalRead` に加え、ストリーミング向けインターフェース `MarshalerTo` と `UnmarshalerFrom` により、複数のベンチマークでデコード速度が旧版比最大 10 倍に向上し、呼び出し元から柔軟なオプション指定や任意型の変換上書きも可能になりました。さらに旧版 `v1` も互換オプションを用いた `v2` ベースで再実装されているため、同一アプリケーション内で両バージョンが円滑に共存でき、安全かつ段階的な移行を支援します。

### Bonus

**画像：**
![6 frequently used orchestration frameworks in an AI system](https://substackcdn.com/image/fetch/$s_!3b7A!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fded076f5-1d02-49c3-ac12-adff29fdd143_2484x3002.jpeg)
![Top 6 Cost Optimization Strategies in AI Systems](https://substackcdn.com/image/fetch/$s_!dTMB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe2136557-40c3-4634-bf2d-70eea7872e73_2484x3002.png)
![How a SQL Query Executes Inside a Database](https://substackcdn.com/image/fetch/$s_!VdZe!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F044535fb-39e0-4c57-9a11-5f71eaaf2974_2484x3002.png)

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

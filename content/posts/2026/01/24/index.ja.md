---
title: "Newsletter #77"
date: 2026-01-24
tags: ["AI-Assisted", "Newsletter", "Java", "Go", "Kotlin", "Rust", "Error Handling"]
categories: ["Newsletter"]
---

*Newsletter #77 をお楽しみください。*

## [Stop Forwarding Errors, Start Designing Them](https://fast.github.io/blog/stop-forwarding-errors-start-designing-them/)

著者は、大半の Rust 開発者がエラーを処理するのでなく「転送」していると述べます。エラーを捕捉し、最低限包んですぐ上へ返すと、元のメッセージは残っても文脈はほぼ失われます。よく使う道具にも限界があります。`std::error::Error` は `source()` で原因を一直線にたどる前提ですが、実際には複数の原因が重なることがあります。スタックトレースは高コストで非同期コードでは誤解を招きやすく、発生箇所は分かっても処理がたどった経路は分かりません。`thiserror` は呼び出し側に何ができるかよりエラーの出所で分類します。`anyhow` はコンテキストの追加を任意にするので省かれがちで、Provide/Request API は動的な型に頼るため振る舞いを予想しにくいと述べます。

著者は、機械と人間の二つの読み手を意識してエラーを設計するよう勧めます。機械向けには、Apache OpenDAL に似た平坦な構造でエラー種別を分け、恒久的、一時的、長引いているといった状態を明示します。そうすれば深いエラーチェーンを追わず、再試行するか止めるかを決められます。人間向けにはコンテキストを木構造で追い、`#[track_caller]` でほぼコストをかけずに位置を自動記録し、`exn` のようにモジュール境界で文脈を付けることを型システムで要求します。設計時に問うべきなのは、「午前 3 時にシステムが壊れたら、ログに何を残してほしいか」です。

## [Clock Synchronization Is a Nightmare](https://arpitbhayani.me/blogs/clock-sync-nightmare/)

分散システムの時刻同期が直感より難しいのは、全体で共有する時計が存在しないからです。各コンピューターは 32,768 Hz の水晶振動子で時を刻みますが、製造誤差と温度変化で時計はドリフトします。同時に起動した二台でも一日で数百ミリ秒ずれることがあります。二つの時計のある時点での差（スキュー）は見つけにくい不具合を起こします。分散した make では、コンパイル済みファイルが変更直後のソースより新しく見え、再コンパイルされないことがあります。銀行では出金の時刻が入金より早くなると、残高が負に見えることがあります。

物理時刻の方式には、往復時間の半分から通信遅延を見積もる Cristian のアルゴリズム、各マシンの平均時刻を求めて相対補正値を送る Berkeley のアルゴリズム、原子時計や GPS を起点に階層を作りインターネット越しにミリ秒精度を得る NTP、NIC で時刻を記録してマイクロ秒未満の精度を得る PTP があります。Google Spanner の TrueTime は一点の時刻に代えて、不確かさを含む時間の範囲を返します。論理時計には実時間の代わりに因果関係を捉える Lamport タイムスタンプとベクトル時計があり、CockroachDB などのハイブリッド論理時計は物理時刻と論理時刻を組み合わせます。完全な同期はなく、システムの要件に応じて精度、遅延、複雑さの間で折り合いをつけます。

## [Java - Learning Roadmap](https://nemorize.com/roadmaps/java)

Nemorize の Java 学習ロードマップは、基礎から企業向けアプリケーション開発までを体系的に案内します。Linux の基礎、Git によるバージョン管理、IDE 選びから始まり、クラス、オブジェクト、継承、多態性、カプセル化、抽象化などのオブジェクト指向へ進みます。次に Collections Framework、例外処理、Streams など、言語の中心的な機能を学びます。発展的な内容には並行処理とマルチスレッド、JVM の内部、デザインパターン、依存性注入があります。

最後は実務の技能です。単体、結合、契約テスト、Maven や Gradle などのビルドツール、データベース、企業向けアプリケーションのための Spring Boot、クリーンコード、SOLID、API 設計、システム監視を扱います。各トピックは、記事を読む、問題で練習する、進捗を記録する（要ログイン）という手順です。執筆時点では 44 トピックのうち約 14 にレッスンがあり、残りは順次追加中です。初心者が Java を学ぶ順番を把握する参考になります。

## [The Ultimate Guide to Successfully Adopting Kotlin in a Java-Dominated Environment](https://blog.jetbrains.com/kotlin/2025/12/the-ultimate-guide-to-successfully-adopting-kotlin-in-a-java-dominated-environment/)

JetBrains のガイドでは、Java が中心の会社に Kotlin を導入するには、人、タイミング、リスク、信頼を考える必要があると説明します。スイッチ一つで切り替えたり、全体を書き換えたりする話ではありません。道筋は五段階です。最初は本番に影響しないよう、Kotest や MockK を使ってテストで Kotlin に触れ、「この言語で作業するのは快適か」を確かめます。次に、新サービスや既存システムの一部に Kotlin モジュールを作り、実案件で評価します。「Kotlin の構文で Java を書く」罠を避け、静的なユーティリティークラスの代わりに拡張関数、Optional の代わりに null 許容型、冗長なコードの代わりにデータクラスを使います。

第三段階では、短いデモ、スターターリポジトリ、ペアプログラミングで社内の支持を得ます。第四段階では、保守するコードの削減、null 安全性による不具合の減少、Java との互換性により全面書き換えが不要なこと、予測可能な研修費用といった事業面の利点を管理層に伝えます。組織全体に広げる際は、システムの寿命に合わせます。終了間近のアプリはそのままにし、新プロジェクトは Kotlin を標準とし、稼働中のシステムは IDE の変換機能、JSpecify の null 安全アノテーション、AI 支援のリファクタリングを使って段階的に移行します。

## [Rust vs Go](https://bitfieldconsulting.com/posts/rust-vs-go)

この記事は性能、単純さ、安全性、機能、スケーラビリティ、並行処理などで Rust と Go を比べ、「重大な仕事には Rust、費用を抑えるなら Go」とまとめます。どちらもコンパイル言語で、小さく高速な実行ファイルを作り、gofmt や rustfmt などの優れたツールがあります。違いは設計思想です。Go は小さく学びやすく、コンパイルが速く、ガベージコレクターを備え、開発速度と安定性を重視します。goroutine とチャネルで並行処理も扱いやすくなります。Rust は正しさ、性能、低水準の制御を重視します。借用チェッカーでコンパイル時にメモリの誤りを防ぎ、ガベージコレクターを必要としませんが、学習には手間がかかります。

エラー処理は、Go が `if err != nil` で明示的に確認し、Rust が `Option` と `Result` に演算子 `?` を組み合わせます。Go は習得や試作が速く費用を抑えたい Web サービス、マイクロサービス、インフラツール、業務自動化に向きます。Rust は信頼性、性能、資源効率が不可欠な自動車、航空、医療機器、産業自動化などで強みを発揮します。両方は競合するより補い合う道具であり、「どちらを学ぶべきか」への答えは「両方」だと著者は考えています。

## [The most popular Go dependency is…](https://blog.thibaut-rousseau.com/blog/the-most-popular-go-dependency-is/)

著者は Go で最も多く依存されているライブラリを知るため、Go の集中型プロキシ基盤を利用しました。リポジトリを一つずつ複製する代わりに、2019 年のプロキシ登場以来公開されたすべてのモジュール版を列挙する index.golang.org の索引を取得しました。各モジュールの go.mod を proxy.golang.org から取得し、依存関係を抽出してグラフデータベース Neo4j に読み込みました。約 4,000 万のノードと 4 億の関係からなるグラフになり、データセット内でバージョンを表すノード一つにつき、直接の依存関係が平均約 10 件ありました。

首位は 259,237 モジュールが依存する testify でした。google/uuid（104,877）、golang.org/x/crypto（100,633）、grpc（97,228）、cobra（93,062）、pkg/errors（92,491）、golang.org/x/net、protobuf、logrus、viper が続きます。テスト用ライブラリやユーティリティーが上位に多く、標準ライブラリを補う golang.org/x/ のパッケージも多く使われています。開発が長く止まっている pkg/errors でも、2025 年に v0.9.1 だけで 16,001 モジュールから間接的に依存されていました。記事では直接・推移的な依存関係を Neo4j の Cypher で検索する例も示し、グラフデータベースがこの分析に向くことを示しています。データのダンプを BitTorrent で公開し、今後は GitHub のスター数なども追加する予定です。

## [go.sum Is Not a Lockfile](https://words.filippo.io/gosum/)

Filippo Valsorda は、go.sum が Node の package-lock.json や Rust の Cargo.lock と同じロックファイルだという誤解を正します。実際は Go Checksum Database のローカルキャッシュで、モジュールのバージョンと暗号学的ハッシュの対応表です。記載されたバージョンは使われないこともあり、選択には一切関与しません。モジュールの初期設計で既定で有効でなかったのも、ビルド結果に影響しないためです。役割はセキュリティです。Checksum Database は、各バージョンについてエコシステム全体に同じ内容が届くことを保証し、go.sum はその検証をローカルで自己完結できるようにします。

見るべきなのは、マニフェストとロックファイルを兼ねる go.mod です。Go 1.17（2021 年 8 月）から、メインモジュールのビルドとテストに必要な推移的依存関係を、正確なバージョンとともに人が読める一つのファイルに記録します。最小バージョン選択（MVS）と組み合わせて、ダイヤモンド形の依存関係の競合、依存先に未実装の機能の使用、新たな依存を加えた際に侵害されているかもしれない最新版を自動取得することを避けます。解決処理は気づかないほど速く終わります。依存グラフを調べるなら golang.org/x/mod/modfile や `go mod edit -json` で go.mod を読み、go.sum は解析しないよう述べています。

## [Forgejo Actions Notification Development](https://chris-besch.com/articles/forgejo_actions_notification/)

Christopher Besch は、GitHub や GitLab に似たセルフホスト可能なソース管理基盤 Forgejo への貢献を振り返ります。CI が失敗するとメールや Webhook を送る機能が必要でしたが、なかったため自分で作りました。Go プロジェクトは go.mod を使うモジュールとパッケージで構成され、npm のような中央パッケージリポジトリはないと説明します。続いて Forgejo のレイヤー構造を扱います。`/routers` は API と Web UI、`/services` は業務ロジック、`/models` はデータベースアクセス、`/modules` は独立した部品で、下位層は上位層をインポートできません。循環依存を防ぐため、`forgejo.org/services/notify` では発行・購読モデルを使い、あるパッケージがトピックへ発行し、別のパッケージが購読します。

レビューしやすいよう変更を四つのプルリクエストに分けました。PR #7510 でアーキテクチャに沿って `/models/actions` から `/services/actions` にコードを移し、PR #7491 で発行・購読システムに `ActionRunNowDone` トピックを追加します。PR #7509 でメールサービスを購読させ、ワークフローの失敗と復旧を通知し、PR #7508 で Webhook を送ります。並行する変更と名前がぶつかり、構造体を改名した話もあります。最後に、デバッグ情報付きで Forgejo をビルドし、Forgejo Runner と Docker 上の MailDev、Webhook 受信用の Node.js スクリプトを動かす開発環境を示します。単体・結合テストの実行と Delve によるデバッグも説明し、十分なテストがメンテナーの信頼につながると述べています。

### おまけ

**画像**

![Message Brokers 101](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3ec94ed4-46b2-40bd-8d28-a25fdde639c8_2250x2624.png)
![Cloud Load Balancer Cheat Sheet](https://substackcdn.com/image/fetch/$s_!hXRV!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe99863c7-7ab7-4f61-9961-af7e4c6ee64f.png)
![How CQRS Works?](https://substackcdn.com/image/fetch/$s_!XvtW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1ded3402-4eb5-4818-861f-7661f1cefe82.tif)
![How does Docker Work?](https://substackcdn.com/image/fetch/$s_!SUjA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd91a5538-a69e-468c-bf83-058bb78753ca_2360x2770.png)
![Containerization Explained: From Build to Runtime](https://substackcdn.com/image/fetch/$s_!4qBZ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff0945414-9cea-4e64-8dd4-3abcc404f73e_2360x2960.png)
![Must-Know Message Broker Patterns](https://substackcdn.com/image/fetch/$s_!n8BK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa51a75cc-09a9-4fed-af8a-c32a64f8ab60_2250x2624.png)

---

*この記事は 2026 年 9 月 27 日に Opus 5.5 を使用した Claude Code で書き直し、2026 年 11 月 9 日に GPT 6.1 Sol を使用した Codex でレビュー・編集し、2026 年 11 月 16 日に Sonnet 5.5 を使用した Claude Code で再確認しました。*

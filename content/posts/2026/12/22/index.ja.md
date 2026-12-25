---
title: "Newsletter #154"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "eBPF", "Performance", "TinyGo", "Next.js"]
categories: ["Newsletter"]
---

*Newsletter #154 をお楽しみください。*

## [Introducing Laravel Go](https://laravel.com/blog/introducing-laravel-for-go)

Taylor Otwell 氏が Laravel Go の最初のベータ版を公開しました。ルーティング、ミドルウェア、セッション、認証、データモデル、キュー、メール、永続ワークフロー、テスト機能を備えた Go 向けのフルスタック Web フレームワークです。Laravel PHP や Laravel Rust の構文をコピーするのではなく、Go らしいスタイルで Laravel の思想を再現しています。新規プロジェクトには、AI エージェントが規約に沿ってコードを記述・テストするためのスキルセットが同梱されます。Laravel Rust と比べると、わずかなピーク性能と引き換えに高速なコンパイル、少ないディスク消費、すっきりした構文を実現しています。

Laravel Go はサードパーティ製フレームワークを介さず標準の `net/http` と goroutine 上で直接動作するため、既存の Go ハンドラをそのまま組み込めます。状態やトランザクションは `context.Context` で明示的に渡し、共有サービスは `services/services.go` に宣言します。Go 構造体による型安全な入力検証、`With` による明示的な事前読み込みで N+1 を防ぐモデルクエリ、PostgreSQL・MySQL・MariaDB・SQLite 向けにバイナリへ直接コンパイルされるスキーママイグレーションをサポートします。コンテキストキャンセルとパニック捕捉を備えた並行実行パッケージ `task` に加え、データベース・Redis・SQS 向けキュー、既存ワーカー上で動く数日単位のワークフロー、Go 製 Reverb WebSocket サーバーによるイベント配信、React・Vue・Svelte 向け Inertia、自動 OpenTelemetry トレース、`tests.New(t)` によるテストも揃っています。

## [What's coming in Go](https://go.antonz.org/)

`go.antonz.org` は Anton Zhiyanov 氏が保守する非公式トラッカーで、次期リリースに向けた Go の言語および標準ライブラリのプロポーザルを素早く把握できます。各プロポーザルは、次期リリースにマージ済みでほぼ確実に含まれるもの、承認済みだが未実装のもの、近く承認される見込みが高いものの 3 つに明確に分類されています。Go 1.28 サイクルでは、実装済みが 32 件、承認済みで今後 1〜2 リリースでの導入が見込まれるものが 32 件記録されています。

Go 1.28 向けにマージ済みの 32 件は、言語構文や静的解析からセキュリティ、パフォーマンス、標準ライブラリまで幅広く網羅しています。言語面では、文脈から型が明らかな場合に複合リテラルの型名を省略できる変更や、整数から文字列への変換を `byte` と `rune` に限定する厳格化が目玉です。性能・システム面では `simd` と `simd/archsimd` が実験フラグから卒業し、並行カウント用のシャーディング対応 `Counter`、プロセスメモリプロファイル、Linux の Landlock サンドボックスが追加されます。さらに UPKI キャッシュを用いた TLS 証明書失効チェック、`flag` や `regexp` の新イテレータ、`maps.Grow`、`url.MustParse`、`MethodQuery` 定数、`bufio.Scanner` と `sql.Rows` の `Err` 呼び出し漏れ検出、`vetfiles` と `cgobindings` の実験フラグも含まれています。

## [Go 1.28](https://go.antonz.org/go1.28/)

`go.antonz.org` の Go 1.28 詳細ページでは、マージ済みの 32 件のプロポーザルが具体的なコード例付きでまとめられています。言語面では、代入先の型（ポインタを含む）が明確な文脈で複合リテラル `{...}` の型名を省略できるようになり、`string(65)` のような `byte`・`rune` 以外の整数から文字列への変換はコンパイルエラーになります。性能面では、ポータブルな `simd` とアーキテクチャ固有の `simd/archsimd`（AMD64 AVX〜AVX-512、ARM64 NEON、WebAssembly 対応）が正式に実験フラグから卒業します。プロセッサ単位でシャード分割する `sync.Counter` は並行カウントの競合を抑え、`maps.Grow` と `maps.Copy` は事前確保により拡張コストを約 50% 削減し、`math.FMA32` はハードウェア命令で単精度積和演算を実行します。

セキュリティ・ネットワーク・運用面では、`crypto/tls` がローカルの UPKI キャッシュを使ってサーバー証明書の失効をデフォルトでオフライン検証します（`GODEBUG=tlsupki` と `Config.UPKIRevocation` で制御）。`net/http` はリクエストボディの意図しない読み取りを防ぐ `r.QueryValue` とマルチパートフォーム解析の上限、`Server.HandleRequest`、RFC 10008 の `MethodQuery` 定数を追加し、`Transport.CancelRequest` を何もしない関数に変更します。Linux では `syscall.SysProcAttr` に子プロセスを隔離する `UseLandlock` と `NoNewPrivs` が加わります。ツール面では、Go と非 Go のメモリを RSS と対比する `runtime/pprof` の `procmem` プロファイル、`bufio.Scanner` と `sql.Rows` の `Err()` 漏れを検出する `go vet`、`gofmt` のスマートクォート変換廃止に加え、`url.MustParse`、`flag`・`regexp`・`types.Scope` イテレータ、`synctest.Subtest`、`go/analysis`、`go/types/exportdata`、`vetfiles`・`cgobindings` 実験が追加されています。

## [proposal: all: remove 32-bit linux/arm from first class port list · Issue #83550 · golang/go · GitHub](https://github.com/golang/go/issues/83550)

Go の公式リポジトリで、チームメンバーの `matloob` 氏が 32 ビット `linux/arm` をファーストクラスポート一覧から外すプロポーザル #83550 を起票しました。主な理由は、32 ビット `linux/arm` の実際の利用率が他のファーストクラスポートより大幅に低く、Go チームとしても同等のテスト基盤を用意できていないためです。現在 32 ビット `linux/arm` 向けのビルダーは 1 台しか稼働しておらず、テストも 1 件ずつ逐次実行するしかありません。格下げによって形式的なファーストクラスの約束を保つのではなく、実際のサポート水準を正確に反映する狙いです。

議論の中で `dmitshur` 氏は、2023 年半ばに Issue #61481 で同様のプロポーザルを検討した末に撤回した経緯を振り返りましたが、それ以降ビルダーの維持コストは上昇した一方、本番環境で 32 ビット `linux/arm` バイナリを動かす需要は増えず 64 ビットへ大きく移行していると指摘しています。`telemetry.go.dev` で公開されている `GOOS=linux GOARCH=arm` のビルド頻度データもセカンダリ扱いへの移行を後押ししています。2023 年に実利用の例を挙げていたコミュニティメンバーの `apparentlymart` 氏も、現在保守しているフォークではダウンロード数の少なさから `linux_arm` サポートを終了しており、目立った否定的反応はなかったと報告しています。

## [Native Languages in Next.js](https://nextjs.org/blog/native-languages-in-nextjs)

この 10 年間、Next.js は Node.js 上の TypeScript/JavaScript という単一言語・単一ランタイムの哲学を守ってきました。Next.js 16.5 では大きな転換点としてネイティブコンパイル言語の実験的サポートを開始し、まずは App Router の新規約 `route.go` と `proxy.go` で Go に対応するとともに、`next start` サーバーを Go で書き直す第 1 フェーズを進めています。背景には AI エージェントによる開発が言語切り替えの壁を取り払ったことがあり、Vercel 上でエージェント主導のデプロイは 2026 年初の 3% から 11 月には 60% へ急増しました。これにより、別サービスへ切り出さずとも CPU 負荷の高いルートや大量の webhook 処理を同じ Next.js アプリ内で Go により記述できます。

最初に Go が選ばれた理由は、`next dev` に適した高速なインクリメンタルビルド、標準の `net/http`、軽量な静的バイナリ、低いメモリ消費です。Go 1.24 以上と Turbopack で `experimental.goRoutes` を有効にすると、`route.go` は全 HTTP メソッド、動的ルート、ストリーミング、標準 Go パッケージに対応します。`next build` 時に全 Go ルートが単一の実行ファイルへまとめられるため、本番環境に Go は不要です。200 リクエストの計測では累積 CPU 時間が `route.ts` の 23.412 秒から `route.go` の 4.546 秒へと 81% 削減されました。`nextjs.org/go/proxy` を使う `proxy.go` に加え、Go 製の `next start --experimental-new-server` は Node.js を介さず `route.go` を直接呼び出し、スループットを 5,956 から 25,818 req/s へと 4.3 倍に向上させ、p99 レイテンシを 59%、リクエスト当たり CPU を 37% 削減しており、将来の Rust 対応へ道を開いています。

## [Introduction to eBPF with Go](https://dayio.dev/posts/introduction-to-ebpf-with-go/)

この記事はまず、Linux のユーザー空間とカーネル空間の境界について解説しています。これはセキュリティの根幹である一方、従来の `tcpdump` のようにネットワークやシステムコールを監視するたびにデータをコピーする必要があり、大きなオーバーヘッドを生みます。カーネルモジュールを直接書く手法は、小さなバグ 1 つで OS 全体がクラッシュする危険を伴います。2014 年に登場した eBPF は、実行前の検証器によって安全性を保ちつつ Linux カーネルをプログラム可能にし、ファイルオープン、ディスク読み取り、ネットワーク接続などほぼあらゆるシステムイベントに処理をアタッチできます。これにより Cilium は `iptables` を大きく超える Kubernetes コンテナのルーティングを実現し、Falco はリアルタイムの異常検知を、Grafana Beyla は大規模なオブザーバビリティを支えています。

ハンズオンでは C と Go を組み合わせた eBPF アプリの構築手順を紹介しています。最小限の C 製 eBPF プログラムは `libbpf` を使い、`bpf_printk` を呼ぶために GPL ライセンスを宣言し、ユーザー空間との橋渡しとなるグローバル変数 `my_pid` を定義して `SEC("tp/syscalls/sys_enter_write")` で `write()` トレースポイントにアタッチします。関数内では `bpf_get_current_pid_tgid()` を 32 ビット右シフトしてプロセス ID を取り出し、対象 PID のみ `/sys/kernel/debug/tracing/trace_pipe` に記録します。Go 側では `go:generate` から `cilium/ebpf` の `bpf2go` 経由で `clang` を呼び出し、C コードを eBPF バイトコードへコンパイルしてリトルエンディアン・ビッグエンディアン双方の埋め込み Go ファイルを生成します。その後 Go プロセスが memlock 制限の解除、仕様の読み込み、`my_pid` 設定、トレースポイント接続、終了シグナル待機を行います。

## [Set GOMAXPROCS for small Go programs on big hosts](https://peng.fyi/post/gomaxprocs-for-small-go-programs/)

大規模なマルチテナントホストでは、サイドカーや認証情報リフレッシャーのような小さな Go プログラムを数百個単位で動かすことがよくあります。各プロセスの仕事量はわずかでも、Go はデフォルトで `GOMAXPROCS` を認識可能な全コア数（64 コア環境なら 64）に設定するため、各プロセスが 64 プロセッサ分の `P` 構造体、`mcache`、`sync.Pool`、OS スレッド `M`、GC ワーカーを確保してしまいます。64 コアホストでの計測では、小さなポーリングプログラム 100 個を `GOMAXPROCS=64` で動かすと無名メモリ 684 MiB、スレッド 2,240 本、CPU 0.98 コアを消費しましたが、`GOMAXPROCS=2` に下げると 503 MiB、476 スレッド、0.54 コアへ大幅に減少しました。64 のまま高密度で動かすと、Go スケジューラが空きスレッドを次々起こすため、単体実行時より 1 個当たりのコストがさらに膨らみます。

Go 1.25 以降はランタイムが cgroup の CPU クォータ（最小 2）と CPU アフィニティマスクを自動読み取りしますが、ハード上限がなく `cpu.weight` のみの cgroup や、`go.mod` が `go 1.24` 以下のモジュールには効きません。対策は `GOMAXPROCS=2` を設定するか、環境変数が未設定のときに `main()` で `runtime.GOMAXPROCS(min(2, runtime.GOMAXPROCS(0)))` を呼ぶことです。CPU 負荷の高い goroutine が他タスクや GC を止めないよう 1 ではなく 2 が推奨されています。Rust との比較では、`tokio` のシングルスレッド `current_thread` ランタイムを使った 100 個のコピーはメモリ 16 MiB、100 スレッド、CPU 121 ms/秒（`GOMAXPROCS=2` の Go の 4 分の 1）に収まりましたが、`tokio` のマルチスレッド既定もコアごとにスレッドを作る点には注意が必要です。

## [What's Coming in Go 1.28: Early Look at the Draft Release Notes](https://www.gopherguides.com/articles/golang-1-28-whats-coming)

2026 年 11 月末時点の Go 1.28 リリースノート草案（2027 年 2 月公開予定）をもとに、Gopher Guides の Cory LaNou 氏が開発者の備えるべき実用的な 4 つの変更点を取り上げています。1 つ目は型推論される複合リテラルで、代入文脈に具体的な型やそのポインタがある場合に型名を省略でき、`var ptr *Point = {1, 2}` が `&Point{1, 2}` と同じになります。型がすぐ近くにある場合は便利ですが、省略して読みにくくなるなら明記すべきとしています。2 つ目は `string(int)` 変換の厳格化で、`string(97)` が `"97"` ではなく `"a"` になる古典的な落とし穴はこれまで `go vet` の警告止まりでしたが、`go 1.28` からはコンパイルエラーとなり、`byte`、`rune`、型なし rune 定数のみ許可されます。

3 つ目は `runtime/pprof` の新しい `memory` プロセスプロファイル（および `/debug/pprof/memory`）で、Linux と macOS で Go のヒープ・スタック・メタデータと OS の RSS を組み合わせ、非 Go メモリを推定して共有ページと無名メモリを分離します。Go 1.27 の goroutine リークプロファイルと併せ、Kubernetes の OOM 診断が格段に明確になります。4 つ目は `go vet` に追加された `scannererr` と `sqlrowserr` で、`bufio.Scanner` と `sql.Rows` のループ後に `.Err()` を呼び忘れるサイレントなデータ欠損を防ぎます。`go test` では既定で有効でないため、CI で明示的に `go vet ./...` を実行する必要があります。記事末尾では `url.MustParse`、`Flag.IsSet` 付きの `flag.All` イテレータ、`GOAMD64=local`、`GOFIPS140=certified` も簡単に紹介されています。

## [TinyGo 0.45 - Reflect On This](https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/)

560 件以上のコミットを含む TinyGo 0.45 がリリースされました（Go 1.26 以上が必要）。コンパイル速度、実行性能、Go ライブラリ互換性が大きく向上しています。コンパイラは共通の型・定数・属性を再利用し、独立パッケージの型チェックを高速化したことで大規模プロジェクトのビルド時間を短縮しました。生成コードも、変数をスタックに残す賢いエスケープ解析、読み取り専用 `[]byte` の文字列変換時のコピー回避、型 ID によるインターフェース呼び出し、スライスゼロ化ループの単一 `memset` 化によって高速化されています。ランタイムでもヒープの早期拡張、二分最小ヒープによるタイマー、バイト単位の GC ブロック処理を導入しました。中でも最大の注目点は `reflect` パッケージの拡充で、`SliceOf`、`MapOf`、`ArrayOf`、`ChanOf`、`StructOf`、`FuncOf`、`Value.Call`、`CallSlice`、`MakeFunc`、チャネル操作、`Seq`・`Seq2` イテレータが追加され、多くの既存 Go パッケージが TinyGo でそのまま動くようになります。

ハードウェア面では、HMI 向けの 360 MHz RISC-V チップ ESP32-P4 に新対応し、3 種のボードで USB シリアル、PSRAM、GDMA、I2C、SPI、FPU、`cores` スケジューラを利用できます。ESP32-C3、C6、S3 では `machine/watchdog`、`CPUReset`、静電容量タッチ `machine/touch`、`espradio` による WiFi が追加されました。RP2040 と RP2350 ではタイマーデッドロックの修正と実行中 goroutine スタックのスキャンにより `cores` スケジューラが安定し、デフォルト化への準備が整っています。初代 ESP32（デュアルコア対応）、Arduino AVR、Arduino Nano R4 の改善に加え、`-print-bounds`、`wasmprof`、`-libc=glibc` といったツールや `i2c-scan`・`repl` のサンプルも加わりました。

## [Open sourcing PG Proxy: How we proxy 4 trillion queries a month](https://www.datadoghq.com/blog/open-source-pg-proxy/)

Datadog が Go 製の PostgreSQL プロキシ「PG Proxy」をオープンソース化しました。数千台の PostgreSQL ホストの前段で月間 4 兆メッセージ、1 日 2 億回超の認証、60 万超の同時クライアント接続をさばいてきた実績があります。以前の Datadog ではデータベースアクセス層が PgBouncer、HAProxy、Envoy に分散しており、設定・監視や Kubernetes への移行に複雑な調整が必要でした。PG Proxy はコネクションプーリング、トラフィックルーティング、認証・設定・テレメトリ連携を単一層へ統合します。シングルスレッドの PgBouncer と異なり、各インスタンスがマルチコアを活用して 1 コア当たり毎秒 1,000 メッセージ超を処理でき、プロトコルレベルの名前付きプリペアドステートメントを伴うトランザクションプーリングにも対応します。

運用面では、`pg_proxy.dynamic_routing=true` による動的ルーティングが対象の読み取り専用トランザクションを重み付けされたレプリカへ自動振り分けし、書き込みやロックを伴うクエリはプライマリへ送るとともに、レプリカ遅延時にはプライマリへ自動フォールバックします。アプリ側のデータベース名と実際の接続先を分離しているため、アプリ設定を変更せずにプラットフォームチーム側で集中してトラフィック調整やクラスタ移行を行えます。さらにサービス ID 基盤向けの拡張フック（Datadog では静的パスワードの代わりに JWT を利用）や、OpenTelemetry・Datadog と連携してデータベース待機時間を切り分けるトレース機能も備えています。PgBouncer の代替としてすぐ使えるアプリ版と、カスタマイズ用の Go ライブラリの両方が提供されています。

### Bonus

**画像：**
![Classic RAG, GraphRAG & Agentic RAG](https://substackcdn.com/image/fetch/$s_!zwWQ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8790e606-3b83-43d9-85e6-b3fb3d056fcc_1695x2048.png)
![Monolithic vs. Microservices Architecture](https://substackcdn.com/image/fetch/$s_!2l1t!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4c9fb06f-63c1-4e0f-94b0-684075d60516_2360x2960.png)
![What Is Agentic AI?](https://substackcdn.com/image/fetch/$s_!SDhT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F30da511f-23a4-4cde-bf73-7fb6edf5689a_1695x2048.png)

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

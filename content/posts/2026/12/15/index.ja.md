---
title: "Newsletter #147"
date: 2026-12-15
tags: ["AI-Assisted", "Golang", "Security", "Networking", "Concurrency", "Performance", "TinyGo"]
categories: ["Newsletter"]
---

*Newsletter #147 をお楽しみください。*

## [Our Response To The eMudhra Key Disclosure Incident](https://go.dev/blog/emudhra-incident)

2026 年 10 月 19 日、Go セキュリティチームは認証局 eMudhra に関連する鍵漏えいインシデントからユーザーを守るため、初となる URGENT トラックの緊急セキュリティリリースを実施しました。その 2 日前、Mozilla が eMudhra の中間証明書 8 枚を Firefox の OneCRL ブロックリストに追加したことをきっかけに、研究者たちはそれらの秘密鍵が数マイクロ秒で復元できるほど脆弱であることを突き止めました。eMudhra のルート証明書は広く信頼されているため、攻撃者は任意のドメイン向けに有効な TLS 証明書を署名し、中間者攻撃を仕掛けることが可能でした。Linux には Windows や macOS のような統一的な失効確認の仕組みがないため、Go は標準ライブラリ側で直接ブロックする判断を下しました。

11 時 45 分の通報から 7 時間半足らずで、チームはパッチを仕上げ、漏えい鍵で署名された証明書によるテストを済ませ、翌朝に脆弱な鍵が広く公開される前の 19 時 13 分に Go 1.27.3 と Go 1.26.10 を公開しました。初の緊急リリース運用を通じて、現在 4 時間以上かかっているリリース工程の短縮や、コミュニティが備えられるよう早めの事前告知を行う必要性も明らかになりました。中長期的には、UPKI プロジェクトの調査を通じて Linux における失効確認機能の整備を優先しつつ、開発者にはアップグレードと `govulncheck` によるバイナリ確認を推奨しています。

## [crypto/tls: support UPKI revocation checking · Issue #82402 · golang/go · GitHub](https://github.com/golang/go/issues/82402)

このプロポーザルは、C2SP `upki-revocation` 仕様に準拠したローカルキャッシュを用いて、`crypto/tls` にデフォルト有効・オフライン動作のサーバー証明書失効確認機能を追加するものです。Linux などネイティブ検証器と統合されていない環境では、Go が自前で証明書チェーンを検証するものの汎用的な失効確認はなく、Windows のネイティブ検証器でも CRL や OCSP を自動要求していません。Mozilla の CRLite を基盤とする UPKI は圧縮した失効データをローカルに保持し、OCSP のプライバシーリスクや遅延を避けつつ、アプリとは独立にデータ更新できます。Go は UPKI の Rust コードを直接リンクせず、Ubuntu 26.10 や NixOS のシステムサービスなどが生成した `index.bin` とフィルタのみを読み込みます。

API 面では、`tls.Config` に `UPKIRevocationConfig` 構造体を追加し、リーフ証明書が失効済みと判定された際の `ErrUPKIRevoked` エラーを用意します。Go 1.28 以降、TLS クライアントはデフォルトでユーザーディレクトリ、システムディレクトリの順にキャッシュを探索し、確認のたびにインデックスを開き直すことで再起動なしに更新を反映します。データ不足、SCT タイムスタンプ欠落、またはフィルタの対象外であってもデフォルトはフェイルオープンで接続を継続しますが、`MissingData`、`MissingSCTs`、`NotCovered` で厳格化できます。検証はホスト名確認の後、`VerifyPeerCertificate` の前に実行され、実装はすでに Go 1.28 向けに完了しています。

## [GO-2026-6860 - Go Packages](https://pkg.go.dev/vuln/GO-2026-6860)

脆弱性レポート GO-2026-6860（CVE-2026-78661）は、拡張標準の HTML パーサーパッケージ `golang.org/x/net/html` における深刻なパフォーマンス上の不具合と過剰なリソース消費のリスクを報告しています。根本原因は、内部関数 `addText` と `fosterParent` で隣接するテキストノードを結合する処理にあります。既存のテキストノードへ入力を追記する際、従来のコードは `n.Data += text` による直接的な文字列連結を行っていたため、トークンごとに新しいメモリ領域を再確保して蓄積済み文字列全体をコピーしていました。

無視される終了タグで区切られた短いテキストを大量に含む細工された HTML 文書（たとえば `a</x>` の繰り返し）を与えると、この連続した文字列連結によりメモリ確保とバイトコピーの計算量が二乗の O(n^2) に膨れ上がります。攻撃者は信頼できない HTML を解析するサービスを遅延させたり、メモリ枯渇を引き起こしたりできます。影響を受けるのは `v0.62.0` 未満のすべての `golang.org/x/net/html` であり、`Parse`、`ParseFragment`、`ParseWithOptions`、`ParseFragmentWithOptions` といった公開関数が該当します。修正では、解析中はノードごとのバイトスライスに結合テキストを蓄積し、解析終了時に 1 度だけ文字列へ変換することで、繰り返しのコピーコストを完全に解消しました。

## [proposal: net: Disable MPTCP by default · Issue #82717 · golang/go · GitHub](https://github.com/golang/go/issues/82717)

Go リポジトリ上のこの議論は、Anthropic が Linux カーネルの脆弱性 CVE-2026-98432 に関する研究を公表したことを受け、`net` パッケージのリスナーでマルチパス TCP（MPTCP）をデフォルト無効にすべきかをめぐる提案を扱っています。研究では、IPv4 TCP 処理の解放後使用（use-after-free）を悪用し、Go 1.24 以降デフォルト有効となっている MPTCP リスナーを持つサーバーでリモートコード実行が可能であることが示されました。ただし Go チームは、根本原因は MPTCP 固有ではなく IPv4 ヘッダーオプションを含む TCP SYN パケット処理にあるため、根本対策は Linux カーネルのパッチ適用であり、一時的な緩和には `GODEBUG=multipathtcp=0` を設定できると説明しています。

この件をきっかけに、他の多くの言語や nginx などのサーバーがデフォルト無効としている中、Go が MPTCP を自動有効化すること自体の妥当性へと議論が広がりました。無効化に反対する立場からは、OS カーネルのバグで標準ライブラリを後退させるべきではなく、MPTCP はシームレスな回線切り替えや帯域集約をもたらし、クライアントが通常の TCP しか使わない場合もコストはほぼゼロだという意見が出ています。一方では、プロトコルの攻撃面を広げることは常に新たなセキュリティリスクを伴うため、新しいプロトコルほど良いという前提ではなく、実用上の利点に関する説得力ある根拠が必要だという指摘もあります。

## [Go concurrency distilled](https://antonz.org/go-concurrency-distilled/)

Anton Zhiyanov 氏による簡潔なインタラクティブ電子書籍は、編集してその場で実行できるコード例とともに Go の並行プログラミングを網羅的に復習できる資料です。軽量な goroutine や `WaitGroup.Go` メソッドを含む `sync.WaitGroup` といった基礎から始まり、バッファ付き・バッファなし・単方向チャネルや `select` 文へと進みます。これらを組み合わせてデータ処理パイプラインを構築する方法、`context` によるキャンセル制御、ループ内で再生成せずリセットしてメモリを節約する `time.Timer` と `time.Ticker` の使い方も明快に解説されています。

後半では、共有状態を扱う際の課題と安全な保護手法を深掘りします。`-race` フラグで検出できるデータ競合とツールでは捉えられない論理的な競合状態（race condition）を明確に区別し、`sync.Mutex`、`sync.RWMutex`、セマフォ、条件変数 `sync.Cond`、`sync.Once`、オブジェクト再利用のための `sync.Pool`、`sync/atomic` のアトミック操作を取り上げています。さらに、仮想クロックを使う `synctest` パッケージによる現代的な並行テスト手法、Go スケジューラが数万の goroutine を OS スレッドへ割り当てる仕組み、メトリクスや `pprof` プロファイリング、`FlightRecorder` を用いた本番環境での診断手順も網羅しています。

## [Go 1.28 HTTP/2 Parking: Measuring Memory Savings](https://abdolirad.me/articles/go-1-28-http2-parking-memory/)

この記事では、Go 1.28 向けに開発中の HTTP/2 parking 機構によるメモリ削減効果を実測しています。従来の HTTP/2 サーバーでは、アクティブなストリームがないアイドル接続であっても、接続ごとに `serveLoop` を回す goroutine が待機し続けていました。新しい仕組みでは、`serveLoop` がアイドルかつ安全条件を満たすときにその goroutine を終了してスタックを解放し、新たな処理が来た際に別の goroutine を起動して引き継ぎます。正確な影響を測るため、筆者は同一の Go 1.28 バイナリで一時フラグ `GODEBUG=http2serveparking=0` を切り替え、さらに Go 1.27.2 とも比較してアイドル接続 0、1,000、5,000 件の条件で測定しました。

Linux マシンで 3 回繰り返した測定では、5,000 接続時に最も明確な差が出ました。parking を有効にするとプロセスの物理メモリ RSS は 218〜224 MiB から 129〜133 MiB へ減少し、84.7〜92.6 MiB（約 38.9%〜41.4%）の削減となりました。goroutine 数はちょうど 5,000 個減り、スタックメモリ `StackInuse` も 99 MiB から 21 MiB へと約 78 MiB 減少しました。1,000 接続時でも RSS は 15.7〜16.6 MiB 減っています。一方、`HeapAlloc` は実行ごとにばらつきがあり、単一指標だけで判断すべきではないことを示しています。開発版かつアイドル接続での結果という制約はあるものの、長期の HTTP/2 接続を多数抱えるサービスにとって実負荷で検証する価値は大きいと言えます。

## [Partial updates with field masks](https://rednafi.com/go/patch-field-mask/)

Go で REST API を構築する際、部分更新の `PATCH` リクエストでは、省略されたフィールド（元の値を維持）、`null` のフィールド（既存データを削除）、新しい値（上書き）の 3 つをどう区別するかが悩みの種になります。構造体で `*string` のようなポインタを使うだけでは、`nil` がキー未送信なのか明示的な `null` なのか判別できません。複雑な 3 状態 JSON デコード用ラッパー型を作る代わりに、本記事は Google の API 設計ガイドや Protobuf の `FieldMask` に倣い、データ値と更新意図をフィールドマスクで分離する方法を提案しています。

このアプローチでは、クライアントが変更対象フィールドの一覧を `?update_mask=name,address` のようなクエリパラメータで送り、リクエストボディには対応する値だけを入れます。`address` がマスクに含まれボディに新しい文字列があれば住所を更新し、マスクに含まれていてボディが `null` または空なら空文字列としてデコードされ住所を削除します。マスクに含まれないフィールドはボディの内容にかかわらず無視されます。その結果、`User` 構造体はポインタ不要の通常の文字列型で済み、ハンドラもマスクのパスを順に処理して未知フィールドに 400 を返すだけの簡潔なループとなり、`address.city` のようなドット表記でネストしたフィールドへも容易に拡張できます。

## [Go 1.27 Turned 100 Connections Into 1](https://lleg.dev/posts/go-127-http1-connection-reuse-256kb/)

Go 1.27 から、`net/http` はレスポンスボディを最後まで読まずに `resp.Body.Close()` を呼んだ場合でも、HTTP/1 接続を自動で再利用できるようになりました。以前はステータスコードだけ確認したり `json.NewDecoder` が末尾バイトの手前で止まったりすると、未読データがパイプに残るため接続を破棄して新しい TCP 接続を張り直していました。Go 1.27 ではクローズ後にバックグラウンドで未読ボディを静かに排出しつつ、`Content-Length` 基準で最大 256 KB、待機時間最大 50 ミリ秒という上限を設けています。筆者はハンドシェイクごとに 20 ミリ秒の遅延を模擬した 100 回の連続 GET リクエストで Go 1.26.2 と 1.27.0 を比較し、最適化の境界を検証しました。

1 KB や 64 KB のレスポンスでは新規 TCP 接続数が 100 から 1 に激減し、処理時間も 2.2 秒超から 29 ミリ秒まで短縮されました。しかし 256 KB 付近ではバックグラウンド排出が終わる前に次のリクエストが始まる競合が起き、接続数が 11〜26 に増加します。さらに 256 KB 超、サーバーが途中で 50 ミリ秒超停止する場合、あるいは `Connection: close` では接続数が 100 に戻ります。引き換えとして、捨てる予定のデータも最大 256 KB まで受信する帯域コスト（64 KB レスポンスでは 4 KB から 63.5 KB に増加）が発生するため、大きなリソースでは引き続き `HEAD` リクエストや手動での制御された排出が有効です。

## [Resource-focused static analysis for Go](https://gohawk.dev/)

gohawk は Go 向けの産業レベル静的解析ツールで、コンパイル時にリソース管理、並行処理、エラーハンドリングのバグを発見することに特化しています。一般的なコードスタイルチェックではなく、本番環境でハングアップやリソースリークを引き起こしやすい巧妙な欠陥を狙っています。その実力は Docker、Kubernetes、Caddy といった大規模なオープンソースプロジェクトでバグを発見・修正した実績によって裏付けられています。代表例である `lockorder` アナライザは、2 つの関数間で矛盾する mutex のロック順序を検出し、デッドロックの危険を早期に防ぎます。

開発ワークフローへの組み込みにおいては、`go vet`、Staticcheck、go-critic などの既存ツールを置き換えるのではなく補完する設計となっています。導入の手軽さも強みで、単独ツールとしても `go vet` のアナライザとしても動作し、すべてのルールをコマンドラインフラグで切り替えられるため設定ファイルの保守が不要です。問題を検出すると、該当するソースコード範囲を正確に示し、ファイルリークにつながる return パスなどの具体的な根拠と修正方針を添えた充実した診断メッセージを出力します。

## [TinyGo 0.44 - Smaller, Faster, Better](https://tinygo.org/blog/2026/tinygo-0.44-smaller-faster-better/)

TinyGo 0.44 が 0.43 からわずか数週間でリリースされ、バイナリの小型化、実行速度の向上、マイコンおよび WebAssembly での安定性強化という 3 つの目標を掲げています。メモリ削減のため、`interp` パッケージはマップ検索、`memset`、インターフェースハッシュ、遅延初期化といった処理をより多くコンパイル時に事前評価し、`os` パッケージも未使用の一時ファイル初期化を省きます。コンパイラも冗長なスライス境界チェックを削除し、文字列比較時のバイトスライスコピーを抑え、RP2040 と RP2350 の PLL 計算を起動処理から外しました。マルチコア機能では goroutine のコアアフィニティを追加し、スケジューラロックの飢餓を修正したほか、ESP32-S3 のデュアル Xtensa LX7 コアにも対応しました。

新たに Arduino Uno R4（初の Renesas プロセッサ対応）、NUCLEO-F401RE、M5Stack StampFly などのボードが追加されています。WebAssembly では GC が Asyncify スタックの生存部分のみをスキャンするようになり goroutine の多いプログラムが高速化されたほか、Linux ビルドも `wasm-opt` と `mimalloc` のリンクで短縮されました。周辺エコシステムも大きく更新され、`drivers` 0.37 はヒープ確保を避けた 10 種のペリフェラルを追加、`espradio` は従来型 ESP32 での Bluetooth 対応や ESP32-S3 のコア 0 での無線分離動作、`lneto` ネットワークスタック採用を実現し、`bluetooth` 0.17 では Web Bluetooth API 経由で WebAssembly から Bluetooth を使えるようになり、リファクタリングによりテストカバレッジが 87% に達しました。

### Bonus

**画像：**
![AI Terms You Need to Know](https://substackcdn.com/image/fetch/$s_!4n-C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcfe11eb9-4763-408f-8292-93c70f52c133_2528x3376.jpeg)
![GPT-2 to GPT-6: What Actually Changed](https://substackcdn.com/image/fetch/$s_!UAL4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F34853732-822d-46a0-9158-36c451d6aadd_2484x3002.png)
![Al Topics to Learn before Taking Al/ML Interviews](https://substackcdn.com/image/fetch/$s_!-Zr7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb904abe3-0129-461d-9aa9-879fca0134eb_2360x2960.png)

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

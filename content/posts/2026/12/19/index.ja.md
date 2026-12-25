---
title: "Newsletter #151"
date: 2026-12-19
tags: ["AI-Assisted", "Go", "HTTP", "SIMD", "Performance", "Database", "Developer Tools"]
categories: ["Newsletter"]
---

*Newsletter #151 をお楽しみください。*

## [RFC 2068: Hypertext Transfer Protocol -- HTTP/1.1](https://www.rfc-editor.org/info/rfc2068/)

RFC 2068 は、Roy Fielding、Jim Gettys、Jeffrey Mogul、Henrik Frystyk、Tim Berners-Lee の各氏によって 1997 年 1 月に公開された HTTP/1.1 プロトコル最初の標準化トラック仕様です。後に RFC 2616 や新しい改訂版へ置き換えられましたが、現代の Web の動作基盤を形作った文書として今なお重要な意味を持ちます。それ以前の HTTP/0.9 は単純な生データ転送のみで、HTTP/1.0 は MIME 風のメッセージ形式を導入したものの、階層型プロキシ、キャッシュ、持続的接続、同一 IP アドレスでの複数ドメイン運用には十分対応していませんでした。

これらの課題を解決するため、RFC 2068 は現在の Web 開発者が日常的に使う中核的な仕組みを数多く導入しました。特に注目されるのは、複数リクエストで TCP 接続を再利用するデフォルトの持続的接続、バーチャルホストを支える必須の `Host` ヘッダー、サイズ未確定時のチャンク転送、クライアントとサーバー間のコンテンツネゴシエーション、バイト範囲による部分取得です。また、`GET`、`HEAD`、`OPTIONS`、`POST`、`PUT`、`DELETE`、`TRACE` の各メソッド、1xx から 5xx までの全ステータスコード、Basic・Digest 認証モデル、`Cache-Control`・`ETag`・`Last-Modified` によるキャッシュ規則も体系化されており、今日の Web 構造の成り立ちを理解する助けになります。

## [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/info/rfc9110/)

RFC 9110 は、Roy Fielding、Mark Nottingham、Julian Reschke の各氏によって 2022 年 6 月にインターネット標準 STD 97 として公開され、現代の Web に向けて HTTP プロトコルの核となるセマンティクスを再定義した仕様です。最大の変更点は、共通のセマンティクスを HTTP/1.1、HTTP/2、HTTP/3 といった各バージョンのメッセージ構文から完全に切り離し、キャッシュ仕様も別文書に分離したことです。この分離により、各バージョンは TCP 上の多重化や UDP 上の QUIC といったトランスポート層を独立して進化させつつ共通の振る舞い規則を維持できるようになり、RFC 2818、RFC 7231、RFC 7232、RFC 7233、RFC 7235、RFC 7538 などの旧仕様群を置き換えました。

アーキテクチャ面では、RFC 9110 は HTTP をリクエスト・レスポンス型のステートレスプロトコルとして定義し、サーバー内部の実装に依存しない表現を通じてリソースへアクセスする統一インターフェースを示しています。通信経路上のクライアント、オリジンサーバー、プロキシ、リバースゲートウェイ、トンネル、キャッシュの役割を標準化し、不透明な傍受プロキシがもたらすセキュリティリスクにも警鐘を鳴らしています。さらに、役割別の準拠要件、不正入力に対する防御的パース、最低 8,000 オクテットの推奨 URI 長、`http` および `https` スキームの正式定義も定めています。

## [Probabilistic data structures in Go](https://antonz.org/probabilistic-data-structures/)

Anton Zhiyanov 氏の記事では、代表的な 5 つの確率的データ構造を解説し、外部依存ゼロで各構造のコア実装がわずか 100〜300 行のオープンソース Go ライブラリ `unsure` を紹介しています。これらの構造に共通するのは、制御可能なわずかな誤差を許容する代わりに、通常の集合やハッシュテーブルと比べて大幅なメモリ削減を実現する点です。例えば 8 バイト文字列 100 万件に対して、Bloom filter は 64 MB ではなく 1.24 MB で要素の非存在を確実に判定でき、Count-min sketch は 0.55 MB で出現頻度を推定し、HyperLogLog はわずか 16 KB で約 0.8% の誤差に収めながらユニーク数を計測でき、メモリ消費を約 4,000 分の 1 に抑えます。

記事ではさらに、残る 2 つの構造——中央値や p99 などの分位点を 8 KB のメモリで推定する T-digest と、HeavyKeeper に基づき最頻出要素を見つける Top-k sketch——について、数学的原理と `unsure` の実装最適化を詳しく解説しています。高速化のため、CPU キャッシュラインに合わせた 512 ビットブロックの Bloom filter、アセンブリ不要で軽量な `wyhash`、32 ビットカウンタと保守的更新を用いた Count-min sketch、Otmar Ertl 氏のヒストグラム推定器を採用した HyperLogLog、減衰しきい値を事前計算した HeavyKeeper を採用しています。ベンチマークでは、高い精度を保ちながら他の人気 Go ライブラリより数倍高速な結果を示しています。

## [simd, simd/archsimd: portable and architecture-specific SIMD · Issue #83009 · golang/go · GitHub](https://github.com/golang/go/issues/83009)

Austin Clements 氏が Go リポジトリで提出した提案 #83009 は、`simd` および `simd/archsimd` パッケージの大部分を実験フラグ `GOEXPERIMENT=simd` から卒業させ、一般公開するものです。これまで Go 1.26 で AMD64 向けの SIMD 組み込み関数を試験導入し、Go 1.27 で ARM64 NEON や WebAssembly SIMD へ広げるとともに、ベクトル幅に依存しないポータブルな `simd` パッケージを追加してきました。今回安定化の対象となる API は、AVX・AVX2・AVX-512 を含む AMD64、ARM64 NEON、WebAssembly に加え、その他プラットフォーム向けのソフトウェアフォールバックを網羅しており、ARM64 SVE は当面実験扱いに留めています。

Go チームがこの大規模な API の標準化に踏み切れた支えは、純粋な Go で書かれた実行可能仕様の存在です。この仕様は、あらゆるプラットフォームおよびベクトル・マスク型で「1 つの名前は 1 つの意味のみを持つ」という原則を厳格に強制し、統一ドキュメント生成や自動準拠テストの基盤としても機能して QEMU のバグ発見にまでつながりました。議論では、`Equal` は要素ごとのマスクを返しつつベクトル全体の比較に `==` を認める方針や、下位半分操作の命名規則、ベクトル形状変換の方法といった重要な設計課題も整理されました。最終的に合意に達して正式承認され、Go への統合が完了しています。

## [Proposed Go SIMD API as of 2026-11-16](https://gist.github.com/aclements/bfd1590c261802cf6ac8fa673387b489/8d5fe455e1d203f858fd931a872eec6bf51f04dc)

この文書は、`GOEXPERIMENT=simdstable` 向けに `simd/internal/spec` 仕様から直接生成された `simd` と `simd/archsimd` の詳細 API をまとめたものです。型はベクトルとマスクの 2 系統に整理され、`archsimd` には `Int32x4` や `Mask32x4` のような固定幅型、ポータブルな `simd` にはハードウェアに応じて伸縮する `Int32s` や `Mask32s` が用意されます。AMD64 では 128・256・512 ビット幅を、ARM64 と WebAssembly では 128 ビット幅をサポートし、符号付き・符号なし整数と 32 ビット・64 ビット浮動小数点数に対応します。すべてのベクトルとマスク値は `==` で比較でき、浮動小数点数は `NaN` が自身と等しくない標準規則に従います。

型体系に加え、実行時のハードウェア機能チェックや、ポータブルコードとアーキテクチャ最適化コードの橋渡しも解説されています。`simd` パッケージは使用中のビット幅を返す `VectorBits()` とソフトウェアエミュレーション中かを判定する `Emulated()` を備え、環境変数 `GODEBUG=simd` でベクトル幅を意図的に縮小することも可能です。アーキテクチャ層では、`X86.AVX2()`、`X86.AVX512()`、`X86.FMA()`、`ARM64.PMULL()` などの命令セット確認変数が全プラットフォームでコンパイル可能に定義されています。さらに、`ToArch`/`TFromArch` 変換、要素アクセス、上下半分の分割・結合、インターリーブ、スライディングウィンドウの各操作についてプラットフォーム別の対応表も網羅されています。

## [proposal: cmd/cgo: cgo without a C toolchain · Issue #81450 · golang/go · GitHub](https://github.com/golang/go/issues/81450)

提案 #81450 は、Go で `cgo` を使う最大の障壁——`.so` や `.a` のようなビルド済み C ライブラリを呼び出すだけのパッケージでも利用者側に C コンパイラの導入が必要になり、クロスコンパイルも煩雑になる問題——を解決します。新しい設計では工程を 2 段階に分離します。ライブラリ作者はバインディング注釈付きの Go 構文で C インターフェースを記述（手書きまたは `go tool cgo -gen-binding` で一度生成）し、リポジトリへコミットします。利用者が `go build` を実行すると、`cmd/cgo` がそのバインディングを読み取って対象プラットフォームの ABI に基づく呼び出し規約を計算し、Go と Go アセンブリだけでグルーコードを生成するとともに、`runtime/cgo` も C コードなしで再実装されます。

この機能は最終仕様の確定前にコミュニティからのフィードバックを集めるため、Go 1.28 に `GOEXPERIMENT=cgobindings` および `CGO_ENABLED=bindings` として収録されました。`go-libghostty` や `go-libddwaf` での実地レポートでは、C コンパイラなしで C 関数呼び出し、構造体の値渡し、C から Go へのコールバックが動作し、従来の `cgo` と同等、構造体の値渡しでは 2〜3% 高速という結果が得られています。一方で、`//export` 署名と C プロトタイプの一致検証、`union` 型の扱い、可変長引数関数の対応、Go 内部リンカでの静的リンク簡略化など、今後の改善点もコミュニティから挙げられています。

## [Migrating Our Email API to Go](https://resend.com/blog/migrating-our-email-api-to-go)

Resend は、中核となるメール送信 API を約 140 件のプルリクエスト・7 週間で Node.js から Go へ書き換えた経緯を紹介しています。旧 Node.js サービスは大きなペイロードが集中するとタスク全体が応答不能に陥りやすく、レート制限で既に拒否されたリクエスト分も含め、CPU 負荷の高い同期的な JSON パースとシリアライズがイベントループを塞いでいました。また、Amazon S3 のタイムアウトが 408 や 524 エラーとして顧客へそのまま返る問題もありました。チームの目標は高速化だけでなく、既存の顧客連携を壊さないよう Node.js 特有の挙動まで含めて完全に互換性を保つことでした。

完全な互換性を保証するため、Resend は同一リクエストを Node.js と Go の両方に送り、HTTP レスポンス、データベース行、S3 オブジェクト、べき等性、さらに 60 件のフィクスチャによる HTML からプレーンテキストへの変換結果を突き合わせる比較ハーネスを構築しました。本番展開では、毎正時のトラフィック急増に備えた事前増強、S3 アップロードごとのタイムアウト設定、Redis コネクションプールの調整も必要でした。トラフィック 50% 移行時点で、Go サービスは `POST /emails` の中央値レイテンシを 58 ms から 31 ms へほぼ半減させ、p99 を 16% 改善、リクエストあたり CPU を 62% 削減し、タスクあたりメモリを 1.3 GB から 180 MB へ約 7 分の 1 に減らし、ピーク時タスク数も 34 から 10 へ削減しました。

## [Accepted proposal: omit the type in composite literals](https://rednafi.com/shards/2026/11/go-untyped-composite-literals/)

Redowan Delowar 氏の記事では、Damien Neil 氏による Go 複合リテラルの型名省略提案 #12854 を解説しています。10 年以上・約 260 件のコメントを経て承認され、2027 年 2 月予定の Go 1.28 に含まれる見込みです。これまで Go で型を省略できたのは配列・スライス・マップの内部に限られ、`return` でゼロ値を返す場面、関数へオプション構造体を渡す場面、構造体フィールドへの代入、無名構造体チャネルへの送信などでは冗長に型を繰り返す必要がありました。言語仕様の代入可能性に追加された新ルールにより、コンパイラが対象型を特定できる箇所では `{...}` と書くだけで済み、ポインタが期待される文脈では `&` も省略できます。

記事ではこの機能の制約も明確に示しており、`:=` による変数宣言、`any` 型への代入、`&{...}` の記述、未推論のジェネリック型パラメータへの渡し方など、型を推論できない場面ではコンパイルエラーになります。最も激しい議論は可読性に関するもので、Alan Donovan 氏が `x/tools` で省略可能な型をすべて削って試したところ、読み手がコンパイラ同様に型を推論せねばならず読みにくくなったと指摘しました。それでも提案レビューグループは分かりにくい例外を避けるため一般ルールを承認し、`gofmt -s` が一括で型を削除することはないと明言しています。文脈が離れている場合は型を残し、閲覧時は `gopls` のインレイヒントを活用するのが推奨されます。

## [JetBrains Air in GoLand: Build, Review, and Profile Go Code With Agents](https://blog.jetbrains.com/go/2026/11/20/jetbrains-air-in-goland/)

Dominika Stankiewicz 氏は、GoLand 2026.3 の新しい標準 AI ワークスペース JetBrains Air を使い、Go 製 Webhook 受信サービスを構築・レビュー・最適化する流れを紹介しています。Air は Codex、Claude Code、Junie をはじめ ACP プロトコル対応の各種エージェントを統合できます。まず標準ライブラリのみの使用、Stripe 風の HMAC 署名検証、5 分超の古いリクエスト拒否、イベントの重複保存防止を定めた簡潔な要件書を用意します。Codex が中核を実装した後、開発者は `hmac.Equal` による定数時間比較や `http.MaxBytesReader` によるボディサイズ制限など Webhook 特有のセキュリティ項目に沿って差分を確認し、該当行から直接フィードバックを送ります。

このワークフローの見どころは、独立した Git ワークツリー上で 3 つのエージェントを並列稼働させ、純 Go の SQLite ストア、リプレイウィンドウのテスト、GoLand 内蔵 HTTP クライアント向けリクエストファイルを同時に進められる点です。ブランチ統合後に IDE のデータベースツールで保存データを確認したら、`goland-profiler` スキルを使ってエージェントに模擬負荷下の CPU プロファイリングを任せます。エージェントは `validateEventID` がリクエストごとに正規表現をコンパイルして CPU の 69% を消費している原因を即座に特定しました。`regexp.MustCompile` をパッケージレベルへ移すだけで処理時間は 13,141 ns から 2,748 ns へ 4.6 倍高速化し、メモリ割り当ても 80% 削減されました。

## [Field pointers as column names in Go](https://skudra.net/blog/field-pointers-as-column-names)

Alberts Liepiņš 氏は、Go 1.27 の新機能であるジェネリックメソッドを活用し、データベースクエリの二大流派の間を埋める実験的 Go ORM ライブラリ `ant` を紹介しています。GORM や Bun のように文字列列名で実行時まで誤字に気づけない問題や、ent・sqlc のように別スキーマ記述とコード生成が必要な手間を避け、`ant` では `ant.Gt(&Users.Age, 18)` のように構造体フィールドへのポインタを直接使います。これにより、コード生成なしで Go コンパイラと `gopls` が入力時に列名・型・リレーションを検証できます。内部では `runtime.Pinner` でメモリ上に固定した空のプローブ構造体を使い、アドレスオフセットと静的型から約 21 ns・ゼロ割り当てで列名を逆引きします。

ジェネリックメソッドによる上から下への自然なメソッドチェーンに加え、`ant` は Entity Framework Core に着想を得た変更追跡機能も備えます。`SaveChanges` を呼ぶと読み込み時のスナップショットと現在値を比較して変更された列だけを更新するため、`0` や `false`、空文字列といったゼロ値も取りこぼしません。PostgreSQL での計測では、追跡を無効にした 1,000 行読み込みが生の SQL と同等の速度で、メモリ消費も GORM・Bun・ent より少なくなりました。著者はプローブ以外のローカル変数や別モデルの列を渡すといったコンパイラが検出できない誤り（`antvet` ツールで補助検証）にも率直に触れつつ、ORM と SQL ストアドプロシージャを組み合わせる手法も共有しています。

### Bonus

**画像：**
![Docker vs Kubernetes](https://substackcdn.com/image/fetch/$s_!4Jzx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F535e9159-310b-47bc-b6fa-408c09bf5f30_2484x3002.png)
![How Redis Works Under the Hood](https://substackcdn.com/image/fetch/$s_!VMSJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdd55179c-107b-4089-a472-6857271a3da8_2484x3002.png)
![Open Weights vs Closed Models: 7 Tradeoffs in 1 Diagram](https://substackcdn.com/image/fetch/$s_!0L5_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd9f55dc3-8e6b-4b79-b7c0-912217a51d1a_2484x3002.jpeg)

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

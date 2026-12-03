---
title: "Newsletter #91"
date: 2026-03-17
tags: ["AI-Assisted", "Newsletter", "Go", "Performance", "Concurrency", "AI Coding", "Algorithms"]
categories: ["Newsletter"]
---

*Newsletter #91 をお楽しみください。*

## [How Go Slices Work Under the Hood: What Makes Them Stand Out from Other Languages](https://dev.to/ganesh-kumar/how-go-slices-work-under-the-hood-what-makes-them-stand-out-from-other-languages-42o4)

スライスは Go で最もよく使うデータ構造の一つです。見かけは単純な動的配列ですが、中身は基になる配列へのポインター、長さ（`len`）、容量（`cap`）の三つだけです。`[start:end]` で部分スライスを取るときは、データをコピーせず、同じ配列を指す新しいスライスを作るので低コストです。著者は切り出すたびに `len` と `cap` を表示し、`var s []int` で宣言したスライスが `nil` で、`len` と `cap` はともに 0 になる理由も説明します。

記事は `runtime/slice.go` を読み解き、`append` の拡張方法を詳しく見ます。スライスが満杯になると、大きい配列を確保します。現在の容量が 256 要素未満なら倍にし、256 以上では倍率を 2 倍から約 1.25 倍へ徐々に下げます。Go 1.18 より前のしきい値は 1024 でした。まとめて追加して必要な容量が元の 2 倍を超えるなら、必要な容量まで直接増やし、メモリ割り当てのサイズ区分に合わせて切り上げます。再割り当ては高くつくため、必要な大きさが分かっていれば `make([]T, len, cap)` で先に確保するとよい、と述べています。

## [Why Go Can't Try](https://niketpatel.com/essays/why-go-cant-try)

この記事は、Go が Zig や Rust のような `try` を持ちにくい理由を考えます。Go チームが明示的な書き方を好むからではありません。むしろ Zig のほうが明示的です。`!Config` のような戻り値の型は失敗の可能性を表し、コンパイラーは起こりうるすべてのエラーを知っていて、すべて扱うよう求めます。一方、Go は `data, _ := os.ReadFile(path)` を警告なしで許すので、`if err != nil` での明示的な確認は主に慣例です。Go チームは `try` が読んで気づきにくい暗黙の終了点を作ると主張しますが、著者はそこが根本ではないと見ています。

根本にあるのは `error` 型です。`Error() string` を持つインターフェースにすぎず、どのエラーを返すかコンパイラーには分かりません。`errors.Is()`、`errors.As()`、`fmt.Errorf("%w")` は実行時の慣例です。Zig のエラー集合は有限でコンパイラーが追跡し、各エラーは低コストな 16 ビット整数です。追加の文脈を持てないため、Zig はエラーの伝播経路を示すトレースで補います。`error` 型を変えずに `try` を足しても、構文が短くなるだけで網羅的には検査できません。一方で `error` 型を変更すれば標準ライブラリ全体と既存の Go プログラムが壊れます。そのため `if err != nil` は長く残るという結論です。

## [The Scheduler — Understanding the Go Runtime](https://internals-for-interns.com/posts/go-runtime-scheduler)

Go ランタイムのスケジューラーは、次にどの goroutine を動かすか決め、数百万の goroutine を少数の OS スレッドで動かします。基本は GMP モデルです。G は goroutine で、初期スタックはわずか 2 KB です。OS スレッドなら 1〜8 MB です。M は実際にコードを実行する OS スレッドです。P は最大 256 の goroutine を置けるローカルキューを持つスケジューリングコンテキストで、数は `GOMAXPROCS` に等しくなります。P と M を分けると、スレッドがシステムコールでブロックされても P を別スレッドに移し、残りを動かせます。中央のスケジューリングスレッドはありません。goroutine は自分で停止してチャネルの待ち行列に入り、終了時は再利用に向けて自ら後片付けします。

`findRunnable()` が探す順序は、まず GC の作業、次にスケジューリングの 61 回に一度は飢餓を防ぐためグローバルキュー、続いてローカルキュー、グローバルキュー、ネットワークポーラー、最後に別の P から作業の半分を奪うワークスティーリングです。仕事がないスレッドはすぐ眠らず、しばらくスピンして探します。スピンするスレッドの数は制限されます。関数の入り口での協調的なチェックと `SIGURG` シグナルでの非同期プリエンプションも紹介されます。保存する状態が少なく、goroutine の切り替えは約 50〜100 ナノ秒で、OS スレッドの切り替えより 10〜40 倍速くなります。

## [Go String Concatenation Performance Benchmark](https://www.winterjung.dev/en/string-concat-performance-benchmark-in-go/)

著者は Go の文字列連結方法について性能とメモリ使用量を比較します。対象は `+`、`+=`、`fmt.Sprintf()`、`fmt.Sprint()`、`strings.Join()`、`bytes.Buffer`、`strings.Builder` です。最後の方式は事前確保の `Grow()` を使う場合と使わない場合を測りました。いくつかのフィールドからキャッシュキーを作るように文字列の個数が固定の場合と、クエリ条件を連結するように個数が変動する場合を扱います。ソースとベンチマークは、読者が結果を再現できるよう公開されています。

ほとんどの場合、`Grow()` を呼ぶ `strings.Builder` と `strings.Join()` が最速で、メモリも最も節約できました。固定の少数を連結するなら単純な `+` で十分で、`fmt.Sprintf()` は大幅に遅くなります。256 個の場合、上位二方式は一度の割り当てで約 2.6〜2.8 マイクロ秒でした。ループで `+=` を使うと、連結のたびに新しい文字列を生成するため、37 マイクロ秒超、約 185 KB、255 回の割り当てが必要でした。ループで連結するなら `strings.Builder` か `strings.Join()` を使うという教訓です。

## [Message Passing Is Shared Mutable State](https://causality.blog/essays/message-passing-is-shared-mutable-state/)

この記事は、メッセージパッシングも可変の共有状態を消さず、別の場所へ移すだけだと論じます。Edward Lee は 2006 年に「共有メモリかメッセージパッシングか」は見せかけの選択だと予想していました。調整方法をロックからメッセージに替えても、バグの形が変わるだけです。「通信してメモリを共有する」Go が実地での最大の実験になりました。2019 年に Docker、Kubernetes、etcd、gRPC、CockroachDB の並行処理のバグ 171 件を調べた研究では、goroutine が止まるブロッキング障害の約 58% がメッセージパッシングに由来しました。Go のデッドロック検出器が見つけたのは、調査対象 21 件のうち 2 件だけでした。

著者によれば、Go のチャネルは独立した送信端と受信端を持つというより、共有の並行キューです。デッドロック、goroutine のリーク、複数の goroutine が同時に読む競合、閉じたチャネルへの送信といったプロトコル違反など、共有状態の典型的な問題にそれぞれ対応する問題があります。Kubernetes では、タイムアウト後にだれもチャネルを読まないため子 goroutine が止まり続けた事例があり、容量一つのバッファーを加えて直しました。プロセスが完全に分離された Erlang でも、性能のために追加された共有メモリである ETS テーブルの周辺で競合が見つかりました。

## [Things I've Done with AI](https://sjer.red/blog/2026/built-with-ai/)

実務経験約 7 年、自習も約 7 年の著者が、AI コーディングに懐疑的な立場から受け入れるまでを振り返ります。GitHub Copilot は避け、Cursor を宣伝過剰だと思っていた頃は、アーキテクチャ、型システム、保守性を強く重視していました。転機は、それらをなぜ求めるのかを自問したことです。仕事では事業に価値を出すことが重要で、十分なテストを備え AI が対処できれば、従来の意味でコードが「美しい」必要はありません。2025 年 10 月からは、自分ではコードを書かず、指示を書いて結果をレビューしています。

9 か月の間に Cursor と Claude Code で十数件の個人プロジェクトを完成させました。すべてのプロジェクトをモノレポにまとめ、CI を Buildkite と Bazel に移行し、複数のコーディングエージェントを調整する Clauderon、Discord ボット、モバイルアプリを作りました。職場でも設計文書、調査ツール、運用自動化に活用しています。プロダクトマネージャーからの小さな依頼はほぼコストなしで、残るのはコードレビューと手動テストです。ただ、このやり方はかなり疲れ、テストと文書が新たなボトルネックになったと認めています。業界はテストツールにもっと投資する必要があると考えます。

## [Pushing and Pulling: Three Reactivity Algorithms](https://jonathan-frere.com/posts/reactivity-algorithms/)

この記事は、データの変更に合わせて自動更新するリアクティブシステムの三つのアルゴリズムを比較します。スプレッドシートでは、一つのセルを変えると依存するセルすべての再計算が必要です。基準は効率（再計算はセルごとに一度まで）、粒度（影響のあるセルだけ更新）、矛盾した中間状態が見えないこと（glitchless）、動的な依存関係への対応です。プッシュ方式は依存先へ通知するため細かく制御できますが、ノードを何度も計算することがあり、グラフ全体をトポロジカルソートしないと中間状態が見えがちです。プル方式は関数呼び出しの入れ子に似ており、中間状態の不整合を防ぎやすく、動的な依存にも自然に対応します。ただ、変更されたノードを把握できず、再計算が増えるか、無効化しにくいキャッシュに頼ります。

プッシュとプルの組み合わせで両方の難点に対処できます。プッシュの段階では影響を受けるノードをダーティと印づけ、更新すべき出力ノードを記録するだけで、探索順に依存しません。プルの段階でダーティなノードだけを再計算し、印を消します。各段階でノードに触るのは最大一度で、n を更新が必要なノード数とすると O(n) となり、四つの基準を満たします。ただし入力の変化と次の変化の間にプル段階を終える必要があるため、長時間の処理は別に扱います。

### おまけ

**画像**
![Git Workflow: Essential Commands](https://substackcdn.com/image/fetch/$s_!Fevp!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Feb1ae3fa-80a7-464d-97a2-869170caaa2f_2360x2960.png)
![How can Cache Systems go wrong?](https://substackcdn.com/image/fetch/$s_!huHJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9262eb79-a1cc-4308-8f72-01fdf91e429d_1388x1782.jpeg)
![Top Cyber Attacks Explained](https://substackcdn.com/image/fetch/$s_!7p1w!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd5ebb98a-9f98-4c32-9268-2d14086569d8_2360x2960.png)

---

*この記事は 2026 年 9 月 27 日に Opus 5.5 を使用した Claude Code で書き直し、2026 年 11 月 9 日に GPT 6.1 Sol を使用した Codex でレビュー・編集し、2026 年 11 月 16 日に Sonnet 5.5 を使用した Claude Code で再確認しました。*

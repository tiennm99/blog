---
title: "Newsletter #93"
date: 2026-03-28
tags: ["AI-Assisted", "Newsletter", "AI", "PostgreSQL", "Rust", "System Design", "Performance"]
categories: ["Newsletter"]
---

*Newsletter #93 をお楽しみください。*

## [Lessons from Building Claude Code: How We Use Skills](https://x.com/trq212/status/2033949937936085378)

Anthropic のエンジニア、Thariq Shihipar が、社内で Claude Code のスキルを数百個運用して得た教訓をまとめています。まず正したいのは、スキルは「単なる Markdown ファイル」という認識です。実際には、エージェントが自分で見つけて扱えるスクリプト、リソース、データをまとめたディレクトリで、フックの動的な登録など、さまざまな設定も可能です。チームが分類してみると、ライブラリや API のリファレンス、製品の検証、データの取得と分析、チームの作業自動化、ひな形コードの生成、コード品質の確保、CI/CD とデプロイ、障害対応ランブック、インフラ運用といった定番の用途が見えてきました。使いやすいスキルはたいてい一つの用途に収まり、分かりにくいものはいくつもの用途をまたいでいました。

書き方について、著者は自明なことを省き、Claude に既定の挙動を変えてほしい箇所に絞るよう勧めています。実際の失敗から積み上げた「Gotchas」が最も価値のある部分です。`description` フィールドには、読者向けの要約ではなく、*どんなときに*スキルを呼び出すべきかを書きます。ユーザー設定は `config.json` に保持し、設定がなければ `AskUserQuestion` を使えます。「記憶」は固定のデータディレクトリにログや JSON として保存できます。スクリプトをあらかじめ用意しておけば、Claude は同じコードを書き直す代わりに、それらを組み合わせることにターンを使えます。スキルは名前で互いを参照でき、チームは `PreToolUse` フックで利用頻度を計測して、よく使われるスキルと、めったに呼び出されないスキルを把握しています。

## [The Future Of Software Engineering with Anthropic](https://www.akashbajwa.co/p/the-future-of-software-engineering)

Akash Bajwa が、Anthropic の Ash Prabaker と、Stripe、NVIDIA、Microsoft、Google DeepMind、xAI、Apple、Scale AI、OpenAI の技術責任者による座談会をまとめています。テーマは、AI がソフトウェア開発の仕事をどう変えているかです。Claude Code は 2024 年末にシンプルなコマンドラインインターフェースとして始まりました。当時よりも半年から 1 年先のモデルの能力を見越して設計され、導入を強制せずとも、実際に役に立つことで広まりました。議論を通じて繰り返されたのは、開発ツールがモデルの改善を助け、そのモデルがまたツールを改善するという再帰的なサイクルです。すでに、バグを自動で振り分け、評価セットと照合し、人がほとんど介入せずに修正のプルリクエストを作る仕組みを持つ企業もあります。

開発の進め方では、先にテストを書くことが当たり前になり、人によるコードレビューは安全策というよりボトルネックに近づいています。一方、コードコメントは次のエージェントセッションで必要になるため残されています。人が書いた背景説明は引き続き役立ちますが、古い文書やエージェントが自動生成した文書はかえって害になることもあります。採用では、コーディングそのものの腕より、技術の最前線で試行錯誤を続けられる人を重視する企業もあります。何時間もかかるタスクを人の監督下でどう任せるか、大規模にコンテキストをどう管理するか、AI で何でも実現できるようになるなかで何を優先するかは、まだ答えの出ていない問題です。

## [Rob Pike's 5 Rules of Programming](https://www.cs.unc.edu/~stotts/COMP590-059-f24/robsrules.html)

Go の共同開発者で、かつて Bell Labs に在籍した Rob Pike は、プログラミングの原則を五つにまとめています。UNC の COMP590 でも教材として使われています。最初の二つは最適化についてです。ボトルネックは思わぬ場所に現れるため、プログラムがどこで時間を使うかは予想できません。効果の裏付けがないうちは高速化の工夫を加えず、まず測定し、ある箇所が実行時間の大半を占めると分かったときだけ手を入れます。二つのルールは、Tony Hoare の有名な言葉「早すぎる最適化は諸悪の根源である」を別の形で表したものです。

三つ目と四つ目は、凝ったアルゴリズムには大きな定数係数があり、n が小さいと遅くなることを指摘しています。実際、n は小さいことが多いうえ、複雑な手法はバグを生みやすく、実装も難しくなります。そこで、シンプルなアルゴリズムとデータ構造を選びます。Ken Thompson の言葉を借りれば、「迷ったら総当たり」です。五つ目は、すべてはデータで決まるという原則です。適切なデータ構造を選び、うまく整理すれば、アルゴリズムはおのずと見えてきます。プログラミングの中心にあるのはデータ構造です。

## [Introduction to PostgreSQL Indexes](https://dlt.github.io/blog/posts/introduction-to-postgresql-indexes/)

Dalto Curvelano が、インデックスの役割は分かるものの仕組みまでは知らない開発者に向けて、PostgreSQL のインデックスの内部を解説しています。まず、データがヒープの 8 KB ページにどう格納されるか、なぜインデックスで読み取り量を減らせるかを説明します。100 万行のテーブルでは、逐次スキャンに約 265 ms かかったクエリが、インデックスの追加後は 0.077 ms で済みました。経験則では、対象行が全体の 15～20% 程度を下回るときにインデックスが有効で、それ以上ではプランナーが逐次スキャンを選ぶことが多くなります。インデックスはディスク容量とメモリを消費し、INSERT、UPDATE、DELETE を遅くし、プランナーの負荷も増やすため、むやみに増やすべきではありません。

記事の大半はインデックスの種類に割かれています。既定の B-Tree が最も汎用的で、PostgreSQL 18 からは、スキップスキャンによって先頭列に絞り込み条件がなくても複合インデックスを利用できます。ハッシュは等価比較に限られますが、UUID や URL のような長い値では B-Tree よりコンパクトです。非常に小さい BRIN は追記専用テーブルや時系列データに向き、GIN は全文検索、配列、JSONB に使えます。GiST と SP-GiST は幾何データや範囲を扱えます。ほかにも、一部の行だけを対象にする部分インデックス、必要なデータと可視性マップの条件がそろえばヒープを読まずに済む `INCLUDE` 付きのカバリングインデックス、関数の結果に対する式インデックスが紹介されています。

## [Using Rust and Postgres for everything: patterns learned over the years](https://kerkour.com/rust-postgres-everything)

Sylvain Kerkour が、バックエンドのほぼ全体を Rust と PostgreSQL で構築してきた経験から得た設計パターンを紹介しています。根底にあるのは、シンプルで安定した道具を選んでコストを抑え、運用の柔軟性を高める考え方です。冒頭の例では、データ処理サービスを Go から Rust に書き換え、高性能なメモリアロケータを導入しました。バッチの処理時間は約 30 分から 5 分未満になり、必要な RAM は 4 GB から 512 MB に減り、nil ポインタによるエラーもなくなりました。

コードでは、シンプルで高速で、コンパイル時に SQL を検証するマクロもある `sqlx` を ORM の代わりに選んでいます。書き込みは `UNNEST` で最大 10,000 行ずつまとめ、データベースに負荷が集中しないようにします。よくある構成要素の多くも PostgreSQL で代用できます。たとえば CRON スケジューラのリーダー選出は `pg_try_advisory_lock()` で行えるため、ZooKeeper や Redis が不要です。一時データには Redis の代わりに `UNLOGGED` テーブルを使えます。WAL に書き込まないので速い一方、クラッシュ時のデータは保証されません。キーに UUID v7 を使ってインデックスの断片化を抑え、ジョブを取得する際に `FOR UPDATE SKIP LOCKED` を使えば、信頼できるジョブキューにもなります。

## [air traffic control: the IBM 9020](https://computer.rip/2026-01-17-air-traffic-control-9020.html)

J. B. Crawford が、米連邦航空局（FAA）が航空管制の自動化に用いたマルチコンピュータシステム、IBM 9020 の歴史をたどっています。最初の完全なシステムが設置されたのは 1967 年です。それ以前には、防空用に開発された SAGE の民間転用が検討されました。しかし、割り当てた高度の重複を確認できず、航空機同士が安全な間隔を失っても検知できませんでした。当時、空中衝突は政治的にも大きな問題でした。

IBM 9020 は、6～7 台の S/360 を Storage Element が管理する共有メモリでつないだシステムです。リアルタイム制御プログラムが処理を分配し、数百の周辺機器を調整していました。特に注目すべきは耐障害性です。障害時には OEAP が自動で診断し、一時的なエラーを無視するか、構成レジスタを書き換えて故障したハードウェアを切り離し、航空管制を続けられるようにしました。システムは 1980 年代半ばまで稼働し、一部の表示システムは 1990 年代まで使われました。ソフトウェアと冗長化を慎重に設計すれば、市販ハードウェアでも人命に関わる用途を担えることを示しています。

## [SFQ: Simple, Stateless, Stochastic Fairness](https://brooker.co.za/blog/2026/02/25/sfq.html)

Marc Brooker が、Paul McKenney の 1990 年の論文に登場する Stochastic Fairness Queuing（SFQ）を紹介しています。分散システムで使う小さなアルゴリズムの中でも、特に気に入っているものの一つです。公平性を確保する従来の方法では、顧客ごとに専用キューを持つため、キューの数とそれらを順に処理する手間が O(顧客数) となり、大規模な環境では現実的ではありません。SFQ は固定の O(1) 個のキューだけを持ち、ハッシュで各顧客を振り分けます。同じキューに割り当てられた一方が過剰な負荷をかける「ノイジーネイバー」だと、もう一方がずっと割を食います。そこで、定期的にハッシュ関数を変え、ある期間に衝突した組み合わせが次の期間にも衝突する確率を下げます。

Brooker は SFQ に shuffle sharding と best-of-two を組み合わせた変種も提案しています。顧客ごとに少数のキューを割り当て、場合によっては二つだけにします。リクエストは割り当てられた中で一番短いキューに入れ、キューの組み合わせは定期的に選び直します。キューの数、追加と取り出しのコストはいずれも O(1) で、高負荷の顧客が少数なら、その影響を他の顧客からうまく隔離できます。複数の顧客を扱う単一サーバーにも、複数サーバー間の負荷分散にも使える手法です。

## [How many branches can your CPU predict?](https://lemire.me/blog/2026/03/18/how-many-branches-can-your-cpu-predict/)

Daniel Lemire が、現代の CPU の分岐予測器がいくつの分岐を「覚えられる」かを測定しました。テストでは、乱数を生成するループの中で、その値が奇数のときだけバッファに書き込みます。理論上、CPU は半分の確率で予測を外します。しかし同じ乱数列で繰り返すと、CPU は徐々に分岐パターンを学習します。列を長くしていけば、予測精度が当てずっぽうの水準に戻る限界が分かります。完全に予測できた分岐の数は、AMD Zen 5 で約 30,000、Apple M4 で約 10,000、Intel Emerald Rapids で約 5,000 でした。Emerald Rapids は Zen 5 の約 6 分の 1 です。

実務で役立つ教訓は、性能の測り方にあります。テストデータが分岐予測器の記憶できる範囲に収まると、CPU がパターンを学習してしまい、実データよりずっとよい数字が出ます。本番に近い計測結果が欲しければ、小さなデータセットを繰り返し使う代わりに、十分な量と多様性のあるデータを使う必要があります。

### Bonus

**画像：**
![Different Types of Tests](https://substackcdn.com/image/fetch/$s_!tS1T!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F958d36d9-6b19-4949-b6a6-6aa614ede834_2508x2960.jpeg)
![How Single Sign-On (SSO) Works](https://substackcdn.com/image/fetch/$s_!c4WE!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd86cd367-494f-4031-9793-f27e6142e54b_2508x3000.png)
![How LLMs Use AI Agents with Deep Research](https://substackcdn.com/image/fetch/$s_!em-f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7e7e23e9-2a5a-4b06-a3fa-ccb6c5493f1d_2508x3000.png)
![How hackers steal passwords](https://substackcdn.com/image/fetch/$s_!kRPi!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3d3b2bb9-fc09-48d9-89b7-52bc37098af9_2360x2960.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

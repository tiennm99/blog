---
title: "Newsletter #90"
date: 2026-03-16
tags: ["AI-Assisted", "Newsletter", "Compiler", "AI Agents", "Performance", "System Design", "Nghề nghiệp"]
categories: ["Newsletter"]
---

*Newsletter #90 をお楽しみください。*

## [Against Query Based Compilers](https://matklad.github.io/2026/02/25/against-query-based-compilers.html)

クエリベースのコンパイラーが普及する中、matklad は記事でその落とし穴を指摘します。考え方は比較的単純です。コンパイルの 1 回の実行を関数呼び出しのグラフと見なし、入力が変わったら、その入力からルートクエリまでの経路上にあるノードだけを再計算します。途中の結果が変わらなければ「早期打ち切り」（early cutoff）で処理を止めます。ただし、更新の作業量は出力の変化量を下回れません。ハッシュや暗号化のように雪崩効果（avalanche）のある計算では、1 文字変えるだけで出力のほぼ全体が変わるため、インクリメンタルな処理に利点がなくなります。著者は、この方式の効果はソース言語自体の依存関係の構造に制約されると結論づけています。

Zig と Rust を比べると、そのことがよくわかります。Zig ではすべての名前を明示的に宣言するため、ファイルごとに構文解析と名前解決を独立して並行に行えます。Rust ではマクロがコードを生成し、名前解決はクレート全体に及ぶので、`a.rs` に 1 行書くだけで `b.rs` の解析結果が変わることがあります。さらにトレイトシステムは、衝突する `impl` ブロックが他のファイルに*存在しないこと*にも依存します。著者は、コンパイル処理を MapReduce のように大きな独立した単位に分けられるよう言語を設計し、クエリは代替手段としてのみ、コンパイル工程のできるだけ後半で使うよう勧めています。

## [The Great Developer Divide: How AI Is Reshaping the Software Job Market Into Three Tiers](https://itrevolution.com/articles/the-great-developer-divide-how-ai-is-reshaping-the-software-job-market-into-three-tiers/)

IT Revolution の記事によると、AI はプログラミングという職業を終わらせるのではなく、ソフトウェアの雇用市場を 3 層に分けつつあり、年収 15 万ドルで安定していた「そこそこ腕のある Java 開発者」のような職は姿を消しつつあります。**上位層**（25 万～50 万ドル以上）は、戦略的なシステム思考、AI の統括、アーキテクチャ上の判断ができる人向けです。**複合型の中間層**（15 万～30 万ドル）は、技術とプロダクト、デザイン、運用のいずれかを組み合わせる層です。AI エージェントのチーム全体を見守る fleet supervisor や、agent expert といった新しい役割も含まれます。**自動化されやすい層**（8 万～13 万ドルで、縮小中）は、反復的なコーディング業務からなり、AI と世界各地の人材の両方から圧力を受けています。

著者は、AI が直接仕事を奪うのではなく、定型業務が従来の給与水準に見合わなくなる経済的な動きを加速させていると考えています。製造業で起きた雇用の二極化に似ていますが、はるかに速く進んでいます。エンジニアの採用需要はまだ伸びており、求められる人材の中身が変わっています。重視されるスキルは、プロンプトの作成、AI／ML の基礎、システム設計、コードを素早く読むこと、AI に任せるべき場面を見極めること、AI の出力を意識的に疑って検証することです。著者は開発者に、どの層を目指すかを自分で選び、競争力となる特定分野の専門知識に投資するよう勧めています。

## [Engineering Speed at Scale — Architectural Lessons from Sub-100-ms APIs](https://www.infoq.com/articles/engineering-speed-scale/)

InfoQ の記事は、低レイテンシは数行のコードの微調整から生まれるのではなく、意図的な設計の結果であり、セキュリティや信頼性と同等のプロダクトの機能として扱うべきだと主張します。規模が大きくなると、各サービスで数十ミリ秒の遅れが積み重なり、コンバージョン率を下げます。中心となるのは**レイテンシ予算**（latency budget）です。目標の 100 ms を、エッジ、ゲートウェイ、サービスロジック、データアクセス、ネットワークなどの区間に割り振ります。こうすると、新機能を追加するたびに「どの層で何ミリ秒分を削るのか」と問うことになります。著者が挙げる典型的な遅延要因は、ネットワークのホップ数、JSON のシリアライズコスト、キャッシュが温まっていないこと、インデックスのないクエリ、依存先サービスの遅さであり、「コードの遅さ」よりも影響します。

主要な手法には、`CompletableFuture` と慎重にサイズを調整したスレッドプールを使う非同期の並列呼び出し（async fan-out）があります。また、データベースに問い合わせる前にローカルの Caffeine、次に Redis を確認する 2 層キャッシュを使い、無効化の戦略と機密データの分類を組み合わせます。サーキットブレーカーと、予算に合わせたタイムアウトを設ければ、待ち続けず早めに失敗させられます。オブザーバビリティも必須です。p50／p95／p99 のパーセンタイルを監視し、分散トレーシングとバーンレートに基づく SLO アラートで性能低下を早期に検知します。著者は、長期的にシステムを高速に保つのはチームの文化だと強調します。全員がレイテンシに責任を持ち、設計レビューとリリース工程の両方で性能を検討します。

## [Can AI Agents Build Real Stripe Integrations?](https://stripe.com/blog/can-ai-agents-build-real-stripe-integrations)

Stripe は、AI エージェントだけで決済連携を最後まで組み上げられるかを調べました。決済では「ほぼ正しい」連携でも失敗だからです。実際のプロジェクトを模した 11 の環境でベンチマークを構築し、ソースコード、データベース、スクリプト、テスト用 API キーを用意しました。評価には API と UI の自動テストを使います。タスクは、バックエンドのみ（データ移行や API バージョンのアップグレード）、フルスタック（回答の提出にブラウザーが必要）、Checkout やサブスクリプションなどの 1 機能を掘り下げる「gym」の 3 つに分かれます。すべてのモデルが goose ベースの同じハーネスで動作し、MCP サーバーがターミナル、ブラウザー、ドキュメント検索を提供します。

結果は予想を上回りました。Claude Opus 4.5 はフルスタックの 4 タスクで平均 92％、GPT-5.2 は gym の 2 タスクで 73％ を記録して首位でした。エージェントは古い Card Element 連携を Checkout に移行し、Stripe Link で自らテスト取引を完了し、既存の Checkout 画面から API パラメーターの 80％ 超を正しく逆算しました。それでも曖昧な状況の扱いは苦手でした。たとえば、ダミーデータが原因の 400 エラーを、エンドポイントが正常に動いた証拠とみなしました。ブラウザー操作が止まったとき、ページを再読み込みするだけで進めるのに、諦めることもありました。Stripe は、コミュニティとともにエージェント向けツールを改善するため、このベンチマークを同社の AI Toolkit で公開しました。作成中にもドキュメントの誤りをいくつか見つけ、修正できました。

### Bonus

**画像：**
![CPU vs GPU vs TPU](https://substackcdn.com/image/fetch/$s_!SFnp!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdf0d363e-62b7-4b3f-940d-d19f7a55c610_3000x3900.png)
![How OAuth 2 Works](https://substackcdn.com/image/fetch/$s_!ipY-!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2931d40e-cce8-4ecd-a520-b5f80679c315_2528x3626.png)
![How Distributed Tracing Works at the High Level?](https://substackcdn.com/image/fetch/$s_!Ehq9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4f417b56-c66c-45fd-8308-dab9af381ced_2252x2752.png)
![Top 4 API Gateway Use Cases](https://substackcdn.com/image/fetch/$s_!4UUW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0357d808-5db9-4e18-8262-8dee58fd697d_2508x3000.jpeg)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

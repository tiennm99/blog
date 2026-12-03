---
title: "Newsletter #35"
date: 2025-07-24
tags: [ "AI-Assisted", "Redis", "Valkey", "Open Source", "Testing", "SOLID", "WebAssembly" ]
categories: [ "Newsletter" ]
---

*Newsletter #35 をお楽しみください。*

## [The magic of software; or, what makes a good engineer also makes a good engineering organization](https://moxie.org/2024/09/23/a-good-engineer.html)

Moxie Marlinspike は、ソフトウェア開発は科学と工学が交わる領域であり、構想から実装へ一方的に進むのではなく、構想と技術への理解が互いに影響すると考えています。例は 1980 年代のゲームに見られた「カラーサイクル」（color cycling）のアニメーションです。決まったアイデアを実装したのではなく、プログラマーがインデックスカラーの仕組みを深く理解し、想定外の使い方をした結果として生まれました。著者によれば、優れたエンジニアは好奇心を持ち、抽象化をブラックボックスにせず、その理解から製品の新しい可能性を見いだします。

組織全体にも同じことが言えます。チームが分断され、互いをブラックボックスとして扱うと、大きな変化に必要な全体像をつかむ力が失われます。著者は Skype がモバイルへの移行に苦戦した例を挙げます。大手テック企業の組織構造を機械的にまねることにも警鐘を鳴らします。現行の組織構造のおかげで成功したのではなく、その構造にもかかわらず成功した企業が多いからです。エンジニアも組織も、知識を個別の区画に閉じ込めず、好奇心を育ててチームを越えた理解を促すべきだというのが結論です。

## [Redis Is Open Source Again. But Is It Too Late?](https://blog.abhimanyu-saharan.com/posts/redis-is-open-source-again-but-is-it-too-late)

2024 年 3 月、Redis は、クラウド事業者が還元なしに Redis サービスを商用提供するのを防ぐため、BSD ライセンスを離れ、RSALv2 と SSPLv1 のデュアルライセンスへ移行しました。反発は大きく、Amazon と Google は、Linux Foundation の支援のもと Redis 7.2.4 からフォークした Valkey を支え、Arch Linux をはじめ多くのディストリビューションが Valkey に移行しました。Redis 8 で同社は方針を転換し、コピーレフト型の真のオープンソースライセンスである AGPLv3 を追加しました。創業者 Salvatore Sanfilippo の復帰も一因です。Redis 8 には従来別モジュールだった JSON、時系列、確率的データ型が組み込まれ、類似検索向けのベクトル集合もベータで追加されました。

ただし著者は、損なわれた信頼を取り戻すのは難しいと考えます。「信頼は何年もかけて築くものですが、一瞬で失うことがあります。」すでに多くのチームが基盤を Valkey へ移し、企業の支援もあって Valkey の勢いは続いています。一方、Redis Ltd. が三つのライセンスの選択肢に RSALv2 と SSPLv1 を残しているため、長期的な姿勢を疑う声もあります。現実的には、Valkey 利用者が Redis に戻る理由は少なく、新しいプロジェクトでは Redis 8 も引き続き検討に値します。

## [Write the most clever code you possibly can](https://buttondown.com/hillelwayne/archive/write-the-most-clever-code-you-possibly-can)

Hillel Wayne は、できるだけ「賢い」コードを書くよう勧めます。意外な助言ですが、製品に入れるためではなく、意識的に練習するためです。ここでの「賢さ」は、使い慣れていない言語機能や専門的な概念を使うことを指します。練習には四つの効果があります。強力な機能を組み合わせ、どう作用し合うかを理解できます。なじみのない概念を身につけ、言語を深く理解できます。性能やツールの制約から高度な解決策が本当に必要になったときに備えられます。製品に入れない「小賢しい」コードを同僚と共有することも、交流につながります。

大切なのは、練習を本番コードから切り離すことです。本番では明瞭さと保守性を優先します。著者は責任あるやり方を三つ挙げます。二通りで解いて単純な実装だけを残す、個人用のツールで自由に試す、複雑な実装が実際に優れている場合は丁寧に文書化する、という方法です。例には Python のパターンマッチング、JavaScript の関数合成、pandas のデータ変換があります。リスト内包表記など「凝りすぎ」とされる手法も、実は標準機能を効果的に使っているだけだと指摘します。

## [Semantic Unit Testing](https://www.alexmolas.com/2025/04/09/semantic-unit-testing.html)

セマンティック単体テストは、従来のように入力と期待する出力の組を書く代わりに、大規模言語モデル（LLM）で、関数の実装が docstring の説明に合うかを確認する発想です。著者の仮説では、十分強力なモデルに文脈を十分与えれば、コードを実行せずバグを見つけられます。著者のライブラリ `suite` は Python の `inspect` で関数のソースコードと docstring を取り出し、内部で呼ぶ関数を一定の深さまでたどります。情報を詳細なプロンプトにまとめて LLM に渡し、理由と合否を含む構造化された結果を受け取ります。次の `multiply` 関数は実際には加算するので、モデルが docstring と実装の不一致を指摘します。

この方法は意味の面のレビューを補い、pytest と統合でき、非同期で動作させられます。ローカルモデルを使えばコードを外に送らずに済みます。ただし、著者も限界を認めています。LLM は幻覚を起こすので全面的には信用できず、コストも高くなり得ます。pandas のメソッド一つで約 11 万 2,000 トークンを使った例があります。従来のテスト手法のほうが依然として信頼できます。そのため、セマンティック単体テストは補助的な道具にとどめるべきで、通常の単体テストを置き換えるものではありません。

```python
def multiply(x: int, y: int) -> int:
    """x と y を掛ける"""
    return x + y  # 意図的に誤った実装

tester = suite(model_name="openai/o3-mini")
result = tester(multiply)
# LLM が実装と docstring の不一致を検出します
```

## [SOLID Principles in Java (With Real life Examples)](https://dev.to/chhavirana/understanding-solid-principles-in-java-with-real-life-examples-1ked)

SOLID は、コードを理解しやすく、柔軟で保守しやすくするオブジェクト指向設計の五原則です。記事は Java で書いた料理注文システムを例に説明します。単一責任の原則では、一つの `OrderService` が注文、請求書作成、通知をすべて担当する代わりに、`OrderService`、`InvoiceService`、`NotificationService` に分け、各クラスの役割を明確にします。開放閉鎖の原則では、決済方式ごとに分岐する `PaymentService` ではなく、`PaymentMethod` を定義して `CardPayment` や `UpiPayment` を実装します。既存コードを変更せず、新たな決済方式を追加できます。リスコフの置換原則では、抽象クラス `DeliveryMode` のサブクラス `BikeDelivery` と `ScooterDelivery` が親クラスの契約を守るため、入れ替えてもエラーが起きません。

インターフェース分離の原則では、注文受付、栄養情報、フィードバックをすべての飲食店に要求する `RestaurantPartner` を、`OrderAcceptance`、`FeedbackHandler`、`NutritionInfoProvider` に分けます。小さな店は関係する機能だけを実装すれば済みます。依存関係逆転の原則は、`OrderNotifier` が具体クラス `EmailService` ではなく、抽象インターフェース `Notifier` に依存する例です。`SmsService` やほかの手段に容易に差し替えられます。全体を通じたメッセージは、SOLID は理論だけのものではなく、きれいで拡張しやすく、新しい要件にも対応しやすいコードを書くための実践的な道具だということです。

## [A year on, Valkey charts path to v9 after break from Redis](https://www.theregister.com/software/2025/05/15/a-year-on-valkey-charts-path-to-v9-after-break-from-redis/852499)

物議を醸したライセンス変更を機に Redis から分かれて 1 年、Valkey は活発に開発されています。Redis を離れる動きを主導した AWS のプリンシパルエンジニアで Valkey の共同メンテナーの Madelyn Olson は、8.1 をリリースしたと述べます。8.0 では、Redis の経営陣がかつて退けたスロット別統計を追加し、可観測性を高めました。8.2 は出さず、「より踏み込んだ」変更を取り込むバージョン 9 を準備しています。全バージョンを最低 3 年、メジャーバージョンごとの最後のマイナー版を 5 年サポートし、企業が求める長期の安定性に応えます。

Olson は、メンテナーと技術運営委員会を拡充し、Valkey を「単一ベンダーのプロジェクトにしない」という目標を強調します。Percona の Ricardo Dias らが現在は専任で参加しています。自身は最初の半年で燃え尽きたと認め、責任を分担すれば繰り返さずに済むと考えています。Valkey はテレメトリーを収集せず、利用者やマネージドサービス事業者の直接の意見に頼ります。Valkey の歩みからは、開かれた運営とコミュニティの支えがあれば、オープンソースプロジェクトは持続的に成長できると分かります。

## [Stack Overflow is almost dead](https://blog.pragmaticengineer.com/stack-overflow-is-almost-dead)

かつて何百万人もの開発者が利用した Stack Overflow は大きく衰退しています。サイトのクエリツールによると、2025 年 5 月の月間質問数は、2009 年の開設時と同程度まで減りました。衰退には複数の段階があります。2014 年からモデレーションツールが改善され、質問が早く閉じられ、「質の低い」投稿も一斉に削除されました。多くの人、特に初心者が歓迎されていないと感じました。2020 年のパンデミック中は、在宅の開発者が同僚に尋ねる代わりにネットで調べ、一時的にトラフィックが増えました。その後すぐに減少へ転じたのは ChatGPT 登場の 2 年前で、構造的な問題があったことを示します。2021 年には Prosus が Stack Overflow を買収しました。

決定的だったのは 2022 年 11 月の ChatGPT の登場です。LLM はより速く丁寧に、著者によれば同程度の品質で回答できたので、質問数は急落しました。皮肉にも LLM は Stack Overflow 自体のデータで学習していました。著者が問うのは、衰退が続くかではなく、いつ閉鎖するか、あるいははるかに安く売却されるかです。ただし開発者が互いに助け合う需要は、Discord サーバーやチャットグループ、新しいプラットフォームを通じて残ります。

## [Why I use WebAssembly](https://nasso.dev/blog/why-i-use-wasm)

著者が WebAssembly（WASM）を選ぶ最大の理由は、アプリケーションの状態管理が簡単になることです。ユーザーの端末で処理すれば、進捗を確認するためにサーバーへ繰り返し問い合わせずに済み、複雑なポーリングやストリーミングを避けられます。既存のネイティブコードも活用できます。Figma は C++ 製のベクター描画エンジンを WASM にコンパイルし、読み込み時間を 3 分の 1 にしました。ブラウザーで動く FFmpeg なら、ファイルをどのサーバーにも送らず、完全にオフラインで変換できます。

さらに著者は、WASM を基幹ロジックを複数の環境で共有する「汎用バイナリ形式」と考え、Web も対応先の一つと捉えます。著者のプロジェクトである音楽制作ソフト（DAW）の Nema Studio は、ネイティブ版と Web 版でコアを共有します。製品戦略は二段階です。一般の利用者は機能の約 80〜90% を備える Web 版を試し、本格的に使う人は機能がそろったネイティブ版を入手します。「最初から常連である人はいない」ので、インストール不要の Web 版がネイティブ版への入り口になります。Chromium を同梱せず OS の WebView を使う Tauri も、Electron より軽い選択肢として挙げています。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

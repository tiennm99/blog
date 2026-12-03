---
title: "Newsletter #57"
date: 2025-09-30
tags: ["AI-Assisted", "Agentic AI", "Career", "Monorepo", "Distributed Systems", "Code Quality", "Java"]
categories: ["Newsletter"]
---

*~~この記事は、[iFlow Platform](https://platform.iflow.cn/docs/api-mode) 上の `qwen3-coder` を、[Claude Code Router](https://github.com/musistudio/claude-code-router) 経由で使って作成しました。~~ Newsletter #57 をお楽しみください。*

## [Agentic AI has changed my career](https://medium.com/@elliotgraebert/agentic-ai-has-changed-my-career-2c6e3dd29708)

Skydio のエンジニアリングディレクター Elliot Graebert は、早く管理職になったため、キャリアを通じてほとんどコードを書いてこなかったと打ち明けます。約 4 か月前、同社のドローン群を制御する数百万行のモノレポで「vibe coding」を始め、今では貢献数の上位 5 人に入り、多いときには 1 時間に 10 件のプルリクエストを出しました。著者は二つのやり方を区別します。Windsurf や Cursor でのバイブコーディングは AI とのペアプログラミングに近く、数秒単位で作業し、常に注意を向けます。エージェント型 AI は熱心なインターンに仕事を任せるようなもので、数分単位で進み、作業が終わったら戻ってきます。当初はエディター一つで小さな UI のバグを直すのに通常の 0.5 倍の速さでした。難しいバグに Gemini、Claude、GPT をそれぞれ使う三つの環境で同時に取り組むと 1.5 倍になり、コード規約やテストの実行コマンドを Windsurf Rules のコンテキストファイルに記録し、AI がつまずくたびに改良すると 3 倍になりました。

10 倍に跳ね上がったのは、指示からプルリクエストまで進める自動化環境 Coder Tasks と、二つの MCP を組み合わせたときです。GitHub 用の MCP は issue の読み取りとプルリクエストの作成に使い、CI と Vercel のプレビューが起動します。Playwright 用の MCP では AI がブラウザーを開き、バグを再現し、修正して再確認します。エージェント型 AI がうまくいくのは、人間が返答しなくてもフィードバックループが回るときです。この形で数十件を同時に進められるようになり、例えばデータの絞り込みコンポーネントの移行を丸ごと 1 日で終えました。AI がすべてを解決するわけではなく、ツールへの投資が必要です。著者が最も面白いと感じたのは、デザイナー、プロダクトマネージャー、試験飛行チームも製品に直接貢献できることです。

## ~~[The Evolution Of Garbage Collectors From Javas CMS To ZGC And A JVM Vs Go Vs Rust Latency Shootout](https://codemia.io/blog/path/The-Evolution-of-Garbage-Collectors-From-Javas-CMS-to-ZGC-and-a-JVM-vs-Go-vs-Rust-Latency-Shootout)~~

~~メモリ管理は、特に Java、Go、Rust のような言語で重要なテーマです。この記事は Java の従来の Concurrent Mark-Sweep（CMS）から現代の Z Garbage Collector（ZGC）まで、ガベージコレクター（GC）の進化を見ていきます。~~

~~ZGC はアプリケーションの停止時間を大きく短縮し、ヒープサイズにかかわらず 10 ms 未満に抑えることを目指します。CMS のような従来世代の GC とは、性能面で大きな違いがあります。~~

~~プラットフォーム間のレイテンシーも比較しています。~~
~~- JVM（ZGC 使用時）：GC の設計改善で停止時間を大幅に短縮します。~~
~~- Go：並行処理と三色マーキングのアルゴリズムによって低遅延の GC を実現します。~~
~~- Rust：所有権モデルにより GC を必要とせず、GC の負担なしに予測しやすい性能を得られます。~~

~~**要点**~~
~~- ZGC はアプリケーションの停止時間を 10 ms 未満に短縮します。~~
~~- Go は効率の良いマーキングで遅延を抑えます。~~
~~- Rust は所有権モデルによって GC を不要にします。~~
~~- 言語の選択は性能と利用者体験に大きく影響します。~~

## ~~[New in Java25: Generational Shenandoah GC is no longer experimental](https://theperfparlor.com/2025/09/14/new-in-java25-generational-shenandoah-gc-is-no-longer-experimental/)~~

Java 25 では世代別 Shenandoah が正式に実験段階を終え、本番環境で使えるようになりました。Shenandoah は Java 12 で登場した低停止時間のガベージコレクターで、アプリケーションとほぼ並行して動きます。Java 24 で試験導入された世代別の方式は、メモリを若いオブジェクトと古いオブジェクトの領域に分けます。多くのオブジェクトは早く寿命を迎えるので、長生きするオブジェクトを無駄に走査し直さずに済み、性能が上がりメモリ消費も減ります。

Java 25 ではこの機能が安定化し、多くのバグ修正に加え、ガベージコレクションの負担軽減、領域管理の効率化、ツールとログの改善が行われました。記事によれば、世代別 Shenandoah は実用に足る段階に達し、有効にするのに `-XX:+UnlockExperimentalVMOptions` フラグはもう必要ありません。Java のガベージコレクション最適化にとって重要な前進です。

## [If all the world were a monorepo](https://jtibs.substack.com/p/if-all-the-world-were-a-monorepo?utm_source=tldrnewsletter)

Julie Tibshirani は、R の中央パッケージリポジトリ CRAN での経験を振り返ります。CRAN は更新を受け入れる前に、提出されたパッケージと、それに依存するすべてのパッケージを検査します。著者が API に破壊的変更を入れた `grf` 2.0 を公開しようとしたときは、下流の `policytree` を更新するまで公開が止まりました。最初は「なぜ他人のコードまで気にしないといけないのか」と思いました。やがて単に速度と安定性のバランスが違うだけではなく、保守における「徹底した共感」なのだと気づきます。モノレポの発想と同じく、ライブラリ作者は利用者のコードにも責任を持ちます。

Elasticsearch で働いた頃は、個々のプロジェクトにアップグレードを任せた結果、何千ものプロジェクトが何年も旧版のままでした。Databricks の大規模移行では、依存する側の修正も含めてエンジニアリングチームが最初から最後まで責任を持つと、完了率が目に見えて上がりました。R のパッケージでは、npm や PyPI などに比べて API の一貫性が低くても許容されます。その一方で、利用者は依存関係をほとんど苦労なく更新できます。他のエコシステムも考えてみる価値のある教訓です。

## [9 Software Architecture Patterns for Distributed Systems](https://dev.to/somadevtoo/9-software-architecture-patterns-for-distributed-systems-2o86?=&aid=recZm2jVus1yqUHWw)

記事は分散システムによく現れる九つのアーキテクチャパターンを紹介します。実際の設計に役立ち、システム設計の面接にもよく出ます。通信のパターンには、中央の調整役を置かずにノード同士が直接やり取りする Peer-to-Peer があり、ファイル共有やブロックチェーンで使われます。API Gateway は裏側のサービスへの統一窓口で、マイクロサービスのセキュリティと負荷分散を担当します。Pub-Sub はブローカーを介して送信側と受信側を切り離し、リアルタイムメッセージング、イベント駆動型システム、IoT に向きます。Request-Response ではクライアントが要求し、サーバーが対応する応答を返します。REST API やウェブアプリで一般的で、同期的な実行を必須とするパターンではありません。

データ管理と処理には、監査と再生ができるよう状態を不変のイベント列として保持する Event Sourcing（金融システムでよく使われる）、複数のデータソースを抽出・変換・ロードして、分析や移行用のウェアハウスに集約する ETL、一括処理で効率を上げるバッチ処理、金融・IoT・サイバーセキュリティなどで連続するデータをリアルタイムに処理するストリーム処理、中央の調整役でサービス間の作業の流れを管理するオーケストレーションがあります。それぞれの強みとトレードオフを理解すれば、要件が変わっても信頼でき、拡張や保守のしやすいシステムを作れると著者は述べます。

## [Sort Lines in Source Code](https://testing.googleblog.com/2025/09/sort-lines-in-source-code.html?=&aid=recV8wgDMqTb7Hwko)

Google Testing Blog で Kyle Freeman が「Tech on the Toilet」をもとに書いた記事は、よくある場面から始まります。設定ファイルの末尾で二人プレイを有効にしたのに、ゲームを起動すると機能が見当たりません。`enable_two_players` フラグが異なる値で二度宣言されており、行がばらばらだと気づきにくいのです。並べ替えると重複行が隣り合い、問題がすぐに見つかります。リストやソースコードの行を整列させると読みやすく、保守しやすくなり、バグも防ぎやすくなります。

これを自動化するツールとして keep-sorted（[github.com/google/keep-sorted](http://github.com/google/keep-sorted)）を紹介しています。並べ替えたい行をコメント `keep-sorted start` と `keep-sorted end` で囲み、`keep-sorted [file1] [file2] ...` を実行します。pre-commit に組み込めばコミットごとに実行できます。大文字と小文字を区別しない並べ替え、数値順、接頭辞順、正規表現も指定できます。例えば `by_regex` で Go の配列を行末コメントに従って並べ替えられます。重要な注意点として、並べ替える前に、依存関係の読み込み順のように元の順序に意味がないかを必ず確認します。

## [Rating 26 years of Java changes](https://neilmadden.blog/2025/09/12/rating-26-years-of-java-changes/)

Neil Madden は、1999 年の Java 1.1.8 から Java 25 まで、Java を使った 26 年を振り返り、言語とコアライブラリの変更を主観で採点します。UI、グラフィックス、仮想マシン、GC は対象外です。高評価は java.util.concurrent（10/10、設計が優れており、元のコレクションクラスの代わりに使われる）、try-with-resources（10/10、例外処理が大幅に安全になった）、レコード（10/10、「ずっと前からあるべきだった」）、UTF-8 の既定化（10/10、文字コードのバグを一度に数千件解消）です。ジェネリクスは 8/10、型推論の `var` は 9/10 でした。Collections Framework は 4/10、ラムダ式もスタックトレースが読みにくいことで 4/10、switch 式は小さく快適な改善として 6/10 です。

一方、NIO は API が煩雑で 0/10、Streams は複雑で並列処理への期待をあおりすぎ、資源も漏れやすいとして 1/10 で、現代の Java 最大の失敗の一つと呼ばれています。暗号 API は誤用しやすいため 1/10 です。最も低いのはモジュールの -10/10 で、混乱が大きい割に実益がごく少ないとしています。仮想スレッドには期待しているものの、採点にはまだ十分な実績がありません。定期リリース、パターンマッチング、耐量子暗号にも触れ、読者に採点への意見を募って締めくくります。


## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![Python vs Java](https://substack-post-media.s3.amazonaws.com/public/images/aa5ea98b-c832-429d-8e48-63f25b7feb5a_3000x3900.jpeg)
![Design Patterns Cheat Sheet](https://substack-post-media.s3.amazonaws.com/public/images/4863d93c-ca2a-4b5a-b0b4-fe3621a6c184_2250x2920.png)
![Design Patterns Cheat Sheet](https://substack-post-media.s3.amazonaws.com/public/images/d6d04f12-2adc-4d8e-a9ca-2de16399066f_2250x3376.png)
![CI/CD Simplified Visual Guide](https://substack-post-media.s3.amazonaws.com/public/images/a370bb6a-82d3-45ad-b6f4-a2a9a4317402_800x1099.jpeg)
![How Apache Kafka Works?](https://substack-post-media.s3.amazonaws.com/public/images/5d9faeeb-3428-44c8-94fd-4b52fc287da3_3000x3900.png)
![Load Balancers vs API Gateways vs Reverse Proxy](https://substack-post-media.s3.amazonaws.com/public/images/45136e24-79ee-4c6d-a53a-89df6afebef6_3000x3900.png)
![Understanding Load Balancers: Traffic Management at Scale](https://substackcdn.com/image/fetch/$s_!4Uyj!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1a1213e2-86cb-4fa8-bf72-e37ffe0da44d_2250x2624.heic)

*全体としては簡潔にまとまっていて、かなり満足です。Claude のモデルを使う Claude Code と比べると 8 割くらいでしょうか。無料なので、かなり気に入りました :)))*

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

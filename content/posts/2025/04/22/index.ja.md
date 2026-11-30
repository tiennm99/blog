---
title: "Newsletter #13"
date: 2025-04-22
tags: ["AI-Assisted", "Newsletter", "Distributed Systems", "Java", "Spring Boot", "gRPC", "Performance"]
categories: [ "Newsletter" ]
---

*Newsletter #13 をお楽しみください。*

## [Designing a Distributed ID Generator](https://siddharthsabron.in/blog/id-generator/)

記事は、分散システム向けに Snowflake 方式の 64 ビット ID 生成器を作る方法を説明します。データベースの自動採番（auto-increment）のような中央の調整役は不要です。まず、著者は主キーにランダムな文字列を使わないほうがよい理由を説明します。文字列の比較は数値より遅く、インデックスが大きくなります。また、B 木にランダムな値を挿入すると、断片化が進み、データアクセスの局所性が下がります。時刻とともに増加する数値 ID なら、インデックスを小さく保て、新しいレコードはたいてい木の末尾近くに追加されます。

記事の中心は ID の構成です。任意に選んだエポックからの経過ミリ秒に 41 ビット（約 69 年分）、シャード ID に 10 ビット（最大 1,024 シャード）、連番に 12 ビット（シャードごとに 1 ミリ秒あたり 4,096 ID）を割り当て、ビットシフトと OR で結合します。著者は、連番のオーバーフロー、時計のずれ、シャード ID の割り当てなど、本番投入前に対応すべき点も率直に挙げています。主キーのデータ型の選択が、なぜ性能に直接影響するのかを理解できる記事です。

## [3,200% CPU Utilization](https://josephmate.github.io/2025-02-26-3200p-cpu-util/)

Joseph Mate は、Java サーバーに SSH で入ることすら難しくなった過負荷障害を振り返ります。CPU 使用率は 3,200％ に達し、32 コアすべてが使い切られていました。CPU 時間が記録された Java 17 のスレッドダンプから、多数のスレッドが `TreeMap.put()` で止まっていることを突き止めました。原因は、複数のスレッドが同期なしに同じ `TreeMap` へ書き込んだことです。競合状態が起きると内部の赤黒木の構造が壊れて循環が生じ、検索や挿入が無限ループに入ります。この障害が表面化するのは、例外ハンドラーのないスレッドプールや gRPC サービスなどで NullPointerException が握りつぶされた場合に限られます。システムは動作を続け、ログには何も残りません。

著者は実験で障害を再現し、複数の言語で試したうえで対策を提案します。最も簡単なのは `Collections.synchronizedMap` でラップするか、スレッドセーフなデータ構造に切り替えることです。また、NPE が起きた際のアラート、異常な CPU 使用率の監視、Executor への例外ハンドラーの登録、丁寧なコードレビュー、静的解析、マルチスレッドのテストといった多層の対策を重視しています。競合状態はデータを壊すだけでなく、深刻な性能障害にもつながります。

## [A map metaphor for architectural diagrams](https://www.giorgiosironi.com/2025/02/maps-metaphor-for-architectural-diagrams.html)

Giorgio Sironi は、アーキテクチャ図を地図として捉えることを提案します。地図は現地そのものではありません。モデルは細部を省くためどれも「間違って」いますが、特定の作業に必要な側面に絞れば役に立ちます。地形図や行政地図のように、各図は主な情報の観点を一つに絞るべきです。コードが変わるたびに図が古くなるなら、抽象化が足りないのかもしれません。

著者は、Miro のようなデジタルホワイトボードで簡素な「地図」を使った経験を紹介します。図は箱と矢印、決定事項を書いた付箋、状態を示す色だけで構成します。決定が増えると管理しづらい Architectural Decision Records（ADR）を保つ代わりに、地図を絶えず更新します。例として、C4 モデルを参考にしたシステムコンテキスト、境界づけられたコンテキストとそこで使う言葉、モジュール間の静的な構造、テスト戦略、オブザーバビリティ、技術スタックの地図を挙げています。地図は技術リードに任せきりにせず、チーム全員で管理し、新しい作業を始めるたびに参照することが大切です。

## [About "Developer philosophy"](https://tryingthings.wordpress.com/2025/02/28/about-developer-philosophy/)

Sorin Costea は、qntm の「Developer philosophy」を読んで考えたことをまとめています。AI 時代にジュニア開発者の居場所はあるのかと問い、若手が仕事の機会に不安を感じていることを取り上げ、かつて海外へのアウトソーシングが増えた時期と比較しています。システムの書き直しを招く状況は一朝一夕に生まれるものではないとしつつも、積み重なった問題は少しずつ対処できることが多いと考えています。書き直しは大きなプロジェクトで、遅延しやすいうえ、遅れると「重要度の低い」部分が見送られ、結局は新たな技術的負債が生まれます。

後半では、元の記事の他の助言にも短くコメントします。よい習慣の自動化は、影響力のある人たちの合意を得てから進めます。境界ケースは 80 対 20 の法則に従い、終盤になって初めて見つかることがよくあります。書き直したコードが最初からシンプルになるとは期待せず、テストしやすく正しそうに見えるコードからも予想外の問題が出る可能性を考えます。元の記事に、現実的でやや懐疑的な視点を加えています。

## [Team learning session: surviving legacy code by J.B. Rainsberger](https://www.giorgiosironi.com/2025/02/team-learning-session-surviving-legacy.html)

Giorgio Sironi は、J.B. Rainsberger の演習「Surviving Legacy Code」を使ったチーム勉強会の進め方を紹介します。設定は、普段 TypeScript を使うチームが、会社の中核となる PHP システムを引き継ぐというものです。テストは不足しているか理解しづらく、コードの「落とし穴」を知る人もほとんどいません。学習目標は、レガシーコードの振る舞いを記述し、理解すること、複数のレベルでテストを書くこと、テストで保護しながら安全にリファクタリングすることです。加えて、新しい言語と、Composer、PHPUnit、PHPStan、PHP-CS-Fixer などの関連ツールも学びます。

チーム全員が 1 台のマシンで作業するアンサンブル形式で、意図的に質を落として書かれた架空のプロジェクトに、週 1 時間ほど、複数回にわたって取り組みます。まずアプリを動かして課題を把握し、ゴールデンマスターの手法で現在の振る舞いを記録します。結果を再現できるよう、乱数シードの扱いにも注意します。その後、より低いレベルのテストを書き、テストする単位を切り出します。架空のコードで締め切りの圧力もないので、分からないところを率直に認められます。各回の最後に振り返りを行い、学んだことと次に探ることを記録します。

## [Trimodal Nature of Tech Compensation in the US, UK and India](https://newsletter.pragmaticengineer.com/p/trimodal)

The Pragmatic Engineer の Gergely Orosz は、Levels.fyi の 20,000 件を超えるデータを使い、米国、英国、インドのテック業界の報酬に「3 つの山」があるという三峰性（trimodal）のモデルを検証します。このモデルでは、大半の一般企業が Tier 1、Big Tech が Tier 2、トップクラスのスケールアップ企業やヘッジファンド、クオンツ取引会社が Tier 3 です。米国では、若手とシニアのどちらでも、Tier 2 と Tier 3 は中央値と第 75 パーセンタイルで Tier 1 の約 2 倍を支払う傾向があります。Tier 2 と Tier 3 の報酬水準はかなり重なっています。

記事は、各グループで報酬が最も高い企業を挙げ、いくつかの傾向を示します。ヘッジファンドは株式を付与しませんが、年末の現金賞与が非常に大きいため、現金報酬で Big Tech を上回る唯一のグループです。英国ではヘッジファンドや金融会社が上位を占め、インドではシニアエンジニアに 1,000 万ルピー以上を支払う企業もあります。未上場企業の株式で総報酬が高くなる場合もありますが、リスクも伴うと著者は述べています。報酬市場を知り、キャリアの方向を考える際の参考になります。

## [9 Software Architecture Patterns for Distributed Systems](https://dev.to/somadevtoo/9-software-architecture-patterns-for-distributed-systems-2o86)

Soma の記事は、分散システムでデータの流れと通信を管理する 9 つの代表的なアーキテクチャパターンを概観します。システム設計の面接でもよく扱われるテーマです。最初に、中央の調整役を置かずノード同士が直接通信する Peer-to-Peer、認証、レート制限、背後のサービスへのルーティングを担う共通の入口である API Gateway、トピックを介して非同期で通信する Pub-Sub、クライアントとサーバー間で昔から使われる同期型の Request-Response、すべての状態変更をイベントの列として保存する Event Sourcing を紹介します。

残る 4 つは、データ処理と調整を中心にしたパターンです。データを抽出、変換、ロードする ETL、データをまとまりごとに処理する Batching、データをリアルタイムに連続処理する Stream Processing、中央のコンポーネントがサービス間のワークフローを調整する Orchestration です。それぞれを短い説明、図、適用例で紹介しています。個々のパターンを詳しく学ぶ前に、基本概念を手早くつかめます。

## [Extending Java APIs - Add Missing Features Without the Hassle](https://foojay.io/today/extending-java-apis-add-missing-features-without-the-hassle/)

Shai Almog は、Java の新しいバージョンを待たず、既存のクラスに足りないメソッドを追加できる Manifold の拡張機能を紹介します。拡張するクラスの完全修飾名を含むパッケージに `@Extension` を付けたクラスを書き、static メソッドの第 1 引数に `@This` を付けます。たとえば `Collection` に直接 `map()` を追加すれば、`stream()` の呼び出しを省けます。Manifold は対象クラスを実際に変更せず、コンパイル時に呼び出しを拡張メソッドへの呼び出しに置き換えるため、実行時に中間層を追加しません。後に Java が同じシグネチャのメソッドを追加した場合は、そのメソッドが優先されるため、スムーズにアップグレードできます。

Manifold には、コレクション、`String`、I/O、JSON の拡張ライブラリもあり、`removePrefix()` や `padStart()` などを使えます。配列にも `isEmpty()` などのメソッドが加わります。さらに記事は、`@Structural` を使う構造的インターフェースを紹介します。implements 宣言を必要とせず、自分で定義した共通のインターフェースを通じて `String` と `Collection` を扱えます。これによって、Java に構造的型付け言語のような性質が加わります。Java をより簡潔に書きたいときの選択肢です。

## [How Spring Boot Reloads Configuration Without Restart](https://medium.com/@AlexanderObregon/how-spring-boot-reloads-configuration-without-restart-4d9dc9e8b926)

Alexander Obregon は、Spring Boot アプリケーションを再起動せずに設定を更新する仕組みを説明します。デフォルトでは、設定は起動時にだけ読み込まれます。実行中に変更を反映するには、一般に Spring Cloud Config Server から設定を取得し、更新対象の Bean に `@RefreshScope` を付け、Actuator の `/actuator/refresh` エンドポイントから更新を起動します。

記事は、内部で起こる処理を詳しく説明します。エンドポイントが呼ばれると、Spring は `RefreshEvent` を発行し、`ConfigurableEnvironment` が外部の設定ソースから取得した値で更新されます。`@RefreshScope` の Bean は CGLIB で作ったプロキシに包まれており、いったん無効化され、次に呼ばれたときに新しい設定で作り直されます。更新できる Bean の外にあるプロパティは、再起動後に初めて反映されます。複数インスタンスの構成では、Spring Cloud Bus が RabbitMQ や Kafka などのメッセージブローカーを使い、`/actuator/bus-refresh` 経由で更新イベントをすべてのサービスに一斉に届けます。アノテーションを習慣で使うだけでなく、仕組みを理解できる記事です。

## [Building High-Performance RPC Services with gRPC and Spring Boot](https://www.javacodegeeks.com/2025/03/building-high-performance-rpc-services-with-grpc-and-spring-boot.html)

Eleftheria Drosopoulou は、Spring Boot に gRPC を組み込み、高性能な RPC サービスを作る方法を説明します。gRPC は Google のオープンソース RPC フレームワークで、通信に HTTP/2 を使い、インターフェースを Protocol Buffers で定義します。JSON より小さいバイナリ形式、HTTP/2 の多重化、双方向ストリーミング、`.proto` ファイルからのクライアントとサーバーのコードの自動生成といった特徴から、マイクロサービス同士の通信に適しています。著者は、プロトコル、データ形式、性能、ストリーミング、使いやすさの観点から、gRPC、REST、WebSockets を表で比較しています。

実践編では、`grpc-spring-boot-starter` ライブラリの追加、`.proto` ファイルでのサービス定義、Maven プラグインによる Java クラスの生成、サービスの実装、gRPC サーバーの設定、アプリケーションの起動という手順を紹介します。最後に、技術の選び方を示しています。高い性能と双方向ストリーミングが必要なマイクロサービスには gRPC、シンプルな CRUD API でブラウザーとの互換性が必要なら REST、接続を維持する必要があるリアルタイム通信には WebSockets が向いています。Java 開発者が gRPC を試す出発点になります。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![Latency and Partition Tolerance in Distributed Systems](https://substack-post-media.s3.amazonaws.com/public/images/39f5b04d-ad39-4bbe-a32f-f47792d4ef62_2250x2682.png)

## Bonus 2：[ByteByteGo](https://bytebytego.com/) の面白い動画

[8 Most Important Tips for Designing Fault-Tolerant System](https://www.youtube.com/watch?v=3Lis4w4_bBc)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

---
title: "Newsletter #8"
date: 2025-03-24
tags: ["AI-Assisted", "Newsletter", "Distributed Systems", "Databases", "Microservices", "Infrastructure", "System Design"]
categories: [ "Newsletter" ]
---

*Newsletter #8 をお楽しみください。*

## [Let's deadlock all the things](https://info.michael-simons.eu/2025/02/05/lets-deadlock-all-the-things/)

Michael J. Simons は、Java の古い `HttpURLConnection` から `HttpClient` にコードを移した際に犯した「初歩的な」ミスを振り返ります。`HttpClient` には、Jackson で大きな JSON を書き出すときなどに、リクエストボディへ直接書き込むための出力ストリームが用意されていません。そこで著者は `PipedInputStream` と `PipedOutputStream` をつなぎ、同じスレッドで読み書きしました。JavaDoc には、この使い方でデッドロックが起こり得ると明記されていました。最初のテストではデータが小さく、問題なく動きましたが、送信データが既定の 1,024 バイトのバッファを超えると、スレッドが停止したままになります。繰り返せば、システムのスレッドはすべて使い果たされます。

著者によると、過信を抑え、他の人にコードを見てもらい、境界ケースを入念にテストすれば、このミスは防げたかもしれません。AI はテストデータの生成には役立ちそうですが、API の使い方の誤りを見抜くのは難しく、IntelliJ ですら警告を出しませんでした。最終的な解決策は、2 つのストリームを別々に作り、読み取り側と書き込み側のどちらのスレッドでもない場所で接続し、専用の仮想スレッドで書き込んで、そのスレッド内で出力ストリームを閉じることです。ドキュメントをよく読み、使っている API のスレッドモデルを理解することの大切さを学べる、駆け出しのプログラマー向けの事例です。


## [Engineers who won't commit](https://www.seangoedecke.com/taking-a-position/)

Sean Goedecke は、技術的な議論で曖昧な態度を取り、立場を決めずにいることが許されるのは、駆け出しのエンジニアのうちだけだと考えています。会議の参加者の中で最も事情に通じ、スキルや影響力がある立場なら、確信度が 55〜60％ 程度でも意見を述べる必要があります。黙っていると、事情に詳しくない人が推測で判断することになり、発言力だけが大きい一番頼りない人に、チームを悪い案へ引っ張る隙を与えます。結局、難しい技術的判断はマネージャーに押しつけられます。著者はこの態度を率直に臆病と呼び、原因は自分もかつて克服する必要があった、間違うことへの恐れだと述べています。

著者によると、妥当な判断をして外した場合、その頻度が高すぎなければ、マネージャーはたいてい寛容です。所要時間の見積もりを避ける場合も同じです。マネージャーは計画を立てるのに概算が必要で、「場合によります」と答えるだけでは、本人に推測を委ねることになります。例外は、不正確な見積もりを出したエンジニアが罰せられるような有害な職場です。そうした環境で黙っているのは理解できます。また、同じ事情を共有する同僚と意見を交わす際には、考えを固めず、柔軟な姿勢を保ってよいとも述べています。


## [Patterns for building realtime features](https://zknill.io/posts/patterns-for-building-realtime/)

Zak Knill は、あるユーザーによる変更をサーバーから別のユーザーへ能動的に届けるリアルタイム機能について、よく使われる 4 つの設計パターンをまとめています。最も組み込みやすい poke/pull では、サーバーがクライアントに変更を知らせ、クライアントが API を呼び直して最新状態を取得します。多数のクライアントからのリクエストがサーバーに集中しやすく、キャッシュを使ったり送信時刻をずらしたりして軽減できます。Push state は新しい状態を丸ごと送るため、クライアント側で状態の食い違いが起きにくくなります。ただし、状態が大きい場合はスケールしづらく、何が変わったかもクライアントには分かりにくくなります。Push ops は、タスクの `completed` フィールドの更新など、変更操作だけを送るので軽量です。ただし、初期状態を取得する仕組みが必要で、サーバーがクライアントの状態を正確に把握していなければなりません。Event sourcing は発生したイベントそのものを送り、各クライアントがその意味を解釈するビジネスロジックを実装します。

通信には WebSocket、SSE、ポーリングのいずれを使っても、HTTP 経由のクライアントとサーバーの 1 対 1 の接続になります。複数のサーバーインスタンスで水平スケールすると、変更を受け取ったサーバーと、更新を届けるべきクライアントの接続を保持しているサーバーは、たいてい別になります。各インスタンスがデータベースを繰り返しポーリングする代わりに、著者は接続とデータ配信の基盤を Pub/Sub サービスに任せることを提案しています。


## [Optimizing the databases at Quora](https://quoraengineering.quora.com/Optimizing-the-databases-at-Quora)

Quora のエンジニアリングチームは、システムの成長に伴い、膨大なデータを扱いつつユーザーにとっての性能を保つために、データベースをどう最適化したかを紹介します。最初の取り組みは、`user_id` によるシャーディングで負荷を複数のデータベースサーバーへ分散することでした。同時に、よく使われるクエリを分析して適切なインデックスを追加し、不要なクエリを取り除きました。キャッシュは複数の層に設け、アプリケーション層には頻繁にアクセスされるデータ、データベース層にはよく使うクエリの結果を保持し、分散キャッシュには Memcached を使いました。さらに、読み取りと書き込みの経路を分離し、それぞれ独立にスケールできるようにしました。

Quora はこれらの取り組みに加えて、データベースの性能を追跡し、障害を早期に検知するため、包括的な監視とアラートの仕組みに投資しました。性能の最適化は継続して行い、データベース管理の自動化ツールを整えながら、性能とシステムのシンプルさのバランスを常に保つべきだとしています。


## [Failure Mitigation for Microservices: An Intro to Aperture](https://careersatdoordash.com/blog/failure-mitigation-for-microservices-an-intro-to-aperture/)
DoorDash の Cong Ma と Matt Ranney は、マイクロサービスでよく起こる障害の型を分析します。障害がサービス間に広がる連鎖障害、リトライが重なって劣化中のサービスに負荷を加える「リトライストーム」、一部のノードの障害で残りのノードにトラフィックが集中する「デススパイラル」、正のフィードバックループによって自力で復旧できなくなる準安定障害（metastable failure）です。ロードシェディング、サーキットブレーカー、オートスケーリングといった一般的な対策が見られるのは、各サービスの局所的な状態だけです。しきい値の設定も難しく、対策同士を連携させることもできません。著者らは、負荷が増えてから対応するより、予測に基づいてスケールするよう勧めています。

そこで記事は、システム全体を見ながら信頼性を管理できる、FluxNinja のオープンソースプロジェクト Aperture を評価します。Aperture は各ノードのメトリクスを Prometheus に集め、独立して動くコントローラーが YAML で書かれたポリシーに従って SLO からのずれを監視し、各ノードでロードシェディングや分散レート制限を発動します。DoorDash がテスト環境で主要サービスの 1 つに組み込んだところ、Aperture はロードシェディングを効果的に行い、既存の手段より設定も簡単でした。複数サービス間で障害対策を連携させるなど、高度な機能はまだ試していません。


## [Zero Configuration Service Mesh with On-Demand Cluster Discovery](https://netflixtechblog.com/zero-configuration-service-mesh-with-on-demand-cluster-discovery-ac6483b52a51)
Netflix のエンジニアリングチームは、サービスメッシュへの移行を振り返ります。Netflix は 2008 年にクラウド移行を始め、記事によると、動画配信システムは 2010 年からすべて AWS で稼働しています。クラウドネイティブなツールがまだ少なかった頃は、サービスディスカバリー用の Eureka と、プロセス間通信（IPC）用の Ribbon を自社で作りました。このアーキテクチャは 10 年間うまく機能しました。しかし、複数の言語で REST、GraphQL、gRPC が内部通信に混在し、適応型の同時実行数制限やサーキットブレーキングも必要になると、言語ごとに個別のライブラリを保守するコストが高くなりました。Envoy をプロキシに使うサービスメッシュなら、IPC の機能を一か所に集約できます。

大きな障害は、Envoy ではサービスが呼び出すクラスタをすべて事前に宣言する必要があることです。1 つのサービスが数十のクラスタと通信する場合もあり、そのサービスの担当者も全リストを把握しているとは限りません。エンドポイントは数百万に達するので、すべてのクラスタ情報をすべてのプロキシへ配るのも現実的ではありません。Netflix は Kinvolk および Envoy コミュニティと協力し、On-Demand Cluster Discovery を開発しました。未登録のクラスタへのリクエストが来ると、Envoy は一時停止し、CDS 経由でコントロールプレーンに問い合わせ、Eureka のデータをもとに EDS 経由でエンドポイントを取得してから処理を再開します。追加の設定なしで移行できる一方、各クラスタへの最初のリクエストは数ミリ秒遅くなります。そのため、レイテンシに極めて敏感なサービスは、クラスタをあらかじめ宣言するか、接続をウォームアップする必要があります。


## [The Quest to Understand Metric Movements](https://medium.com/pinterest-engineering/the-quest-to-understand-metric-movements-8ab12ae97cda)
Pinterest のチームは、主要な指標が異常に上下したときに根本原因分析（RCA）を行う仕組みの土台となる、3 つの手法を紹介します。原因は OS のアップグレードからデータパイプラインの障害までさまざまです。1 つ目の Slice and Dice は、国、デバイスの種類、Pin の種類などの軸で指標を分け、セグメントのツリーを作って（LinkedIn の ThirdEye に着想を得ています）、各セグメントの異常度を採点します。動画関連の指標で特に有効です。2 つ目の General Similarity は、同じ期間に似た動きをした別の指標を、ピアソン相関、スピアマンの順位相関、ユークリッド類似度、動的時間伸縮法（dynamic time warping）で探します。最初の 2 つの相関手法が特に有用でした。p 値を計算でき、逆方向に動く関係もよく捉えられるためです。ただし、相関だけで因果関係は分かりません。

3 つ目の Experiment Effects は、A/B テストの手順を逆にたどります。対象の指標を指定し、Welch の t 検定とノイズを除くフィルターを使って、その指標への影響が大きい順に実験を並べます。すでに実験基盤に組み込まれ、2,000 近い指標をカバーしています。3 つの方法を組み合わせて繰り返し適用すると、調査範囲を徐々に絞り込めます。今後 Pinterest は、ユーザーのフィードバックを取り入れ、因果探索（causal discovery）で指標間の因果関係を探り、データの探索や可視化を行うツールにも RCA を組み込む予定です。


## [Meta's Hyperscale Infrastructure: Overview and Insights](https://cacm.acm.org/research/metas-hyperscale-infrastructure-overview-and-insights/)
Chunqiang Tang は、Meta のハイパースケールインフラの概要と、そこから得られた教訓を紹介します。こうした規模のインフラを直接構築するエンジニアは少なくても、今日広く使われている技術の多くは、そこから生まれたと述べています。Meta のエンジニアリング文化には 4 つの柱があります。継続的デプロイによる迅速な開発、モノレポや PyTorch、Llama、Presto といったオープンソースプロジェクトを通じた技術のオープンさ、独立したシステム研究所を設けず実稼働システム上で行う研究、共通インフラの標準化（たとえば、各製品のキー・バリューストアを ZippyDB に集約すること）です。生産性を上げるため、Meta は継続的デプロイを大規模に運用し、設定変更は 1 日 10 万件超、サービスの 97％ は完全に自動でデプロイされています。サーバーレス関数を書くエンジニアの数は、従来型のサービスを書くエンジニアより約 50％ 多くなっています。

ハードウェアのコストを下げるため、Meta は世界中のデータセンターを 1 台のマシンと見なし、リージョンをまたいで負荷を自動的に割り当て、移動します。ハードウェアとソフトウェアを一体で設計して低価格のハードウェアの制約を補い、データはホット、ウォーム、コールドに応じてストレージを階層化します。AI では、PyTorch、AI アクセラレーター、ネットワーク基盤から Llama などのモデルに至るまで、スタック全体を一体で設計しています。今の 10 年が終わる前に、データセンターの電力の半分以上が AI に使われると予測しています。


## [Incremental Platforms: Monolithic Modular Architecture](https://newsletter.optimistengineer.com/p/incremental-platforms-monolithic)
Marcos F. Lobo は、SaaS 製品の段階的なアーキテクチャを扱う連載の初回で、モジュラーモノリスを紹介します。コード全体を 1 つのアプリケーションとしてパッケージ化し、デプロイします。その内部は責務が明確なモジュールに分け、明示的に定義したインターフェースと契約を通じて通信します。これにより、モノリスのシンプルさを保ちながら、設計を分離する利点を得られます。そのために著者は、境界を明確に決め、ファサードなどのパターンで内部実装を隠すこと、各モジュールを高凝集かつ疎結合にすること、必要になったときに分離できるよう、モジュールの区分をパッケージ構成に反映することを勧めています。また、CI/CD と組み合わせてユースケースをテストすること、依存性注入やメッセージ、イベントを通じた通信で依存関係を管理することも勧めています。

このアーキテクチャでは、デプロイ用パッケージが 1 つなのでデプロイや運用が簡単で、開発やリファクタリングもしやすくなります。モジュール間の呼び出しはメモリ内で行われるため、ネットワーク越しの呼び出しより速く、トランザクションの整合性も保ちやすくなります。モジュールを境界づけられたコンテキスト（bounded context）で分ければ、ドメイン駆動設計（Domain-Driven Design）にも適しています。著者によると、初期段階のプロジェクト、小規模チーム、整合性を重視するシステムに向いています。事業の要件が変わったときに、マイクロサービスへ段階的に移行するための土台にもなります。


## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い動画

[How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM)


## Bonus 2：[ByteByteGo](https://bytebytego.com/) の面白い画像

![How to Build Idempotent APIs](https://substack-post-media.s3.amazonaws.com/public/images/c3beec9e-cd04-4748-ae7e-3299b42883f6_2360x2824.png)
![12 Algorithms for System Design Interviews](https://substack-post-media.s3.amazonaws.com/public/images/2f632296-4214-4ec8-a1d2-280e9b7f2696_1280x1532.gif)
![How Kubernetes Works?](https://substack-post-media.s3.amazonaws.com/public/images/65a92a81-f2c5-4aed-9faa-35a66124cffe_1283x1536.gif)
![PostgreSQL 101: The Everything Database](https://substack-post-media.s3.amazonaws.com/public/images/a6903386-4b5f-450e-b64d-839c6fdf8238_1280x1601.gif)
![Top 12 Tips for API Security](https://substack-post-media.s3.amazonaws.com/public/images/06c5ad46-faaf-479b-bde3-b5de8033b4e9_1280x1664.gif)


## Bonus 3：[DesignGurus](https://designgurus.io/) の面白い画像

![System Design Master Template](https://www.designgurus.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fdownload%2Fstorage%2Fv1%2Fb%2Fdesigngurus-prod.appspot.com%2Fo%2Fee5726e8e29469477b999c100%3Fgeneration%3D1726724098184989%26alt%3Dmedia&w=3840&q=75&dpl=dpl_3Rx6M949Pc1cQKT3QTdj87FcKNdg)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

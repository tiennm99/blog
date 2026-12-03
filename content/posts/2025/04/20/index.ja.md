---
title: "Newsletter #12"
date: 2025-04-20
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Distributed Systems", "Java", "Networking", "System Design"]
categories: [ "Newsletter" ]
---

*Newsletter #12 をお楽しみください。*

## [Fundamental Techniques for Software Architects](https://www.workingsoftware.dev/fundamental-techniques-for-software-architects/)

Patrick Roos は、ソフトウェアアーキテクトが身につけておきたい約 30 の基本手法を、プロジェクトの段階ごとに整理しています。戦略の段階では、取り組みを事業目標に結びつける Impact Mapping と Wardley Mapping があります。アイデアを形にし、チームの認識をそろえる段階では、Domain Storytelling、Event Storming、Ubiquitous Language、Context Mapping、Bounded Context Canvas に加え、arc42 Q42 や Quality Storming などの品質モデルを取り上げます。意思決定ではアーキテクチャ原則と Architecture Decision Records（ADR）、技術管理では Tech Stack Canvas と Technology Radar、リスク管理では Risk Storming、Technical Debt Records、Threat Modeling を紹介しています。

最後の手法群は、可視化と文書化（C4 Model、arc42、Documentation as Code）、計測と改善（DORA Metrics、aim42、Residuality Theory）に焦点を当てます。各項目には短い説明と例や参考講演が添えられているため、この記事は参照用のマップとして使えます。すべてを適用する必要はありません。業務を理解することから関係者と意思疎通することまで、目の前の課題に合う手法を選べます。

## [The End of Programming as We Know It](https://www.oreilly.com/radar/the-end-of-programming-as-we-know-it/)

Tim O'Reilly は、AI によってプログラマーが職を失うという見方に反論します。物理的な配線、アセンブリ言語、コンパイル言語から、OS、Web、クラウドコンピューティングまで、歴史を振り返ります。新しいツールがあるプログラミングのやり方に「終止符を打つ」たび、ソフトウェアが安くなって需要が増え、プログラマーの数も増えてきました。James Bessen の産業革命に関する研究を踏まえ、労働者が「実践を通じて学び」、新しいスキルを身につけたときに最大の恩恵が得られると述べています。AI ツールを使いこなす若手プログラマーなら、経験が豊富でも変化を拒む人を追い越すことは十分に可能です。

記事は、Sam Schillace、Bret Taylor、Addy Osmani ほか多くの専門家の意見を引きながら、私たちが AI を中心に新しいプログラミングの形を生み出していると指摘します。コンテキストを与え、業務プロセスを深く理解し、プロトタイプを本番環境に持っていくのは、引き続き人間の仕事です。一方で、AI エージェント同士を連携させる技術はまだ初期段階です。AI で生産性が何倍にもなると、プログラムで実現できる範囲が広がり、利用者の期待も高まります。そのため著者は、これはプログラミングという職業の終わりではなく、新たな生まれ変わりだと結論づけています。

## [In defense of simple architectures](https://danluu.com/simple-architectures/)

Dan Luu は、評価額 17 億米ドル、エンジニア約 70 人の Wave での経験を語ります。同社は、PostgreSQL 上で動く Python のモノリスという、ごくシンプルなアーキテクチャで事業を運営しています。モノリスをトラフィック上位 100 サイトに入る規模へ拡大できた例として、Stack Overflow も挙げています。Wave は不具合の多い非同期フレームワークを避けて同期型の Python を選び、時間のかかる処理をキューに入れています。データベーストランザクションの境界が緩いことや、RabbitMQ、Celery、SQLAlchemy の採用など、最適とはいえない判断も率直に認めています。GraphQL と Kubernetes には、国ごとにデータセンターを置く必要があるなど、具体的な事情があって満足しています。

記事の主なメッセージは次のとおりです。今のコンピューターは十分に速く、非常に多くのトラフィックを扱う場合でも、大半のアプリケーションは、より安価で保守しやすいシンプルなアーキテクチャで問題なく動きます。アプリケーションの構成をできる限り簡素にしておけば、通信事業者との連携など、実際に事業価値を生む部分に「複雑さの予算」を使えます。著者は、カンファレンスがもっぱら複雑なマイクロサービスアーキテクチャを扱うせいで、小規模な企業まで必要のない手法をまねてしまうことも批判しています。

## [The trouble with "good enough"](https://newsletter.weskao.com/p/the-trouble-with-good-enough)

Wes Kao は、画家 Josef Albers の言葉を引いて話を始めます。50 人が「赤」という言葉を聞けば、頭に浮かぶ赤は 50 通りあります。同じように、「十分によい」（good enough）の意味も人によって違います。追加で時間をかけても得られる効果が小さくなるところで手を止めるべきだとは、誰もが分かっています。問題は、実際にはまだかなり手前なのに、そこに達したと思い込む人が多く、自分の基準が低いことにも気づかない場合があることです。

著者は具体例を挙げます。機能が「十分によい」と言えるのは、マネージャーがリリースを承認した時点ではなく、顧客に実際に価値を届けられるときです。メールの出来を決めるのは送信ボタンを押したかどうかではなく、内容に十分な説得力があるかどうかです。品質を上げるためにすべての作業へ 30 時間かける必要はありません。最も効果の大きい仕事で、品質をもう少し引き上げます。最後に、自分がどこで早々に「十分」と判断してしまっているか、どこで基準を上げるべきかに気づくための問いをいくつか示しています。

## [Should managers still code?](https://theengineeringmanager.substack.com/p/should-managers-still-code)

James Stanier は、エンジニアリングマネージャーは日常業務でコードを書くべきかという読者の質問に答えます。著者は、「コードに関わること」と「コードを書くこと」を区別します。マネージャーは誰もが、システムの構築方法を理解し、コードや設計文書をレビューし、本番障害のデバッグに参加し、チームメンバーとペアプログラミングを行い、チーム全体のコード品質に責任を持つべきです。主な実装を自分で担うかは状況次第です。会議で頻繁に中断され、ボトルネックになりやすいからです。記事は、低金利時代が終わって組織の階層を減らす動きが進み、多くのマネージャーが技術力を示すよう求められているという背景にも触れています。

それでもコードを書きたいマネージャーには、邪魔されない時間枠を確保する、ペアプログラミングをする、ブランチを手元で動かして丁寧にレビューする、プロトタイプの段階や障害対応でより深く関わる、新しい技術を試して得た知識をチームと共有する、といった方法を提案しています。

## [What is Saga Pattern in Distributed Systems?](https://newsletter.scalablethread.com/p/what-is-saga-pattern-in-distributed)

マイクロサービスでは、注文などの 1 件のリクエストが在庫、決済、配送など複数のサービスを通ることがあります。サービスごとに独立したデータベースがあるため、従来の ACID トランザクションをそのまま適用できません。Saga パターンは、大きなトランザクションを小さなローカルトランザクションの列に分けます。途中で失敗した場合は、補償トランザクション（compensating transaction）を実行し、済んだ処理を業務上打ち消します。

記事は 2 つの実装方法を比較します。オーケストレーションは、処理全体を把握する中央の調整役を置き、エラー処理と監視を簡単にしますが、密結合を招きやすくなります。コレオグラフィーは、サービス同士がイベントを介してやり取りし、中央の調整役が不要です。ただし、エラー処理のロジックが分散し、複雑になります。著者はこのパターンの利点としてデータの整合性、スケーラビリティ、柔軟性を、欠点として複雑さ、エラー処理の難しさ、性能面での追加コストを整理しています。

## [What would happen if we didn't use TCP or UDP?](https://github.com/Hawzen/hdp)

著者は、TCP、UDP、ICMP を使わず、自作のトランスポート層プロトコルでパケットを送るとどうなるのかと考えました。HDP を設計し、raw socket を使うクライアントとサーバーを Rust で実装して、IP パケットの Protocol フィールドの値を順に変えながら macOS のループバックインターフェースで送信しました。大半は成功しましたが、1、2、6 はサーバーに届く前に OS に遮断され、IPSec に属する 50 と 51 は送信を拒否され、256 は 8 ビットの上限を超えます。Linux で同じ実験をすると結果は大きく異なり、raw socket の扱いは OS ごとに違うことが分かりました。

インターネット経由の実験ではさらに奇妙なことが起きました。Digital Ocean のサーバーには最初の 1 パケットだけが届き、その後はすべて消えました。著者は、このプロバイダーが標準外の IP プロトコルに対応しておらず、NAT 機器もポート番号に依存しているためだと考えています。Mac から AWS のサーバーへ送った場合も 1 パケットしか通りませんでしたが、近くにある 2 台の AWS マシン間では HDP が動作し、UDP とのレイテンシ差もわずかでした。2025 年 3 月 1 日の追記によると、NAT を経由しない IPv6 でも成功しました。一部の環境では技術的に可能ですが、著者は TCP か UDP を使うよう勧めています。QUIC のような新しいプロトコルが UDP 上で動くのも、このためです。

## [Scoped Values in Java 24 - Inside Java Newscast #86](https://www.youtube.com/watch?v=7tfUJLUbZiM)

Inside Java Newscast #86 は、Java 24 で 4 回目のプレビューとなる Scoped Values API を紹介します。値を特定の実行スコープに結びつけることで、不変データをメソッド間で安全かつ簡潔に、効率よく共有できます。動画では ThreadLocal と比較し、StructuredTaskScope で作った子スレッドが値の束縛を継承する仕組みを説明します。グローバル変数を避けられ、コードも保守しやすくなります。

## [Java 24 - Better Language, Better APIs, Better Runtime](https://www.youtube.com/watch?v=2NTyzL-9Bfo)

動画は、Java 22 から 24 にかけての主な改善を、言語、API、実行環境（ランタイム）の 3 つの面からまとめています。注目点には、名前なしパターン、モジュールのインポート、Foreign Function & Memory API があり、そのほかにも、Java を開発者にとってより強力で、使いやすく、効率よくする最適化が数多く紹介されています。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![30 Free APIs for Developers](https://substack-post-media.s3.amazonaws.com/public/images/f112df94-df52-4140-98ec-873e5b74d988_1280x1601.gif)
![The Generative AI Learning Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/c3bf4776-744b-4e87-85f8-6dddd6d85597_1280x1566.gif)
![HTTP/1 -> HTTP/2 -> HTTP/3](https://substack-post-media.s3.amazonaws.com/public/images/c1dbb32e-8d1b-4c13-ae48-fe485ad92191_1280x1601.gif)
![Structure of URL](https://substack-post-media.s3.amazonaws.com/public/images/d864f35c-537c-4571-8644-ce20d1a0caa5_1280x1427.gif)

## Bonus 2：[ByteByteGo](https://bytebytego.com/) の面白い動画

[8 Most Important Tips for Designing Fault-Tolerant System](https://www.youtube.com/watch?v=3Lis4w4_bBc)

## Bonus 3：[Redis.io](https://redis.io/) の面白いドキュメント

[Cache and Message Broker for Microservices](https://redis.io/resources/cache-and-message-broker-for-microservices-solution-brief.pdf)

[Caching at Scale With Redis](https://redis.io/wp-content/uploads/2021/12/caching-at-scale-with-redis-updated-2021-12-04.pdf)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

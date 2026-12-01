---
title: "Newsletter #21"
date: 2025-05-08
tags: [ "AI-Assisted", "Java", "JVM", "Garbage Collection", "Concurrency", "Spring Boot", "Payment Systems" ]
categories: [ "Newsletter" ]
---

*Newsletter #21 をお楽しみください。*

## [How to Monitor JVM's Non-Heap Memory Usage](https://www.baeldung.com/java-jvm-monitor-non-heap-memory-usage)

Baeldung の記事は、Metaspace、JIT コンパイラーや GC が使用する領域、ダイレクトバッファーなど、JVM がヒープ外で使うメモリの監視ツールを紹介します。最も簡単なのは `jcmd` です。Native Memory Tracking を有効にして `jcmd <pid> VM.native_memory` を実行すると、領域ごとの予約済み（reserved）とコミット済み（committed）のメモリ量が表示されます。GUI がよければ、jconsole の Memory タブに非ヒープメモリのグラフがあります。VisualVM は Metaspace を表示でき、MBeans と Buffer Pools のプラグインを追加すれば各領域やダイレクトバッファーの内訳も確認できます。

さらに詳しく調べるには、Java Mission Control の MBean Browser で非ヒープメモリの合計を確認できます。この値にはダイレクトバッファーが含まれません。Java 20 からは、JFR で Native Memory Tracking のデータを継続的に記録し、種類別のメモリ消費量を調べられます。JMX Exporter は MemoryMXBean の指標を Prometheus 互換の `/metrics` に公開できるので、既存の監視システムに非ヒープメモリの監視を組み込めます。著者は、簡単な確認には `jcmd` または jconsole、詳細が必要なときには JFR と JMC を使い、監視ツール自体が消費するリソースを考慮するよう勧めます。


## [Unlocking the Power of Interfaces: Creative Approaches in Java](https://gainjavaknowledge.medium.com/unlocking-the-power-of-interfaces-creative-approaches-in-java-635f390a1e0d)

Medium の Real World Java（Gain Java Knowledge）の記事は、Java のインターフェースがクラスの守るべき「契約」であると同時に、コンポーネントを疎結合にし、コードを拡張、再利用、保守しやすくする手段だと示します。八つの活用法の最初は Strategy パターンです。共通するアルゴリズム群のために `PaymentStrategy` のようなインターフェースを定義し、クレジットカードや PayPal などの具体的な実装を実行時に切り替えます。次に、呼び出された側から利用者側のコードを呼び戻すコールバック用インターフェース、Java 8 からラムダ式と組み合わせられる関数型インターフェース、複数のインターフェースの振る舞いを一つのクラスで組み合わせて振る舞いの多重継承を実現する mixin インターフェースを扱います。

残りは、クラス間の結合を弱めるインターフェース経由の依存性注入、Observer パターン、異なる型のオブジェクトを共通のインターフェース型のコレクションに入れるポリモーフィズム、既存の実装クラスを壊さずに振る舞いを追加するデフォルトメソッドです。初心者は短い例を読みながら、インターフェースがよく使うデザインパターンの土台になっていることを学べます。

## [How Java Manages Thread Synchronization with Locks and Monitors](https://medium.com/@AlexanderObregon/how-java-manages-thread-synchronization-with-locks-and-monitors-541ce7c7a0b2)

Alexander Obregon は、Java が JVM レベルでスレッドを同期する仕組みを説明します。各オブジェクトには固有ロック（intrinsic lock）とモニターが結び付いています。スレッドが `synchronized` メソッドまたはブロックに入るにはモニターを取得する必要があり、他のスレッドは待ちます。JVM は競合の度合いに応じて、短時間スピンさせたりスレッドを一時停止したりします。モニターはロック保持中のスレッド、入るのを待つスレッド、`wait()`、`notify()`、`notifyAll()` による通知待ちを追跡します。これらのメソッドはロックを保持しているときだけ呼び出せ、そうでなければ `IllegalMonitorStateException` が発生します。固有ロックは再入可能で、同じスレッドはモニター内部のカウンターによって再び入れます。JVM は負荷を抑えるため軽量ロックを使い、競合が続く場合だけ完全なモニターに「膨張」（inflate）させます。かつて使われた biased locking は JDK 15 から既定で無効です。

後半では、`java.util.concurrent.locks` パッケージの `ReentrantLock` を紹介します。`synchronized` より柔軟で、ブロックせずに取得を試みる `tryLock()`、待機中に割り込める `lockInterruptibly()`、生産者・消費者モデルの容量制限付きバッファーのように、複数の `Condition` で条件ごとの待ち行列を分ける機能があります。内部の AbstractQueuedSynchronizer（AQS）は双方向連結リストと `LockSupport.park()` で待機スレッドを管理します。最も長く待つスレッドを優先する公平ロックにも触れています。オーバーヘッドが増えるため、多くのシステムは既定のモードを使います。

## [Building a Custom Spring Boot Starter for Shared Logic](https://medium.com/@AlexanderObregon/building-a-custom-spring-boot-starter-for-shared-logic-9be5699aff18)

Alexander Obregon は、ログ設定、例外処理、データベース設定などの共通ロジックを各プロジェクトにコピーせず、独自の Spring Boot starter にまとめる方法を解説します。中核は自動設定です。`@AutoConfiguration` を付けたクラスで Bean を宣言し、アプリケーションがすでに Bean を定義していればスキップする `@ConditionalOnMissingBean` や、必要なクラスがクラスパスにあるときだけ有効にする `@ConditionalOnClass` と組み合わせます。Spring Boot 3 以降、このクラスは旧バージョンの `spring.factories` に代わり、`META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports` に登録します。`@ConfigurationProperties` と `@EnableConfigurationProperties` を使えば、利用者は `application.properties` から starter を設定できます。

後半はパッケージ化と配布です。Spring のドキュメントはサードパーティー製 starter に `[tên]-spring-boot-starter` の形式を勧め、公式プロジェクトが使う `spring-boot` という接頭辞は避けるよう案内しています。次に `spring-boot-autoconfigure` と IDE のプロパティ補完を支える設定プロセッサーを依存に追加し、`mvn clean install` でローカル検証してから、社内または公開 Maven リポジトリに配布します。starter は小さく保ち、必須でない依存には `optional` を指定して、利用側のバージョン競合を防ぐとよいといいます。構成が正しく条件も満たされていれば、残りは起動時に Spring が処理します。

## [Real-World Garbage Collection Solutions](https://dzone.com/articles/real-world-garbage-collection-solutions)

DZone のこの記事では、少ないコストで大きな性能改善につながった GC チューニングの事例を紹介します。まず、監視すべき指標は、アプリケーションが実際に処理に使った時間の割合としてのスループット（重要なシステムでは約 99% が目安）、GC 停止に伴う遅延、GC の CPU 時間、応答時間です。記録するには GC ログを `-Xlog:gc*:file=<đường dẫn>`（Java 9 以降）か `-XX:+PrintGCDetails -Xloggc:<đường dẫn>`（Java 8 以前）で有効にし、GCeasy などで分析します。

三つの事例があります。ある保険会社では、ピーク時間帯に full GC が連続していました。メモリを増やしてヒープのサイズを調整すると、スループットが 23% 上がり、GC の CPU 時間は半減しました。倉庫のロボットを制御するアプリケーションは、126 GB のヒープで CMS を使い、ときどき最大 5 分停止していました。G1 に切り替えると、停止は最長で約 2 秒、平均で 198 ms になりました。あるクラウド事業者は、Parallel GC で 40 GB のヒープを二つの世代に均等に割り当てていました。若い世代（young generation）を 1 GB に縮めると、スループットが 99% に上がり、平均遅延は 12 秒から 139 ms に下がりました。Java アプリケーションが遅いときは、GC の分析から始めるべきだと結論づけています。

## [Java Naming Conventions](https://www.baeldung.com/java-naming-conventions)

Baeldung は、Java のコードを明快かつ一貫したものにし、共同作業をしやすくする基本の命名規則をまとめています。クラスは `CustomerAccount` のように役割を表す名詞や名詞句を UpperCamelCase で書き、略語や曖昧な名前を避けます。インターフェースも UpperCamelCase で、`Printable` のように実装クラスが提供する振る舞いを表します。変数は lowerCamelCase、`static final` の定数は `MAX_BALANCE` のように UPPER_SNAKE_CASE で書きます。メソッドは lowerCamelCase で、`deposit()` や `print()` のように動作を示す動詞で始めます。複数の要素を保持する変数や返すメソッドには複数形を使います。

パッケージ名は `com.baeldung.namingconventions` のように逆ドメイン表記の小文字で書きます。コードを整理し、ほかのパッケージと名前が重複しないようにできます。enum 型名は UpperCamelCase、定数は `DayOfWeek.MONDAY` のように UPPER_SNAKE_CASE です。アノテーションもクラスと同様、`@Auditable` のように UpperCamelCase を使います。単純なルールですが、初心者にとって早めに身につけたい基本習慣です。

## [Vibe Coding vs Reality](https://cendyne.dev/posts/2025-03-19-vibe-coding-vs-reality.html)

Cendyne は、Andrej Karpathy の「感覚に任せて」コードを忘れ、大規模言語モデル（LLM）に書かせるという言葉から広まった「vibe coding」に異議を唱えます。空のディレクトリからプロジェクトを組み立てる段階では、Cursor やエージェントモードの GitHub Copilot は見事だと認めますが、プロジェクトが大きくなると勢いは失われます。Claude 3.7 Sonnet では、TypeScript のインターフェースを import せずコピーする、既存のコンポーネントを作り直す、信頼性が求められるロジックをクライアント側に置く、テストを直すべきところでコードをテストに合わせる、重複箇所の一つだけをリファクタリングする、コンテキストウィンドウを超えると無意味な出力になる、といった問題が繰り返し起きました。

根本的な問題は、モデルが新しい知識を学習できず、サーバーログとエンドツーエンドテストの結果など複数のライブ情報を同時に追えず、組織につながる短期記憶や長期記憶を持たないことだと著者は考えます。Claude Plays Pokémon の例でも、コンテキスト更新のたびに引き継ぎメモを渡したのに、同じ失敗を繰り返しました。vibe coding で試作品までの道のりの 80% は進めても、信頼でき、安全で、対価に見合うソフトウェアを作るには、依然として経験のある人が必要だと結論づけます。

## [Sell Yourself, Sell Your Work](https://www.solipsys.co.uk/new/SellYourselfSellYourWork.html)

solipsys.co.uk の短い記事は、技術的に優れた成果を出すだけでは足りないと説きます。部屋にこもって素晴らしい仕事をしても、誰にも知らせなければ、知られることも役立つこともなく、努力が無駄になります。著者は、報告書は退屈で難しく自分の仕事に関係ないと思い、書きたがらない優秀な人を多く見てきました。実際は明快で簡潔に書き、説明する必要があります。誤字や散漫な文章だけでも読者の一部は離れます。仕事を伝えることで、人の時間を節約し、自分の信頼も高められます。

著者は Richard Hamming の講演「You and Your Research」（1986 年）を引用します。仕事を終わらせるだけでは足りず、誰もが自分の仕事で忙しいので、成果を「売り込む」必要があります。相手が仕事を中断してでも読みたくなるように伝え、文章、正式なプレゼン、気軽な会話のいずれも磨きます。起業したとしても、自社の製品やサービスは売り込まなくてはなりません。最後のメッセージは、自分の仕事を世界に役立ててもらおう、というものです。

## [Building Resilient Payment Systems at SSENSE: Our Journey Towards Asynchronous Processing](https://medium.com/ssense-tech/building-resilient-payment-systems-at-ssense-our-journey-towards-asynchronous-processing-56d46dc2b348)

ファッション EC プラットフォーム SSENSE の技術チームは、決済を同期処理から非同期処理へ移行した経緯を紹介します。従来は決済と注文のライフサイクルが密結合していました。決済サービス事業者（PSP）によってはバッチ処理のため結果が数時間、ときには数日分かりませんでした。セール時のトラフィック急増に弱く、返金も手作業で複雑でした。そこで注文から決済確定を切り離し、注文を保留状態にして処理を先へ進められるようにしました。同時に PSP を複数使い、単一事業者への依存を減らしました。

決済サービスと TypeScript で書いて Kubernetes 上で動かす cron ジョブがデータベースを共有します。PSP から webhook で通知を受け、イベントバスにドメインイベントを発行して、注文サービスや財務連携層が状態を更新します。取引の状態は Queued、Pending、Complete、Declined、Failed のいずれかです。送信が失敗すると即座に数回再試行し、なお失敗すれば Queued に移して cron ジョブに再送させます。冪等性キーで取引の重複を防ぎます。取引に失敗するとカスタマーサポートのチケットを自動で作り、別の cron ジョブが Pending で止まっている取引を探します。その結果、決済がスムーズになり、繁忙期の運用に柔軟性が生まれ、システム間のデータも一貫するようになりました。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

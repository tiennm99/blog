---
title: "Newsletter #3"
date: 2025-02-23
tags: ["AI-Assisted", "Newsletter", "Java", "JVM", "Redis", "Database Sharding", "Career"]
categories: [ "Newsletter" ]
---

*みなさん、こんにちは。また週末が過ぎましたね。MiTi の Newsletter #3 をのんびりお楽しみください。*

## [Java's Plans for 2025 - Inside Java Newscast #83](https://www.youtube.com/watch?v=y26XGt8d_kI)

Java の公式チャンネルが公開した Inside Java Newscast #83 では、Babylon、Loom、Leyden、Lilliput、Panama、Valhalla といった OpenJDK の主要プロジェクトを通して、2025 年の Java のロードマップを概観します。動画ではプロジェクトごとに、これまでの成果と今後の計画をまとめています。Amber プロジェクトについては別の回で扱います。言語とプラットフォームの両面から、Java が向かう方向を手早くつかめます。

## ~~[Why You Should Learn Kotlin in 2025](https://dev.to/empiree/why-you-should-learn-kotlin-in-2025-47g0)~~

~~Dev.to のこの記事は、モダンな機能、Java との相互運用性、用途の幅広さを挙げ、開発者に 2025 年に Kotlin を学ぶよう勧めています。Kotlin 開発者の求人市場や期待できる給与水準にも触れています。~~

## [Mastering Java Logging: Best Practices for Effective Application Monitoring](https://dev.to/nithinbharathwaj/mastering-java-logging-best-practices-for-effective-application-monitoring-20h7)

Dev.to の記事は、Java アプリケーションのログ記録におけるベストプラクティスをまとめています。著者は、ソースコードを修正せずにログライブラリを切り替えられるよう、抽象化レイヤーとして SLF4J を使い、Logback と組み合わせることを勧めています。また、重要なエラーを見落とさず、アラートがノイズに埋もれるのを防ぐために、TRACE から FATAL までのログレベルをどう選ぶかを説明します（記事には FATAL も登場しますが、SLF4J と Logback にあるのは TRACE、DEBUG、INFO、WARN、ERROR のみです）。logstash-logback-encoder で JSON 形式の構造化ログを出力し、MDC を使ってリクエスト ID やユーザー ID などのコンテキスト情報をすべてのログ行に自動で付与する方法も紹介しています。

後半はパフォーマンスと運用が中心です。非同期アペンダーを使い、ログ出力の呼び出し内で負荷の高い計算を避け、メッセージの生成を遅延させます（SLF4J 2 では、メソッドチェーン形式の API で `Supplier` を渡せます）。セキュリティ面では、クレジットカード番号やパスワードなどの機密データをマスキングすることが重要だと指摘しています。最後に、ELK や Graylog でログを一元管理し、ディスク容量を使い切らないようにログのローテーションと保存期間を設定する方法を紹介します。

## [Fixed Window Counter Rate Limiter (Redis & Java)](https://foojay.io/today/fixed-window-counter-rate-limiter-redis-java/)

foojay.io の記事は、固定ウィンドウカウンター方式のレートリミッターを Redis と Java で構築する方法を紹介します。時間を固定の区間に分け、各区間でリクエスト数を数え、上限を超えたリクエストを拒否します。仕組みは単純ですが、時間枠の境目にリクエストが集中することがあります。実装では Jedis を使い、クライアントごとにキーを割り当てます。まず GET でカウンターを読み、次に MULTI/EXEC トランザクション内で INCR によりカウンターを増やし、NX フラグを付けた EXPIRE で有効期限を設定します。これでキーが作られたときだけ有効期限が設定され、リクエストのたびに時間枠が延びるのを防げます。

また、Redis TestContainers、JUnit 5、AssertJ を使ったテスト方法も紹介しています。上限内のリクエストは受け付け、上限を超えたリクエストは拒否し、時間枠が終わるとカウンターがリセットされることを確認します。さらに、カウンターがクライアントごとに独立しており、拒否されたリクエストはカウンターに加算されないことも検証します。注意点として、値の読み取りと上限の確認は MULTI/EXEC の外で行われるため、同時リクエストが通って上限を超えることがあります。厳密に制限するには、Lua を使うか、WATCH とリトライを組み合わせる必要があります。

## [How JVM handles exceptions](https://foojay.io/today/how-jvm-handles-exceptions/)

foojay.io の記事は、Java 仮想マシン（JVM）が例外を処理する仕組みをバイトコードのレベルで解説しています。メソッドには例外テーブルを持たせることができ、各行には保護対象となる命令の範囲（from、to）、処理時のジャンプ先（target）、捕捉する例外の型が記録されています。すべての型を処理する場合は「any」が指定されます。athrow 命令に達すると、JVM はオペランドスタックから例外オブジェクトを取り出し、例外テーブルを参照して該当するハンドラーを探します。見つからなければ呼び出し元のフレームをさかのぼります。呼び出しチェーンのどこでも捕捉されなければ、未捕捉例外の処理を経て、実行中のスレッドが終了します。

著者は、コンパイラーが try-catch-finally ブロックをバイトコードに変換する仕組みも分析します。例では、通常の実行経路にも finally のコードが現れます。try や catch で例外が発生した場合は、「any」の行によって制御が finally に移ります。例外がスローされたときに実際に何が起きているのかを理解したい場合に参考になる記事です。

## [Database Sharding Explained](https://architecturenotes.co/p/database-sharding-explained)

Architecture Notes の記事は、データベースサーバー 1 台では負荷を処理しきれなくなったときに、データを複数のマシンに分割するシャーディングを解説します。著者は、シャーディングの前に、より簡単な手段を検討するよう勧めています。明確なボトルネックがなければ現状を維持する、ハードウェアをスケールアップする、レプリケーションで読み取り能力を上げる、検索なら Elasticsearch、大きなファイルなら S3 といった専用システムに一部のデータを移す、といった選択肢があります。

続いて、シャーディングの方式を 3 つ紹介します。キーのハッシュに基づく方式は均等に分散できますが、再分割は困難です。値の範囲に基づく方式は、参照テーブルに加え、ホットスポットを避けるために分布の偏りが少ないキーが必要です。リレーションに基づく方式は、関連するデータを同じシャードにまとめます。著者はシャードキーの役割を明らかにし、論理シャードと物理シャードの違いを説明します。さらに、原子性を確保する必要があるときに複数のシャード間でトランザクションを調整する手段として、2 フェーズコミットを紹介します。この方式には追加の書き込みコストがかかり、実装もかなり複雑になります。記事の主なメッセージは、シャーディングで規模を拡大できる代わりに、運用負荷が大幅に増えるということです。

## [Protecting your time from predators in large tech companies](https://www.seangoedecke.com/predators/)

Sean Goedecke は大手テック企業の優秀なエンジニアに対し、彼らの時間を奪おうとし続ける人たちに注意を促しています。著者はそうした人を「捕食者」と呼んでいます。典型例は 2 つあります。他部署のプロダクトマネージャーが、正式な優先順位づけの手続きを避けるため、個別メッセージで「ちょっと直してほしい」と頼むケースです。もう一つは、スキルの低いエンジニアが、自分で学ぶ代わりに何度も助けを求め、他人の労力に頼りながらその貢献を認めないケースです。

自分の時間を守るため、著者は、頼む側の手間はごく小さいのに、引き受ける側に大きな負担がかかるような依頼を見極め、相手がかけた手間に見合う範囲で対応するよう勧めています。個別メッセージで来た依頼は公開チャンネルに移せば、労力が認められ、上司にも状況が伝わります。また、上司や部下、仕事を覚えている途中の新人エンジニアを支援する正当なケースは区別し、引き続き自分の責任として対応するよう注意を促しています。そして、本来の仕事はプロジェクトを完遂することだと、何よりも忘れないようにします。

## [How to improve your WFH lighting to reduce eye strain](https://rustle.ca/posts/articles/work-from-home-lighting)

rustle.ca の記事は、在宅勤務中に目の疲れを軽減するための照明の工夫を紹介しています。著者が挙げる主な原因は 3 つです。1 つ目は目で気づかない画面のちらつきで、特に輝度を落としていて、画面が唯一の光源である場合に起こります。2 つ目は、窓からのまぶしい日差しや室内の明るさのむらなど、明暗差の大きい環境です。3 つ目は、同じ距離を長時間見続けることです。最後の原因に対して、著者は 20/20/20 ルールを提案しています。20 分ごとに、約 20 フィート（約 6 メートル）離れたものを少なくとも 20 秒間見ます。

具体的には、自然光を最大限に活用し、薄手のカーテンで日差しを遮り切らずに拡散させます。暗い場所ができないよう、部屋の各所に間接照明を配置します。電球は調光でき、ちらつきがなく、演色評価数（CRI）が高いもので、色温度が約 2700 K の暖色を選びます。さらに、画面と同程度の明るさのデスクライトや、モニターの背面を照らすライトを使います。

## [Working fast and slow](https://www.seangoedecke.com/working-fast-and-slow/)

Sean Goedecke は、生産性に波があることを問題視する必要はないと考え、2 つの状態に合わせて意識的に働き方を変えています。集中力が高いと複雑な作業も楽に進むので、影響の大きいタスクに力を注ぎ、気が散る要因を抑えれば、何時間も続けて作業できます。ただし、この状態では限りのある自分のエネルギーを消耗するため、回復には時間が必要です。

集中力が低いときには、簡単なタスクを片づける、pull request をレビューする、他のプロジェクトを手伝うなど、負荷の軽い作業に切り替えます。著者によると、集中できないときに難しい作業を無理に進めてもミスが生まれ、修正するコストは待つよりも高くつきます。頭痛がすることさえあります。この働き方は、比較的落ち着いた時期と全力を注ぐべき重要なプロジェクトが交互に訪れる、大手テック企業の自然な仕事のペースにも合っています。

## Bonus

### Bonus #1：[ByteByteGo](https://bytebytego.com/) の面白い画像

![Top Strategies to Reduce Latency](https://substack-post-media.s3.amazonaws.com/public/images/fe9062b4-fd0e-4530-8e20-eea854b8490e_2250x2814.png)
![The Ultimate API Learning Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/9c309ad3-78a8-4511-a6f2-e69c06d5c500_1280x1566.gif)
![10 Essential Components of a Production Web Application](https://substack-post-media.s3.amazonaws.com/public/images/a44f9f4b-193d-484e-bbf1-169751104380_1280x1568.gif)
![How do we design effective and safe APIs?](https://substack-post-media.s3.amazonaws.com/public/images/d5155be3-163d-479c-a75e-632e0f98dd36_3006x3453.jpeg)
![Code First v.s. API First](https://substack-post-media.s3.amazonaws.com/public/images/aad520f5-00d9-4606-af4b-fdb5d1ac63c4_1600x1483.png)
![Oauth 2.0 Explained With Simple Terms](https://substack-post-media.s3.amazonaws.com/public/images/bb375f63-bf06-4956-b3a3-914fd6aa2d91_1280x1664.jpeg)
![Session, Cookie, JWT, Token, SSO, and OAuth 2.0 Explained in One Diagram](https://substack-post-media.s3.amazonaws.com/public/images/c1155e03-c3dc-4192-8e05-e6b87dc6a574_1280x1664.gif)

### Bonus #2：ほかにも面白いリンク

- [Self-hosted Alternatives to Popular Software](https://openalternative.co/self-hosted)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

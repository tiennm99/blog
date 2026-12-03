---
title: "Newsletter #85"
date: 2026-02-28
tags: ["AI-Assisted", "Newsletter", "Claude Code", "Java", "Databases", "Go", "Cloud"]
categories: ["Newsletter"]
---

*Newsletter #85 をお楽しみください。*

## [How I Use Claude Code](https://boristane.com/blog/how-i-use-claude-code/)

Boris Tane は、約 9 か月使ってきた Claude Code の進め方を紹介します。原則は、文書の計画をよく読んで承認するまで、Claude にコードを書かせないことです。アーキテクチャの決定権を開発者が持ち、成果の質も明らかに上がります。調査段階では、関連コードを「徹底的に」読み、理解した内容を `research.md` にまとめるよう求めます。強調しないと表面を読むだけになりがちです。AI との開発で最も高くつくのは、単体では動く変更がシステムの他の部分を壊すことです。この文書を読めば、Claude がシステムを正しく理解したか確認できます。

次に Claude が方針、コード例、対象ファイル、トレードオフをまとめた `plan.md` を書きます。特に価値があるのは、計画に直接コメントする反復です。著者は前提の誤りを直し、不要な案を削り、業務の知識を加え、「まだ実装しないで」と添えて更新を頼みます。1〜6 回繰り返したら細かな作業一覧を追加します。すべて決まったら、定型の指示で全項目を実装し、計画内に進捗を記録し、型チェックを続けるよう求めます。その頃には実装は「退屈」になり、短いフィードバックで足ります。方向を誤れば取り消し、Claude に文脈が蓄積されるよう全工程を一つの長いセッションで進めます。

## [Next-Generation DB Ingestion at Pinterest](https://medium.com/pinterest-engineering/next-generation-db-ingestion-at-pinterest-66844b7153b7)

Pinterest は、従来のバッチを置き換える次世代のデータベース取り込み基盤を紹介します。旧方式では 24 時間を超える遅延がよくあり、変更が 5% 未満でも毎日テーブル全体を処理し直し、行単位の削除に対応できませんでした。新方式は Debezium/TiCDC、Kafka、Flink、Spark、Iceberg による変更データキャプチャ（CDC）を使い、MySQL、TiDB、KVStore に対応します。CDC サービスが 1 秒未満でイベントを Kafka に書き、Flink が 5 分未満で S3 にある追記専用の Iceberg CDC テーブルに追加します。Spark は定期的に主キーごとの最新変更を取り出し、`Merge Into` で基礎テーブルを更新します。これはオンラインのテーブルの複製で、遅延は 15 分から 1 時間です。

チームはストレージ費用が大幅に高くなる Copy-on-Write の代わりに Merge-on-Read を選びました。三つの最適化を紹介しています。第一に、`bucket()` で主キーのハッシュ値ごとに基礎テーブルを分割し、分布を均等にして Spark が並列処理できるようにします。第二に、`WRITE DISTRIBUTED BY PARTITION` で同じパーティションのデータをまとめて書き、小さなファイルの乱立を防ぎます。第三に、巨大なテーブルでは CDC データを同じ分割方式の一時テーブルへ出し、バケット結合を使います。マージのたびに基礎テーブル全体をシャッフルせずに済み、計算費用を 40% 超減らし、遅延も大幅に縮めました。次回はスキーマの自動進化を取り上げるそうです。

## [Thank you, AI](https://www.kraxel.org/blog/2026/01/thank-you-ai/)

Gerd Hoffmann は、かつて CVS、2011 年からは Git として公開運用してきたサーバーを閉じた経緯を語ります。AI のデータ収集ボットが cgit の Web UI に無意味な要求を次々と送り、小さなサーバーが完全に停止しました。リポジトリを全部取るなら、クローンするだけのほうが効率的です。余暇をボットとの戦いに使いたくないので、再構築をやめ、既存の複製がほとんどそろっていた GitLab と GitHub に移行し、古いリンクも修正しました。

自分で運用するサービスはブログ用の Web サーバーだけです。2018 年に WordPress から Jekyll に移り、静的ページだけなので過負荷にはなりにくい構成です。それでも別のトラブルが起きました。何百万回 404 を返してもボットは cgit が消えたと判断せず、ログが急に増えて既定設定の logrotate が追いつかず、ディスクが満杯になりました。著者は設定を直しました。AI 向けの収集が、小さなサービスを自分で運用する人に現実の負担をかけている例です。

## [Java UI in 2026: The Complete Guide](https://robintegg.com/2026/02/08/java-ui-in-2026-the-complete-guide)

Robin Tegg は、2026 年時点の Java 製 UI フレームワークとライブラリを 25 種超取り上げ、Web、デスクトップ、モバイル、ターミナルに分けます。古くてもどうにか残るプロジェクトというより、積極的に保守され、大企業、銀行、官公庁や、数億人が利用する環境で本番稼働する技術です。Web では Vaadin と Apache Wicket で JavaScript なしの UI を書け、PrimeFaces と Jakarta Faces は Jakarta EE 向けです。HTMX と Spring Boot はハイパーメディア指向、j2html は型安全な HTML、Thymeleaf は伝統的なテンプレート、TeaVM は Java バイトコードを JavaScript や WebAssembly に変換します。

デスクトップでは JavaFX が現代的な定番で、JCEF は Chromium を組み込んで HTML/CSS を使えます。Swing は FlatLaf で見た目を刷新でき、NetBeans Platform と Eclipse RCP はプラグインを備えた大型のモジュール型アプリに向きます。モバイルでは Codename One なら一度書いて複数環境で動かせ、Mac なしでクラウド上で iOS 向けにビルドできます。Gluon Mobile は GraalVM のネイティブコンパイルで JavaFX を拡張します。ターミナルでは Maven や Gradle も使う JLine がコマンド入力を扱い、Lanterna はテキスト UI の部品を提供します。各ツールには説明、コード例、導入用リンクがあり、用途別の選択表も付いています。

## [Java Full Stack Development in 2026](https://www.ophion.org/2026/02/java-full-stack-development-in-2026/)

著者は www.scanii.com を、webpack と TypeScript を使う Spring Boot アプリから、表示処理をすべてサーバーで行う簡潔な構成へ変えました。React と TypeScript でコードを分ける流れは、専門チームが別々にいる場合に理にかないます。幅広く対応する少人数チームには、単純な方式のほうが生産的です。統合したコードは IntelliJ の「Run」一つで動き、フロントエンドのバンドル時間はゼロで自動再読み込みに対応します。SPA のような部分更新も保ち、Lighthouse の性能スコアは 100 点です。トランスパイルがなくなり、デバッグもしやすくなりました。

移行は三段階でした。まず Spring Boot が対応するテンプレートを選び、テンプレートの中から JDK 全体を使える JTE を採用しました。次にバンドラーをやめ、HTML 標準の import maps と WebJars で、外部 CDN を使わずアプリからライブラリを配信します。最後に、Rails にならって Hotwire の Turbo と Stimulus で操作性を加え、ページの部分更新と、残る JavaScript 向けの使い慣れた MVC 構造を用意しました。ホットリロードがない問題は、ブラウザーが変更をポーリングし、サーバーはファイルシステムを監視して解決しました。もう一つは、フォームごとのランダムなトークンに頼る Spring Security の CSRF 対策が Turbo のページキャッシュと衝突したことです。ブラウザーの `Sec-Fetch-Site` ヘッダーを利用する CSRF フィルターを自作しました。

## [Sharding Databases with Spring Boot: Patterns, Pitfalls, and Failure Modes](https://dev.to/adamthedeveloper/sharding-databases-with-spring-boot-patterns-pitfalls-and-failure-modes-4p37)

このガイドは、データを横方向に複数の小さなデータベースに分けるシャーディングと、Spring Boot での実装方法を説明します。単一サーバーの増強に限界が来る、データ増加でクエリが遅くなる、書き込みが詰まる、可用性を上げたい、といった場合に必要になります。最も重要なのは、ユーザー ID やテナント ID などのシャードキーです。多くの異なる値を取り、大半のクエリを単一シャードで処理でき、ほとんど変化しないものを選びます。範囲、ハッシュ、ルックアップテーブル、地域の四方式を比較し、単純な剰余ではシャードの増減でほぼ全キーが移動するものの、コンシステントハッシュでは平均約 1/N に抑えられると説明します。

実装では複数のデータソース、シャードを決めるサービス、ルーティング付き JdbcTemplate を設定します。キーを持つクエリは一つのシャードに直接届き、キーなしなら全シャードに問い合わせて結果を結合します。シャードをまたぐ JOIN が最も難しく、非正規化、アプリ内での結合、関連データの同一シャード配置で対処できます。二相コミットは遅く、コーディネーターが落ちると止まりやすいため、著者は Saga と結果整合性を勧めます。Actuator での監視、二重書き込みでのデータ移行、キーの選択ミス、シャード数の固定、シャード単位のバックアップ不足も取り上げています。実際に必要になったときだけ分割すべきです。

## [Go Made Me Fast, Rust Made Me Care, AWS Made Me Pay](https://dev.to/tirixa-hub/go-made-me-fast-rust-made-me-care-aws-made-me-pay-2f82)

著者は AWS 上で長年 Go を使い、デプロイが速くチームの生産性も高く、問題はないように見えたと話します。しかしクラウドでは、大きな音を立てて壊れるより「財務的に壊れる」ことのほうが多いと言います。Go は並行処理が単純で、標準ライブラリが充実し、実行ファイルは小さく、起動も速く、壊れ方も予想しやすいので、バックエンドの既定にふさわしい言語です。問題は非効率が静かに積もることです。ここで CPU 10%、あちらでメモリ 200 MB、念のためにもう 1 台。Go の GC は優秀でも余裕のメモリと CPU サイクルを必要とし、高負荷時の遅延を予測しづらくし、コンテナの集約度を下げます。AWS からは請求書が届くだけです。

高スループットのサービスとストリーミングパイプラインが Go には厳しくなった頃、Rust を使い始めました。Rust は魔法のように速いのではなく、メモリ割り当て、データ所有権、配置、キャッシュの挙動に向き合うことを求めます。最初のサービスを書くのに 3 倍の時間がかかりましたが、稼働時のメモリ使用量は一定で、遅延は安定し、CPU は予想どおりでした。その結果、EC2 を小さくでき、ECS/EKS でコンテナ密度が上がり、メモリ不足が減り、CPU 負荷の高い Lambda で費用が下がりました。用途に合わせて、API、業務ロジック、つなぎのコードには Go、データパイプライン、遅延に敏感な部分、CPU 負荷の高い処理には Rust を使います。

## [The Cloud Is Not Your Computer: Why Go and Rust Developers Secretly Miss the Monolith](https://dev.to/tirixa-hub/the-cloud-is-not-your-computer-why-go-and-rust-developers-secretly-miss-the-monolith-594c)

同じ著者は皮肉交じりに、クラウドとは自分のコンピューターというより交渉事だと語ります。Go や Rust のコードは物事が決定的で制御できる感覚を与えます。一方、クラウドではサーバーは仮想、ディスクはネットワークの先、ネットワークはソフトウェアで定義され、セキュリティ境界はどこかからコピーした IAM ポリシーです。ソフトウェアを動かすというより、確率を借りています。Go は何でも失敗しうると考え静かに `error` を返し、Rust はメモリ所有権を証明させます。それでも安全なプログラムは、コンテナ、クラスター、VPC、ロードバランサー、CDN の何層もの奥で動きます。コードを直している間、原因はセキュリティグループや不足したインデックスかもしれません。

著者がモノリスを懐かしむのは、動作を読みやすく、デプロイもデバッグも簡単だからです。一台に SSH で入り、ログを読んで直せます。CloudWatch、Prometheus、Grafana、Datadog を開いても、なぜ `503` になったか分からないといった事態が少ないのです。それでも Go と Rust がクラウドで普及するのは、正直でない環境の中で正直な言語だからだと言います。Go はエラーを第一級の値とし、Rust はコンパイル時に多くのメモリ安全性を保証します。どちらも不確かさを減らします。現在の優れたクラウドエンジニアには、コードを書く腕とともに、ネットワーク構造、IAM の影響範囲、監視戦略、レイテンシー予算、障害ドメイン、コストモデルへの理解が必要です。

### おまけ

**画像**
![Must-Know Software Architecture Patterns](https://substackcdn.com/image/fetch/$s_!V-F7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F57c857fb-0db2-4701-93f7-343fac614657_2250x2862.png)

---

*この記事は 2026 年 9 月 27 日に Opus 5.5 を使用した Claude Code で書き直し、2026 年 11 月 9 日に GPT 6.1 Sol を使用した Codex でレビュー・編集し、2026 年 11 月 16 日に Sonnet 5.5 を使用した Claude Code で再確認しました。*

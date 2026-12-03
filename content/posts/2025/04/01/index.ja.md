---
title: "Newsletter #9"
date: 2025-04-01
tags: ["AI-Assisted", "Newsletter", "Infrastructure", "Java", "Go", "Redis", "Observability"]
categories: [ "Newsletter" ]
---

*Newsletter #9 をお楽しみください。*

## [To avoid being replaced by LLMs, do what they can't](https://www.seangoedecke.com/what-llms-cant-do/)

Sean Goedecke は、大規模言語モデル（LLM）がますます上手にコードを書くようになるなかで、ソフトウェアエンジニアがどう備えるかを短期、中期、長期に分けて説明します。短期的には AI ツールを最大限に活用し、AI プロジェクトに参加できるよう言語モデルの仕組みを理解し、昇進を目指すよう勧めています。ジュニアの職種が先に置き換えられる可能性が高いからです。大企業はそこまで急には変わらないため、この段階は少なくとも 5 年は続くかもしれないと見ています。

中期的には、大規模システムのレガシーコードに踏み込むよう勧めています。現在 LLM が最も得意なのは、問題が明確で範囲が狭く、検証しやすく、コード量も少ない競技プログラミングです。長年稼働してきたシステムでの機能開発は事情が異なり、要件は曖昧で検証が難しく、コードは数百万行に達します。LLM がこの仕事をこなすには、長いコンテキストを扱う課題を解決し、評価（eval）を改善する必要がありますが、関連データは各社の非公開リポジトリに散在しています。長期的に LLM が最も代替しにくいのは、責任を負うことです。エンジニアは間違えばその結果を引き受けるため、信頼されます。LLM には失うものがありません。企業には今後も少なくとも 1 人のエンジニアが必要で、LLM を監督し、その計画を人が信頼できる約束に変える役割を担います。

## [How Instagram Scaled Its Infrastructure To Support a Billion Users](https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure)

ByteByteGo の記事は、Instagram が、13 人の従業員で AWS 上に運用していた写真共有アプリから、10 億人以上が使うプラットフォームになるまでのインフラ拡張をまとめています。初期には毎週末の前にサーバーを手作業で追加し、データベースはたびたび過負荷になり、監視もロードバランシングも自動化されていませんでした。Facebook 傘下に入ってからは、Facebook のデータセンターに移り、3 つの方向で規模を拡大しました。サーバーやデータセンターを増やす水平スケーリング、クエリの集約、キャッシュの利用、CPU を多く消費する Python 関数の C++ への書き換えによるサーバーごとの性能向上、そして 1 日 40 回を超える継続的デプロイを活かしたエンジニアリングチームの拡大です。

アーキテクチャでは、Django がリクエストを処理し、RabbitMQ と Celery が通知の送信などの非同期タスクを担当します。PostgreSQL は高い整合性が求められる構造化データに、Cassandra はフィードやアクティビティログなどの分散データに使われています。キャッシュには Memcached、写真と動画の保存には Haystack を使います。注目されるのは、リクエストが一斉に押し寄せる thundering herd を防ぐ Memcache Lease です。キャッシュが失効すると、最初に「リース」を受け取ったサーバーだけがデータベースに問い合わせられます。他のサーバーは待つか、古い値を一時的に使います。デプロイでは、コードレビューと自動テストを行い、少数のサーバーでカナリアデプロイを試し、関数単位で CPU 使用率を監視します。

## [The State of Scala & Clojure Surveys](https://www.jvm-weekly.com/p/the-state-of-scala-and-clojure-surveys)

JVM Weekly の Artur Skowronski は、Scala と Clojure に関する最近の 2 つの調査を紹介します。2024 年末に VirtusLab が 232 人を対象に実施した Scala の調査では、93.1％ が Scala を好き、またはとても好きと答えています。ただしプロジェクトは平均 7 年が経過しており、大半はレガシーシステムです。よく使われるエコシステムは Typelevel（41.8％）、Akka（35.3％）、ZIO（23.3％）で、53％ のプロジェクトが複数のエコシステムを組み合わせています。商用プロジェクトで Scala 3 に移行したのはまだ 22.4％ です。大きな課題は、コンパイルの遅さ、エコシステムの分断による Scala 3 への移行の難しさ、古いプロジェクトを保守するリソースの不足です。採用にも苦労しており、56.5％ は Scala 開発者をどこで探せばよいか分からず、企業の 23.2％ は Kotlin、Rust、Go への移行を検討しています。それでも、88.4％ は新しいプロジェクトでも Scala を選ぶと答えています。

State of Clojure 2024 では、回答者の 73％ が Clojure を仕事に使っており、主な用途は Web 開発と企業向けアプリケーションです。58％ は Clojure 1.12 に移行し、54％ は Java 21 LTS で動かしています。今回新たに取り上げられたのは、Clojure の方言です。Babashka は JVM の起動を待たずにスクリプトをすばやく実行できることから人気です。ClojureDart は Clojure を Web やモバイル向けの Dart エコシステムにつなぎます。ほかに Squint、Jank、Cherry といった実験的なプロジェクトもあります。初心者にとって最大の難関は、引き続きマクロと同図像性（homoiconicity）を理解することです。

## [LinkedIn Integrates Protocol Buffers With Rest.li for Improved Microservices Performance](https://www.linkedin.com/blog/engineering/infrastructure/linkedin-integrates-protocol-buffers-with-rest-li-for-improved-m)

Karthik Ramgopal と Aman Gupta は、LinkedIn が Rest.li のデフォルトのシリアライズ形式を JSON から Protocol Buffers（Protobuf）へ切り替えた方法を紹介します。Rest.li は同社のオープンソース REST フレームワークで、本番では 50,000 を超える API エンドポイントが稼働しています。JSON は読みやすく、多くの言語が対応していますが、テキスト形式のためサイズが大きく、帯域幅を消費し、シリアライズとデシリアライズも遅いため、性能のボトルネックになりました。Flatbuffers、Cap'n'Proto、MessagePack、CBOR、Kryo などを比較し、ペイロードの小ささ、シリアライズの速さ、LinkedIn が使う各言語への対応という条件を最もよく満たした Protobuf を選びました。

課題は、Rest.li の PDL データモデルに、Protobuf が必要とするフィールド番号がないことです。チームはフィールド名と整数を双方向に対応づけるシンボルテーブルで解決しました。サービスが起動時にテーブルを生成し、クライアントは取得してキャッシュします。Web とモバイルのアプリでは、既存の項目を削除せず新しい項目だけを追加する形で、コンパイル時にテーブルを生成します。切り替えはクライアント側の設定で段階的に有効にしました。その結果、平均スループットはレスポンスで 6.25％、リクエストで 1.77％ 向上しました。ペイロードの大きいサービスではレイテンシが最大 60％ 低下し、大幅に遅くなったサービスはありませんでした。次は Rest.li から gRPC への段階的な移行です。

## [Story: Redis and its creator antirez](https://blog.brachiosoft.com/en/posts/redis/)

Brachiosoft の記事は、Redis の生みの親である Salvatore Sanfilippo（antirez）の歩みを紹介します。シチリアで育った antirez は、6 歳で TI99/4A に触れ、父親にならって BASIC を学びました。10 代の数年間はプログラミングから離れましたが、18〜19 歳で再開し、独学で C を学んで ping プログラムに脆弱性を見つけました。Bugtraq での発表をきっかけに、ミラノのセキュリティ企業 SECLAB に招かれました。そこで Idle Scan という手法を考案し、hping を開発してから、半年で退職してシチリアに戻りました。

Redis の出発点は、antirez が 2007 年に公開した、Web アクセスをリアルタイムに分析するツール LLOOGG です。操作のたびにディスクの読み書きが必要な MySQL では処理が追いつかず、Tcl で LMDB というインメモリデータベースの試作を作りました。その後 C で書き直し、2009 年に Redis を公開しました。当初の Hacker News での反応は冷ややかでしたが、Redis にはすぐ重要な利用者が現れました。GitHub はタスクキューの Resque を作り、Instagram は Redis を全面的に使ったシステムを構築し、Twitter はタイムラインの仕組みを作るため antirez を何度も本社に招きました。その後、VMware の支援で Redis の開発に専念できるようになり、Pivotal、Redis Labs へと移りました。10 年以上携わった 2020 年に、コードの美しさを作品のように保つことと、大規模なユーザーコミュニティの現実的な要望との間で折り合いをつけ続けることに疲れ、メンテナーを退きました。

## [Tracing: structured logging, but better in every way](https://andydote.co.uk/2023/09/19/tracing-is-better/)

Andy Dote は、トレーシングがあらゆる面でロギングより優れていると考える理由と、ログからトレースへ徐々に移行する方法を説明します。著者によると、debug、info、warning などのログレベルには意味がないことが多く、テキストメッセージには非常に遅い全文検索が必要です。ログ出力は画面への出力と混ざり、ログ行同士に因果関係はなく、時間の計測は手作業なので一貫性に欠けます。トレースでは各スパンに開始時刻、終了時刻、所要時間があり、親子関係も表現できます。複数のサービスにまたがって伝播させて分散トレーシングができ、時間のグラフを作ったり、「キャッシュにユーザーが見つからなかったリクエストはどれか」といった否定形の問いに答えたりするのも簡単です。

実践編では、Go と OpenTelemetry の例で 3 つの手順を示します。まずトレーサーを追加して関数ごとにスパンを開始し、次にエラーをラップしてステータスとエラーイベントをスパンに記録します。最後にログメッセージをフィルタリングできる属性に置き換えます。たとえば「found user in cache」は `user_in_cache: true` になります。移行後のコードは数行長くなりますが、情報量は大幅に増えます。ループでは、属性の上書きを避けるため、ループ本体を別の関数にするか、全体の集計情報をループの後で記録します。著者は、オブザーバビリティ駆動開発（Observability Driven Development）を取り入れ、Honeycomb や Lightstep でトレースを表示することも勧めています。

## [Software engineering job openings hit five-year low?](https://newsletter.pragmaticengineer.com/p/software-engineering-job-openings)

Gergely Orosz が Indeed のデータを分析したところ、米国のプログラマー求人件数は 2020 年 1 月の 65％ にとどまり、2022 年半ばのピークの 3.5 分の 1 で、前年より 8％ 減っています。カナダ、英国、フランス、ドイツでも同様の傾向があり、オーストラリアだけはまだ 2020 年の水準を下回っていません。Indeed の全求人件数は 2020 年から 10％ 増えていますが、ソフトウェア開発は 34％ 減り、マーケティング（−19％）、営業（−8％）、銀行・金融（−7％）よりも減少幅がはるかに大きくなっています。

著者はいくつかの要因を挙げます。主な要因は金利上昇で、ゼロ金利時代が終わり、ベンチャー投資が減りました。2021〜2022 年に大量採用した企業には、まだ人員に余裕があります。GenAI ツールの効果を「様子見」してから人を増やそうという企業も多く、Salesforce は AI で生産性が 30％ 上がったため、エンジニアの人数を据え置いています。エンジニア 25 人の Linear や 13 人の Bluesky のように、小規模チームも効率的に成果を出しています。ただし、Indeed のデータはスタートアップや Big Tech の採用を十分に捉えていない可能性があります。将来のシナリオとして、小規模チームの生産性が上がってスタートアップが増えること、英語での説明を動くアプリに変えるサービスが急増すること、非開発者が AI で作ったソフトウェアの開発や保守が必要になり、プログラマーに新たな仕事が生まれることを挙げています。

## [We switched from Java to Go and don't regret it](https://glasskube.dev/blog/from-java-to-go/)

Glasskube の Philip Miglinci は、チームが Java/Kotlin から Go へ移行した経緯を紹介します。長年 Java と Spring を使ってきましたが、Kubernetes 向けのツールを作るなかで、主に Go で書かれた他のオペレーターはリソースをほとんど消費しない一方、自社の Kotlin 製オペレーターと付属ツールは、アイドル時でも 2 GB を超える RAM を使うことに気づきました。そこでパッケージマネージャーを Go で書き直し、オープンソースのソフトウェア配布プラットフォーム Distr にも Go を採用しました。Distr はチームにとって初の Go 製 Web アプリです。

記事は両エコシステムをいくつかの観点から比較します。Java は JIT コンパイラーを使い、インクリメンタルコンパイルや実行中のコードの再読み込みに対応しますが、Gradle や Maven はメモリをかなり消費します。Go は AOT コンパイルで 1 つの実行ファイルを生成します。軽量な Spring Boot アプリの起動には約 8.2 秒かかりましたが、Go のサーバーは 100 ミリ秒未満で利用可能になりました。Java では Spring や Quarkus のように機能がそろったフレームワークが主流です。Go では組み合わせやすい小さなライブラリが好まれ、「黒魔術」は少なめです。Spring のような依存性注入の仕組みはなく、関数やコンストラクターを通じて依存先を渡します（`context.Context` は期限、キャンセル通知、リクエスト単位のデータにのみ使います）。デバッグや IDE のサポートはほぼ同等ですが、Java のほうがスタックトレースを追いやすく、リリース用ツールでは GoReleaser が高く評価されています。著者は、クラウドネイティブアプリや Kubernetes 向けのツールには Go が適しており、他のプロジェクトでは Java も引き続きよい選択肢だと結論づけています。

## [Secure Java applications: A deep look into 3 different issues](https://developers.redhat.com/articles/2024/11/18/secure-java-applications-deep-look-3-different-issues)

Red Hat の Martin Balao Alonso は、Java アプリケーションでデータの機密性、完全性、可用性を損ない得る 3 つの問題を分析します。1 つ目は整数オーバーフローです。`byte`、`short`、`int`、`long` は 2 の補数による符号付き表現を使います。明示的なキャストのない範囲外の代入は `javac` が検出できる場合がありますが、算術演算は言語仕様に従ってオーバーフローし得ます。`Math::xxxExact` 系のメソッドや `BigInteger` を使うと、オーバーフローを検出するか、任意精度の整数で計算できます。

2 つ目は、信頼できない入力に従ってリソースを割り当てることです。メッセージのヘッダーに記されたサイズでサーバーがすぐにバッファを確保すると、攻撃者はごく小さな負担でサーバーのメモリを枯渇させられます。そのため、少しずつ割り当て、同じクライアントからの接続数を制限することが勧められます。3 つ目は、インタープリターと JIT コンパイラーに関わるタイミング攻撃です。実行時間は秘密の値に依存してはいけませんが、単純な比較でも長さの異なる実行経路が生じます。C2 コンパイラーの統計情報に攻撃者が影響を与えると、最適化が解除され（deoptimization）、秘密の値が漏れる場合もあります。著者は、XOR などのビット演算で比較を定時間にし、同時に JIT が生成する機械語を綿密に調べるよう提案しています。

## [Java Devs Rejoice! This Open-Source Secret Weapon Will Cut Your Coding Time in Half](https://www.indiehackers.com/post/java-devs-rejoice-this-open-source-secret-weapon-will-cut-your-coding-time-in-half-a7869a56de)

Brett Hoffman は、すべて Java で書かれたオープンソースのデータ処理言語 esProc SPL を紹介します。記事の導入は、よくある悩みです。Java でデータ処理のロジックを書くと、2 つのフィールドによるグループ化と集計だけでもまとまったコードが必要になり、冗長です。SQL なら短く書けますが、データベースとの結びつきが強く、拡張や移植が難しくなります。Java 8 の Stream や Kotlin、Scala でもこの差を縮めようとしていますが、簡潔さではまだ SQL に遠く及びません。また、Java はコンパイル言語なので、変更するたびにコンパイルとデプロイが必要です。

著者によると、SPL は両方の問題を解決します。構文は SQL 並みに簡潔で、複雑な計算では SQL より簡潔になることもあります。たとえば、ある銘柄の株価が連続して上昇した最長日数も 1 行で求められます。データベースに依存せず計算ができ、IDE ではステップ実行でデバッグでき、結果も視覚的に確認できます。メモリ内でも外部ストレージでも大規模なデータを処理でき、`@m` オプションだけで並列化できます。JDBC 経由で Java アプリに組み込め、Android で動かしたり、マイクロサービスの計算エンジンとして使ったりできるほど軽量です。データベース、RESTful インターフェース、ファイル、JSON など、さまざまなデータソースに接続して組み合わせた計算ができます。インタープリター言語なので、サービスを再起動せずに実行中のコードを交換できます（hot-swapping）。

## Bonus：[Inside Java](https://inside.java/) の面白い動画

[Garbage Collection in Java - The progress since JDK 8](https://inside.java/2025/02/15/devoxxbelgium-gc-progress/)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

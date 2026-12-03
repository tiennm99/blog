---
title: "Newsletter #78"
date: 2026-02-01
tags: ["AI-Assisted", "Newsletter", "Software Engineering", "Databases", "Garbage Collection", "Performance", "AI Coding"]
categories: ["Newsletter"]
---

*Newsletter #78 をお楽しみください。*

## [The Next Two Years of Software Engineering](https://addyosmani.com/blog/next-two-years/)

Addy Osmani は、ソフトウェア業界が転換点にあると見ています。AI コーディングツールはコード補完の提案から自らタスクを遂行するエージェントへと進化しました。大量採用の波が去り、効率が求められるようになった企業は、経験者と、充実したツールを使う小規模なチームを好むようになっています。著者は結論を予測する代わりに、2026 年に向けて 5 つの問いを立て、それぞれに対照的なシナリオを示します。ジュニアの採用は崩壊するかもしれませんし（ハーバードの研究では、企業が生成 AI を導入した後、ジュニア向けの雇用が約 9～10％ 減少しました）、ソフトウェアがあらゆる産業に広がって回復するかもしれません。基礎スキルは衰える可能性も、かつてないほど価値を増す可能性もあります。開発者の役割は AI が書いたコードのレビューに縮小するか、システム全体の調整へと広がるかもしれません。専門の幅が狭い人は代替されやすく、1 つか 2 つの分野を深く知り、幅広い分野を理解する T 字型のエンジニアが好まれます。コンピューターサイエンスの学位は、ブートキャンプやオンライン講座、社内研修に取って代わられるかもしれません。

開発者の 84％ が AI を利用中か利用予定である今、価値があるのは、AI の出力からロジックの誤りや脆弱性、要件からのずれを見つける力です。とりわけ優れた開発者は、コードを書く速さ以上に、どの場面で AI を信用できないかを見極めます。経験の浅い開発者は、AI に頼りきりになることを避け、学びに使うべきです。シニアは品質の確保、指導、アーキテクチャ設計を担い続けるべきです。肝心なのは学び続けることです。

## [Databases in 2025: A Year in Review](https://www.cs.cmu.edu/~pavlo/blog/2026/01/2025-databases-retrospective.html)

カーネギーメロン大学の Andy Pavlo が、PostgreSQL の圧倒的な存在感を皮切りに、データベース業界の 2025 年を振り返ります。バージョン 18 には非同期 I/O とスキップスキャンが加わりました。ビジネス面はさらに活発です。Databricks は Neon を 10 億ドルで、Snowflake は CrunchyData を 2 億 5,000 万ドルで買収し、Microsoft は HorizonDB を発表しました。PostgreSQL を水平スケーリングする Multigres（Supabase）、Neki（PlanetScale）、PgDog の 3 プロジェクトも競っています。2025 年にはどのデータベース管理システムにも MCP（Model Context Protocol）サーバーが登場し、3 月に OpenAI が規格を支持すると一気に広がりました。著者は、これらのサーバーの主な機能はクエリの中継なので、最小権限の原則を守る必要があると指摘します。ファイル形式の分野でも、FastLanes、F3、Vortex、AnyBlox、Amudai の 5 つの新形式が Parquet に挑み、競争が激しくなりました。

周辺の話題として、多数の取引も取り上げています。IBM による DataStax（推定 30 億ドル）と Confluent の買収、Salesforce による Informatica の買収（80 億ドル）、そして Fivetran と dbt Labs の意外な合併です。Databricks は 2 回の資金調達でそれぞれ 40 億ドルと 10 億ドルを集めました。一方、Fauna、PostgresML、Hydra、MyScaleDB、Voltron Data など、多くのスタートアップが事業を終了しました。最後は、Oracle 創業者の Larry Ellison が推定 3,930 億ドルの資産で世界一の富豪になった話です。著者によると、インフレ調整後でも John D. Rockefeller を上回り、史上最も裕福だといいます。

## [12 Predictions for 2026](https://tomtunguz.com/2026-predictions/)

Tomasz Tunguz は、AI エージェントの実運用を軸に、2026 年について 12 の予測を挙げます。利用者が Uber より約 31％ 高くても Waymo を選ぶように、企業は初めて人間よりもエージェントに多く支払うようになります。SpaceX、OpenAI、Anthropic、Stripe、Databricks の IPO で、2026 年の流動性は過去最高になると見込まれます。ベクトルデータベースは不可欠なインフラとして復活します。METR によれば、AI が完遂できるタスクの長さは 7 か月ごとに倍増しているため、年末にはエージェントが 8 時間を超えるワークフローを自律して実行できるようになります。AI 予算が初めて厳しく精査され、コストを最大で 10 分の 1 に抑えられる小規模モデルやオープンソースモデルが伸びる一方、Google は最先端モデル、動画生成、検索など幅広い分野での強みを生かし、他社との差を広げます。

エージェント向けのオブザーバビリティは、最も競争の激しい領域になります。ステーブルコインは国際決済の 30％ を占め、SWIFT が担っていた領域に進出すると予測されています。エージェントは人間より少なくとも 1 桁多くクエリを送るため、データベースは再設計を迫られます。データセンターへの投資は米国 GDP の 3.5％ に達し、鉄道拡張期に匹敵します。購入の意思決定の多くはエージェントによる調査から始まるため、ウェブもエージェントを優先した設計へと移行します。Cloudflare は HTTP ステータスコード 402 を復活させる x402 プロトコルを通じて、エージェント決済の門番になります。

## [The Garbage Collection Handbook](https://gchandbook.org/index.html)

これは、自動メモリ管理の定番書『The Garbage Collection Handbook』第 2 版の紹介ページです。原点は Richard Jones の『Garbage Collection』（Wiley、1996 年）で、2012 年の版は当時の分野の現状をまとめました。その後、ハードウェア、ソフトウェア、実行環境が大きく変わったため、新版では内容全体を更新しています。従来の単純なアルゴリズムから、並列、インクリメンタル、並行、リアルタイムのガベージコレクションなどの現代的な手法まで、随所で疑似コードや図を使って解説します。商用の高性能ガベージコレクターを詳しく分析し、ランタイムとの連携など難しい側面も説明します。永続化と省エネルギーなガベージコレクションを扱う新章など、90 ページ以上が加わりました。

現在のプログラミング言語の多くがガベージコレクションを使うため、その仕組みを理解すれば、自分のアプリケーションに合ったコレクターを自信を持って選び、設定できます。電子書籍版には、章、節、アルゴリズム、図、原著論文へのリンクが 37,000 件以上あります。また、ガベージコレクション関連の文献約 3,400 件を収めたオンラインデータベースも付いています。初版の中国語訳と日本語訳は 2016 年に刊行されています。

## [Vibe-Coded Is the New "Made in China"](https://gabriel-afonso.com/blog/vibe-coded-is-the-new-made-in-china/)

Gabriel Afonso は、r/selfhosted で新しいプロジェクトが「vibe-coded」と呼ばれた途端に疑いの目を向けられることに気づきました。バイブコーディングは Andrej Karpathy が 2025 年初めに提唱した考え方です。まずは感覚に任せ、実装は大規模言語モデルに預けて、作り手は何を作りたいかだけに集中します。著者によれば、疑いの理由は多くの場合、コードの品質そのものよりも、そのラベルが示唆することです。以前は開発の難しさ自体がふるいの役割を果たしていました。オープンソースのプロジェクトを公開できた人は相当な労力を費やしたはずで、長く関わり続けると考えられました。今では誰でも数時間でアプリを組み立て、自分の技量を超えたコードを書けるため、公開したコードを作者が理解していないこともあります。その結果、「vibe-coded」は、安価な使い捨て製品を意味していたかつての「Made in China」のようなラベルになりつつあります。

著者はチェスと比較します。1997 年に Deep Blue が Kasparov に勝った後、人間がマシンと協力する方法を学んだことで、チェスはさらに人気を得ました。DHH、Tanner Linsley、Claude Code の生みの親である Boris Cherny など、尊敬される開発者も AI を使っています。Cherny は過去 30 日間の自分のコントリビューションをすべて Claude Code が書いたと述べています。それでも反感を買わないのは、彼らが実質的な作者であり続けているからです。時間は今も信頼できるふるいです。実際の利用者がいて、2 年間保守されているプロジェクトは、ごまかしのきかない取り組みの証になります。今の懐疑は、ルールが変わる中でエコシステムが自分を守る方法です。

## [The production bug that made me care about undefined behavior](https://gaultier.github.io/blog/the_production_bug_that_made_me_care_about_undefined_behavior.html)

著者は、年間数十億ユーロの決済を扱う C++ システムで起きた本番障害を振り返ります。HTTP エンドポイントの `error` と `succeeded` は、本来どちらか一方だけが `true` になるはずでした。各フィールドへの代入は 1 回だけで、それぞれの代入処理は互いに排他的なのに、利用者には両方が `true` のレスポンスが返りました。原因は `Response response;` の行でした。C では、明示的に初期化していない構造体のフィールドを読み出すと未定義動作になります。C++ ではもう少し複雑です。`Response` は `std::string` を含むため POD 型ではなく、コンパイラーがデフォルトコンストラクターを生成して呼び出します。このコンストラクターが初期化するのは `std::string` だけで、2 つの `bool` フィールドには不定な値が残ります。

修正するには、`Response response{};` で各フィールドをゼロ初期化するか、フィールドごとに初期化するデフォルトコンストラクターを自分で書きます。すべての警告フラグを有効にしてもコンパイラーは警告しませんでした。`clang-tidy` は検出でき、Address Sanitizer と UndefinedBehaviorSanitizer の組み合わせ（または Valgrind）でも実行時に検出できますが、高いテストカバレッジが必要で、常に報告されるわけでもありません。著者はコード全体を走査する libclang プラグインを書きました。さらに、`std::byte` や `unsigned char` の未初期化値を読むときは未定義動作にならない場合が多いものの、`bool` では未定義動作になるという厄介な例外も挙げています。結論として著者は、C++ には変数の初期化方法が多すぎ、C と似た構文でも動作がまるで異なることがあり、規格の版によってもルールが変わると指摘します。

## [Don't fall into the anti-AI hype](https://antirez.com/news/158)

Redis を作った Salvatore Sanfilippo（antirez）は、ソフトウェアを 1 行ずつ書くのが好きですが、AI はプログラミングを恒久的に変えると認めています。以前はあと数年かかると思っていましたが、大規模言語モデルがほとんど助けを借りずに、まとまった作業や中規模のプロジェクトを終えられる今、その見方は変わりました。わずか 1 週間のうちに、プロンプトを書き、ときどきコードを見て方向を示すだけで、数週間かかるはずの 4 つの作業を数時間で済ませました。1 つ目は、linenoise ライブラリに UTF-8 対応と疑似端末を使ったテスト基盤を加える作業です。2 つ目は、タイミングと TCP のデッドロックに起因する Redis の不安定なテストの修正です。3 つ目は、BERT 系の埋め込みモデルの推論を実行する 700 行の純 C ライブラリを Claude Code に 5 分で書かせたことで、速度は PyTorch より 15％ 遅いだけでした。4 つ目は、設計文書をもとに Redis Streams の内部変更を Claude Code に約 20 分で再現させたことです。

著者によると、大半のプロジェクトで自分の手でコードを書く必要はなくなりました。自分のコードがモデルの学習に使われることを歓迎し、コードと知識の民主化に向けた取り組みの延長と考えています。1990 年代のオープンソースと同じように、AI は小規模チームが大企業と競う助けになります。一方、技術が少数の企業に集中することには懸念があります。著者は AI を拒む前に、新しいツールを 5 分試して済ませず、数週間かけて真剣に使ってみようと勧めています。プログラミングの楽しさは作ることにあり、今ではもっと多く、もっと良いものを作れるからです。

## [Performance Hints](https://abseil.io/fast/hints.html)

「Performance Hints」は、Jeff Dean と Sanjay Ghemawat が Google の Abseil サイトで公開した文書で、2 人が性能の最適化に使う原則と手法をまとめています。Knuth の言葉を省略せずに紹介し、約 97％ の場面では小さな最適化を見送り、重要な 3％ は見逃さないようにと述べます。「まず単純に書いて性能は後で考える」という方法は、しばしばうまくいきません。大規模システムで最初から性能を無視すると、性能の損失が各所に散らばり、目立つホットスポットのない平坦なプロファイルになるためです。コードの読みやすさが大きく損なわれないなら、高速な方法を選びましょう。文書は、基本操作のレイテンシ（L1 キャッシュは約 0.5 ns、分岐予測ミスは 5 ns、メインメモリは 50 ns）から素早く見積もる方法、プロファイラーで計測する方法、CPU プロファイルが平坦なら 1％ の改善を積み上げたり上位層の構造を変更したりする方法を案内します。

残りはコード例付きの手法集です。カプセル化の境界内で最適化できる API を設計し、アルゴリズムを改善します。ポインターの代わりにインデックスを使い、アリーナを活用し、map を配列に置き換えるなど、メモリ表現をコンパクトにしてアクセスするキャッシュラインを減らします。コンテナの容量を事前確保し、コピーを避けて割り当てを減らします。高速パス、事前計算、キャッシュを活用し、ホットパスでのログ記録を避けることで、余計な処理を減らします。さらに、コードサイズの管理、クリティカルセクションの短縮や分割による競合の軽減、SIMD、偽共有の回避といった並列化の手法を取り上げています。最後には Protocol Buffers や `absl::flat_hash_map` などのデータ構造に関する助言があります。

## [Software Engineering Job Market 2026: Data, Trends and Outlook](https://www.finalroundai.com/blog/software-engineering-job-market-2026)

かつて最も安泰とされたソフトウェアエンジニアが、ほぼ毎週のようにレイオフの報道が出る今、最も不安定な立場になった理由を分析しています。FRED を通じて公開された Indeed のデータでは、求人は 2022 年半ばにピークを迎え、2024 年にかけて大きく落ち込み、まだ回復していません。主因は 2021～2022 年のデジタル化の波だと記事は説明します。乗り遅れる不安と低金利から、巨大テック企業もスタートアップも過剰に採用しました。需要が追いつかなくなると、AI が人員削減の都合のよい口実になりました。別の要因はリモート採用です。シニアエンジニアは米国では年間 10 万ドルかかることがありますが、インドなら 4 万ドルで済みます。「仕事を海外に移す」より「仕事を AI に置き換える」と言うほうが先進的に聞こえます。METR の研究（開発者 16 人、246 タスク）では、経験豊富なエンジニアが AI を使うと作業は 19％ 遅くなりました。

それでも職種自体は存続し、減るのは基本的なコーディングの需要です。米国労働統計局は開発者の雇用が約 15％ 増えると予測しており、SignalFire は Meta、Netflix、Uber、Google で採用のペースが離職を上回っていると報告しています。Antler の Magnus Grimeland は、コードが増えるほど、エンジニアが直すべきバグも増えると考えています。変わるのは、システム設計、性能、セキュリティ、AI の効果的な活用といった基礎スキルの水準です。ジュニア向け求人は 2022 年以前と比べて約 40％ 減っており、初心者には厳しくなっています。記事は 2026 年に学ぶ価値のある言語として、AI／ML なら Python、フロントエンドなら JavaScript／TypeScript、バックエンドとインフラなら Go、企業向けなら Java、iOS なら Swift を挙げています。

### Bonus

**画像：**

![12 Architectural Concepts Developers Should Know](https://substackcdn.com/image/fetch/$s_!0P7Z!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7546f89c-8b6f-4ced-8d40-4e0137ab5941_2360x2852.png)
![Top Developer Tools You Can Use in 2026](https://substackcdn.com/image/fetch/$s_!Co3P!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb7f3c175-c0d6-4d02-992d-114ac588b45c_2252x2752.png)
![5 Rate Limiting Strategies To Protect the System](https://substackcdn.com/image/fetch/$s_!Ty5s!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fecc68f5e-6353-4487-a779-92bb11440bc5_2360x2960.png)
![How Live Streaming Works?](https://substackcdn.com/image/fetch/$s_!dPjo!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2543392-5e04-4dd6-b39a-72fdfe3a3048_2360x2770.png)
![5 Leader Election Algorithms Powering Modern Databases](https://substackcdn.com/image/fetch/$s_!MJUT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F06243bf8-f149-4075-bc81-99af15be3579_6001x7802.png)
![A Guide to Database Sharding](https://substackcdn.com/image/fetch/$s_!Xrbz!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8c99d0d5-8e5b-4e82-bb28-9fbd470e3bc6_2250x2624.png)
![Modern Storage Systems](https://substackcdn.com/image/fetch/$s_!NCWv!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0adc9c84-37f2-4a96-96a6-f7f26bbd1b7e_2360x2960.jpeg)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

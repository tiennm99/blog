---
title: "Newsletter #2"
date: 2025-02-16
tags: ["AI-Assisted", "Newsletter", "Databases", "Redis", "Rate Limiting", "Cloudflare", "LLMs"]
categories: [ "Newsletter" ]
---

*みなさん、こんにちは。今週も Newsletter #2 をお届けする時間です。この週末は Xuyên Mộc に遊びに行っていて、今日帰ってきたばかりなので、今になっての投稿です。*

*前置きはこのくらいにして、さっそく MiTi の Newsletter #2 にいきましょう。*

## [Some things to expect in 2025](https://lwn.net/Articles/1003780/)

年初の恒例として、LWN.net の Jonathan Corbet が Linux と自由ソフトウェアのコミュニティについて、2025 年の予測をいくつか挙げています。ユーザー空間から CPU スケジューラーを BPF プログラムとして読み込む仕組みである Sched-ext は、より多くのディストリビューションで使えるようになり、新しいスケジューリングのアイデアが次々と実際のシステムで素早く試されるようになります。Linux カーネルには Rust のコードがさらに入り、今度はユーザーが意識せずとも実際に実行する部分に使われます。著者は、XZ のようなバックドア混入事件がまた発覚し、メンテナーが 1 人しかいないプロジェクトは、セキュリティと燃え尽きの両面からリスクと見なされるようになると予測しています。

ある大規模プロジェクトでは、コントリビューターが内容を理解していない AI 生成コードを大量にマージしていたと判明し、取り消しを迫られるかもしれません。その一方で、真に自由な生成 AI を作る取り組みも進みます。自由ソフトウェアの基金は引き続き苦境に立たされますが、メンテナーの支援に特化した基金が生まれる可能性もあります。メーカーの倒産で、クラウドに依存する多くの機器が「文鎮」と化し、Home Assistant のような自由な代替手段に機会が生まれます。OpenWrt One のようなオープンハードウェアはさらに普及し、スマートフォン向けの代替ディストリビューションにも再び関心が集まります。最後に著者は、世界的な緊張がコミュニティに及ぼす影響を懸念し、あらゆる人のためのシステムを作り、誰からの貢献も歓迎する精神を守ろうと呼びかけています。

## [Why you should use compact table columns](https://vladmihalcea.com/compact-table-columns/)

Vlad Mihalcea は、データベースのスキーマを設計するときに、サイズの小さい列型を選ぶべき理由を説明します。リレーショナルデータベース管理システムは、ディスクから読み込んだデータページをバッファプール（PostgreSQL の共有バッファなど）に保持します。RAM は SSD よりはるかに高速なので、列が小さいほど 1 ページに多くのレコードやインデックスエントリを格納でき、メモリだけでクエリに応答できる可能性が高まります。StackOverflow がその実例です。2.8 TB のデータベースに 1.5 TB の RAM を割り当て、容量を節約するスキーマを使うことで、稼働中の SQL Server ノード 1 台で毎秒約 11,000 件のクエリを処理しています。主キーと外部キーには 16 バイトの UUID を使わず、ほとんどの主キーには bigint の代わりに int（4 バイト）や tinyint（1 バイト）を使います。enum は 1 バイトに収め、VARCHAR 列には長さの上限を設けています。

著者は実測値を挙げています。MySQL で 500 万レコードを持つ customer テーブルでは、インデックス付きの外部キー 1 列を smallint から tinyint にすると、約 71.59 MB 節約できます。1 億レコードのテーブルで同様の列が 10 個あれば、差は約 14.3 GB に達します。PostgreSQL には tinyint がなく、データのアラインメントもあるため、無駄なパディングを避けるには「Column Tetris」の要領で列の順序を調整する必要があります。そのうえで int の代わりに smallint を使うと、customer テーブルは 38 MB 小さくなります。必要な範囲に収まるデータ型を選ぶことは、StackOverflow が 15 年以上にわたって効果を実証してきた性能最適化の手法です。

## [Rate limiting with Redis: An essential guide](https://foojay.io/today/rate-limiting-with-redis-an-essential-guide/)

Raphael De Lio は、エラー「429 Too Many Requests」や有料プランごとのリクエスト上限など、身近なレート制限の例から話を始めます。レート制限は、悪用を防ぎ、公平なアクセスを確保し、負荷を調整して、コストやサービスの中断を抑えます。Figma は Redis ベースのレート制限で招待メールを大量送信する攻撃を阻止したことがあり、Stripe では設定ミスや悪意のある利用者によるリソースの占有を防ぐために必要です。Redis は高速で信頼性が高く、アトミック操作、データの永続化、Lua スクリプティングに対応するため、よく使われます。GitHub もクライアント側でシャーディングを行う Redis ベースの方式に移行しています。

記事では、よく使われる 5 つのアルゴリズムを比較しています。Leaky Bucket は一定の速度でリクエストを処理し、安定したトラフィックに向いていますが、急増には対応できません。Token Bucket はトークンが残っていれば、短時間の急増を許容します。Fixed Window Counter は単純ですが、時間枠の境目にリクエストが集中すると制限をすり抜けやすくなります。Sliding Window Log は最も正確ですが、規模が大きくなるとメモリと CPU を多く消費します。Sliding Window Counter は精度と効率のバランスを取ります。選ぶ際は、トラフィックの特性、必要な精度、リソースの制約、ユーザー体験を考慮します。著者によると、レート制限ではしきい値の設定に加え、効率的で公平かつ使いやすいシステムを設計することが大切です。各アルゴリズムを Java と Redis で実装する記事は、週 1 回のペースで公開される予定です。

## [Why does Cloudflare Pages have such a generous Free tier?](https://mattsayar.com/why-does-cloudflare-pages-have-such-a-generous-free-tier/)

Cloudflare Pages で個人サイトをホストしている Matt Sayar は、なぜ今は質の高い無料ホスティングがこれほど多いのかと疑問を持ちました。一番気になるのは帯域幅の上限です。記事が突然広まると、高額な請求が来たり、サイトが落ちたりする可能性があるからです。比較すると、GitHub Pages は月間 100 GB の緩やかな上限があり、Netlify と AWS S3 は約 100 GB、GitLab Pages は 1 分あたりのリクエスト数に上限があります。Cloudflare Pages には帯域幅の上限がありません。

著者は現実的な理由を 3 つ挙げています。まず、静的サイトは軽量で、著者のサイトも約 2.2 MB しかありません。Cloudflare の広範なネットワークとキャッシュ、最適化技術を使えば、配信コストはごくわずかです。次に、高速で安全なインターネットは Cloudflare にとっても利益になります。利用者が増えるほど、サービスをオンラインで提供し、セキュリティ製品を買う必要がある企業も増えます。そうした製品こそ Cloudflare が販売しており、DNS サービスの 1.1.1.1 や無料の DDoS 対策も同じ発想です。最後はフリーミアムモデルです。無料で試して好印象を持った人は、あとで会社に必要になったとき、有料製品を紹介したり提案したりします。著者は当初、帯域幅についての公式声明を見つけられませんでしたが、Hacker News のコミュニティから、無料プランを維持すると表明した Cloudflare の記事を教えてもらいました。それでも、方針が変わった場合に備え、サイトの一部は GitHub に残しています。

## [How I program with LLMs](https://crawshaw.io/blog/programming-with-llms)

David Crawshaw は、プログラミングで大規模言語モデル（LLM）を積極的に使った 1 年間を振り返り、生産性が明らかに上がったと結論づけています。LLM の使い方は、コード補完、検索エンジンの代用、チャットを使ったプログラミングの 3 つで、最後の方法が最も難しく、最も価値があるそうです。何を書くべきか分かっていても、新規ファイルを作ってライブラリを調べる気力が残っていないときに、チャットが役立ちます。LLM は良いアイデアと必要な依存ライブラリがそろった初稿を出します。多少のバグはありますが、ゼロから始めるより、バグを直すほうが簡単です。依頼は試験問題のように、目標を具体的にし、十分な文脈を与えて検証しやすくします。コードをじっくり読む前には、必ずコンパイルしてテストを実行します。

例として、Go で四分位数を推定するリザーバサンプラーを作ります。LLM は構成とインターフェースがよくできたパッケージを作りましたが、初稿には未使用の変数があってコンパイルできず、テストの期待値もでたらめでした。依頼すると比較用の参照実装とファズテストを追加しました。ファズテストには引数の型の誤りがありましたが、エラーメッセージを貼り付けるだけで自ら修正できました。著者によると、ツールが出すエラーの 80％ 超は LLM が自力で解決します。LLM によって、従来のトレードオフも変わると著者は考えています。パッケージを小さく分け、テストを充実させ、DRY 原則をあまり厳格に適用しなくなります。たとえば、大がかりな公式ライブラリを使う代わりに、必要な API の部分だけを扱う 200 行のラッパーを自分で書くこともできます。著者は、これらの知見をもとに sketch.dev で自動化を進めています。

## Bonus

今週は、いろいろなところから集めたおまけがけっこうあります。

### Bonus #1：見つけた電子書籍をいくつか

- [Designing Distributed Systems](https://info.microsoft.com/rs/157-GQE-382/images/EN-CNTNT-eBook-DesigningDistributedSystems.pdf)
- [Quastor Summaries](https://drive.google.com/file/d/1U7EchvgzCjTtF5JzGVVCFgjXC-qw7lIG/view)

### Bonus #2：[ByteByteGo](https://bytebytego.com/) の面白い画像

![Cookies Vs Sessions Vs JWT Vs PASETO](https://substack-post-media.s3.amazonaws.com/public/images/11b53f30-8dba-4520-9b1a-425b54b9b84a_1280x1585.gif)
![Algorithms you should know before taking System Design Interviews](https://substack-post-media.s3.amazonaws.com/public/images/fdbcc119-8f5d-4d27-9a4b-2c8bde82b537_4026x8030.jpeg)
![Top 6 Load Balancing Algorithms](https://substack-post-media.s3.amazonaws.com/public/images/12dffcce-f231-48cc-915f-d53c0f8bce0c_3735x3573.jpeg)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直されました。*

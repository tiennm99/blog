---
title: "Newsletter #51"
date: 2025-08-31
tags: ["AI-Assisted", "Algorithms", "Data Structures", "Performance", "Claude Code", "HTTP", "Search Engine"]
categories: ["Newsletter"]
---

*こんにちは。また怠けたい時期に入りました（実は前にかなり書いたので、残っているネタも多くありません）。これからは気分に合わせて週に 1〜2 本くらい書こうと思います。先週は推しの ✨🌙 に ~~[Tìm mình trong thế giới hậu tuổi thơ](https://nhanam.vn/tim-minh-trong-the-gioi-hau-tuoi-tho-nha-nam)~~ という本も紹介してもらいました。なかなか面白いので、興味があれば読んでみてください。それでは、Newsletter #51 をお楽しみください。*

## [p-fast trie: lexically ordered hash map](https://dotat.at/@/2025-08-04-p-fast-trie.html)

Tony Finch は、自身でも良いか分からないデータ構造のアイデアを紹介します。「p-fast trie」は、キーの辞書順を保つハッシュマップです。qp-trie のように木と内部ポインターを管理する代わりに、すべてのキーについて、キーそのものより短い全接頭辞を階層に分かれたハッシュマップに格納し、各接頭辞を内部ノードに対応させます。キーは 6 ビットずつに区切ったビット列として扱います。各内部ノードは、次に続くどの 6 ビット片が存在するかを示す 64 ビットのビットマップと、popcount を利用して圧縮した直前の葉への参照配列を持ちます。葉は順番に循環連結リストでつながっているため、直前の葉が分かれば直後の葉もすぐに分かります。完全一致の検索はハッシュマップを 1 回引くだけで O(1) です。前後の要素は接頭辞長の二分探索で見つけられ、キー長を k とすると qp-trie の O(k) に対し O(log k) になります。

著者は弱点も率直に挙げます。p-fast trie は多くの内部ノードを必要とするのでメモリ消費が大きく、挿入と削除では複数の接頭辞を同時に更新するためマルチスレッドでの安全性を確保しにくくなります。長い接頭辞の間を飛び回るため、CPU キャッシュの効率も qp-trie より落ちます。前後の要素を探すときに探索が 2 回ではなく 1 回で済む点は利点です。データ構造の設計でエンジニアが何を引き換えにするか、短い記事で学べます。

## [Big O vs Hardware: Better Complexity ≠ Better Performance](https://blog.codingconfessions.com/p/big-o-vs-hardware)

Abhinav Upadhyay は、アルゴリズムの計算量が良くても、実機で速いとは限らないと指摘します。性能の「鉄則」によれば、実行時間は実行する命令数と、CPU が 1 サイクルあたりに処理する命令数（IPC）に左右されます。記事は最大公約数（GCD）を求める三つのアルゴリズムを比較します。引き算版のユークリッドの互除法は O(max(a, b))、剰余を使う版は O(log(max(a, b)))、もう一つは Stein の二進 GCD アルゴリズムです。非常に大きな入力では、剰余版が引き算版の約 1 万倍速くなりました。一方、a = 130000、b = 13 のときは、1 ステップの剰余版よりも、約 1 万回繰り返す引き算版が先に終わりました。Intel Skylake の加減算はレイテンシーが 1 サイクルで 1 サイクルあたり 4 命令を実行でき、整数除算は 42〜95 サイクルかかるためです。

Stein のアルゴリズムはハードウェアと相性が良く、除算をビットシフトと末尾の 0 を数える命令に置き換えているので、命令数を抑えつつ IPC を高く保てます。著者が [1, 100000) の範囲を 5 刻みに選んだ数の組で計測したところ、Stein が最速でした。剰余版は命令数こそ最小の 130 億でしたが、IPC が 0.15 にとどまり最も遅く、引き算版は 970 億命令を実行しても 1.5 秒早く終わりました。入力が大きければ Big O は依然重要ですが、実際に高速化するには CPU で各命令にかかるコストを知り、perf などで計測し、入力サイズによってアルゴリズムを使い分けることも考えるべきです。

## [Claude Code Is All You Need](https://dwyer.co.za/static/claude-code-is-all-you-need.html)

普段は何でも vim でする Gareth Dwyer が、Anthropic のターミナル向け AI コーディングツール Claude Code を数週間使い、得た教訓を三つ紹介します。自律性を大きく認めること（実際のサーバーでも権限確認を省くモードで実行したそうです）、出力の質はコンテキストの量に比例するので入力を十分に渡すこと、そして意外なほどインターフェース設計が得意なことです。代表例は、約 500 語の仕様ファイルから一つのコマンドで作った SplitWise のクローン SmartSplit です。それでもモデルの出力にはむらがあり、仕様が雑だとまったく動かないアプリができました。著者はモデルの PHP コードを高く評価し、フレームワークは主に AI ではなく人間に役立つものだと考えています。

著者によれば、Claude Code の強みはモデルの呼び出しを繰り返す単純なループにあります。VPS 上でこのループを延ばして「自動運営のスタートアップ」を試したところ、Claude は自分でプロンプトを書き、筋の通らないアイデアを選び、Nginx と証明書を備えた Web アプリまで作りましたが、最後は利用規約に違反してブロックされました。実務では、不慣れな Laravel/MySQL アプリを安価な VPS に移すのに役立ち、本人の監督は必要でしたが、16〜32 時間を節約できたと見積もっています。ほかに、HackerNews コメントの採点プラグイン、ポスター作成ツール、銀行取引明細の分類にも使いました。この記事のほとんどは自分で書いています。モデルは創作よりも内容の整理が得意だと感じたためです。

## [HTTP is not simple](https://daniel.haxx.se/blog/2025/08/08/http-is-not-simple/)

約 30 年にわたって HTTP クライアントを書き、IETF の HTTP 仕様策定にも参加してきた curl の作者 Daniel Stenberg は、「HTTP は単純なプロトコルだ」という見方に反論します。HTTP/1 は人が読めるテキストで、サーバーに telnet で接続して GET を手入力できるため簡単そうに見えますが、内部は複雑です。ヘッダーは行単位で、仕様に行長の上限はなく、行末は CRLF、場合によっては LF だけで、内容は UTF-8 ではなくオクテット列です。空白が必須の場合も任意の場合もあり、トークンが二重引用符で囲まれるかどうかも一定ではありません。本文の終端を決める方式には少なくとも Content-Length、チャンク転送エンコーディング、Connection: close の三つがあり、多数の脆弱性の原因になってきました。テキストから数値を読み取るにはオーバーフロー、符号、先頭のゼロを扱う必要があり、ヘッダーが結合されたり、次の行に折り返されたりすることもあります。

さらに、パイプライン処理やステータスコード 100 のように仕様にはあっても実際には使いにくい機能があり、本文付き GET は広く互換性がないため QUERY メソッドが提案されました。ブラウザーはエラーを出すより利用者の意図を推測することが多く、他のソフトウェアも仕様に従うよりブラウザーをまねる必要に迫られます。「HTTP/1.1」は少なくとも 40 本の RFC に登場します。RFC 9110〜9112 だけで 95,740 語あり、通して読むと 7 時間以上かかります。DNS や SMTP も最初は単純で次第に複雑になったので、この複雑さは成功の代償なのかもしれず、HTTP も今後さらに複雑になるだろう、と著者は述べます。

## [Building a web search engine from scratch in two months with 3 billion neural embeddings](https://blog.wilsonl.in/search-engine/)

Wilson Lin は、二か月でウェブ検索エンジンをゼロから作った経緯を説明します。検索結果に SEO 目的の粗悪なコンテンツが増えた一方、Transformer ベースのテキスト埋め込みモデルは自然言語をよく理解する、という二つの観察が出発点でした。目標はキーワードを照合するだけでなく、クエリ全体の意図を理解することです。ページを正規化してメニュー、フッター、コメント欄を除き、意味を持つテキストだけを残し、spaCy のモデルで文に分割します。間接的な参照の意味が失われないよう、節の見出しやリストの前置きなどの文脈を各文に加えます。

大規模処理では、200 台の GPU で 30 億件の SBERT 埋め込みベクトルを生成し、数百のクローラーがピーク時に毎秒 5 万ページを処理して 2 億 8,000 万ページをインデックスに登録しました。RocksDB と HNSW を CPU 200 コア、RAM 4 TB、SSD 82 TB に分散し、クエリのエンドツーエンドのレイテンシーは約 500 ms でした。オブジェクトストレージと PostgreSQL を順にやめて RocksDB に移った理由や、Hetzner、Oracle Cloud、Runpod を選んだことで AWS の数十分の一のコストになったことも紹介されています。最大の教訓は二つです。検索で見つからなければ役に立たないので、量が質を左右します。そして最も難しいのはクロールとコンテンツの選別です。今後は Common Crawl と静的埋め込みモデルの活用、Rust でのクローラーの書き直し、高品質なコンテンツを中心とするインデックスづくりを考えています。

## おまけ：[ByteByteGo](https://bytebytego.com/) の面白い図解

![What is the SOLID Principle?](https://substack-post-media.s3.amazonaws.com/public/images/7136a64a-5300-4eed-852f-cdaf6cf73c6a_3000x3900.png)
![Common HTTP Status Codes](https://substack-post-media.s3.amazonaws.com/public/images/fe53c806-a56f-4004-97e8-bbc6b5b9eb3d_3000x3900.jpeg)
![How Clean Architecture Works?](https://substack-post-media.s3.amazonaws.com/public/images/db0481bd-807d-419c-a71e-913a13cb855e_1280x808.jpeg)
![How does Docker Work?](https://substack-post-media.s3.amazonaws.com/public/images/ba21dab1-a39e-4c3a-a815-08d8be09de49_2360x2492.png)
![A Guide to Top Caching Strategies](https://substack-post-media.s3.amazonaws.com/public/images/7f891bc7-8657-47ff-8974-efcfcc0f0bb1_2250x2624.png)

---

*この記事は 2026 年 9 月 27 日に Opus 5.5 を使用した Claude Code で書き直し、2026 年 11 月 9 日に GPT 6.1 Sol を使用した Codex でレビュー・編集し、2026 年 11 月 16 日に Sonnet 5.5 を使用した Claude Code で再確認しました。*

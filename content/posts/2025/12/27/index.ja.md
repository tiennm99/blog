---
title: "Newsletter #74"
date: 2025-12-27
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Databases", "Cloud Cost", "Performance", "API Design"]
categories: ["Newsletter"]
---

*Claude Code を試すために Claude を契約して以来、AI 関連にはしばらくお金を払っていませんでした。今回、[Z.ai](https://z.ai) の [GLM Coding Plan](https://z.ai/subscribe) を試しに買ってみました。このプランでは現在、Z.ai の最新モデル GLM-4.7 が使えます。これから [Claude Code](https://claude.com/product/claude-code) と [Z.ai API](https://z.ai/model-api) をしっかり使って、払った分の元を取ります ^^ Newsletter #74 をお楽しみください。*

## [Goodbye Microservices: From 100s of problem children to 1 superstar](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices)

Twilio Segment は、イベントをサーバー側の送信先に転送する部分で、マイクロサービスをやめた理由を振り返ります。当初はすべてのイベントが一つのキューを通っていたため、一つの送信先が遅れたり故障したりすると再試行でシステム全体が詰まりました。いわゆる先頭ブロッキングです。障害を隔離するため、送信先ごとにサービスとキューを作り、コードも別のリポジトリに分けました。初めは効果がありましたが、送信先が 140 を超えると共有ライブラリのバージョンがリポジトリ間でずれ、負荷特性の異なるサービスそれぞれのオートスケール設定が難しくなりました。エンジニア 3 人が稼働維持に時間の大半を費やすようになりました。

解決策は、すべてを一つのモノレポにある単一サービスにまとめ、120 個の依存ライブラリのバージョンを統一し、テストで HTTP トラフィックを記録・再生する Traffic Recorder を作ることでした。140 を超える送信先のテストは何時間もかかっていたのが、数ミリ秒で終わるようになりました。開発は明らかに速くなり、共有ライブラリの改善は以前の 32 件に対し 1 年間で 46 件になりました。スケーリングもしやすくなり、負荷急増で真夜中に呼び出されることもなくなりました。代わりに障害の隔離は難しくなり、プロセス内キャッシュの効率が落ち、一つのライブラリの更新で多数の送信先が壊れる可能性も生まれました。教訓として、モノリスに戻るには、堅牢なテストスイートと、トレードオフを明確に受け入れることが必要です。

## [5 engineering dogmas it's time to retire](https://newsletter.manager.dev/p/5-engineering-dogmas-its-time-to)

Anton Zaides は、ソフトウェア業界の五つの「常識」を見直そうと提案します。第一に「車輪を再発明せず、ライブラリを探す」。依存ライブラリの乱用はセキュリティ上のリスクと更新の負担を増やします。わずか約 11 行の left-pad が npm から削除され、Facebook、Spotify、Netflix のビルドが壊れた事例があります。第二に「すべての PR をレビューする」。レビューには価値がありますが、必須の手順を厳格に守るとチームが遅くなります。Pylon では、意見が欲しい、変更にリスクがある、チームに入ったばかりといった場面だけレビューを頼み、普段は自分でマージします。ペアプログラミングも代替手段です。第三に「2〜4 週間のスプリントが現代的」という考えです。Shape Up の 6 週間のサイクルと、プロジェクトから離れる予定済みの 1〜2 週間は、Scrum や Kanban 以外の進め方があることを示します。

第四に「すべての変更はフィーチャーフラグの裏に置く」。乱用して有効なフラグが何百もあると、コードが複雑でテストしにくくなり、根拠のない安心感も生まれます。ステージングで十分にテストしてから公開するだけでよいこともあります。第五に「コメントが要るならコードが複雑すぎる」。どちらの極端も妥当ではなく、1〜2 行のコメントで後から読む人の数時間を節約できます。どの考え方にも一理あり、優れた技術管理者はチームの現実に合わせて加減すると著者は結論づけます。

## [What Does a Database for SSDs Look Like?](https://brooker.co.za/blog/2025/12/15/database-for-ssd.html)

Marc Brooker は、2025 年に SSD 向けのリレーショナルデータベースをゼロから作るとどうなるかを考えます。Postgres や MySQL は回転式ディスクの時代に生まれましたが、今の NVMe SSD はスループットとレイテンシーの両面で約 1,000 倍高速です。Jim Gray の「5 分ルール」を現在の EC2 料金で計算し直すと、キャッシュに置いて費用を抑えられるのは、約 30 秒以内に再び読む見込みのページです。SSD は転送ブロックが約 32 kB を超えるとスループットが、小さい場合は IOPS が制約になるため、平均転送サイズを 32 kB より大幅に小さくしないほうがよいとしています。ローカル SSD への書き込みは 1 台でしか耐久性を確保できないので、別のアベイラビリティーゾーン（AZ）に同期複製し、AZ 間の遅延はコミット時だけ負担します。質の高いハードウェアクロックを使えば、強い整合性を持つ読み取りも拡張できます。

WAL に関して、著者は 1 台のディスクへの書き込みでは十分でなく、それ自体も不要だと考えます。トランザクションは複数マシン、複数 AZ で耐久性を保証する分散ログにコミットし、どのレプリカからでもログを再生して復旧できるようにします。リレーショナルモデル、SQL、原子性、分離性（既定は SNAPSHOT）、強い整合性は保ち、耐久性、読み書きのスケーリング、高可用性を分散システムで扱います。ローカルの耐久性と復旧に特化した最適化は大半を取り除く、という結論です。

## [The Economics of System Design: FinOps, Auto-Scaling, and Spot Instances](https://designgurus.substack.com/p/cloud-cost-optimization-101-5-strategies)

記事は、システム設計で費用が忘れられがちな一方、使い切れない資源のためクラウド支出の約 30% が無駄になると指摘します。余計なクエリ一つや遊んでいるサーバー 1 台は利用者 100 人なら目立ちませんが、数百万人では大きな出費になります。もともと高コストな構成に後から節約策を加えるのは難しいので、費用は設計の最初から重視すべきです。

著者は五つの対策を挙げます。最初から効率を考え、マイクロサービスのトレードオフを見て単純な構成を優先する。資源の規模を適切に選び、オートスケールと従量課金のサーバーレスを使う。Redis などのキャッシュや、必要なデータだけを取得し適切な索引を使うクエリ最適化でデータベースの負荷を下げる。忘れられたテスト環境のような未使用資源を定期的に探して止め、非本番システムは夜間停止を予約する。最後に、費用を監視してアラートを設定し、費用を性能指標として見る FinOps の文化を育てます。よく設計されたシステムは、拡張しやすく速いうえ、費用対効果も高いものです。

## [The Big-O Complexity of Vibe Coders](https://www.shiveesh.com/thoughts-and-ideas/the-big-o-complexity-of-vibe-coders)

現在、LLM と対話してプログラミングする vibe coding は、主に成果を出す速さで評価されています。しかし、企業で利用が増えれば、アルゴリズムのビッグ O 記法のように、費用がどう増えるかが問われると著者は予想します。使わないチームは遅れますが、特に一度指示して何度も試行する使い方をしすぎると、なぜ高くなったか分からないまま多額のトークン代がかかります。指示や修正のたびにトークンが必要なので、短いサイクルを何度も回す手順は O(n) ではなく O(n²) に近づくことがあります。曖昧な指示は解の候補を増やし、修正を繰り返させます。制約を最初から明確にすれば、早く収束します。

著者が最も上手だと考えるのは、反復が最も速い人ではなく、利用に至った成果物一件あたりのトークン消費のビッグ O が最も小さい人です。vibe coding は個人を速くし、省トークンで使えばチーム全体に広げられます。ただし、発想を広げたり行き止まりを試したりする創造的・探索的な作業には、この考えは向きません。トークン効率が悪くても価値はあり、すべてを効率の物差しで測る必要はありません。

## [Design is more than code](https://linear.app/now/design-is-more-than-code)

Linear の共同創業者 Karri Saarinen は、「デザイナーはコードを書くべきか」だけを問うのは狭すぎると言います。大きな問いは、AI や新しい道具でデザイナーの役割がどう変わり、コードで直接デザインする方向に押しやると何を失うかです。設計の形は、分野、顧客、人によって異なります。エンジニアも、アーキテクチャを図にしたりトレードオフを考えたりするときはコードから離れます。第一歩は「問題を設計する」ことです。本当に問題があるのか、誰が定義したのかを問います。問題が曖昧で関係者ごとに別の問題を考えていることは、設計が長引いたり失敗したりする最も一般的な理由です。

次の「解決策の設計」は二段階です。コンセプトの段階では全体像を見つけます。例えば Linear では、プロジェクトを issue のラベルにとどまらず独立した存在として扱います。実装の段階では、アイデアを画面に載せるため、コードと実際の素材が不可欠です。著者は前段の仕事を、エージェントに渡す目標、文脈、プロンプトの用意にたとえます。著者が懸念しているのは道具ではなく、直接製品を作り始めるのが既定になると、十分に考えることが減ってしまう点です。設計とは、正しい問題、意図、ビジョンを見つけることだと考えています。

## [How we saved 70% CPU and 60% memory in Refinery](https://www.honeycomb.io/blog/how-we-saved-70-cpu-60-memory-refinery)

Honeycomb は、Go で書かれたトレースのテールサンプリングツール Refinery 3.0 が、社内クラスターの CPU 使用量を 70%、メモリ使用量を 60% 減らし、72 ノードを半分にできた経緯を紹介します。プロファイルで分かった原因は、各スパンを数百のフィールドを持つ `map[string]any` に完全にデシリアライズしていたことです。CPU 時間の約 50% はメモリ割り当て、4 分の 1 近くはガベージコレクションで、サンプリングの判断は約 12% にとどまりました。その後、大半のスパンは捨てられていました。

解決策は、デシリアライズをやめることでした。Refinery は、MessagePack から必要な数フィールドだけを読み、残りは完全なマップより小さなシリアライズ形式のままにしました。ベンチマークでは、選択的な読み出しは約 17 ns で割り当てなし、マップに展開する方法では約 296 ns で 9 回割り当てました。JSON や OTLP などの形式は直接 MessagePack に変換します。チームはメトリクス計測も最適化し、大きなバッファーをプールで使い回し、判断ループを並列にしました。コードは長く複雑になりましたが、高度なアルゴリズムや Rust での書き直しは不要でした。プロセスが本当にすべきことを定義し直し、その作業だけを実行しました。

## [From Junior to Senior: 7 API Design Patterns That Scale](https://designgurus.substack.com/p/from-junior-to-senior-7-api-design)

記事は API を拡張しやすくする七つの設計判断を取り上げます。処理ロジックを中心に見るジュニアと、システム同士のやり取りを見るシニアの違いでもあります。第一はリソース指向です。`POST /updateUserEmail` のような RPC 風のエンドポイントの代わりに `/users` のような名詞を使い、操作を HTTP メソッド（GET、POST、PUT、PATCH、DELETE）で表せば予測しやすくなります。第二は、常に `200 OK` を返して本文にエラーを書くのでなく、正しい HTTP ステータスコードを返すことです。監視、負荷分散、キャッシュがコードに依存し、4xx のクライアントエラーと 5xx のサーバーエラーを分けるとデバッグしやすくなります。第三はページネーションです。オフセット方式は飛ばす行にデータベースが目を通すため、データ量が増えるほど遅くなります。インデックスを使うカーソル方式は速度が安定します。

第四の冪等性キーは、同じリクエストを二重に処理するのを防ぎます。ネットワークの応答がなく再送しても、二重に引き落とされません。第五のレート制限は過負荷からシステムを守ります。第六は既存クライアントを壊さないための API バージョン管理、第七は OpenAPI や Swagger を使う十分な文書化です。適切な API 設計は事業の成長を支える土台となり、不適切な設計はボトルネックになります。

## Bonus

### 画像

![Evolution of HTTP](https://substackcdn.com/image/fetch/$s_!3GQA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F82f1e76a-8fbf-4e8f-b030-e20037c66f70_3000x3900.png)
![System Performance Metrics Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!Zyn0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F063ae714-8714-4695-8b0e-16a765c5c1a8_2360x2960.png)
![Why Is Nginx So Popular?](https://substackcdn.com/image/fetch/$s_!ta7a!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe42382d5-9be5-443a-9f75-56ecfa22569c_2360x2960.png)
![Network Debugging Commands Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!sXIK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa25e1401-cc6f-49f1-9ed1-6f093a01ac6c_2360x2664.png)
![Hub, Switch, & Router Explained](https://substackcdn.com/image/fetch/$s_!BXWB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F09a8b52f-2b80-4762-92cd-c5d18d5a7a3c_2360x2960.png)

**評価：** *Z.ai は URL が 1 件ならかなり速く、最初はなかなかいいと思いました。でも件数を増やすほど長くなり、英語も多くなるようです。少し短くまとめてと頼み直しました。今後改善されるといいのですが。もう買ってしまったうえ、返金不可なんですよね……。*

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

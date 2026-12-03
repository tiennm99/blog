---
title: "Newsletter #67"
date: 2025-12-10
tags: ["AI-Assisted", "Build Systems", "Bazel", "Agentic Coding", "AI Development", "Refactoring", "Software Engineering"]
categories: ["Newsletter"]
---

*~~今回は AGENTS.md を改善してみました。自分なりの評価は記事の最後に書きます。~~ Newsletter #67 をお楽しみください。*

## [Build better software to build software better](https://slack.engineering/build-better-software-to-build-software-better/)

Slack のエンジニアリングチームは、Quip と Canvas のビルド時間を 60 分から約 10〜30 分に縮めた経緯を紹介します。ソフトウェア工学の原則は、アプリケーションコードだけでなくビルドシステムにも適用できる、というのが主張です。コードの性能最適化と同じように、ビルドの高速化には、仕事量を減らすキャッシュと、負荷を分ける並列化が効きます。Bazel は両方を標準で備え、入力が同じなら結果を再利用し、複数の CPU コアにビルドの各ステップを分配します。ただし、依存関係グラフが絡み合っていると、優れたツールだけでは足りません。

根本の問題は、フロントエンドがビルド済みのバックエンド全体に依存していたことです。Python のコードを変更するたびにキャッシュが無効になり、フロントエンドの再ビルドに平均約 35 分かかっていました。チームは各ステップに本当に必要なものを一つずつ洗い出し、バックエンドとフロントエンド、Python と TypeScript の基盤、ビルドシステムとアプリケーションコードを分離しました。バンドルや CSS ファイルも分割し、それぞれを独立してキャッシュできるようにしました。責務の分け方も見直し、フロントエンドのビルドツールは業務ロジックに集中し、調整と並列化は Bazel に任せました。ビルドは最大 6 倍速くなり、最短 10 分、平均約 12 分、最長 30 分になりました。

## ~~[Things I Don't Like in Configuration Languages](https://medv.io/blog/things-i-dont-like-in-configuration-languages/)~~

~~Anton Medvedev はさまざまな設定言語の問題を分析し、自分で MAML（Minimal And Markup Language）を作ることにした理由を説明します。YAML、JSON から新しい言語まで、それぞれの長所と短所を掘り下げます。~~

~~**要点：**~~
~~- YAML は仕様が複雑すぎて、不要な機能が多い。~~
~~- JSON は汎用データ交換形式として定着したが、細かい改善の余地がある。~~
~~- TOML には null 値がなく、テーブルの配列の構文が分かりにくい。~~
~~- Pkl、CUE、Dhall のような言語は、マークアップにとどまらない本格的なプログラミング言語である。~~
~~- 著者は JSON をもとに、厳密な仕様と独自の名前を持つ MAML を作った。~~
~~- MAML は JSON の読みやすさを保ち、コメントと複数行文字列を追加する。~~

## [Here's What's Next in Agentic Coding](https://seconds0.substack.com/p/heres-whats-next-in-agentic-coding/)

この記事は AI エージェントを使うコーディングの今後を予想し、コンテキスト管理が成否を決めると述べます。良いハーネスは、必要な情報を文脈に入れ、ノイズを除きます。著者によれば、プランモードはより精巧になり、計画と実行にかける労力の比率は 20 対 80 から 80 対 20 に変わり、AI が一度の実行で機能を丸ごと完成できるようになります。リポジトリの検索は grep と意味ベクトルを組み合わせ、Context7 MCP などの参照資料は必要な時点で取り出します。ルールとスキルは条件に応じて読み込み、余計な文脈を増やしません。

複数エージェントの調整では、Best of N サンプリング、高価なモデルで計画して安価なモデルで作業する組み合わせ、コンテキストを分離したサブエージェントを並列に動かし、メインエージェントが取りまとめて利用者の負担を減らす方法に期待しています。自省と自己評価、設定の改善を自ら提案するハーネス、コンテキストウィンドウを越えて利用者やリポジトリの情報を保持する記憶の仕組みで、成果物の質も上がると見ています。変化の速さは前例がないという見方です。

## ~~[Why agents DO NOT write most of our code - a reality check](https://octomind.dev/blog/why-agents-do-not-write-most-of-our-code-a-reality-check/)~~

Octomind は自ら AI エージェントを作っていますが、社内コードの大半は今も人が書いています。Cursor、Claude Code、Windsurf を数か月使っても、20% 以上のような大きな生産性向上を感じた人はいませんでした。検証のため、二人のエンジニアが一週間かけ、ブランチごとに専用のテストシナリオのコピーを作る機能をすべて AI で実装しようとしました。最初は詳細な要件とルールの更新を用意したものの、エージェントはデータベースのスキーマ変更後に Prisma クライアントを再生成し忘れ、作った UI コンポーネントをどこにも接続せず、非効率なクエリを書きました。それでも自信を持って完了を報告しました。結果はほぼ全箇所を見直して直す必要がある 2,000 行の PR です。二度目に作業を分けても、一部分だけで 1,200 行になり、トランザクション処理にも不具合がありました。

最も深刻なのは、AI が何千行もの変更を次々に入れるうちに、開発者がリポジトリの構造を頭の中で把握できなくなることです。難しいバグに自分で対処する場面が、新しい会社に移った直後のように感じられます。もう一つは、AI が自分の限界を理解せず、何でもできるように振る舞うことです。インターンでも「これはやったことがありません」と言えます。それでも、発想を広げること、デバッグ、補完、単体テスト、小さなリファクタリングには役立ちます。範囲を絞った専用エージェントにも実用的な価値があります。

## [Clarifying the Rule of Three in Refactoring](https://blog.jbrains.ca/permalink/clarifying-the-rule-of-three-in-refactoring/)

J.B. Rainsberger は、リファクタリングで論争になりがちな「三度目の法則（Rule of Three）」を説明します。同じコードが三度出てきて初めて共通の抽象にまとめる、という経験則です。主に入門を一歩進んだ人（Advanced Beginner）向けで、重複を機械的に取り除かないためのものだと言います。状況は二つあります。リファクタリングで設計を学んでいるときは、思い切って重複を取り除き、後悔すること自体が判断力の訓練です。一方、仕事の効率を優先するときは、設計上また重複させる必要が出た場合の手戻りを避けるため、抽象化を遅らせても構いません。この法則は学ぶことと成果を出すことのバランスを取る指導の道具で、絶対的な法則ではありません。

著者自身は早めに重複をなくすほうを好みます。抽出が誤りだと分かればコードをインラインに戻すことをためらわず、それも自然な学習過程だと考えています。重複を取り除くと、設計に潜む有用な抽象化が見えてくることもあります。リファクタリングを取り消すことに慣れ、「三度目の法則」を使うなら漠然とした不安からではなく、具体的な理由を持って使うべきだという助言です。

### Bonus

**画像：**
![Top Strategies to Share Data Between Services](https://substackcdn.com/image/fetch/$s_!9vpY!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff5f41f86-4bf2-4b21-85aa-69659c039111_2250x2624.png)
![Scalability Patterns for Modern Distributed Systems](https://substackcdn.com/image/fetch/$s_!aRQC!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa760cf81-6245-4051-be41-f867616e0faf_2250x2862.png)

**動画：**
[Design a Web Crawler: FAANG Interview Question](https://www.youtube.com/watch?v=6u25GckPhLU)

**評価：** *URL の処理はまあまあです。英語は減ったんですが、今度はちょっと……中国語が混ざりました :| おまけの処理はいまひとつでした。主な原因は、URL を渡しただけだと AI が適切なタイトルを見つけにくく、まったく関係ないものを書くこともある点です。*

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直されました。*

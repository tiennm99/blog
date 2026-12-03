---
title: "Newsletter #39"
date: 2025-07-29
tags: ["AI-Assisted", "Java", "Interview", "Prompt Engineering", "MCP", "PostgreSQL", "Refactoring"]
categories: ["Newsletter"]
---

*Newsletter #39 をお楽しみください。*

## [100+ Senior Java Developer Interview Questions and Answers – 2025 Edition](https://dev.to/haraf/100-senior-java-developer-interview-questions-and-answers-2025-edition-4f6n)

DEV Community の記事は、2025 年にシニア Java 開発者の面接で出る質問と回答を 100 件以上、五つの分野に分けてまとめています。Core Java の 25 問は、マルチスレッドと並行処理（デッドロックや `volatile` キーワード）、コレクションとその内部実装、オブジェクト指向の原則、メモリ管理（ガベージコレクションとヒープ構造）、関数型インターフェース、ストリーム、`Optional` など Java 8 以降の機能に均等に分かれています。Spring Boot とマイクロサービスも 25 問あり、自動設定、Bean のライフサイクル、REST、gRPC、メッセージキューを使うサービス間通信、JWT、OAuth2、ロールベースのアクセス制御、Sleuth、Zipkin、Prometheus による監視、デプロイと障害復旧戦略を扱います。

残る三分野は、デザインパターン（Singleton、Factory、Strategy、Builder、Observer、Proxy、Adapter）の 20 問、アルゴリズムとデータ構造（計算量、ソート、探索、グラフ走査、Trie、LRU キャッシュ）の 15 問、SQL とデータベース（JOIN、正規化、インデックス、ACID、分散システムでの整合性）の 15 問です。単なる文法ではなく実際の状況に沿った質問が多いのが特徴です。若手開発者がシニア職を目指す前に、どの分野の知識が足りないかを把握する目安になります。

## [The Prompt Engineering Playbook for Programmers](https://addyo.substack.com/p/the-prompt-engineering-playbook-for)

Google の Addy Osmani は、AI コーディングアシスタント向けのプロンプトの書き方を七つの原則にまとめます。言語、フレームワーク、エラー、期待する動作など必要な文脈を与え、目標を具体的にし、大きな作業を分け、入出力例を添えます（few-shot prompting）。AI にコードレビュー担当やセキュリティの専門家といった役割を与え、やり取りを重ねて調整し、自分のコードも整理して分かりやすく命名します。AI がプロジェクトについて知っているのは、自分が渡した情報だけだと考えます。デバッグでは「入力 Z に対して X になるべきなのに Y になる」という書き方が役立ちます。記事の例では、エラーメッセージ、サンプルデータ、期待結果を添えると、AI はループの off-by-one エラーをすぐに見つけました。

リファクタリングでは、「ここをリファクタリングして」だけで済ませず、読みやすくする、速くする、重複をなくす、エラーメッセージを変えないなど、目的を明示します。新機能は大枠を書いてから段階的に作ります。例えば、まずコンポーネントの骨組み、次に状態、最後に API 連携です。よくある失敗は、指示が曖昧なこと、一度に多くを頼むこと、完了の基準を示さないことです。Osmani は、AI を意欲的な若手開発者のように扱い、明確に伝え、辛抱強く繰り返し、説明してもらいながら問題を解いて学ぶことを勧めます。

## [Why Your AI Coding Assistant Keeps Doing It Wrong, and How To Fix It](https://blog.thepete.net/blog/2025/05/22/why-your-ai-coding-assistant-keeps-doing-it-wrong-and-how-to-fix-it/)

Pete Hodgson は、「AI は良いコードを書くか」より、どんな仕事が得意で、何を任せるべきでないかを問うべきだと考えます。AI アシスタントはシニアエンジニア並みの実装を書けても、設計判断は新人並みで、コードベース、チームの約束事、業務の事情を知らない「入社して最初の 1 時間」のメンバーのようです。評価のため、著者は解決策の幅と、必要な文脈の二軸を提案します。幅が狭いのは feature flag の削除のように明らかな方法が一つの仕事、幅が広いのは複数画像のアップロードのように妥当な方法がいくつもある仕事です。文脈はチームの暗黙知に頼るものと、明示して渡せるものがあります。解決策の幅が狭く、文脈が十分なときに AI は最もよく働きます。方法が多すぎると、チームにとって「正しい」ものを選びにくくなります。

対策は二つです。解決策の幅を狭めるには、計画を AI 任せにせず、手順を具体的に指示し、課題を小さな作業に分けます。文脈を補うには、プロンプトに明示し、ツールの記憶機能やルールを使い、コードベースの検索や文書の参照を任せ、MCP サーバーを通じてデータベーススキーマやチケット管理システムにつなぎます。AI が勝手に適応することを期待するより、AI が得意な形に作業を整えます。

## [Why AI Agents Need a New Protocol](https://glama.ai/blog/2025-06-06-mcp-vs-api)

Glama.ai の記事は、AI エージェントが従来の HTTP API だけでなく Model Context Protocol（MCP）を必要とする理由を説明します。HTTP API は人間の開発者やブラウザーアプリケーションのために発展したもので、AI エージェントを想定していません。MCP はプロトコルの段階で一貫性を求めますが、OpenAPI はまちまちな既存の API を記述します。著者は、文書を改善するだけではその違いを埋められないと考え、五つの差を挙げます。MCP なら静的な文書に頼らず、実行中にサーバーの機能を問い合わせられます。API ではモデルが HTTP リクエストを書き、存在しないパスや誤った引数を作るおそれがありますが、MCP ではツールを選ぶだけで、その下のコードは決められた通りに動きます。MCP は双方向通信を基本とし、各ツールが複数のエンドポイントにまたがる一つのユーザー作業をまとめて担います。さらに、ネットワークを使わず、stdio 経由のローカルプロセスとしても動かせます。

長期的には、標準化すればモデルは何千種類もの API の違いを学ばず、共通の型だけを学べばよいという利点もあります。結論は API を置き換えることではなく、開発者向けには API を残し、AI エージェント専用の連携層として MCP を併用することです。

## [Understanding logical replication in Postgres](https://www.springtail.io/blog/postgres-logical-replication)

Springtail の CTO、Garth Goodson は、物理データのブロックをそのまま複製せず、論理的な変更を伝える PostgreSQL のロジカルレプリケーションを解説します。基盤は Write-Ahead Log（WAL）です。変更はデータファイルに書く前にログに記録され、ログレコードごとに固有の Log Sequence Number（LSN）が付きます。送信元で複製するテーブルやスキーマを publication に指定し、受信側でそれを受け取る subscription を作ります。レプリケーションスロットは送信・確認済みの WAL を追跡します。レプリカが確認した位置より古い部分だけを解放できるので、データの欠落を避けられますが、ディスク使用量の監視が必要です。最後に、論理デコードと出力プラグインが WAL の変更を受け取りやすい形式にします。既定の pgoutput からは実際の変更を含む XLogData と、接続維持用の KeepAlive が流れます。

この方法は、高可用性、読み取り負荷の分散、障害復旧、プライマリに影響を与えず分析クエリを実行するときに役立ちます。制約もあります。スキーマ、インデックス、シーケンスなどの DDL 操作は自動で複製されません。大規模では物理レプリケーションより遅く、設定や運用の手間も増えます。UPDATE や DELETE を複製するには主キーか適切な replica identity が必要で、REPLICA IDENTITY FULL が代替手段です。

## [One Man Armies](https://quarter--mile.com/One-Man-Armies)

Quarter Mile の短い論考は、人による生産性の差は驚くほど大きいと述べます。チームと 500 万米ドルがなければ無理と思うことでも、熱心で勤勉な一人が成し遂げる場合があります。例として、週 70 時間を 4 年半費やして Stardew Valley を作った Eric Barone、2 年で Minecraft を書いた Markus Persson、jQuery の John Resig、Rollercoaster Tycoon の Chris Sawyer、RPG の Kenshi に 12 年を費やした Chris Hunt、Linux を始めた Linus Torvalds、未完の『The Art of Computer Programming』を書いた Donald Knuth を挙げます。ソフトウェア以外では、Ada Lovelace の最初のコンピュータープログラム、Einstein の一般相対性理論、Antoni Gaudí が 40 年以上を費やしたサグラダ・ファミリア、Marie Tharp による大西洋海底の最初の科学地図、Karlheinz Stockhausen の約 30 時間に及ぶ全 7 作のオペラ《光》も取り上げます。

教訓は読者に委ねつつ、著者は一つの見方を示します。一般相対性理論、大聖堂、29 時間のオペラ、何十億ドルもの価値を持つゲームを一人で生み出せるなら、自分の大きくて現実離れして見える考えも、野心的すぎるとは限りません。心から大切に思うなら、試す価値があります。

## [What's the relationship between developer seniority and code refactoring?](https://rdel.substack.com/p/rdel-96-whats-the-relationship-between)

ニュースレター RDEL（Research-Driven Engineering Leadership）で、Lizzie Matusov が開発者の経験とリファクタリングの関係に関する研究を紹介します。研究チームは GitHub 上のオープンソース Java プロジェクト 800 件を調べ、111,884 個の commit から 70 万件を超えるリファクタリング操作を抽出しました。経験の指標には開発者ごとの commit 比率（Developer Commit Ratio）を使い、動機を機械学習で分類しました。貢献が多い上位 5% は平均 11.14 回リファクタリングし、それ以外は 3.57 回でした。上位層のほうが手法も多彩でした。多くは機能実装やバグ修正のために行われ、品質向上だけが目的ではありません。この動機には経験による違いが見られませんでした。特に経験豊富な層ほど、経験の浅い人よりリファクタリングについて記録を残すことが少ない点が目を引きます。

技術チームのリーダーに提案するのは三つです。ペアプログラミングと共通の設計原則を通じ、あらゆるレベルの人がリファクタリングに参加できるようにします。振り返りや昇進基準で評価し、仕事として見えるようにします。最後に、commit メッセージに簡単な記録を促す仕組みと、経験を問わず全員に適用するレビューガイドで、記録の仕方をそろえます。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

---
title: "Newsletter #69"
date: 2025-12-12
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Java", "Linux", "AI Agents", "Productivity"]
categories: ["Newsletter"]
---

*Newsletter #69 をお楽しみください。~~この記事は [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[iFlow Open Platform](https://platform.iflow.cn)、GLM-4.6 で作成しました。~~*

## [How and Why Netflix Built a Real-Time Distributed Graph: Part 1 — Ingesting and Processing Data Streams at Internet Scale](https://netflixtechblog.com/how-and-why-netflix-built-a-real-time-distributed-graph-part-1-ingesting-and-processing-data-80113e124acc)

Netflix が動画のオンデマンド視聴から、広告付きプラン、ライブイベント、モバイルゲームへと広がるにつれ、複数の端末や事業にまたがる会員の行動を理解しにくくなりました。数百のマイクロサービスがそれぞれデータを管理する構成では、データが分断され、分析チームは手作業で結びつける必要があります。そこでデータエンジニアのチームが構築したのが、リアルタイム分散グラフ（Real-Time Distributed Graph、RDG）です。データをグラフとして表すことで、関係を調べる際、高コストな JOIN の代わりにノードとエッジを順にたどれます。新しいエンティティを追加しやすく、パターンや異常も見つけやすくなります。

第 1 部は取り込みと処理の層を扱います。ユーザー行動は API Gateway を経て Kafka トピックへ流れます。各トピックは毎秒約 100 万メッセージに達し、Avro で符号化され、過去データを再処理できるよう Iceberg テーブルにも保存されます。Apache Flink のジョブがノイズを除き、メタデータを付け、イベントをノードとエッジに変換し、短い時間窓で更新をまとめて重複を除いてから、毎秒 500 万件以上を Data Mesh に書き出します。注目すべき教訓として、すべてのトピックを一つの Flink ジョブで扱うと調整が難しかったので、Kafka トピックごとにジョブを分けました。運用の負担と引き換えに、安定性と個別に調整できる利点を得ました。

## [Start Small, Scale Smart: The Real Value of Incremental Architecture](https://newsletter.optimistengineer.com/p/incremental-architecture-what-you)

段階的なアーキテクチャは、システムを進化させやすくする設計です。複雑なシステムから出発すると、複雑で動かないシステムに行き着く、という考えが土台にあります。著者は技術よりもチーム編成を重視します。業務ドメイン全体を担当する部門横断チームは、技術層ごとに分けた組織より効果的です。マイクロサービスには、まず独立して動けるチームが要ります。アーキテクトは指示だけ出す人ではなく、直接コードを書き、一貫性を保つ指導役です。知識はペアやグループでのプログラミングを通して広めます。「どれくらいかかるか」の代わりに「もっと小さくできないか」と問います。

技術面では、実際に解くべき問題に出会ってからアーキテクチャパターンを適用します。Strangler パターンで既存システムから整理されたモジュールを徐々に切り出し、責務が一つで境界が明確な、置き換え可能な小さなコンポーネントを作ります。これが将来のマイクロサービス候補です。イベント駆動アーキテクチャでは、一か所で制御する代わりに各コンポーネントがイベントを発行するので依存関係を減らせます。ドメイン駆動設計では共通言語でイベント、結果、関係者を明らかにしてからコードを書きます。

## [Java Interview Question - Why Collection doesn't extend Cloneable and Serializable interfaces?](https://javabulletin.substack.com/p/java-interview-question-why-collection)

この面接問題は、Java の `Collection` インターフェースが `Cloneable` と `Serializable` を継承しない理由を扱います。すべてのコレクションを複製または直列化できるわけではなく、そうすべきでもありません。最上位で両方を必須にすると、多くの実装に無理な制約がかかります。例えば `Collections.unmodifiableList()` はビューにすぎず、ディープコピーはその意味を変えてしまいます。弱参照を使う `WeakHashMap` は直列化に適合せず、直列化できないコンパレーターを持つ `TreeMap` も直列化できません。一方、`ConcurrentSkipListMap` は実際には `Cloneable` と `Serializable` の両方を実装しているため、この制約の例にはなりません。

また、どちらも欠点のあるマーカーインターフェースです。`Cloneable` はメソッドを宣言せず、浅いコピーによる間違いを招きやすく、`Serializable` はバージョン変更を難しくし、セキュリティ上のリスクもあります。Java 1.2 で Collections Framework を導入したとき、設計者は具体クラスに実装するかどうかを委ね、API を簡潔に保ちました。現在は、`new ArrayList<>(list)` のようなコンストラクターや `List.copyOf()` でコピーし、既定の直列化の代わりに JSON などを使うことを勧めています。

## [We stopped roadmap work for a week and fixed 189 bugs](https://lalitm.com/fixits-are-good-for-the-soul/)

著者は、約 45 人のエンジニアが通常のロードマップ作業を休む、四半期ごとの「Fixit Week」を紹介します。二つのタイムゾーンにいた 40 人が 1 週間で 189 件を修正しました。一人平均 4 件、最多は 12 件です。ルールは明快でした。一件に 2 日以上かけず、エンドユーザーの小さな問題や開発者の生産性向上に絞り、会議、設計、ロードマップ作業はしません。作業規模に応じた得点、ランキング、日々の進捗、「最初のバグ」や「一番厄介なバグ」などの達成でもらえる T シャツでゲームの要素も取り入れました。

主な成果として、4 年間残っていた機能要望を 1 日で解決し、フロントエンド開発者の日々の手順を省く 25 行の GitHub Action も作りました。成功の要因は、事前にバグへラベルを付けて規模を見積もり、盛り上がるだけの参加者を集め、得点を人事評価に結びつけず、AI ツールで文脈の切り替え負担を減らしたことです。著者によれば、Fixit は自分の仕事への誇り、変更がすぐに公開される喜び、チームの一体感をもたらします。

## [The Math of Why You Can't Focus at Work](https://justoffbyone.com/posts/math-of-why-you-cant-focus-at-work/)

記事は生産性を三つのパラメーターでモデル化します。λ は 1 時間あたりに作業を中断される回数（ポアソン過程としてモデル化）、Δ は各中断後に集中を取り戻すまでの分数、θ は意味のある作業に必要な最小の連続時間（複雑な作業なら 30〜60 分程度）です。作業できる量は、集中できる区間にいくつの θ が収まるかで決まります。同じ合計時間でも、細切れではまとまった時間より成果が大幅に落ちます。引用された研究では、仕事中は約 2〜3 分おきに中断され、回復に 10〜16 分かかります。

現在の職場で一般的な条件では、数学的に見ても深い集中作業の余地はほぼなく、パラメーターをわずかに変えるだけで大きな差が出ます。著者の提案は三つです。連絡のルールを設けて予定を守り λ を下げる、タスクを小さく分けて環境に合わせて θ を調整する、作業の手がかりを残してすぐ戻れるようにするなど、文脈管理を改善して Δ を下げる、というものです。

## [Tech predictions for 2026 and beyond](https://www.allthingsdistributed.com/2025/11/tech-predictions-for-2026-and-beyond.html)

Werner Vogels は、2026 年以降に向けて五つの技術予測を示します。第一に、物理世界で動く AI が、支えを最も必要とする人々にとっての寄り添い方を変えます。孤独は世界人口の 6 人に 1 人に影響し、死亡リスクを 32% 高めます。ロボットのパロを使った研究では、認知症の人の 95% が前向きに関わりました。第二に、「ルネサンス型の開発者」の時代が来ます。コンパイラーやクラウドと同様に、生成 AI は開発者を置き換えるより能力を高めます。事業上の制約、顧客のニーズ、システム全体を捉える思考は人に残るからです。第三に、2048 ビット RSA を破るために必要な量子ビット数の推定が 100 万未満に下がり、耐量子セキュリティが必須になります。Vogels は、約 5 年以内に量子コンピューターが RSA と楕円曲線暗号を破りうると予測しています。

第四に、防衛技術は当初から軍民両用を意識して設計され、10〜20 年前よりはるかに早く民間用途へ波及します。Anduril のように 2024 年に売上 10 億ドルに達した企業もあります。最後に、AI による個別学習が広がります。AI の家庭教師は月約 4 ドルで、Khanmigo は初年度で 140 万人の生徒に届きました。AI ツールを使う教師は毎週約 5.9 時間を節約し、授業にその時間を回せます。

## [Why I (still) love Linux](https://it-notes.dragas.net/2025/11/24/why-i-still-love-linux/)

Stefano Marinelli は、DOS と Commodore 64 を経て 1996 年に始まった、Linux との約 30 年を振り返ります。Linux で初めて Unix に本格的に触れ、以前の OS にはなかった自由を感じました。1998 年には講演や翻訳でコミュニティに参加していました。「デスクトップ Linux の年」は来ませんでしたが、Android を通じて携帯電話で成功し、サーバーや組み込み機器にも広がりました。Ubuntu は Linux を個人の PC に広め、企業がオープンソースに参加するきっかけにもなりました。

著者は率直に批判もします。多くのディストリビューションが Unix の「一つのことをうまくやる」哲学から離れ、systemd がその代表例です。目的のない革新は安定性を犠牲にし、一部の企業は自社の都合で開発の方向を変えます。「vibe coding」や安定しない依存関係によって、ソフトウェアの質も落ちていると見ます。多くの用途では BSD と illumos を好みますが、Alpine や openSUSE は今も好きで、ハードウェア対応は大きく良くなったと認めます。仕事と学びへの道を開いた Linux に感謝し、これからも 30 年付き合うつもりです。

## [Why (Senior) Engineers Struggle to Build AI Agents](https://www.philschmid.de/why-engineers-struggle-building-agents)

この記事は、経験豊富なエンジニアが、若手よりも AI エージェントの構築に時間がかかりがちな理由を説明します。従来のソフトウェアは決定的ですが、言語モデルを使うエージェントは確率的です。若手はモデルを信頼して早く公開し、ベテランはコードで確率的な振る舞いをなくそうとします。著者は五つの課題を挙げます。第一に、テキストが新しい状態表現になります。「計画は良いが米国市場に集中してほしい」といった情報は、固定スキーマに押し込まず自然言語で残す必要があります。第二に、制御を譲ります。解約したい利用者が特典を聞いて考えを変えるような読めない対話では、分岐をすべて固定せずモデルに進行を任せます。

第三に、エラーを入力として扱います。途中で止める代わりにエラーを捕らえ、エージェントが自力で修正できるよう文脈に戻します。第四に、単体テストから評価（eval）へ広げます。決定的なテストに加え、信頼性を測り、モデルに出力品質を評価させ、途中の推論手順も追います。第五に、エージェントは変わっても API は変わりません。エージェントは字義どおりに解釈するため、説明を明確にし、`email` より `user_email_address` のように具体的な名前を付けてハルシネーションを防ぎます。確実性の一部と引き換えに、意味を扱う柔軟さを得るという結論です。

## [How Java Achieves Zero-Copy File Transfer](https://javabulletin.substack.com/p/how-java-achieves-zero-copy-file)

ゼロコピーは、JVM のメモリを経由してデータをコピーすることなく、ディスクからネットワークソケットへファイルを転送する技法です。従来はディスクからカーネルのバッファーに読み、ユーザー空間へコピーし、送信のため再びカーネルへコピーします。ゼロコピーでは OS がページキャッシュからソケットバッファー、さらにネットワークカードへと、カーネル内のバッファー間でデータを直接移します。CPU の負担とコンテキストスイッチが減り、スループットが上がります。一時的なバイト配列の割り当ても減るため、GC の負担が軽くなります。

Java には主に三つの方法があります。`FileChannel.transferTo()` はプラットフォームと転送先のチャネルが対応していれば `sendfile` を使えます。`transferFrom()` は逆方向の転送で、同じシステムコールを使う一般的な保証はありません。`MappedByteBuffer` はファイルのページを JVM のアドレス空間にマッピングし、読み取り専用、読み書き、コピーオンライトに対応しますが、それだけでネットワークへのゼロコピー経路はできません。高性能なサーバー向けには、Netty の `DefaultFileRegion` がネイティブのトランスポートの機能を使います。ただしユーザー空間で処理する TLS は暗号化が必要なため、通常は直接転送できません。小さいファイルではシステムコールのコストに見合わないことがあり、圧縮などデータを変換する処理にも使えません。

### Bonus

**画像：**
![Top Strategies to Build High Availability Systems](https://substack-post-media.s3.amazonaws.com/public/images/20ed383c-5900-4f31-9041-afb5581b1ad4_2250x2624.png)
![Cloudflare vs. AWS vs. Azure](https://substackcdn.com/image/fetch/$s_!Eyti!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F862d0649-d77b-410f-95a5-6505c9eeb15a_2250x2814.png)
![Popular Backend Tech Stack](https://substackcdn.com/image/fetch/$s_!52bX!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F65613a28-2320-4bb6-a610-5ab96b13240d_800x903.jpeg)
![HTTP vs. HTTPS](https://substackcdn.com/image/fetch/$s_!JV_9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa95473e0-5a68-43c6-841e-540a6b198d6d_2360x2960.png)
![Forward Proxy versus Reverse Proxy](https://substackcdn.com/image/fetch/$s_!5rGo!,w_550,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fac99f98d-49a7-4933-b06f-8da0901d210e_800x939.gif)
![Things Every Developer Should Know: Concurrency is NOT parallelism](https://substackcdn.com/image/fetch/$s_!qtkE!,w_550,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4646c2e2-a6fb-44e7-a091-73fcbd8fa498_800x1040.gif)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

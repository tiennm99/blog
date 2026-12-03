---
title: "Newsletter #72"
date: 2025-12-15
tags: ["AI-Assisted", "Newsletter", "Compilers", "System Design", "Replication", "DDD", "Software Architecture"]
categories: ["Newsletter"]
---

*Newsletter #72 をお楽しみください。*

## [The Easiest Way to Build a Type Checker](https://jimmyhmiller.com/easiest-way-to-build-type-checker)

Jimmy Miller は、Hindley-Milner や Algorithm W の資料を読んでも型チェッカーを実際にどう実装するのかがわからず、双方向型検査（bidirectional type checking）を知ってようやく理解できたといいます。基本の考え方は、処理を 2 つの方向に分けることです。`infer` は式の型を自力で推論し、`check` は式が期待される型に合うかを確かめます。この単純さと引き換えに、言語には少しだけ型注釈が必要です。通常は関数定義に書くだけで、ローカル変数の型は引き続き自動で推論されます。著者は、数値、文字列、関数、関数呼び出し、`let`、ブロックを備えた小さな言語向けに、約 100 行の TypeScript 実装を示します。

記事は構成要素を一つずつ解説します。抽象構文木（AST）を使うと、文字列を直接扱うよりもプログラムをたどりやすくなります。コンテキストは変数名を型に対応づける `Map` で、新しい関数やブロックに入るたびにコピーします。加算を例として追加し、最も単純なケースに行き着くまで `infer` と `check` がどう互いを再帰的に呼び出すかを示します。この型チェッカーはまだ完成にはほど遠いものの、難解な論文を読み込まずに実装を拡張し、型システムの理解を深める出発点になります。

## [Deprecation](https://abseil.io/resources/swe-book/html/ch15.html)

『Software Engineering at Google』第 15 章は、古くなったシステムの計画的な廃止（deprecation）を扱っています。章の前提は「コードは資産ではなく負債である」という考えです。どのシステムにも運用と保守のコストがかかります。同等の代替システムが用意できた後も両方を維持すると、複雑さが増し、新しいシステムの発展が妨げられます。ただし、古さだけで廃止を決めるべきではありません。組織は完遂できる件数に廃止プロジェクトを絞り、着手したものは最後までやり遂げるべきです。

著者らは廃止が難しい理由を挙げます。ハイラムの法則により利用者は保証されていない挙動にも依存します。新旧のシステムが完全に同等になることはまれで、エンジニアは自分が書いたコードに愛着を持ち、後片づけに必要な人員や予算を確保するための説得も難しくなりがちです。Google は移行を推奨する段階と、期限を設けて廃止を義務づける場合を区別し、責任者とスケジュールの明確化、移行の支援、静的解析や大規模なコード変更といった手段で新たな利用を防ぐことを重視しています。開発者にとって大切なのは、最初から部分的に置き換えられるシステムを設計し、全面的な書き直しよりも既存のシステムをその場で改善することを優先することです。

## [16 Replication Concepts Every Software Engineer Should Know (Simple Guide for 2026)](https://designgurus.substack.com/p/16-replication-concepts-every-software)

Arslan Ahmad は、大規模システムの信頼性、速度、耐障害性を支えるデータレプリケーションの概念を 16 個取り上げ、それぞれを実例で説明します。まずは 3 つの主要な方式から始めます。単一リーダー方式では 1 台のリーダーノードがすべての書き込みを受け付けます。マルチリーダー方式は複数リージョンにまたがるアプリケーションに向きますが、競合の処理が必要です。Dynamo のようなリーダーレス方式では、どのノードでも書き込みを受け付けます。続いて同期、非同期、準同期の各方式を取り上げ、データの耐久性とレイテンシのトレードオフを説明します。たとえば銀行は取引をレプリカが確認するまで待ちますが、SNS では別のリージョンに画像が表示されるまで数秒かかっても許容できます。

後半では、読み書きのクォーラム（たとえばレプリカ 5 台のうち 3 台の確認が必要）、レプリカの遅延と古いデータを読み取るリスク、主ノードが故障したときのフェイルオーバー、地理的に離れたリージョン間でのレプリケーションを扱います。読み取り時修復（read repair）や hinted handoff といった自己修復の仕組みにも触れます。普段使っている分散データベースの内部で何が起きているかを理解したい開発者向けの、簡潔な入門資料です。

## [50 System Design Concepts for Beginners in 90 Minutes [2026 Edition]](https://designgurus.substack.com/p/50-system-design-concepts-for-beginners)

Arslan Ahmad は、初心者や面接対策中の人に向けて、システム設計の重要な概念 50 個を 1 本の記事にまとめています。それぞれに短い解説とイメージしやすい例が付いています。基礎編で扱うのは、垂直・水平スケーリング、CAP 定理と PACELC 定理、ACID と BASE、スループットとレイテンシ、アムダールの法則、強整合性と結果整合性、ステートフルとステートレスのアーキテクチャ、そしてモノリス、マイクロサービス、サーバーレスの選択です。

その後は、ネットワークと通信（ロードバランシング、CDN、gRPC と REST）、データストレージ（シャーディング、レプリケーション、インデックス）、信頼性を支えるパターン（サーキットブレーカー、リトライ、冪等性）へと進みます。さらにキャッシュ戦略、メッセージキュー、トレーシングや SLI／SLO を使ったオブザーバビリティ、OAuth、TLS、ゼロトラストによるセキュリティも扱います。どの選択肢にもトレードオフがあり、それを理解したうえで、実際の課題に合う解決策を選ぶという考えが記事全体を貫いています。うまくいっているシステムでも、最初はモノリスで作り、必要になった時点で初めてマイクロサービスに分割する例が多くあります。

## [DDD: A Toolbox, Not a Religion](https://threedots.tech/episode/ddd-toolbox-not-religion)

ポッドキャスト No Silver Bullet のこの回では、Three Dots Labs の Miłosz と Robert が、期待を集めて始まったソフトウェアプロジェクトが、やがて誰も触りたがらないレガシーコードに変わっていく理由を話します。新機能が当初の設計から大きく離れていっても、チームがモデルを見直さず、場当たり的な修正を重ねるからです。2 人は、プロジェクトの失敗の大半は、技術的な難しさではなく、業務の複雑さをうまく扱えないことに起因すると考えています。SaaS アプリケーションで使われる技術はどこも似ていて、各社の違いを生むのはサービスを提供する業務領域です。

2 人はドメイン駆動設計（DDD）を宗教ではなく道具箱として扱い、すべてのパターンを適用する必要はなく、直面している問題に効くパターンだけを選べばよいと考えています。実際の機能ができる前から何か月もフレームワークや基盤の構築に費やすなど、まだ存在しない問題に取り組むことには注意が必要です。ジェネリクスを使ったメッセージングフレームワークを作り、結局ゲームジャムで作品を完成させられなかった経験も紹介します。まず業務モデルを理解してからデータスキーマを設計し、戦術的なパターンを使わない場合でも、コアドメインやモジュールの境界を定める戦略的なパターンは常に取り入れるよう勧めています。Miłosz は「DDD とは、自分が取り組んでいる領域を理解し、それをコードで適切にモデル化することです」とまとめます。

### Bonus

**画像：**
![Saga Pattern Demystified: Orchestration vs Choreography](https://substackcdn.com/image/fetch/$s_!lwoL!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb1ec5785-ad8a-4350-b07d-005f7b04b1f1_2250x2624.png)
![Virtualization vs. Containerization](https://substackcdn.com/image/fetch/$s_!SfCa!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F55ac4874-04fc-4ea7-a083-bde8f6f99cf5_2360x2960.png)
![5 REST API Authentication Methods](https://substackcdn.com/image/fetch/$s_!zlUS!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F156acc80-7588-4fc1-8f43-7fa1458d646c_2360x2770.png)
![What is a Firewall?](https://substackcdn.com/image/fetch/$s_!CYiE!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5eb76d35-fba8-48de-84d1-228060740d89_2360x2960.png)
![Modem vs. Router](https://substackcdn.com/image/fetch/$s_!fKIx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7278af0a-b8cb-4b72-bd48-341e92286b1b_2360x2960.png)
![A Guide to Service Mesh Architectural Pattern](https://substackcdn.com/image/fetch/$s_!zdVq!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60a16dc3-e973-4d2d-a0c2-7d426d5fe6c9_2250x2624.png)
![What is a REST API?](https://substackcdn.com/image/fetch/$s_!Q7Mr!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F73400113-5bd5-4c40-a7e3-7346fb229256_3000x3900.jpeg)
![How Java HashMaps Work?](https://substackcdn.com/image/fetch/$s_!Phtx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7dce573-ac95-46cc-a80d-62f80e6f0602_800x989.jpeg)
![Virtualization Explained: From Bare Metal to Hosted Hypervisors](https://substackcdn.com/image/fetch/$s_!1-F-!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F473c684e-3c14-44c1-9889-97fef9caef15_2360x2960.png)
![Must-Know System Performance Strategies](https://substackcdn.com/image/fetch/$s_!yDvA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa3c9b76d-b1b9-4284-a64e-16faa832544e_2250x2624.png)
![Apache Kafka vs. RabbitMQ](https://substackcdn.com/image/fetch/$s_!_5Is!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6ebf5287-65fa-4db7-8490-54792fd1886c_2360x2920.png)
![The HTTP Mindmap](https://substackcdn.com/image/fetch/$s_!1Hk2!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fced11d9e-ce25-439e-9a56-4ccf37c1854f_2360x2770.png)
![How DNS Works](https://substackcdn.com/image/fetch/$s_!hn6T!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa0f70b08-6fa9-4413-9bd4-0571f99dba60_2360x2664.png)
![Can a web server provide real-time updates?](https://substackcdn.com/image/fetch/$s_!Sny4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7911abd9-06ce-48f4-98c5-c3305b752fb7_800x1142.jpeg)

**動画：**
[How Does a URL Shortener Work?](https://www.youtube.com/watch?v=HHUi8F_qAXM)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直されました。*

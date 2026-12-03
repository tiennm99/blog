---
title: "Newsletter #102"
date: 2026-05-05
tags: ["AI-Assisted", "AI Agents", "GitHub Actions", "Software Engineering", "Database", "System Design", "Productivity"]
categories: ["Newsletter"]
---

*Newsletter #102 をお楽しみください。*

## [A GitHub agentic workflow](https://blog.frankel.ch/agentic-github-workflows/)

Nicolas Fränkel は、内部で AI エージェントを実行する GitHub のエージェンティックワークフローを実際に使った経験を紹介します。著者は、長年提供され、多くのバージョンがある製品に携わっており、顧客がアップグレード時の問題を事前に把握できる解析ツールも扱っています。ツールの設定ファイルは、以前は同僚がリリースノートをもとに手作業でまとめていました。非推奨化の情報の一部は `@Deprecated` などのアノテーションとしてソースコードにありますが、プラグインの非推奨化はリリースノートにしか載りません。リリースノートは構造が一定でなく、従来の決定的な自動処理では扱えません。そこがエージェントの力を発揮できるところです。

手順は 4 段階です。`gh aw init` か GitHub の UI で初期化し、ワークフローを Markdown で書きます（著者は Copilot CLI の支援を使いました）。次に `gh aw compile` で YAML に「コンパイル」し、「Copilot requests」権限を持つ細粒度トークン `GITHUB_COPILOT_TOKEN` を使って通常のワークフローと同じように実行します。著者はコンパイルを忘れて Markdown ファイルだけを push したこともあります。自動でコンパイルするワークフローも試しましたが、権限の壁にぶつかり、セキュリティ上のリスクにも気づきました。最終的に、再コンパイルして既存の YAML と異なればエラーにする検証用のワークフローを選び、Windows と Ubuntu の改行コードの違いには `.gitattributes` で対処しました。著者の環境では、エージェンティックワークフローで GitHub Marketplace のアクションも使えませんでした。著者によると、エージェンティックワークフローは決定的なワークフローの代わりにはなりませんが、正規表現では難しいリリースノートの解析など、新しい用途を切り開きます。

## [The 20 Software Engineering Laws](https://newsletter.techworld-with-milan.com/p/the-20-software-engineering-laws)

Milan Milanović 博士は、最もよく引用するソフトウェアエンジニアリングの法則を 20 個まとめています。プロジェクトが失敗し、システムが劣化し、チームの進みが遅くなる理由を理解する手がかりになります。何十年も前の原則が今も役立つのは、特定の技術ではなく、時間に追われながら人が協力してプロダクトを作る状況を説明するからです。法則は守るべき規則ではありません。起きていることを説明するものであり、判断は引き続きエンジニアが下します。

法則は、システムの作られ方（Gall の法則、KISS、Conway の法則、Hyrum の法則、CAP 定理、Zawinski の法則）、チームの力学（Brooks の法則、リンゲルマン効果、Price の法則）、計画と見積もり（ダニング＝クルーガー効果、Hofstadter の法則、Parkinson の法則）、測定（Goodhart の法則、Gilb の法則）、性能と信頼性（Knuth の最適化原則、Amdahl の法則、Murphy の法則）、設計思想（Postel の法則、Sturgeon の法則、Cunningham の法則）に分かれます。たとえば、Instagram は Burbn を写真共有だけに絞って成功しましたが、Google Wave は機能を盛り込みすぎ、15 か月で姿を消しました。2024 年の CrowdStrike の障害では、850 万台の Windows マシンに問題が起きました（Murphy の法則）。問題が起きる前に法則を理解しておくと、高くつく失敗を避けやすくなります。法則同士が矛盾することもあるため、状況に合うものを見極め、自分で観察したパターンもリストにまとめます。

## [Databases Were Not Designed For This](https://arpitbhayani.me/blogs/defensive-databases/)

Arpit Bhayani は、どんなデータベース設計にも「暗黙の契約」があると指摘します。呼び出し元は人間が書いたアプリケーションで、決定的なコードを実行し、クエリはデプロイ前にレビューされ、書き込みは意図的に行われ、接続は短時間で終わるという前提です。この契約は 40 年にわたって機能してきましたが、AI エージェントはあらゆる層で前提を崩します。前例のないクエリを自分で組み立て、自動でデータを書き込み、再試行で書き込みを繰り返し、LLM の推論を待つ間も接続を保持し、複数のサブエージェントを並行して動かします。典型的な障害では、背後の接続プールが枯渇し、API が HTTP 200 と空の結果を返します。エージェントは「データがない」ことを「問題がない」と解釈し、そのまま 500 件の取引を承認しましたが、アラートは一切鳴りませんでした。

対策は、データベースを防御的に設計することです。ロール単位でステートメントのタイムアウトを設定します（たとえば 5 秒）。`deleted_by` 列を持つ論理削除で、どのエージェントが何を削除したかを追跡し、機密データには追記専用（append-only）のイベントログテーブルを使います。再試行で重複するレコードができないよう、タスク ID、操作の種類、操作対象から生成する冪等性キーを必須にします。エージェント用の接続プールを分離し、待ち時間を短くしてすぐに失敗がわかるようにします。ほかにも、PgBouncer のトランザクションプーリング、監視用にエージェントとタスクの ID をクエリのコメントに付ける方法、エージェントの種類ごとに最小権限のロールを使う方法を紹介します。主なメッセージは、これらは新しいツールではなく、エージェントがデータベースを呼び出す今、必須の基盤になったベストプラクティスだということです。

## [Finishing Things](https://ratfactor.com/finishing-things)

ratfactor のブログ著者は、この個人的なエッセイで、生活の変化の中で個人プロジェクトを完了させることについて語ります。以前は「The Year of the Microcontroller」（2023 年）や「The Year of Try It」（2024 年）のように年単位の大きな計画を立てていました。しかし、個人的な困難や外部の事情で計画が崩れたため、大きな計画を立てるのをやめました。うまくいったのは「プロジェクトスタック」です。アイデアを小さな Post-It に一つずつ書き、展示用のフレームに並べます。新しい付箋はたいてい上のほうに置き、いちばん上の項目だけを進めます。積み重ねることで、次々に生まれる「サイドクエスト」の迷路が、ごちゃごちゃしたタスクリストではなく、たどりやすい一本道になります。

著者は、習慣やプロジェクトを維持することを皿回しにたとえます。何かが起きると、何枚もの皿が同時に落ちます。再開より維持のほうが簡単なので、少なくとも 1 枚は回し続けるのがよいといいます。スキルも衰えないよう、定期的に練習が必要です。記事は、状況によって伸び縮みする「自分でコントロールできる範囲」（sphere of control）にも触れます。その範囲でできることをきちんとやったなら、自分を責める必要はありません。予約の電話をかけるのが気が重いように、障害に思えても、単に気が進まないだけのこともあります。AI 企業が人間の創作物を集めることにむなしさを覚えながらも、気にせず創作を続けると決めました。仕事を完了させるのは、ゆっくりでも着実な前進です。そこで、具体的な目標を立てる代わりに「ゆっくり、着実に前進する年」だけを掲げています。

### Bonus

**画像：**
![Data Warehouse vs Data Lake vs Data Mesh](https://substackcdn.com/image/fetch/$s_!9kS2!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F71595c9b-f94f-4ae8-851e-ea4f07342c29_2484x3002.png)
![API Concepts Every Software Engineer Should Know](https://substackcdn.com/image/fetch/$s_!U4gw!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8e8297aa-f856-4b2b-af5d-986023db89e7_2508x3000.png)
![Polling vs Long Polling vs Webhooks vs SSE](https://substackcdn.com/image/fetch/$s_!SAsk!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7616a6b1-8eb6-4dc3-9456-b0e57bc9b0ee_2484x3002.png)
![SLA vs SLO vs SLI](https://substackcdn.com/image/fetch/$s_!SJN6!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F47ce48f1-06e7-4663-b822-96cc7d1307d0_2484x3002.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

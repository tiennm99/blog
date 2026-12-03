---
title: "Newsletter #66"
date: 2025-12-09
tags: ["AI-Assisted", "Software Architecture", "Books", "AI Coding", "Testing", "PostgreSQL", "Kafka"]
categories: ["Newsletter"]
---

*~~iFlow の無料 API はけっこう使ってきたので、今日は iFlow の CLI、[iFlow CLI](https://github.com/iflow-ai/iflow-cli) を試してみます。使うモデルは GLM-4.6 です。~~ Newsletter #66 をお楽しみください。*

## [The Ultimate List of Best Software Architecture Books (2026)](https://www.workingsoftware.dev/the-ultimate-list-of-software-architecture-books/?&aid=recmw058VtqAJCyyK)

ソフトウェアアーキテクチャは、製品の品質を左右する土台です。設計がよければ、バグのリスクを抑え、あとから機能を追加しやすくなります。Patrick Roos は、2026 年に読むソフトウェアアーキテクチャの本を選んでいます。Richards と Ford の『Fundamentals of Software Architecture』、『Software Architecture in Practice』（第 4 版）、『Designing Data-Intensive Applications』、『Enterprise Integration Patterns』といった定番から、分散システムでのトレードオフを扱う『Software Architecture: The Hard Parts』、クラウドプラットフォーム向けの『Building Multi-Tenant SaaS Architectures』など、現代の実務に即した本まで並びます。

人や組織にも重点を置いています。Susanne Kaiser の『Architecture for Flow』は、Wardley Mapping、ドメイン駆動設計、Team Topologies を組み合わせ、事業戦略とアーキテクチャを結びつけます。Gregor Hohpe の『The Software Architect Elevator』は、技術と事業の橋渡しをするための本です。『Collaborative Software Design』はすべての関係者を設計に参加させる方法を説明します。『Facilitating Software Architecture』と、軽量なアーキテクチャ評価手法 LASR を扱う『Reviewing Software Systems』は、アーキテクトと開発者の連携に役立ちます。2025 年後半から 2026 年にかけての新刊や刊行予定からも 2 冊挙げています。Lilienthal と Schwentner の『Domain-Driven Transformation』はレガシーシステムのモダナイゼーションの道筋を示し、Simon Brown の『The C4 Model』は構造化した図でアーキテクチャを伝える方法を扱います。

## [How I use AI (Oct 2025)](https://ben.stolovitz.com/posts/how_use_ai_oct_2025/?utm_source=tldrnewsletter)

Ben Stolovitz は、2025 年 10 月時点で、主に大規模言語モデル（LLM）を日々の仕事にどう使っているかを紹介します。AI が最も大きく変えたのはプログラミングです。GitHub Copilot の自動提案は、おなじみのコードを補完し、その言語らしい書き方を知るうえで「魔法のよう」ですが、複雑なアルゴリズムは得意ではありません。エージェントモードは大きな変更にも役立つようになってきましたが、厳密なテスト、明確な手順書、人の監督は引き続き必要です。調べものでは、うろ覚えの記事を見つけ直したり、一般的な知識を説明したりするのは得意です。一方、製品や研究文献の検索は苦手で、引用元をでっち上げたり、利用者のどんな思い込みにも同意したりしがちです。

要約と文字起こしは印象的です。数百ページの資料や会議 1 回分を、わずか数分で要約できます。一方、著者にとってブログは自己表現なので、代筆は任せません。AI は厳しい編集者として、よりよい言葉を提案してもらうためだけに使い、自分の意図に沿って書き直します。AI が作る画像や音楽には最も慎重で、創造性の深みや、人同士のつながりが欠けていると考えています。

## [Stop Vibe Coding Your Unit Tests](https://www.andy-gallagher.com/blog/stop-vibe-coding-your-unit-tests/?utm_source=tldrnewsletter)

Andy Gallagher は、単体テストの作成を管理せず、すべて LLM に任せる習慣に警鐘を鳴らします。LLM はテストを作りすぎるうえ、コードがどう動くべきかを調べるより、現在の動作を確認するだけになりがちです。単純な React のボタンコンポーネントに対し、Claude Sonnet 4 は合計約 200 行に及ぶ約 30 件のテストを作りました。大半は、デフォルト表示、props の値、HTML 属性など、フレームワークやライブラリがすでに保証する内容の確認でした。こうしたテストは現在の実装にコードを「固定」し、リファクタリングのたびに大量の修正を引き起こします。また、エージェントのコンテキストウィンドウを圧迫し、セマンティック検索の結果にノイズを加え、同僚が pull request をレビューする負担も増やします。

著者の提案は、一つひとつのテストに明確な意図を持たせることです。検証する振る舞いを指定し、AI の出力を読み直し、テストファイルを短く、焦点を絞ったものにします。アルゴリズムや抽象的なコードでは LLM も力を発揮しますが、通常のプロダクトコードで確かめたいのは、チームが作るべきものを作っているかどうかです。基本原則は、数より質です。

## [Game design is simple, actually](https://www.raphkoster.com/2025/11/03/game-design-is-simple-actually/?utm_source=tldrnewsletter)

Raph Koster は、ゲームデザインを体系的に理解するための 12 段階の枠組みを示します。著者によると、ゲームの本質は課題を攻略することにあります。楽しさは、見た目の演出よりも、先を予測する力が伸びることから生まれます。おもちゃは制約のあるシステムで、目標が加わると、解決すべき「問題を抱えた対象」を中核の仕組みとするゲームになります。プレイヤーの操作はループを通じて行われます。操作し、フィードバックを受けて学ぶ行動のループと、状況が次第に難しくなり、変化し続け、以前の解き方が通用しなくなる進行のループです。よいフィードバックは、何ができるか、何をしたか、どんな結果になったか、目標に近づいたかを伝えます。難易度は、プレイヤーが学べる範囲に収めます。

システムとして見ると、ゲームは、いくつもの小さなゲームの組み合わせです。ループ同士がつながって、経済と価値の連鎖を作ります。物語、映像、音、比喩で課題をどう見せるかは体験を大きく左右するため、ゲームデザインはシステム設計と体験設計の両方を要する総合芸術です。遊ぶ動機は人によって大きく異なり、誰にでも向いたゲームはありません。原則はシンプルに聞こえても、12 項目すべてを同時にうまく実現するのが本当の難しさです。

## [Architectural debt is not just technical debt](https://frederickvanbrabant.com/blog/2025-10-31-architectural-debt-is-not-just-technical-debt/?&aid=recufcl24hU9MXCJC)

Frederick Van Brabant は、アーキテクチャ負債と技術的負債を区別します。技術的負債はコード内のその場しのぎの対応を指すことが多く、アーキテクチャ負債は、コードの範囲を越えて長く影響する構造上の決定です。著者はこれを 3 層に分けます。アプリケーションとインフラの層では、エンタープライズアーキテクトは連携パターン、システム間の重複、ベンダーへの依存に注目します。この層の負債はコストを押し上げ、納期を延ばすからです。業務の層には、オーナーシップ、管理責任、古くなったプロセスが含まれます。文書が実態と違うと、監査対応で深刻な問題になります。最も危険なのは戦略の層です。組織の能力を誤って定義したり、中途半端にフレームワークを導入したりすると、今後 3〜5 年にわたり、誤った前提が組織全体に広がります。

エンタープライズアーキテクトには、この負債を見つけるための時間と視野があります。警告を出すだけでは足りず、現状、目指す状態、事業上の利点を示し、数値を添えて経営陣の合意を得る必要があります。どの負債に取り組むかも慎重に選びます。正本のデータを保存するシステムより、イノベーションのための実験システムでは負債を受け入れやすくなります。実験が終わったら片づけることと、負債を実際に解消できるだけのリソースを確保することが条件です。

## [The Search Problem: Why Your Computer Finds Things Faster Than You Do](https://deyaa1251.github.io/deyaa1251/posts/b_tree/?utm_source=bonobopress&utm_medium=newsletter&utm_campaign=2155)

記事は、現代のシステムで B 木が重要な理由を説明します。著者は二分探索木（BST）を自作し、ディスクの読み書きもシミュレーションすると性能が崩れることに気づきました。BST の探索コストは木の高さに依存し、平衡なら O(log n)、縮退すると O(n) になる場合があります。各ノードでディスクから 1 回読むモデルでは、10 万ファイルから探すのに BST で約 17 回、B 木なら 3 回の読み取りで済みます。B 木はディスクの 1 ブロック（4 KB）にぴったり収まる「太いノード」に多数のキーを入れ、木を低く保つからです。著者のシミュレーションでは、10 万要素を順に挿入すると、BST は高さ 4 万段の連結リストに縮退し、約 23.5 分かかりました。B 木は高さ 3 段で、3 秒で完了しました。

データの順序に関係なく最悪の場合の性能を安定させられるので、B 木とその派生型は MySQL、PostgreSQL、MongoDB などのデータベースのインデックスや、多くのストレージ構造に使われています。教訓はデータ構造の話にとどまりません。何が最適な設計かは、使う状況で決まります。B 木は最良の場合の性能を譲ることで、実運用のシステムに欠かせない、最悪の場合の性能保証を得ます。

## [Kafka is fast -- I'll use Postgres](https://topicpartition.io/blog/postgres-pubsub-queue-benchmarks?utm_source=bonobopress&utm_medium=newsletter&utm_campaign=2155)

記事は、Kafka のような専用システムの代わりに、Postgres を pub/sub とキューに使った場合の性能を測っています。1 KiB のメッセージを使った pub/sub の実験では、4 vCPU のマシンは毎秒約 5,000 メッセージ（4.8 MiB/s）を書き込み、配信先が 5 倍の場合の読み取りは 24.6 MiB/s で、p99 レイテンシは 60 ms でした。レプリケーションを行う 3 台構成のクラスターでは、スループットは維持され、p99 だけが 186 ms に上がりました。96 vCPU のマシンでは、CPU 使用率は約 10％ のまま、書き込みは最大 238 MiB/s、読み取りは 1.16 GiB/s に達しました。キューの実験では、4 vCPU で約 2.81 MiB/s、p99 レイテンシ 17.7 ms、96 vCPU では 19.7 MiB/s でした。

著者の結論は、要件を満たせなくなるまでは Postgres を使えばよい、ということです。毎秒数 MB を下回る規模の組織の大半では、約 80％ の用途に 20％ の労力で対応できます。小規模では、新しいシステムを入れる運用コストや組織の負担が、利点を上回ることがよくあります。「Just Use Postgres」という考え方が、シンプルさと信頼性を理由に広がっているのもそのためです。

## [You Need To Become A Full Stack Person](https://den.dev/blog/full-stack-person/?utm_source=tldrnewsletter)

Den Delimarsky は、AI 時代には一人ひとりが「フルスタックな人」（full-stack person）になる必要があると論じます。LLM で多くの技術スキルが一般化していますが、創造性、批判的思考、実行の速さを組み合わせることは、長く通用する強みになります。UI とサーバー側の両方を担当し、利用者も理解するプロダクトエンジニアが台頭するなど、役割の境界は曖昧になっています。著者によると、一つの深い得意分野と幅広い基礎を持つ T 字型は時代遅れです。代わりに、幅広い分野の知識を土台にして、プロダクトを見極める感覚と技術力を二つの専門分野として伸ばす、π 字型を挙げています。

記事は鍛えるべき 10 のスキルを挙げます。創造性と審美眼、批判的思考、コミュニケーション、分野をまたぐ知識、AI の活用、プロダクト感覚、実行の速さ、学びの速さ、システム思考、自発性です。AI はセンスや判断力の代わりにはなりません。アイデアを形にし、コードを書くコストを下げる手段ですが、何に取り組むべきかを選ぶコストは下げません。コードを書くことがボトルネックではなくなった今は、「まず手を動かせば、やり方は見えてくる」という自発的な姿勢が差を生みます。

**評価：** *前半は iFlow CLI がなかなかうまくまとめてくれましたが、後半に進むほど英語が多すぎました。よかったのは、プロキシ経由で多くの URL にアクセスできることです（ただ、中国のプロキシなので、ちょっと気になりました）。使っている途中にも、中国語だけの行がいくつも出て、分かりにくくて少しひるみました :v。AGENTS.md を改善して、また試してみます。*

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

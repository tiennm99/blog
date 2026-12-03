---
title: "Newsletter #17"
date: 2025-05-04
tags: [ "AI-Assisted", "Microservices", "Software Architecture", "Domain-Driven Design", "Vibe Coding", "JVM", "Career" ]
categories: [ "Newsletter" ]
---

*Newsletter #17 をお楽しみください。*

## [To fork or not to fork?](https://www.augmentcode.com/blog/to-fork-or-not-to-fork)

Augment Code の CEO で、以前は Pure Storage の CEO を務めた Scott Dietzen は、AI コーディングアシスタントの重要な設計判断を取り上げます。標準の IDE でプラグインとして動かすか、VS Code 自体をフォークするかです。GitHub Copilot と Augment は前者を選び、VS Code、JetBrains、Vim などでプラグインとして動きます。Cursor と Codeium の Windsurf は後者を選び、VS Code のソースコードを直接変更して AI をより深く統合しています。

著者によると、フォークには短期的な利点がある一方、ユーザーには負担が生じます。使い慣れた IDE から乗り換える必要があり、特に JetBrains のユーザーには不利です。Microsoft のサポートを受けられず、Python、C++、Docker、Jupyter などの公式プラグインが動かなくなることもあります。VS Code の拡張機能ストアを使えず、新機能はフォーク側が取り込むまで待つ必要もあります。顧客の長期的な利益を考えて Augment はプラグイン方式を選び、大規模で複雑なコードベースの支援という強みに集中しました。Augment を試す人が選ぶ IDE の中で Cursor は 3 番目に多く、両製品は互いを補えると著者は述べています。

## [Why I'm No Longer Talking to Architects About Microservices](https://blog.container-solutions.com/why-im-no-longer-talking-to-architects-about-microservices)

Ian Miell は、ソフトウェアアーキテクトとマイクロサービスについて議論しなくなった理由を説明します。最初の問題は、マイクロサービスの意味について合意がないことです。コードの行数を基準にする人もいれば、チーム構成と結びつける人や、コンテナによるデプロイ方式だと捉える人もいます。DevOps や Agile と同じように、使われすぎた結果、当初の意味が薄れてしまいました。

二つ目の問題は、議論が抽象的で、事業目標と切り離されがちなことです。拡張性や柔軟性が高まる、認知負荷が下がるといった主張はめったに検証されません。三つ目は、部門を横断するチーム、分散した意思決定、成熟した DevOps 文化へと組織も変わって初めて、マイクロサービスが効果を発揮することです。組織構造を変えるのは、アーキテクチャを変えるよりはるかに難しいものです。Sam Newman でさえ、説得力のある理由がなければ大半の組織は採用すべきでないと勧めています。著者は、開発サイクルの短縮、信頼性の向上、ボトルネックの解消といった具体的な課題から始め、マイクロサービスがその解決に役立つかを後から判断するよう提案します。

## [Not all AI-assisted programming is vibe coding (but vibe coding rocks)](https://simonwillison.net/2025/Mar/19/vibe-coding/)

Simon Willison によると、Andrej Karpathy が 2025 年 2 月に作った「vibe coding」という言葉は、AI を使うプログラミング全般を指すよう誤用されています。元の定義では、vibe coding は「コードの存在を忘れる」ことです。大規模言語モデル（LLM）が生成した変更を、読み返さずにすべて受け入れます。一方、AI を使って責任を持って開発するなら、変更をレビューし、テストして、実装の細部を理解します。著者の原則は、何をするコードかを他の人に正確に説明できないなら、リポジトリには入れないことです。

それでも Simon は vibe coding を支持しています。初心者にとってのハードルを下げ、自分の手で便利なツールを作れるようにしてくれるうえ、LLM で何ができ、どこに限界があるかを感覚的に学べるからです。大切なのは、使い捨てにできる低リスクなプロジェクトに限り、できれば Claude Artifacts のようなサンドボックスで試し、セキュリティ、プライバシー、金銭的な費用が関わる場面を避けることです。初心者が害を及ぼさずに試せる、より安全なツールが増えることも望んでいます。

## [Career advice in 2025.](https://lethain.com/career-advice-2025)

Will Larson は 2025 年のテクノロジー業界の雇用市場を振り返り、大きな変化を四つ挙げます。一つ目に、2010〜2020 年に採用やチームの意欲を高める力で昇進したマネージャーには、細部まで把握し、進捗を速め、AI への移行を主導することが求められています。二つ目に、基盤モデルの波で従来のやり方が通用しなくなっています。製品は段階的に検証できるように設計し、重要なデータは人が確認する human-in-the-loop を組み込み、モデルが飛躍的に進歩する場合と停滞する場合の両方に備える必要があります。

三つ目に、AI に取り組んでいない会社は資金調達が難しくなり、昇進や昇給の機会も減ります。その一方で、AI 企業の株式が利益をもたらす保証もありません。四つ目に、企業は成長を求めて既存のチームにより多くの成果を迫り、以前は余裕のあった職種にも負担がかかっています。良い同僚、良い評判、学ぶ機会を同時に得るのは難しくなりました。著者は、市場が改善するまで待つのではなく、今の仕事を意義のあるものにし、この難しさは皆が直面しているもので、自分の能力を示すものではないと覚えておくよう勧めます。

## [Tips For Better Interactions](https://staysaasy.com/saas/2025/03/17/interactions.html)

Stay SaaSy は、職場での会議ややり取りを改善する六つの助言を挙げます。「いら立っている」と言われたら、その評価を受け入れるのではなく、問題を上の判断に委ねようとしている、あるいは追加情報が必要だと言い換え、感情的に動いているように見られないようにします。会議では議事録を引き受けます。謙虚さを示せるほか、議論の方向を整え、落ち着いて考える間を作り、意見が記録されたことを参加者に示せます。「全員に好きに選ばせたら混乱する」のような極端な仮定で反論するのは避けます。提案者がよく考えていないと暗に決めつけ、時間も浪費します。

重要でない細部を訂正するために話を遮らず、必要なら後で個別に伝えます。大切な会議は月曜、金曜、昼休み、終業間際を避けて設定し、毎週の 1:1 は固定します。最後に、議題は優先度順に並べます。結論を出さずに五つの議題を流すより、二つを十分に話し合うほうが有益です。

## [Code is the new no-code](https://lumberjack.so/code-is-the-new-no-code/)

David Szabo-Stuban と GenSX の CEO、Evan Boyle は、ノーコードが掲げた約束が、意外にもコードによって実現されつつあると考えます。ビジュアルプログラミングは最初は簡単ですが、複雑さが急増します。マーケティングチームが n8n で作った自動化フローが、クモの巣のように絡み合った 47 個のノードに膨らむこともあります。抽象化ですべてを隠せるわけではなく、結局ユーザーは技術的な概念を学ばなければなりません。慣れたユーザーは最終的にコードを書くことが多いといいます。

著者らによれば、Claude、ChatGPT、GitHub Copilot などの AI コーディングアシスタントが状況を変えました。目的を言葉で伝えると、AI が動くコードを生成し、各部分を説明するので、何度も壁にぶつかる代わりに少しずつ学べます。React のようななじみのあるコンポーネントモデルと組み合わせると、ノードベースのエディターよりコードのほうが直感的になります。GenSX の例では、CRM からデータを取得し、絞り込み、レポートを作る流れを、読みやすい JavaScript コンポーネントとして記述します。多くの処理は順番に進むため、グラフよりコードのツリー構造のほうが理解しやすいとも主張しています。

## [How to Improve JVM-Based Application Startup Time?](https://softwaremill.com/how-to-improve-jvm-based-application-startup-time/)

SoftwareMill の Michał Zyga は、サーバーレスやマイクロサービスで重要になる JVM アプリケーションの起動時間を短縮する五つの方法を比較します。JVM が起動に時間を要するのは、多数のクラスを読み込み、検証し、初期化するためです。Class Data Sharing（CDS）は JDK の主要クラスをあらかじめ保存し、JDK 12 から既定で有効です。Application Class Data Sharing（AppCDS）はこれをアプリケーションのクラスにも広げ、JDK 19 から使いやすくなりました。GraalVM は事前コンパイル（AOT）でネイティブ実行ファイルを作ります。CRaC は Linux 専用の CRIU で JVM プロセスの状態を保存し、必要に応じて復元します。Project Leyden は JDK の新しい改善策で、最適化に使うデータも保存します。

Netty のサンプルアプリケーションを、個人の Intel i5 マシンと Google Cloud の Xeon の 2 台で、各構成 50 回ずつ測定しました。AppCDS は既定の構成より 2 倍以上速く起動し、CRaC と GraalVM が最速でした。開発が続く Project Leyden はその中間です。著者は状況に応じて選ぶよう勧めます。AppCDS は手軽で適度な効果があり、CRaC は実行時の JIT 最適化を活用し続けられるので長く動くサービスに適します。GraalVM は起動の速さが最優先の短時間アプリケーションに向いています。

## [Domain Driven Design](https://dev.to/lovestaco/domain-driven-design-3i2j)

Athreya（Maneshwar）は、技術面だけでなく業務領域（ドメイン）を中心に据えるソフトウェア設計手法、Domain Driven Design（DDD）を紹介します。主な概念として、ドメインとサブドメイン、モデルごとに明確な境界を設ける Bounded Context、固有の識別子を持つ Entity、属性で定義される不変の Value Object を説明します。Aggregate は関連オブジェクトを Aggregate Root の管理下にまとめ、Domain Event はシステム各部の依存を減らします。Repository、Service、Factory はそれぞれ保存、処理、オブジェクトの生成を担当します。最後に、開発者と業務の専門家が共有する言葉を Ubiquitous Language と呼びます。

これらの概念は、注文管理を商品カタログから分けた EC プラットフォームを使って説明されます。注文の状態を管理する Order クラスと、保存を担う OrderRepository を TypeScript で示しています。著者によると、DDD は開発側と業務側の緊密な協力が必要な、複雑で長期的なプロジェクトに適します。単純な CRUD アプリケーションでは設計が過剰になりやすく、うまく使うにはデザインパターンとオブジェクト指向の原則を身につけておく必要があります。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![Monolith vs Microservices vs Modular Monoliths](https://substack-post-media.s3.amazonaws.com/public/images/66d12ddc-2abe-4a98-82d5-ee177e80487c_1470x1600.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

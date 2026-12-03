---
title: "Newsletter #24"
date: "2025-05-11"
tags: [ "AI-Assisted", "Developer Productivity", "Management", "Code Quality", "System Design", "Performance", "AI" ]
categories: [ "Newsletter" ]
---

*Newsletter #24 をお楽しみください。*

## [Google's principles for measuring developer productivity](https://newsletter.getdx.com/p/googles-principles-for-measuring-developer-productivity)

Abi Noda は、Google の研究者 Ciera Jaspan と Collin Green による論文「Measuring Productivity: All Models Are Wrong, But Some Are Useful」を要約します。エンジニアの生産性を測ることはモデルを作ることでもあります。どのモデルも細部を捨てるので、役に立ち、逆効果を招かないことが重要です。著者らは長年の経験から五つの原則をまとめています。第一に、一つの指標だけに頼るモデルを避けます。生産性に伴うトレードオフを表せないからです。第二に、関心のある成果はすべて測り、それぞれに複数の指標を使います。同じ速度を測る二つの指標が逆方向に動くなら、それ自体が調べる価値のある兆候です。第三に、測定が生む動機付けに注意します。指標が目標になると、良い指標ではなくなります。第四に、速度、使いやすさ、品質の三つを漏れなく見ます。第五に、システムから取ったデータとエンジニア自身が回答したアンケートのデータを組み合わせます。

最後に実践的な助言があります。一つの会議室に収まるほど小さなチームなら、生産性を測る必要はなく、集まって話せば十分です。より大きなチームは、エンジニア全体の体験をつかむため、アンケートから始めるとよいといいます。何を指標にするかを決める前に、なぜ測るのかを必ず明確にします。

## [In defense of ruthless managers](https://www.seangoedecke.com/ruthless-managers/)

Sean Goedecke は技術マネージャーを二つのタイプに分けます。一方は共感力が高く、感情面でも関わり、部下のために闘う人です。もう一方は「冷徹」で、会社がエンジニアに求めることと、エンジニアが会社に求めることを互いに伝えるのが主な役目だと考えます。共感的な上司がいるのは一般に良いことですが、著者は冷徹なタイプが過小評価される理由を五つ挙げます。彼らもエンジニアが満足することを望みます。満足していればよい仕事をし、管理しやすく、長く残るからです。上層部に対する発言力を蓄えやすいのも特徴です。共感的な上司は上層部に繰り返し異議を唱え、部下の昇進を提案したいときにその発言力を使い切っていることがあります。難しい判断に悩み続けることが少なく、落ち込んだり気が散ったりしません。悪い知らせをやわらげたり会社の公式見解を繰り返したりせず、率直に伝える傾向がありますが、自己保身のためにうそをついたり一部を伏せたりすることもあります。最後に、常に上司と会社の優先事項に従うため、行動を予測しやすいといいます。

著者は、この議論が成り立つのは比較的健全な会社にいる有能なマネージャーに限ると強調します。無能で冷徹な人は大きな害をもたらします。選べるなら多くの人は共感的な上司を選ぶべきでしょう。ただ、上司はたいてい選べないので、両方の長所を知っておくと仕事を進めやすくなります。

## [AI ambivalence](https://nolanlawson.com/2025/04/02/ai-ambivalence/)

Nolan Lawson は計算言語学の修士号を持ち、後に著名な「確率的オウム」の論文を書く人たちと学びましたが、統計一辺倒の手法に飽き、コードを書くほうが好きだったので AI 分野を離れました。生成 AI が AGI に近づくか疑問で、コード補完を使うと書くより読む時間ばかりになるのも嫌で、長年避けていました。業界全体が AI を使っているように見えた 2025 年に Claude と Claude Code を試し、予想をはるかに上回ると認めます。大規模なリポジトリへの質問、単体テストの生成、パターンに沿った関数呼び出しの一括リファクタリングは驚くほど速くできました。一方で、プログラミングの楽しさが奪われます。大量の生成コードからバグを探す子守役のように感じ、読むのをやめて「vibe coding」に流されるのが最も大きな誘惑だといいます。

著者は結論を出さず、揺れる気持ちを描きます。試作品や単体テストなど低リスクな用途では AI を使い続けますが、ソフトウェア業界を席巻する様子や、Ezra Klein が指摘した生成 AI の暗黙のメッセージ、つまり「あなたは派生物にすぎない」が嫌いです。変化に適応するか、プログラミングの腕を磨き続けて、「vibe coding」で作ったシステムが本番で壊れたときに直すかを考えています。実際にどうなるかは誰にも分からないと認めます。

## [Use Abstraction to Improve Function Readability](https://testing.googleblog.com/2023/09/use-abstraction-to-improve-function.html)

Palak Bansal と Mark Manley が Google Testing Blog の Code Health シリーズで、Go で書いた `createPizza` 関数の二つの実装を比べます。最初は生地と具の準備、オーブンが設定温度に達するまで待つループ、焼く作業、箱詰めと切り分けをすべて一つの関数で行います。二つ目は `prepare`、`bake`、`box` の三つの呼び出しだけです。それぞれが `addToppings` や `heatOven` のような下位関数に処理を任せ、他を呼ばず実装の細部だけを扱う関数まで分解します。二つ目が理解しやすいのは、一つ目ではオーブンの加熱という低レベルの詳細、ピザを焼くという中間の手順、準備して焼いて箱に詰めるという高レベルの意図が混ざっているためです。

一つの関数に異なる抽象度を混ぜず、同じ抽象度の関数を直感的な名前で組み合わせ、コードが上から順に話を伝えるようにするのが助言です。コード自体が説明する形にすると、流れを追いやすくなり、デバッグと再利用もしやすくなります。さらに学ぶなら Robert C. Martin の『Clean Code』が勧められています。

## [How Apple Pay Handles 41 Million Transactions a Day Securely](https://newsletter.systemdesign.one/p/how-does-apple-pay-work)

Neo Kim は、ロンドンの地下鉄で旅行者が iPhone をかざして改札を通る例から Apple Pay の構成を説明します。独自に調べた内容で、実際の実装とは異なる場合があると断っています。利用者がカードを Apple Wallet に追加すると、カード情報と端末のメタデータが暗号化され、Apple 経由で Visa や MasterCard などの決済ネットワークに送られます。元のカード番号が完全な形で iPhone や Apple のサーバーに保存されることはありません。決済ネットワークはカードを検証し、カードと iPhone の組み合わせごとにランダムで元に戻せないデバイスアカウント番号（DAN）を作ります。DAN は外部からアクセスしにくい専用チップの Secure Element に保存されます。支払いでは、端末に読み取り機から NFC で取引情報が届きます。ユーザーは Touch ID や Face ID で認証しますが、生体情報は分離されたプロセッサーの Secure Enclave にとどまり、端末の外へ出ません。

次に Secure Element が DAN と取引情報を組み合わせ、時刻に基づくワンタイムパスワードのような暗号データ（cryptogram）を作って承認を求めます。販売者は元のカード番号を受け取りません。決済ネットワークは保持する DAN のコピーから同じ cryptogram を作って照合し、応答コードと応答用の cryptogram を返します。端末側もそれを検証できます。EMV の非接触決済仕様に基づくため、スマートフォンがオフラインでも使え、誰にもカード番号を明かさないので物理カードより安全だと説明します。

## [Four Kinds of Optimisation](https://tratt.net/laurie/blog/2023/four_kinds_of_optimisation.html)

Laurence Tratt は、プログラムがどこで時間を使っているかも、遅い箇所をどう速めるかも簡単に分かると考え、人は楽観しすぎることが多いと指摘します。前者には丁寧な性能測定が必要で、後者にはそれぞれにトレードオフのある四つの方法があります。第一に、より良いアルゴリズムを使うには文脈の理解が要ります。ランダムなデータで選択ソートはバブルソートの 3 倍速くても、整列済みのデータでははるかに遅く、高速な自作アルゴリズムにはバグが入りがちです。第二に、良いデータ構造を使います。変化しないデータを整列済みリストと二分探索で扱ったり、大量に割り当てる struct を小さくしたりします。第三に、より低レベルな仕組みを使います。Rust への書き換えで 60 倍速くなった例でも、CPython を PyPy に替えるだけで、ほぼ手間なく 4 倍速くなりました。最後に、精度の低い解で妥協します。局所探索のように最適とは限らないものや、Bloom filter、JPEG 圧縮、機械学習のように誤差や誤判定が起こり得るものです。

著者は最も低レベルな言語への書き換えを好みません。費用に見合う効果が出にくいため、まず簡単な工夫を試します。必要な性能を満たす最も単純な最適化はバグも生みにくいこと、人間の時間は貴重であること、最適化について深く知るよりも幅広く知るほうが重要であることが、三つの教訓です。

## [The Fifth Kind of Optimisation](https://tratt.net/laurie/blog/2025/the_fifth_kind_of_optimisation.html)

続編で Laurence Tratt は、自分がよく使う並列化を見落としていたと認めます。Rust 製のサイトビルダーをマルチスレッド化してページを並列処理すると、「quick」モードは約 0.6 秒から 0.3 秒未満になり、「deploy」モードは 3 倍を超える速さになりました。自作のテストツール lang_tester もテストを並列に実行し、72 コアのサーバーで 37 秒かかったテスト群が 2.5 秒で済みました。著者によれば、この性能向上は開発者の作業効率も高めます。

忘れていた理由は二つです。第一に、一般向けのマルチコア CPU が登場したのは 2005 年ごろで、x86 と Arm のメモリモデルが明確になり、信頼できるコードを書けるまでさらに何年もかかりました。第二に、Java が十分なメモリモデルを備えたのは 2004 年の JSR 133、C では 2011 年です。マルチスレッドでは、書き込みを失ったり同期していない書き込みをコンパイラーが消したりといった問題が起きやすくなります。不変データだけを使う言語やアクターモデルはその大半を避けられますが、遅くなりがちです。Rust は二つのトレイト `Send` と `Sync`、および所有権の規則で事情を変えました。著者はデータ競合には遭遇していませんが、`clone` が必要になることや、mutex で不可解なデッドロックが起きることはあります。今では最初から並列化を考えるそうです。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![REST API Design Best Practices](https://substack-post-media.s3.amazonaws.com/public/images/4036e9a7-f2b6-476c-ad5d-48916db3b610_1309x1536.gif)
![How to Learn Backend Development?](https://substack-post-media.s3.amazonaws.com/public/images/2a933717-1d59-46a6-ba51-76e24ae048fc_1280x1502.gif)
![The Simplified Git Workflow](https://substack-post-media.s3.amazonaws.com/public/images/b9397d70-0232-4a8b-8b3e-edd4c15eb9bb_800x939.gif)
![Virtualization vs Containerization](https://substack-post-media.s3.amazonaws.com/public/images/1bc9340f-de4f-4767-b2f8-f4c6529e9eea_1309x1536.gif)
![How Netflix Built a Distributed Counter?](https://substack-post-media.s3.amazonaws.com/public/images/1e7afaab-de4b-4604-a557-22974fb2e3ea_1280x1532.gif)

## Bonus 2：[ByteByteGo](https://bytebytego.com/) の面白い動画

[Why Everyone's Talking About MCP?](https://www.youtube.com/watch?v=_d0duu3dED4)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

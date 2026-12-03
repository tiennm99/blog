---
title: "Newsletter #52"
date: 2025-09-07
tags: [ "AI-Assisted", "Java", "Design-Patterns", "Security", "LLM", "Complexity", "Work-Life-Balance" ]
categories: [ "Newsletter" ]
---

*Newsletter #52 をお楽しみください。*

## [Traps to Developers](https://qouteall.fun/qouteall-blog/2025/Traps%20to%20Developers)

qouteall の記事は、プログラミングの「落とし穴」を幅広くまとめた資料です。直感に反し、誤解しやすく、バグが起きてから初めて気づくような挙動を扱います。著者はテーマ別に整理し、HTML と CSS から始めます。flexbox や grid では `min-width: auto` のために要素が縮まないことがあり、マージンの相殺（margin collapse）が起こり、スタッキングコンテキストにより `z-index` はその範囲内でしか効かず、モバイルブラウザーの `100vh` は実際の表示領域より大きくなることがあります。さらに Unicode とテキスト処理、NaN、無限大、丸め誤差が絡む浮動小数点数、時刻に関する問題も扱います。

後半は言語とプラットフォームごとに掘り下げます。Java、Go、C/C++、Python、Rust、SQL データベース、並行・並列プログラミング、推移的な依存関係の競合、Linux と bash、バックエンド、React、Git、ネットワーク、ロケール（locale）、正規表現、Microsoft のエコシステムが対象です。各項目は数行の説明と参考リンクで済むことが多いので、まず一読し、見慣れないバグに出会ったときに調べ直せます。駆け出しの開発者にとって、正しいと思い込みやすい箇所をあらかじめ知り、何時間もデバッグする手間を避ける方法です。

## [Active Record vs. Repository Pattern](https://javabulletin.substack.com/p/active-record-vs-repository-pattern)

Suraj Mishra は、オブジェクト指向プログラミングでよく使われる 2 つのデータアクセスパターンを比較します。Active Record では、各クラスがテーブルに直接対応し、各オブジェクトが 1 行を表し、`find` や `save` などの CRUD メソッドを自分で持ちます。Rails でおなじみの方式です。使いやすく、「設定より規約」によって設定を減らせるので、単純なアプリをすばやく作れます。一方、モデルがデータベースのスキーマに密結合し、単一責任の原則（Single Responsibility）に反し、業務が複雑になると肥大化しがちです。

Repository は、コレクションのようなインターフェースを介して、データアクセスロジックとビジネスロジックを分離します。Spring Data JPA では、`JpaRepository` を継承するインターフェースをサービスクラスへ注入します。リポジトリをモックに置き換えられるので単体テストが容易になり、リレーショナルデータベースから NoSQL へ移行する場合なども、業務ロジックへの影響を抑えられます。その代わり、抽象化の層が一つ増え、複雑さが増して、開発初期には時間がかかります。著者は、業務が単純な小規模アプリには Active Record が、保守性、拡張性、テストのしやすさを優先する場合には Repository が向くと結論づけています。

## [Thread.sleep(0) is not for free](https://mlangc.github.io/java/performance/2025/08/14/thread-sleep0-is-not-for-free.html)

この短い記事は、Java の `Thread.sleep(0)` は「タダ」だというよくある誤解を解きます。公式ドキュメント上は、待ち時間が 0 の場合に割り込み状態の確認だけで済ませる実装が許されています。しかし実際の実装はネイティブコードを呼び出して `os::naked_yield()` を実行します。Linux では `sched_yield()` に当たり、そのドキュメントには、不要なコンテキストスイッチが生じるため多用を避けるよう記されています。著者の JMH 計測では、1 回の呼び出しはランダムな 128 バイトの生成と同程度のコストがかかり、CPU が過負荷のときに影響が最も大きくなります。20 スレッドで試すと、`Thread.sleep(0)` を使う実装のスループットは、1 スレッドで動かしたときよりも低くなりました。

そのため、エラーや過負荷でバックオフするために `sleep` を使う場合は、下の最初の例のように待ち時間 0 を `Thread.sleep` に渡さず、2 番目の例のように、実際に待つ必要がある場合だけ呼び出します。著者は、待ち時間 0 の特別扱いがドキュメントに明記されている `TimeUnit.sleep` も提案しています。本当に CPU を譲りたい場合は、`Thread.yield()` を直接呼ぶと意図が明確です。

```java
int delay = allGood ? 0 : waitShorty;
Thread.sleep(delay);
```

```java
if (!allGood) {
    Thread.sleep(waitShortly);
}
```

## [Why do video games use kernel-mode anti-cheats?](https://malwaresourcecode.com/home/my-projects/write-ups/why-do-video-games-use-kernel-mode-anti-cheats)

この記事は、カーネルモードで動く不正対策ソフトウェアに対する不安に反論します。Windows ではユーザーモードとカーネルモードに分かれ、カーネルはドライバーを通じてソフトウェアとハードウェアを仲介する「管理者」の役割を果たします。現在、カーネルで動くドライバーには Microsoft の審査と署名が必要です（Driver Signature Enforcement）。Patchguard は他のカーネルコンポーネントの変更を阻止し、安全性を失ったドライバーはブロックリストに入る場合があります。不正対策にカーネルが必要なのは、プロセスが作られるたびに `PsSetCreateProcessNotifyRoutine` で通知を受け取れるのがカーネルだけだからです。マルウェア対策や EDR でも使われる手法です。起動したばかりのプログラムには、チートツールに特徴的なバイト列を探す静的解析と、コードの完全性チェック、ETW、API フック、ミニフィルターなどを使った振る舞いの分析を行います。

プライバシー侵害の懸念については、その多くは仕組みが十分に理解されていないことに由来すると著者は考えています。署名済みの悪意あるカーネルコンポーネントは極めてまれで、現在のマルウェアの約 99.9％ はユーザーモードで動きます。攻撃者がデータを盗むのに必要な権限はわずかだからです。プレイヤーを「監視」するためにカーネルを使うのは過剰だとしています。カーネルモードの不正対策を信頼しないのは、結局のところセキュリティモデルについての判断です。ただし、誤った情報に基づいて判断するべきではないと著者は述べています。

## [Why LLMs Can't Really Build Software](https://zed.dev/blog/why-llms-cant-build-software)

Zed の Conrad Irwin は、採用面接の経験から、優れたソフトウェアエンジニアはあるサイクルを繰り返すと考えています。要件のメンタルモデルを組み立て、コードを書き、コードが実際に何をするかのメンタルモデルを組み立て、両者の違いを見つけてコードか要件を直します。LLM はコードを書くのが得意で、コードを読み、テストを実行し、ログを加えることもできますが、明確なメンタルモデルを保てません。自分のコードを正しいと決め込み、テストが失敗するとコードとテストのどちらを直すか当てずっぽうで決め、行き詰まるとすべて消してやり直します。モデルは不足しているコンテキストに気づきにくく、コンテキストウィンドウ内の直近の情報に偏り、細部をでっち上げがちです。人はコンテキスト全体をいったん脇に置いて、一つの問題の解決に集中してから、全体像に戻れます。

それでも、著者は LLM が非常に役立つことを認めています。コードの生成が速く、要件やドキュメントをまとめるのもうまく、単純な仕事なら最後まで任せられます。ただし、少しでも難しい仕事になると、試行錯誤して動く解決策へたどり着くのに必要な、正確なコンテキストを維持できません。要件が明確で、コードが説明どおりに動くことには、引き続きエンジニアが責任を持ちます。Zed では人が主導し、LLM を道具の一つとして使います。

## [The Java Type System is Broken](https://wouter.coekaerts.be/2018/java-type-system-broken)

Wouter Coekaerts は 2018 年の記事で、JDK 10 で確認した型システムの穴を紹介します。raw 型や未チェックキャストなど、一部は後方互換性のために意図して残されたものです。パラメーター化された型の中身が宣言された型と一致しなくなる「ヒープ汚染」を起こすことがありますが、その場合、コンパイラーは警告します。著者が探したのは、コンパイラーが安全と見なし、一切警告しないのに、明示的なキャストのない箇所で `ClassCastException` が起きる構造です。ワイルドカードとキャプチャ変換を紹介したあと、ラムダ式、ローカル内部クラス、ジェネリッククラス内の内部クラス、型変数の境界チェック、外側のクラスの型変数を内側のクラスの境界として使う場合が、それぞれ型の保証を破り得ると示します。ラムダ式内でのアンボクシングと `TreeSet` の 2 件も「言及に値する」例として挙げています。

著者はいくつかの類似バグがすでに報告されていることにも気づき、JDK に新たなバグを報告しました。著者によれば、これらの穴はセキュリティへの影響がなく、偶然遭遇する可能性も低いものの、Java のジェネリクスがもともと壊れやすく、コンパイラーの警告を無視するべきでないことを思い出させます。最後に「何もかも壊れている。何もかもうまくいっている」と記し、後方互換性と新機能の要求で長年無理を重ねてきた型システムに、手を入れるよう呼びかけています。

## [The Pragmatic Engineer 2025 Survey: What's in your tech stack? Part 2](https://newsletter.pragmaticengineer.com/p/the-pragmatic-engineer-2025-survey-part-2)

The Pragmatic Engineer が 2025 年 4〜5 月に読者を対象に実施し、約 3,000 件の回答を得た調査の第 2 部では、ソフトウェアエンジニアがプロジェクト管理、コミュニケーション、協働、データ保存、バックエンドインフラの運用に使うツールを調べています。JIRA はかつて最も嫌われるツールに選ばれながら、今もプロジェクト管理では首位です。Linear は有力な競合として台頭し、Azure DevOps は意外なほど普及しています。コミュニケーションでは Slack がチャットを、Microsoft Teams がビデオ通話をリードし、ドキュメントでは Confluence が最も普及し、デザインでは Figma が圧倒的です。挙がった 35 種類のデータベースの中では PostgreSQL が最も多く、MySQL、Redis、MongoDB が続きます。バックエンドインフラの中心は、AWS の各サービス、Docker、Kubernetes、Terraform です。

著者はいくつかの見解を示します。プロジェクト管理ツールは IDE と同じくらい言及されており、プロジェクト管理は開発者の仕事の一部です。PostgreSQL を選んで大きく外すことは少ないので、「Postgres を採用できない理由は何か」と問うほうが実用的です。回答者の 4 分の 1 はすでに Kubernetes をシステムで使っており、まだ使っていなくても調べる価値があります。Redis と Terraform がオープンソースライセンスをやめ、フォークが登場しても、普及度は下がっていないようです。一方、Amazon の支援を受ける OpenSearch は、Elasticsearch の約 25％ に相当する利用規模に達しています。

## [Why do software developers love complexity?](https://kyrylo.org/software/2025/08/21/why-do-software-developers-love-complexity.html)

Kyrylo Silin は、誰もが KISS（Keep It Simple, Stupid）の原則を知っているのに、なぜ開発者は複雑さに引き寄せられるのかと問います。理由の一つはマーケティングです。`cat` コマンドの競合には誰も心が躍りませんが、多機能な「catzilla」をあちこちで宣伝すれば、人は興味を持ちます。複雑さは、投入した労力、専門性、特別感を暗に示すため、やがて実際の必要性を離れてステータスの象徴になります。現代のソフトウェアはピラミッドのように依存関係、フレームワーク、抽象化の層を積み上げますが、内部が空っぽのこともあります。著者は「複雑さは『こっちを見ろ！』と叫び、単純さは『気づきましたか？』とささやく」とまとめています。好んで挙げる例は、React と素の JavaScript の比較です。

マーケティング以外にも、記事は内側から働く 4 つの要因を挙げています。難しい「パズル」を解く魅力、レガシーシステムと技術的負債のため簡素化より継ぎはぎが楽であること、大きなチームで誰もが「念のため」に抽象化の層を追加すること、差別化のために革新しなければならないという圧力です。ピラミッドを建てる必要があるなら、目的を明確にし、土台を固め、中に本当に価値のあるものを入れます。50 行でできることに 500 行の抽象化を書く前に、利用者や保守担当者の現実の問題を解いているのか、それとも自己満足なのかを問い直すよう勧めています。

## [The Important Things in Life](https://hamvocke.com/blog/important-things/)

Ham Vocke は、しばらくブログが静かだった理由を語ります。春と夏は、人生を豊かにすることで忙しく、文章を書いたり個人プロジェクトを進めたりする時間がありませんでしたが、その過ごし方を変えたいとは思いません。成長中のスタートアップでの仕事には今も多くの労力が要り、学んで成長する機会になります。しかし職場での難題、不満、成果が長く記憶に残ることはめったにありません。心に残るのは画面の外での時間です。25 年以上の付き合いがある友人たちの結婚式や記念の祝い、20 年ぶりの音楽フェス、友人との週末のバーベキュー、何年も離れていた兄弟を訪ねたこと、退職を控えた両親と過ごした時間、妻とドイツ南部の風景を見に行った週末旅行です。

短い記事ですが、テクノロジーの仕事をする人に、仕事と生活のバランスを思い出させてくれます。「友人を抱きしめ、家族に電話し、外へ出て、思い出を作ってください」という素朴な言葉で締めくくられます。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![How Does SSO Work?](https://substack-post-media.s3.amazonaws.com/public/images/4bf62d5c-e538-4fba-8d4f-aa00d0bd064a_3000x3900.png)
![Best Practices in API Design](https://substack-post-media.s3.amazonaws.com/public/images/e249b1bd-134e-4242-ac16-1d50daf804d3_3000x3900.png)
![Top Strategies For Reliability and Fault Tolerance](https://substack-post-media.s3.amazonaws.com/public/images/82b8257a-93c3-4861-b211-88d57b12bc93_2250x2624.png)

## Bonus：面白い動画をいくつか

[Vibes won't cut it — Chris Kelly, Augment Code](https://www.youtube.com/watch?v=Dc3qOA9WOnE)
[these coding blogs will make you a better programmer](https://www.youtube.com/watch?v=Z3fwe6AAgaM)

## Bonus：面白いリポジトリをいくつか

[Computer science foundation/ Interview preparation/ Junior to Senior Developer](https://github.com/bansalankit92/java-spring-fullstack-interview-question-answers)

## Bonus：面白い書籍をいくつか

[Java interview questions and answers - Boosting your java career](https://enos.itcollege.ee/~jpoial/allalaadimised/reading/Java-Interview-Questions.pdf)

~~[Java Puzzlers - Traps, Pitfalls, and Corner Cases](https://github.com/shannonasmith/Java_books/blob/main/Java%20Puzzlers%20-%20Traps%2C%20Pitfalls%2C%20and%20Corner%20Cases%20(2005).pdf)~~

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

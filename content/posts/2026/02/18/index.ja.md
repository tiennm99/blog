---
title: "Newsletter #81"
date: 2026-02-18
tags: ["AI-Assisted", "Newsletter", "Java", "Go", "Performance", "AI Agents", "Code Quality"]
categories: ["Newsletter"]
---

*Newsletter #81 をお楽しみください。*

## [Java Interview Question - Why you should not use static initializers?](https://javabulletin.substack.com/p/java-interview-question-why-you-should)

記事は、複雑な静的データを用意するのに便利そうな Java の静的初期化ブロック（`static { ... }`）を避けるべき理由を説明します。最大の問題は、JVM がクラスを初期化するとき、つまり初めてインスタンスを生成したり、静的メソッドを呼んだり、定数ではない静的フィールドにアクセスしたりするときに、このブロックが実行されることです。そこで例外が発生すると、JVM は `ExceptionInInitializerError` を報告し、そのクラスは以後使おうとしてもエラーになります。依存するクラスにも障害が連鎖し、デバッグが難しくなります。また、ブロックは開発者が制御しづらいタイミングで暗黙に動き、見落としやすい副作用を引き起こします。複数のクラスの静的初期化ブロックが互いに依存すると、初期化順はアプリケーションの論理的な流れではなく、どのクラスが先に使われるかで決まるため、見つけにくいバグにつながります。

その代わりに著者は、必要になったときだけ初期化が行われるよう、遅延初期化（lazy initialization）かコンストラクターでの初期化を勧めています。こうすれば例外を適切に処理でき、未使用のクラスのせいでアプリケーションが起動時にクラッシュする事態を避けられます。テストしやすくなり、コードも明確で保守しやすくなります。

## [How to Write High-Performance Code](https://blog.bytebytego.com/p/how-to-write-high-performance-code)

ByteByteGo の記事は、専門知識がなくても高性能なコードを書くための基本原則を紹介します。大切なのは、どこで性能が本当に重要かを見抜く感覚を養うことで、通常そこはコード全体の約 3％ にすぎません。最初のスキルは、コードを書く前にコストを見積もることです。CPU キャッシュへのアクセスはナノ秒単位で、RAM は約 100 倍遅く、SSD の読み取りは 40,000 倍遅く、ネットワーク越しの呼び出しはさらに遅くなります。たとえば 100 万件のレコードを処理するとき、データベースの呼び出しが 1 件あたり 50 ミリ秒なら約 14 時間かかりますが、1,000 件ずつまとめれば約 50 秒で済みます。最も重要な原則は、先に測定し、後で最適化することです。ボトルネックに関する直感は外れがちなので、実際のワークロードでプロファイラーを使います。

アルゴリズムを改善すると、最も大きな高速化が得られ、速度は 10～100 倍になります。要素が 1,000 個ずつある 2 つのリストから共通要素を探す場合、二重ループでは 100 万回の比較が必要です（O(N²)）。一方、片方のリストをハッシュテーブルにすれば、テーブルを構築し、約 1,000 回検索するだけです（O(N)）。メモリ上の配置も同じくらい重要です。一緒に使うデータは隣接して置くべきなので、各キャッシュラインを有効に使える配列は、連結リストより高速なことがよくあります。最後に、メモリ割り当て回数を減らし、コンテナの容量を先に確保し、オブジェクトを再利用し、よく通るケースには高速パスを用意し、不要な計算そのものを避けるよう勧めています。

## [Introducing Moltworker: a self-hosted personal AI agent, minus the minis](https://blog.cloudflare.com/moltworker-self-hosted-ai-agent/)

Cloudflare は、専用の Mac mini を買わずに同社のインフラ上で Moltbot（2026 年 1 月に OpenClaw に改名された、オープンソースの個人向け AI アシスタント）を動かす方法として、Moltworker を紹介しました。中継役となる Worker が API のルーティングとプロキシを担い、調整を加えたスクリプトも組み合わせ、全体を Cloudflare Access で保護します。下層では、Sandbox SDK が Moltbot 本来のランタイムを動かす隔離コンテナを提供し、コマンド実行とライフサイクル管理にはシンプルな API を用意しています。Browser Rendering が提供するヘッドレス Chromium には軽量な Chrome DevTools Protocol プロキシを介してアクセスでき、エージェントはウェブの閲覧、フォーム入力、スクリーンショット撮影ができます。R2 はセッションの記憶と会話履歴を保存し、ファイルシステムの区画としてマウントするため、一時コンテナが破棄されてもデータは失われません。

AI Gateway はエージェントとモデル提供元の間を仲介し、自前のキーの使用（BYOK）か一括請求を選べて、費用やログを一元的に追跡できます。Zero Trust Access はカスタム認証ポリシーで API と管理画面を保護し、リクエストごとの検証に使う JWT を自動発行します。Workers は Node.js との互換性が高まり、大半のロジックを Workers 上で直接実行できます。Cloudflare は npm パッケージ 1,000 個を試し、ビルドツールや CLI ツール、ブラウザー専用パッケージを除くと、動かなかったのは 15 個だったと報告しています。ソースコードは GitHub で公開されています。Cloudflare は、これはあくまで概念実証であり、複雑な AI アプリケーションを同社の基盤で動かせることを示すものだと強調しています。

## [Building a High-Performance Rotating Bloom Filter in Java](https://medium.com/@udaysagar.2177/building-a-high-performance-rotating-bloom-filter-in-java-a9e75de993bf)

記事は、著者のオープンソース Java ライブラリでローテーション式ブルームフィルターを作る方法を紹介します。際限なく流れ続けるデータに対し、メモリ使用量を一定に保ちながら「この要素は最近出現したか」に答えるためのものです。満杯に近づくにつれて偽陽性率が上がる容量固定の単一フィルターではなく、ローテーション式ではデータを時間ウィンドウで分け、自動で期限切れにします。起点は最初の挿入時で、LRU は使わないため、重複排除に向いています。ロックなしで並行して書き込むため、各スレッドは `AtomicLongArray` に Compare-And-Swap でビットを設定し、競合したら再試行します。ビットが数百万の位置に分散するので競合はまれで、ロックを使う方式の 3～4 倍のスループットが得られます。ウィンドウの期限が切れると、読み取りを速くするため、使っていたフィルターをイミュータブルな `long[]` の配列にコピーし、`[ReadOnly-1, ReadOnly-2, ReadOnly-3, Active]` という並びにします。書き込みは Active のみで、読み取りは新しいものから順に確認します。

凍結した直後のフィルターにスレッドが書き込んでデータが失われるのを避けるため、書き込み処理は Read-Write Lock の読み取りロックを、ローテーション処理は書き込みロックを保持します。クエリにロックは一切かかりません。ウィンドウが独立している場合、全体の偽陽性率はおおむね `1 - (1 - p)^N` で求まり、各ウィンドウが 1％ なら 5 つで約 5％ になります。そのため、保持期間と精度のトレードオフを考えながら、各ウィンドウの偽陽性率を低めに設定する必要があります。ダブルハッシュ法と xxHash も加え、ライブラリは毎秒数百万件の操作を処理できます。

## [What Every Java Developer Should Know About Thread Pools](https://dev.to/realnamehidden1_61/what-every-java-developer-should-know-about-thread-pools-4jam)

記事は Java のスレッドプールの基礎を説明します。著者は、タスクごとにスレッドを新しく作るのは、ピザの注文のたびに従業員を採用し、研修を行い、解雇するようなものだとたとえます。メモリと CPU を消費し、スレッドが急増するとサーバーが落ちることもあります。`ExecutorService` を使うスレッドプールは、一定数のワーカースレッドの集まりを維持して再利用します。スレッド数の上限を設け、待機中のスレッドをすぐに使ってレイテンシを下げられます。遅延実行や定期実行を予約する API も便利です。よく使われるのは 4 種類です。負荷を予測しやすい用途には固定スレッドプール、短いタスクが多数ある場合は必要に応じてスレッドを作って再利用するキャッシュ型プール、遅延実行や定期実行にはスケジュール型プールが適しています。Java 21 から使える仮想スレッドなら、ごく少ないコストで数百万のタスクを同時に実行できます。

実務では、プールを確実に終了するために try-with-resources を常に使いましょう。`ExecutorService` の終了を忘れると、メモリリークの原因になりがちです。CPU 負荷が高いタスクでは、プールのサイズをコア数に合わせます。データベースや API の呼び出しなど I/O 負荷が高いタスクでは仮想スレッドを使います。`ThreadFactory` でスレッドに意味のある名前を付けておくとデバッグが容易になります。公開 API での `newCachedThreadPool()` は、トラフィックが急増すると上限なくスレッドが作られるおそれがあるため、避けましょう。

## [Goodbye Java, Hello Go!](https://wso2.com/library/blogs/goodbye-java-hello-go)

企業向けミドルウェアを 20 年手掛け、サーバー側のコードの約 95％ を Java で書いてきた WSO2 は、次世代製品に Go を採用すると発表しました。主な理由はインフラ環境の変化です。コンテナの時代には、サーバーを数か月間動かし続ける運用から、起動して作業を終えたら破棄する運用に変わり、ミドルウェアも単一のプロセス内でアプリケーションロジックに組み込むライブラリになりました。この構成では Java の起動後の JIT 最適化は効きにくく、起動にはミリ秒単位では済まず、秒単位の時間がかかり、大規模なエコシステムがメモリや CPU の使用量を膨らませ、インフラ費用を押し上げます。WSO2 によると、GraalVM Native Image や Project Loom は、別の時代を想定して作られた言語とランタイムを補修する手段にすぎません。

WSO2 は Rust も検討しましたが、採用する必要はないと判断しました。Rust は OS、ブラウザー、ハードウェアに近いソフトウェアに向きますが、同社が作る API ゲートウェイや ID ゲートウェイは、もっと上位の層にあります。Go は、効率的なメモリ管理、用途に十分な並行処理機構、機械語へのクロスコンパイルをバランスよく備えています。Kubernetes や Docker で実績を積んでおり、ライブラリのエコシステムとエンジニアの人材層も充実しています。同社は OpenChoreo、Ballerina コンパイラーの書き直し、ID 管理基盤 Thunder などで、10 年近く Go を使ってきました。既存の Java 製品は期限を設けずにサポートを続けます。

## [TBM 399: 10 Prioritization Traps](https://cutlefish.substack.com/p/tbm-399-10-prioritization-traps)

John Cutler は、プロダクトチームが優先順位を付けるときに陥る 10 の罠を、曲名を付けて紹介します。目標は完璧な判断ではなく、「十分に良い」判断をして大きな失敗を避けることです。「Burning Down the House」は、緊急でも価値の低い仕事ばかりを追うことです。チームの作業能力の 10～20％ は予防に割り当てます。「Too Much Time on My Hands」は、価値が中程度の仕事を磨き続け、2 割の労力で 8 割の効果を得られる部分を見つけられないことです。2～4 週間で届けられる最小版を決めます。「Everybody Wants to Rule the World」は、全員が最優先だと言いながら、誰も別の作業を手放さないことです。見送ってよい作業を 1 つ明示します。「Just Enough Is Never Enough」は、早く届けても価値の 20％ しか引き出せないことです。追加投資を前もって承認しておきます。「Running on Empty」は、方向のずれに気づく指標がなく、プロジェクトが長引くことです。継続するかどうか改めて判断するチェックポイントを設けます。

「Dreamer」は、制約のないイノベーションの取り組みです。期限や統合要件など、前進を促す条件を加えます。「Slow Ride」は、社内の摩擦を軽く見ることです。失った時間を遅延コストとして測ります。「Someday Never Comes」は、確信が持てず、有望な機会を先延ばしにし続けることです。低コストで、失敗を許容できる実験を行います。「The Logical Song」は、確信度を上げるためのコストを見落とすことです。「最も安く確信度を上げるにはどうすればよいか」と尋ねます。最後の「Takin' Care of Business」は、作業が止まったチームがその場で別の作業をでっち上げることです。小さく明確な作業キューを用意しておきます。

## [Assessing internal quality while coding with an agent](https://martinfowler.com/articles/exploring-gen-ai/ccmenu-quality.html)

Martin Fowler のサイトに掲載された Erik Doernenburg の記事は、Swift で書かれ、CI/CD のビルド状況をメニューバーに表示する macOS アプリの CCMenu に、AI エージェントで GitLab 対応を追加した経緯を振り返ります。著者は最初に Windsurf と Sonnet 3.5、次に Claude Code と Sonnet 4.5 を試し、あまり議論されない、生成コードの内部品質に焦点を当てました。最も目立った問題は、エージェントが API のラッパー関数でトークンを必須の `String` として宣言したことです。下層の `makeRequest` は本来 `String?` を受け取ります。呼び出し元でオプショナルなトークンが必要になっても宣言を直さず、`apiToken ?? ""` で取り繕いました。Swift の作法に合わず、型で表すべき「トークンがない場合もある」という意味が失われます。ほかにも、不要なキャッシュを提案し、GitHub と GitLab の API 設計の違いを見落として存在しない問題に複雑なロジックを書き、既存の関数を使わず URL の組み立てを重複させ、別のエンドポイントから取得すべきアバター画像の URL に長く手こずりました。

著者は、AI エージェントには技術的負債を生む傾向があり、その後の開発を人間にもエージェントにも難しくすると結論づけます。Windsurf と Sonnet 3.5 は必要な監督が多すぎて使う価値がありませんでしたが、Claude Code と Sonnet 4.5 は明らかに良く、指示も少なく済むため、普段から使える水準でした。それでも、開発を持続可能にするうえで内部品質は欠かせません。

## [A "Pure Go" Linux environment, ported by Claude, inspired by Fabrice Bellard](https://www.jtolio.com/2026/01/tinyemu-go/)

著者は Claude を使い、Fabrice Bellard の RISC-V エミュレーター TinyEMU を C から Go に移植した経緯を語ります。できあがったのは、VirtIO デバイス、ファイルシステムのマウント、ネットワークを備えた純 Go の Linux 環境です。`go run` だけでエミュレーター内の root 権限を持つ Linux を使えます。ホスト側の特権もコンテナも不要で、Go が動くところならどこでも実行できます。当初は Claude が基盤部分をすばやく仕上げてとても胸が躍りましたが、最後の 20％ は苦行でした。Linux は起動するのに initrd をマウントできず、数週間停滞し、自分でコードを書いていない著者には背景知識が足りませんでした。Claude は要件からしばしば逸脱し、勝手にエラー処理を「改善」したり、C 版の挙動を厳密に保つよう求めた指示を無視したりしました。そこで、照合すべき内容を明示し、関数をいくつかずつまとめてレビューするやり方に切り替えました。著者はタスク管理ツールの Beads も、Go コードが 29 万 4,000 行、リポジトリが 128 MB と大きすぎると批判し、代わりに Ticket を勧めています。

得られた教訓は、作業をできる限り小さく具体的なチケットに分け、コミットとテストカバレッジの基準を明確にし、頻繁にセッションをリセットして新しいコンテキストで始めることです。新たに発生した作業や要件からのずれには、エージェントに必ずチケットを作らせます。また、セッションを重ねれば一貫した API が自然にできるとは期待しません。このプロジェクトを経て、著者は LLM と一緒に開発することに期待と慎重さの両方を感じています。自分で作ればストレスが少なく品質も高くなりますが、スループットは落ちます。うまく進めるには、Claude を厳しい監督が必要なジュニア開発者として扱う必要があります。

### Bonus

**画像：**

![How to Scale An API](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F36412c2b-8782-476e-9db4-aaf794629b74_2250x2624.png)
![HTTP/2 over TCP vs HTTP/3 over QUIC](https://substackcdn.com/image/fetch/$s_!4V7B!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9589feb-6f59-4971-9da4-26712d1a2ca1_2360x2960.png)
![How Git Really Stores Your Data](https://substackcdn.com/image/fetch/$s_!ihnd!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffe954900-e8d8-40d0-a4b1-2f8e14068882_2360x2960.png)
![How NAT Works](https://substackcdn.com/image/fetch/$s_!5SHy!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcbddfb5f-a652-4749-b0b9-210102774f4f_2360x2960.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

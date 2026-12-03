---
title: "Newsletter #129"
date: 2026-09-07
tags: ["AI-Assisted", "Performance", "Distributed Systems", "Web Development", "Go", "Java", "Developer Culture"]
categories: ["Newsletter"]
---

*Newsletter #129 をお楽しみください。*

## [Hacking the Method Name](https://maxxedev.github.io/2026/08/05/hacking-the-method-name.html)

Java で CSV を読んだり、クエリの結果を取得したり、REST API を呼んだりするとき、プロパティ名を文字列として扱うために `"title"` や `"author"` をコードに直接書くことがよくあります。これでは入力ミスが起きやすく、コンパイラーも検出しません。記事は、`nameOf(Book::title)` のようにメソッド参照から名前を直接取得し、ソースコードと常に一致させる方法を紹介します。鍵は Java 8 からある `SerializedLambda` クラスです。著者は関数型インターフェース `Getter<T, R>` を宣言し、`Function` と `Serializable` の両方を継承させます。この型のメソッド参照をシリアライズすると、JVM はそれを、メソッド情報を含む `SerializedLambda` オブジェクトに置き換えます。カスタムの `ObjectOutputStream` で `enableReplaceObject(true)` を有効にし、何も保持しないストリームに書き込み、オーバーライドした `replaceObject()` でそのオブジェクトを捕捉して、`getImplMethodName()` で名前を読みます。`nameOf()` をもとに `beanNameOf()` を作り、接頭辞の `get` を除くことも簡単です。

簡潔に書けるのは引数のないゲッターに限られます。`save(title, author)` のような引数の多いメソッドに使うには、`Function2` や `Function3` などシリアライズ可能なインターフェースと、対応する `nameOf()` のオーバーロードを個別に宣言しなければならず、同じ作業が繰り返されます。著者は、この手間のかかる部分を実装済みの `safety-mirror` ライブラリを紹介します。メソッド名だけでなく、`java.lang.reflect.Method` オブジェクト自体も返せます。

## [Control the ideas, not the code](https://antirez.com/news/169)

Redis を作った antirez は、LLM の時代には、AI のコードを 1 行ずつ読むより、ソフトウェアのアイデアと設計を開発者が主導するべきだと考えています。「製品を作って」と言って任せきりにするわけではありません。理由は 3 つです。まず毎日生成されるコードが多すぎてレビューしきれません。1 日 5,000 行を誰が確認できるでしょうか。次に、LLM は局所的に最適なコードを書くのは得意でも、大きな構想には弱いため、設計をモデルに出させて評価するほうが、関数を一つずつ調べるより速く済みます。最後に、1 日の仕事は 8 時間しかありません。コードを読む時間が増えるほど、ソフトウェアの方向づけ、機能や最適化の工夫、テストといった最も大切な仕事に使える時間は減ります。完全に自動で書いた自身の DwarfStar でも、仕組みを深く理解し、最善の設計を選ぶ力は必要だったといいます。

Redis では、コードを手で直す人に配慮して、今も AI の生成コードをレビューしますが、ほとんど役に立たないとも認めます。自由に選べるなら、その時間をテストに回し、各データ構造のアイデアと設計を自然言語で記した `DESIGN.md` を LLM に書かせます。一方、メンタルモデルを築く経験がまだ十分でない若手開発者には、インタープリター、小さなデータベース、ハッシュテーブルなどを自分で実装し、プログラムの書き方を学ぶよう勧めています。

## [Good Tools Are Invisible](https://www.gingerbill.org/article/2026/07/10/good-tools-are-invisible/)

Odin 言語を作った gingerBill は、良い道具は「見えない」ものであるべきだと論じます。使いこなせるようになると意識から退き、仕事だけに集中できます。道具の欠点を「楽しいパズル」に変え、それを道具の素晴らしさの証拠として喧伝する習慣には反対です。例は Vim です。ある人は一度きりのテキスト編集にマクロを組んだことを得意げに語りますが、著者は Sublime の複数カーソルで 1 分で終えました。こうした擁護は、道具が自分のアイデンティティーになり、その欠点を認めることが、自分について何かを認めるのと同じように思えるところから生まれます。効率的だと*感じること*と実際の効率も区別します。正直な尺度は、賢く感じるかどうかより、実際に費やした時間と間違えた回数です。

著者は、よくあるいくつかの論争にも話を広げます。GUI がキーボードで操作しにくいのは、作り手が対応を実装していないからです。ある種類の道具が現在持つ制約を、その本質だとみなすことが、共通の誤りです。徹底的な設定を求める文化も、Linux がデスクトップでなかなか普及しない一因です。良いデフォルト設定は道具を作る側の責任であり、使う人の時間を尊重する方法です。学習の難しさはコストです。仕事に集中すると意識から消えるなら、どの道具を使っても構わないと結論づけます。

## [Mysteries of Telegram DC](https://dev.moe/en/3025)

Coxxs は、Telegram の 5 つのデータセンター（DC1～DC5）を調べました。DC1 と DC3 はマイアミ、DC2 と DC4 はアムステルダム、DC5 はシンガポールにあります。アカウントは登録時にいずれかの DC に割り当てられ、その後に電話番号や所在地が変わっても切り替わらず、利用者自身で選ぶこともできません。ある統計ボットでは DC2 と DC3 に利用者がいないと表示され、予備の DC ではないかと推測されていました。著者は自分で新しく作った DC2 のテストアカウントで、DC を判別する一般的な 3 方式を比較しました。MTProto の `auth.sendCode` に対する `PHONE_MIGRATE_2` という応答、プロフィール画像のメタデータにある `dc_id`、Web CDN のドメイン名です。3 つ目は誤った結果になりました。DC2 と DC3 は Web CDN を提供する際、同じ拠点にある DC4 と DC1 のドメイン名を借りるため、DC2 の利用者がみな DC4 と誤認されます。その統計ボットにも同じ誤りがありました。

結論として、DC1、DC2、DC4、DC5 は登録時の電話番号の国番号に応じて割り当てられ（たとえばドイツの +49 は DC2）、いずれにも多くの利用者がいます。一方、DC3 は現在も稼働していますが、利用者はほとんど残っていません。著者が見つけた DC3 のアカウントは 2 件だけでした。古い写真は DC3 に、新しい写真は DC1 にあるため、2020 年ごろに DC1 へ移されたとみられます。世界の電話番号 1 万件超を対象とした調査でも、新規利用者は DC3 に割り当てられていないことが確かめられました。記事には国番号から DC を引ける表があり、Telegram のサーバーコードは公開されていないため、結論の多くは推測にとどまるとも述べています。

## [How I use HTMX with Go](https://www.alexedwards.net/blog/how-i-use-htmx-with-go)

Alex Edwards は、リアルタイムで利用者一覧を絞り込む小さなアプリを例に、Go と HTMX を組み合わせる方法を紹介します。ごく少量の JavaScript でアプリのような滑らかさを実現しながら、`html/template` によるサーバー側の HTML レンダリングの一貫性と安全性を維持します。テンプレートは共通レイアウトの `base.tmpl`、ページごとの内容を置く `pages/`、再利用する HTML を置く `partials/` に分けます。静的アセットとともに、すべてを `//go:embed` で実行ファイルに埋め込みます。中心となる `htmlRenderer` 型は、起動時に共通のテンプレート一式（ベースとすべてのパーシャル）を解析します。`render()` はその一式を複製し、個別ページのテンプレートを加え、指定された名前のテンプレートを実行します。表の行を別の `users:rows` テンプレートに分けるだけで、同じテンプレートファイルから HTML ページ全体か、HTMX が差し替える断片だけを返せます。

サーバーは `HX-Request: true` ヘッダーで HTMX のリクエストを識別し、中間キャッシュが別の内容を返さないよう、常に `Vary: HX-Request` を設定します。ブラウザーの戻るボタンを押したときにページ全体が返るよう、`historyRestoreAsHxRequest` を `false` にします。そうしないと HTML の断片が返ります。通常の `3xx` は HTMX が処理する前にブラウザーが追従するため、リダイレクトには `2xx` と `HX-Redirect` ヘッダーを使います。HTMX 以外のリクエストには `3xx` を引き続き使います。最後に `responseHandling` を設定し、`4xx`／`5xx` のエラーをページ全体に表示します。`422` の場合は引き続き、指定した要素の位置だけを差し替えます。

## [Quadrupling code performance with a "useless" if](https://purplesyringa.moe/blog/quadrupling-code-performance-with-a-useless-if/)

purplesyringa は、特殊な文字列圧縮器を最適化した経験を振り返ります。最適な符号化経路をたどるループには `j = next_j[i][j]` という代入が一つあるだけで、コンパイルすると `mov` 命令 1 つになり、これ以上の最適化は難しそうでした。現代の CPU は命令レベルの並列性を備え、ループの反復をまたいで複数の命令を同時に実行できますが、依存関係にある命令は同時に実行できません。各反復は前の `j` を待つので、スループットよりもメモリアクセスのレイテンシに制約されます。データブロックが少なく、`next_j[i][j]` はしばしば `j` と同じ値なので、著者は分岐予測を利用し、代入を条件 `if (j != next_j[i][j])` で囲みました。CPU がこの分岐はめったに実行されないと予測すると、反復間の依存を待たず、先に投機実行できます。実際に条件が真だった場合は、予測ミスを処理する機構が誤った結果を破棄し、正しい `j` でやり直します。

問題は、コンパイラーから見るとこの `if` に意味がなく、すぐに削除されることです。著者は、比較と代入が独立しているように見せるため、`volatile` なポインターを介して型変換しました。後に読者は、LLVM では `[[unlikely]]` の注釈や `__builtin_expect` でも同様の効果があると見つけました。ただし、`volatile` のほうが良いコードを生成し、GCC でも使えます。合成ベンチマークでは 320 マイクロ秒から 80 マイクロ秒へと 4 倍高速になり、実際のテストでは約 2 倍でした。LLVM が最適なコードを生成していなかったためとみられます。

## [Reverse Engineering ChatGPT Web: How OpenAI Built for a Billion Users](https://performance.dev/chatgpt)

Dennis Brotzky は、約 10 億人が利用する ChatGPT のウェブアーキテクチャを外部から分析します。まず目を引くのは構成の「普通さ」です。React 19 と React Router 7、TanStack Query、Tailwind CSS、Radix UI を使い、自前のフレームワークはほとんどありません。2022 年 11 月に Next.js で公開し、2024 年に Remix へ移行し、その統合に伴って React Router 7 に移りました。あらゆるデバイスの利用者に対応するため、Suspense 境界を使ったストリーミングのサーバーサイドレンダリングを採用します。未ログイン時の文書は圧縮後わずか 84 KB、最初のバイトが届くまで 50～65 ミリ秒です。556 個の機能ゲート、144 個の設定、192 件の実験をサーバーで事前に計算し、文書に埋め込みます。ウェブフォントは使わずシステムフォントを使い、CSS は機能ごとに分割します。起動時は、内容のハッシュを付けた 160 個のコードチャンクを、入力欄に文字を打てるようになったかという一点を軸に読み込みます。そのためのフラグ `deferStartupImportsUntilComposerTTFI` もあります。

技術的に力を入れているのは回答に関わる部分です。入力欄には ProseMirror、コードブロックには CodeMirror、数式には KaTeX を使い、スクリーンリーダー向けには非表示の MathML ツリーを備えます。ページを読み込む段階から Cloudflare のプルーフ・オブ・ワークと不正利用対策の Sentinel が裏で動きます。未ログインの利用者にも匿名の識別子を発行し、ログインを必須にせずレート制限をかけます。すべての利用者について操作可能になるまでの時間を測定します。測れなければ改善できないからです。

## [Broker-Visible vs Client-Local Parallelism](https://jack-vanlightly.com/blog/2026/6/3/broker-visible-vs-client-local-parallelism)

Kafka Share Groups を扱う連載の補足で、Jack Vanlightly は、share group がログ上でキューのセマンティクスを提供するために生まれたことを説明します。消費の並列化を考える際に重要なのは、並列実行の単位をどこに置くかです。コンシューマー自体を単位にすると、ブローカーからは各単位が、プロトコル上のやり取り、管理すべき状態、1 本以上の TCP 接続として見えます。仮想スレッド、非同期タスク、OS スレッドなどでクライアントアプリ内に並列性を持たせると、ブローカーには見えないので、コンシューマー、接続、状態が大幅に少なく済みます。この区別は Kafka に限らず、あらゆるメッセージングシステムにあります。

必要な並列度は、メッセージの到着速度に平均処理時間を掛けて求めます。毎秒 6 万件で 1 件に 1 秒かかるなら、6 万件の同時処理が必要です。1 単位が順次処理するコンシューマーなら 6 万個が必要で、処理時間が 10 秒なら 60 万個のコンシューマーと 100 万本を超える TCP 接続になります。主に I/O の作業で、各クライアントアプリが 1,000 件を並行処理できれば、コンシューマーは 60 個で足ります。仮想スレッドの管理は並列単位ごとに TCP 接続とメタデータを管理するよりはるかに安価です。クライアントは複雑になりますが、それを支援するライブラリがあります。

## [Work Loudly](https://ben.balter.com/2026/07/14/work-loudly/)

Ben Balter は、オフィスでは自分が何をしているかがある程度自然に伝わると指摘します。ホワイトボードの前に立つ姿や、給湯スペースで同僚の相談に乗る様子が見えるからです。リモートでは、その手がかりがなくなります。仕事の価値は変わらなくても見えにくくなり、応援してくれる上司でさえ評価のときに何をしたか説明できません。完了後にまとめても、価値のある思考の過程や行き詰まった道筋はすでに失われています。著者の提案は、仕事の途中から周囲に見えるようにすることです。着手前に issue を開き、プルリクエストの説明に進め方を書き、4 割ほどできた段階で下書きを共有し、個別メッセージより共通のチャンネルで質問します。頭の中や個別メッセージだけに置いているなら、まだ十分に見える形になっていません。

著者は、これをクマが生息する森を歩くときに持つ鈴にたとえます。鈴は誰かを驚かせないために鳴らします。関係者は、決定が公開された後で初めて知ると身構えるからです。作業を早く見える形にすると、他の人が誤りに気づき、すでにある解決策を教え、得意な人が参加しやすくなります。上司も、誰がオンラインに見えるかより、仕事の成果で評価できます。最後の問いは、あなたが残した記録だけで、上司があなたの評価を書けるかどうかです。

## [Building Service Topology at Scale: Architecture, Challenges, and Lessons Learned](https://netflixtechblog.com/building-service-topology-at-scale-architecture-challenges-and-lessons-learned-f4b792f3f0d8)

Netflix のエンジニアリングチームは、サービス間の依存関係をほぼリアルタイムで示し、障害のデバッグや影響範囲の特定を早める Service Topology の構築について説明します。午前 3 時に 1 時間前の地図を見るのは「考古学」のようなものなので、バッチ処理よりストリーム処理を選びました。Reactive Streams のバックプレッシャーで、下流が過負荷になると減速の信号を Kafka コンシューマーまでさかのぼって伝え、データを失わず Kafka に待機させます。ネットワークフローのログに現れるのは、App A → ロードバランサー → App B のような個々の区間だけなので、パイプラインを 3 層に分けました。第 1 層でフィルタリングし、5 分間のウィンドウで集約します。第 2 層で再配分し、同じ中継要素を通る区間を合流させて App A → App B の関係にします。第 3 層でメタデータを補い、グラフデータベースへ書き込みます。層間の通信には CPU 負荷の高い gRPC に代えて Server-Sent Events を使い、マシン数が変わるとコンシステントハッシュで負荷を自動的に再配分します。

特に学べるのは、本番環境で直面した難題です。Kafka コンシューマーが何時間も遅れ、一部のノードに他の 100 倍のトラフィックが集中し、ガベージコレクションが業務ロジックより CPU を消費しました。そこでチームは Scala の慣例に反して、ホットパスで可変のデータ構造を使いました。規模が変わればすべてが変わり、一つのボトルネックを解消すると次が見えます。「ベストプラクティス」は出発点にすぎないという教訓です。

### Bonus

**画像：**
![MCP vs A2A vs ACP: How AI Agents Actually Talk to Each Other](https://substackcdn.com/image/fetch/$s_!lpxK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff9fb99a2-ec71-476d-a9cb-6c1a43339d90_2484x3002.png)
![LLM vs RAG vs Agent evals](https://substackcdn.com/image/fetch/$s_!LZtJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6456348c-5d92-4524-8dd6-d75b4dc7feaf_1280x1547.png)
![How Distributed Tracing Works at the High Level?](https://substackcdn.com/image/fetch/$s_!ULeT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe81b4572-820e-4790-8861-8efe14f38700_2252x2752.png)
![The Life of a Redis Query](https://substackcdn.com/image/fetch/$s_!6UyI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9f8ea7bf-2170-4466-92f3-edd7eab11de4_3000x3900.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直されました。*

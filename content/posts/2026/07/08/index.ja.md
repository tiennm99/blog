---
title: "Newsletter #120"
date: 2026-07-08
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Go", "Java", "Performance", "Security"]
categories: ["Newsletter"]
---

*Newsletter #120 をお楽しみください。*

## [Lessons from building Claude Code: How we use skills](https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills)

Anthropic の Claude Code チームに所属する Thariq Shihipar は、チームが数百の社内スキルを作り、使う中で得た教訓をまとめています。スキルには、指示を記した Markdown ファイルに加え、スクリプト、リソース、参照データ、フック、設定などを同じディレクトリに収められます。この構成なら、情報を段階的に開示できます（progressive disclosure）。エージェントは最初に `SKILL.md` を読み、タスクに本当に必要なときだけ補足資料やスクリプトを開くので、コンテキストを小さく保てます。著者はスキルを 9 種類に分けています。ライブラリや API の資料、プロダクトの検証、データ分析、ワークフローの自動化、コードのひな形作成、コードレビュー、CI/CD、ランブック、インフラ運用です。

書き方としては、Claude がすでに知っていることを繰り返すより、いつもの考え方から外れる必要がある点に集中します。特に「落とし穴」の項目に、エージェントが見落としがちなエラー、規約、例外を記録し、実際に失敗するたびに内容を補います。手順を厳密に指定するより目的を示し、ログや JSON ファイルなどでセッション間の状態を保ち、補助スクリプトを添えます。これで、エージェントは各操作を推論で一から作らずに、スクリプトを組み合わせられます。大きなチームでは、スキルを直接リポジトリに入れるか、社内プラグインマーケットプレイスで配布できます。各自が必要なものを選んでインストールでき、コンテキストの肥大化を防げます。フックで利用状況を追跡し、範囲が広すぎるものや、ほとんど呼ばれないものを整理することもできます。

## [Bulkhead Pattern - Go](https://dev.to/kamal_namdeo/bulkhead-pattern-go-362c)

Kamal Namdeo は、依存先ごとにリソースを分離する Go のバルクヘッドパターンを紹介します。遅いサービスや障害のあるサービスが、システム全体の goroutine や接続を使い果たし、待ち時間を増やすのを防ぎます。すべての HTTP 呼び出しで `http.DefaultTransport` を共有する代わりに、下流サービスごとに 3 層のバルクヘッドを設けます。処理中のリクエスト数をセマフォで制限し、上限に達したら `TryAcquire` で即座に拒否します。次に `MaxConnsPerHost` で接続プールを分け、1 台のホストが TCP 接続を使い切らないようにします。さらに、厳格なタイムアウトで、相手側に障害が起きたときにリソースをすばやく解放します。そのため、認証サービスが詰まっても、決済や S3 は普段どおりに動きます。

記事は同時処理数の上限を求める方法も示します。リトルの法則は平均同時リクエスト数を、スループットと平均所要時間に結び付けます。p99 に 30％ の余裕を加えるのはこの記事の設定上の目安で、法則そのものとは区別します。同じスループットを維持するには、依存先が遅いほど多くのスロットが必要です。障害の影響範囲は、`ResponseHeaderTimeout`（p99 の約 1.2 倍）、リクエスト全体を対象とする `Client.Timeout`、1～2 秒の TCP ハンドシェイク時間、SLA から下流のレイテンシを引いた `QueueTimeout` などで抑えます。Go で気をつけたい点も挙げています。ネットワークを待つ goroutine は CPU を使わないので、I/O タスクの同時実行数を `runtime.NumCPU()` で決めるのは不適切です。接続を再利用するにはレスポンスボディを読み切ってから閉じます。また、依存先同士で接続を押し出し合わないよう、`MaxIdleConns` はホストごとのアイドル接続数の上限を合計した値にします。

## [Max Consecutive Ones](https://dev.to/jaspreet_singh_86ae1740ac/max-consecutive-ones-13mj)

Jaspreet Singh は、二値配列の中で `1` が連続する最長区間の長さを求める、基本的な LeetCode の問題を Java で解説します。全探索では、値が `1` の位置ごとに後ろを調べ、今の連続区間の長さを数えて最大値を更新します。面接で説明しやすい反面、同じ要素を何度も調べるため、時間計算量は `O(N²)` です。空間計算量は `O(1)` です。

最適な解法は単純な観察に基づきます。`1` が続く間だけ区間が伸び、`0` が出るとすぐ途切れるので、現在の長さだけを把握すれば十分です。現在の区間の長さと、これまでの最大の長さの 2 変数を使います。`1` ならカウンターを増やして最大値を更新し、`0` ならカウンターを 0 に戻します。配列を 1 回たどるだけで、時間計算量は `O(N)`、空間計算量は `O(1)` となり、入れ子のループは要りません。著者によると、「現在の区間を追い、最大値を更新し、条件が崩れたらリセットする」というパターンは、最長の連続区間を扱うほかの面接問題にも役立ちます。

## [double, BigDecimal, or Fixed-Point?](https://blog.frankel.ch/bigdecimal-vs-double/)

Stefano Fago は、「お金には必ず `BigDecimal` を使う」「`double` は壊れている」といった決まり文句に反論します。IEEE 754 の `double` は二進数による近似なので、`0.1` などの十進値を正確には表せませんが、意図的なトレードオフです。分析、機械学習、シミュレーションなど、もともと近似値を扱う処理では、ハードウェアで直接、高速に処理できる `double` が向いていることが多くあります。比較では `==` ではなく許容誤差を設け、`NaN` と `-0.0` も処理します。累積誤差を減らすには、Kahan 法、Neumaier 法、ペアワイズ加算、`Math.fma()` などを使います。

`BigDecimal` は、税、請求、会計など、十進数の精度、明確な丸め規則、監査可能性が必要な場面に適しています。代わりにオブジェクトの割り当てと任意精度演算のコストがかかります。落とし穴もあります。`new BigDecimal(0.1)` は `double` の誤差を引き継ぐため、`new BigDecimal("0.1")` か `BigDecimal.valueOf(0.1)` を使います。オブジェクトは不変なので結果を再代入する必要があります。また、`equals()` はスケールまで比較するので、値の比較には `compareTo()` を使います。高性能な金融システムでは `long` による固定小数点が実用的です。`19.99` を `1999` セントとして保存し、`Math.addExact` や `multiplyExact` でオーバーフローを検出し、システムの境界で `BigDecimal` に戻します。JSON のシリアライズでスケールが失われることや、並列の `DoubleStream` で結果が再現できないことにも注意を促します。数値型は決まり文句で選ばず、業務領域ごとの精度、丸め規則、性能の要件に合わせます。

## [Can Java Microservices Be As Fast As Go? A 2026 Benchmark Update](https://medium.com/helidon/can-java-microservices-be-as-fast-as-go-a-2026-benchmark-update-e16a2e262fc4)

Mark Nelson は 6 年を経て、小さな Java マイクロサービスは Go と同じくらい速いかという問いに戻ります。`net/http` を使う Go 1.26.3 と、Oracle JDK 26.0.1 上で仮想スレッドを使ってリクエストを処理する Helidon SE 4.4.1 を比較し、Leyden AOT キャッシュを使う構成も加えました。サービスは意図的に小さく、合成ワークロードで測定します。エンドポイントは 7、128、2,048、8,192 バイトの入力を生成し、`WORK_FACTOR=10` で大文字化、小文字化、文字列の反転、CRC32 の計算を行い、JSON を返します。両者は順に実行し、それぞれウォームアップしてログを無効にしました。測定前に、大きなレスポンスを再利用した HTTP/1.1 接続で返すと、Helidon に約 44～48 ms の最低レイテンシが生じるとわかりました。`tcpNoDelay(true)` を有効にするだけで解消しました。

注目すべきは「Java が Go に勝った」という一言より、曲線の形です。小さなデータを低い同時実行数で処理すると、3 構成の性能は同程度です。同時接続数とデータサイズが増えると、Java は明らかによくスケールします。2 KB のとき、Go のピークは毎秒約 1 万 7,000 リクエスト、通常の JVM は約 3 万 9,500、Leyden AOT は約 4 万 1,600 でした。Leyden AOT はすべてのデータサイズで最大スループットを記録し、Go は最小のケースで肉薄したものの、どの測定条件でも首位にはなりませんでした。著者は、この数字で会社全体の言語方針を決めず、実際のワークロードで測るよう強調します。ランタイム、フレームワーク、ハードウェア、ウォームアップ、ログ、ソケット設定は、言語と同じくらい重要なことがよくあります。

## [Stop Using Conventional Commits](https://sumnerevans.com/posts/software-engineering/stop-using-conventional-commits/)

Sumner Evans は、Conventional Commits が優先すべき情報を取り違えていると考え、反対しています。コミットメッセージで最も重要なのはスコープ、つまり変更したコード領域、サブシステム、パッケージ、サービスです。コミット履歴を読むのは、リベース、デバッグ、障害調査をしているときが多く、システムのどこが変わったかをすぐ知る必要があります。ところが Conventional Commits は `fix`、`feat`、`chore` などの変更の種類を先頭に置き、スコープを任意にします。変更の種類は説明を読めば明らかなことが多く、1 つのコミットがバグ修正、リファクタリング、機能追加を兼ねる場合は、分類に意見が分かれることもあります。

記事は、Conventional Commits の利点とされる点を順に検討します。コミット履歴から変更履歴を自動生成しても質が低くなります。変更履歴は利用者向け、コミットログは開発者向けで、必要とする詳細さが違うためです。セマンティックバージョニングに沿った自動更新も、変更が取り消されたり、互換性を壊したことが後で判明したり、後から修正されたりすると誤りやすくなります。コミットの種類でパイプラインを起動することにはセキュリティ上のリスクもあり、自動化は人が入力した件名より、実際に変更されたファイルに基づくべきです。著者は Linux、FreeBSD、Git、Go、Node.js のように、スコープから始める `scope: description` 形式を勧めます。たとえば `net/http/cookiejar: add godoc links` で、スコープは各プロジェクトの自然な区切りを表します。

## [Stop using JWTs!](https://gist.github.com/samsch/0d1f3d3b4745d778f78b230cf6061452)

Sam Schlinkert は、ブラウザーでのログインにはサーバー側のセッションを優先するよう勧めます。ステートレスな JWT の仕組みを自作するより、権限の取り消し、ログアウト、ライフサイクルの管理が通常は簡単だからです。ただし、JWT の仕様が有効期間約 5 分以内のトークンだけを想定しているという gist の主張は正確ではありません。RFC 7519 にその上限はありません。JWT はクレームを載せる形式で、安全性はプロトコル、鍵、検証方法によって決まります。使い方によっては安全に運用できます。

記事は、認証情報を `localStorage` に置くと XSS の影響が大きくなり得ると警告します。Cookie を使うセッションでは、`Secure` と `HttpOnly` が防御に役立ちますが、構成に応じて CSRF、XSS、セッションの有効期限にも対処する必要があります。JWT が本当に必要なら、RFC 8725 に従って許可するアルゴリズムを限定し、署名、発行者や受信対象などのクレームを確認します。PASETO はより安全になるよう設計されていますが、セッション管理のすべてを解決するものではありません。経験の浅い開発者には、フレームワーク標準のセッションから始め、`Secure` と `HttpOnly` を付けた Cookie と、Redis やデータベースなどのセッションストアを使うのが実用的です。権限取り消しの要件や明確な信頼境界がある場合に限り、専用のトークンを追加します。

### Bonus

**画像：**
![The AI Agent Stack, Explained](https://substackcdn.com/image/fetch/$s_!N2N1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5edb76e4-d060-48d2-bd73-afe04f1cff5a_1284x1536.jpeg)
![Understanding Git Reset Modes](https://substackcdn.com/image/fetch/$s_!wI2g!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F148840a3-d7df-4308-adad-c227f4d280e8_2360x2960.png)
![How NAT Works](https://substackcdn.com/image/fetch/$s_!CKOS!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8d2521b0-1dd8-4b28-afbd-34f2bb44ee50_2360x2960.png)
![SLMs vs. LLMs, Clearly Explained](https://substackcdn.com/image/fetch/$s_!HMwY!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6af9e24b-9be2-4a45-9f81-14ec6f4330ca_2484x3002.png)
![Single Agent vs. Multi-Agent Architecture](https://substackcdn.com/image/fetch/$s_!Z5zI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5233378c-3c59-40b1-9de2-6515b9d3e928_2484x3002.png)
![7 Permission Modes Every Claude Code User Should Know](https://substackcdn.com/image/fetch/$s_!U8C6!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1b849efb-0467-4a5d-b735-f2296b125e9f_2484x3002.png)

**動画：**
[Running LLMs Locally for Learning and Privacy](https://www.youtube.com/watch?v=U8lGbSaCCYI)
> ByteByteGo の動画は、個人のマシンで LLM を動かすことが、学習、実験、プライバシーに役立つ理由を説明します。データを外部サービスに送らずに済み、オフラインでも使え、費用も管理しやすくなります。個人での実験から高性能な推論の提供まで、目的に応じた Ollama、LM Studio、MLX-LM、vLLM、SGLang などのツールも紹介しています。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

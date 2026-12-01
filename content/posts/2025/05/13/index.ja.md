---
title: "Newsletter #26"
date: "2025-05-13"
tags: [ "AI-Assisted", "Software Design", "Java", "Structured Concurrency", "Git", "Local Development", "AI Agents" ]
categories: [ "Newsletter" ]
---

*Newsletter #26 をお楽しみください。*

## [The Philosophy of Software Design – with John Ousterhout](https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design)

The Pragmatic Engineer のポッドキャストに、スタンフォード大学の教授で『*A Philosophy of Software Design*』の著者である John Ousterhout が登場し、AI 時代にソフトウェア設計がますます重要になる理由を説明します。現在の AI コード生成ツールを「戦術の竜巻」（tactical tornado）にたとえます。コードは非常に速く作れますが、技術的負債を残しがちで、上位レベルの設計を考えるのは、引き続き人間の役割です。著者によると、ソフトウェア設計の本質は分解です。複雑なシステムを、互いに独立して構築できる小さな単位に分けます。また、決める前に必ず別の案も検討する「2 回設計する」というやり方を勧めています。2 つ目の案のほうが、ずっと優れていることが多いからです。

Ousterhout の見解には、Robert Martin の Clean Code の考え方と異なるものがいくつもあります。バグ修正を除けば、TDD は開発者の注意をアーキテクチャ全体から細部へ向けてしまうと考えています。メソッドを細かく分けすぎるとインターフェースが複雑になるため、シンプルなインターフェースを持つ「深いモジュール」を優先します。また、インターフェースやメンバー変数の意味を説明するにはコメントが必要だと述べています。スタンフォード大学では、文章の書き方を教えるように、丁寧なコードレビューと学生同士の成果物の比較を通して設計を教えています。現在は、トランスポートプロトコル Homa を実装することで Linux カーネルに貢献しています。駆け出しの開発者に聞いてほしい回です。

## [20 years of Git. Still weird, still wonderful](https://blog.gitbutler.com/20-years-of-git)

Git の 20 周年に合わせ、GitHub と GitButler の共同創業者 Scott Chacon が、その歩みを振り返ります。2005 年、Linus Torvalds は、パッチと tarball で共同作業をしていた Linux カーネルコミュニティのために、「間抜けなコンテンツ追跡ツール」として Git を作りました。最初のコミットに含まれていたのは、`write-tree` や `commit-tree` など 7 つの低レベルツールだけで、利用者には使いやすいものではありませんでした。初期の Git は主に内部の仕組みである「plumbing」で、使いやすい操作層の「porcelain」は Cogito などのシェルスクリプト群が担っていました。今ではおなじみのコマンドの多くは、自然な成り行きで生まれました。最初の `git log` は `git-rev-list` の出力をページャーに渡す 3 行のスクリプトで、「rebase」の概念は、2005 年に Junio と Linus がワークフローを話し合う中で生まれました。

著者自身も、ガイドを書いて GitHub を共同創業する前に、当初の設計思想どおり、広告用画面へのコンテンツ配信システムとして Git を使っていたことがあります。興味深いのは、マージ戦略の「octopus merge」という名前が、GitHub のマスコット Octocat の着想になったことです。20 年を経て Git はソフトウェア開発の主流になりましたが、「奇妙でありながらすばらしい」ところは当時のままです。独特なコマンド構文の裏には、強力なアーキテクチャがあります。

## [A Modest Critique of Optional Handling](https://mccue.dev/pages//4-5-25-optional-critique)

Ethan McCue は、もともと `null` を返していたメソッドをリファクタリングするとき、多くの Java 開発者が `java.util.Optional` をどう誤用しているかを分析します。著者によると、`Optional` が最も役立つのは Stream の処理の連鎖や API 設計であり、`null` の概念そのものを置き換えるためのものではありません。よくある助言は、`.isPresent()`／`.get()` を避けて `.map()` や `.ifPresent()` を使うことです。しかし、チェック例外を処理する、複数の `Optional` の値を同時に組み合わせる、ラムダ式の中でローカル変数を変更するといった場面では、すぐに難しくなります。`.ifPresent()` の呼び出しを入れ子にすると、インデントが深くなり、コードも読みにくくなります。

著者が提案する方法はシンプルです。`.orElse(null)` で `Optional` を null になり得るローカル変数に変換し、従来どおり null チェックを行います。こうすれば、静的解析ツールがローカル変数を追いやすくなり、チェック例外も妨げになりません。値が存在しない可能性も、使う箇所ごとに明確に示せます。記事には具体的な書き換え例がいくつもあります。「.isPresent/.get を避ける」というルールを機械的に守るより、明快で保守しやすい書き方を選ぶことが、駆け出しの開発者への助言です。

## [Project Loom: Structured Concurrency in Java](https://rockthejvm.com/articles/structured-concurrency-in-java)

Rock the JVM の Riccardo Cardin は、Project Loom の一部である構造化並行性（structured concurrency）について、Java 23 で `--enable-preview` フラグを付けて使う方法を詳しく説明します。まず、従来の `ExecutorService` の弱点を指摘します。親タスクが失敗しても、子タスクは動き続けることがあり、スレッドのリークやリソースの浪費につながります。構造化並行性では、コードの構文構造に並行実行の構造を反映させて、この問題を解決します。具体的には、親タスクが自分のスコープを抜ける前に、すべての子タスクが終了しなければなりません。

記事の中心は、`AutoCloseable` を実装し、try-with-resources で使える `StructuredTaskScope` クラスです。`fork()` で子タスクを作り、`join()` でスコープのポリシーに従って待ち、`shutdown()` で未完了のタスクに割り込みを要求します。キャンセルは協調的に行われます。スコープを閉じるとき、親スレッドは子タスクが終了するまで待ちます。著者は、GitHub API を呼ぶクライアントを例に、組み込みのポリシー `ShutdownOnFailure` と `ShutdownOnSuccess` を使い、ユーザー情報とリポジトリ一覧を並行して取得します。次に、`StructuredTaskScope` を継承して `handleComplete()` をオーバーライドし、独自のポリシーを作る方法を紹介します。そのうえで、協調的なスレッド割り込みを基に `par()`、`race()`、`timeout()` などのユーティリティー関数や、入れ子になった親子タスクのツリーを実装します。現代の Java で、安全で理解しやすい並行プログラミングを学べる資料です。

## [Go's HTTP Server Patterns in Java 25](https://mccue.dev/pages/4-5-25-go-http-server)

Ethan McCue は、Java 25 で簡単な wiki を作り、現代の Java で Go によく似たスタイルの HTTP サーバーを書けることを示しています。アプリでは、テキストファイルとして保存するページの作成、表示、編集ができます。土台は JDK に付属する `jdk.httpserver` モジュールです。これに、レスポンスを簡潔に返すための `Body` 抽象化を提供する `dev.mccue.jdk.httpserver`、HTML の画面を Java コードから分ける JMustache、フォームデータを解析する `dev.mccue.urlparameters` を組み合わせます。

著者は、ページの保存と読み取りに `save()` と `load()` を持つ record `Page` を使い、表示、編集、保存のハンドラーを個別に書き、存在しないページが開かれたら 302 でリダイレクトします。標準ライブラリと少数の小さなライブラリだけで、重量級のフレームワークを使わずに、簡単な Web アプリを構築できることを示しています。本番運用には Jetty のようなサーバーも検討するよう勧めています。また、`jdk.httpserver` の HTTP/HTTPS API と、`SimpleFileServer` や `jwebserver` ツールは区別する必要があります。JDK のドキュメントがテスト、開発、デバッグ用と説明しているのは簡易ファイルサーバーであり、API 全体にその制約を設けているわけではありません。

## [Java is dying and it paid off my mortgage](https://alyosha.net/posts/java-is-dying-and-it-paid-off-my-mortgage/)

Alyosha は、Java を専門とする駆け出しのプログラマーだった頃の不安を振り返ります。Hacker News や YouTube では、JavaScript や話題の技術に比べると Java はほとんど見かけず、時代遅れになりそうな言語にキャリアを賭けているのではないかと心配でした。しかし実際に仕事を探すと、事情は逆でした。Java の職種は給与や福利厚生が最も充実しており、求人の多くは、今もひっそりと Java でシステムを運用する安定した企業から出ていました。

著者によると、Java は成熟した技術の段階にあります。ネットで話題になることは少なくても、今なお多くの価値を生みます。「流行遅れ」と見なされること自体が開発者の供給を減らし、待遇を押し上げています。著者は Java のスキルで家を買い、住宅ローンを返済できました。駆け出しの開発者への教訓は、ネット上の話題の多さから、実際の求人需要は分からないことです。華やかでなくても堅実な基盤を使いこなすことで、流行を追うよりはるかに安定したキャリアを築ける場合があります。

## [.localhost domains](https://inclouds.space/localhost-domains)

Charles Chamberlain は、手元のマシンで複数の Web アプリを動かすとき、`localhost:4333` や `localhost:5050` など多くのポートを覚えずに済む方法を紹介します。各アプリに `inclouds.localhost` のような、覚えやすい `.localhost` ドメインを割り当てます。macOS での設定は 3 つです。各アプリを launchd のバックグラウンドサービスとして動かし、それぞれ別のポートで待ち受けます。`/etc/hosts` に 1 行追加し、ドメインを `127.0.0.1` に向けます。そして、Caddy をリバースプロキシとして使い、ドメインごとのリクエストを対応するポートへ転送し、内部 TLS 暗号化と gzip、zstd による圧縮も任せます。ポート 5050 で動くアプリの設定例です。

```bash
# /etc/hosts
127.0.0.1 inclouds.localhost

# Caddyfile
inclouds.localhost {
    reverse_proxy localhost:5050
    tls internal
    encode gzip zstd
}
```

複数の設定ファイルを手で編集するのはまだ面倒だと認め、手順全体をインストールまたはアンインストールの 1 コマンドにまとめたいと述べています。ある読者は、dnsmasq で DNS を管理すれば、より簡潔にできると提案しました。特に複数のプロジェクトを同時に扱うとき、ローカル開発環境を整理しやすくなる小さな工夫です。

## [AI 50: AI Agents Move Beyond Chat](https://sequoiacap.com/article/ai-50-2025/)

![](https://sequoiacap.com/wp-content/uploads/sites/6/2025/04/ai-50-2025.png)

Sequoia Capital の Konstantine Buhler は、2025 年の AI 50 を分析し、AI が質問に答える段階から、直接仕事を完了する段階へ移りつつあると指摘します。エージェントと推論モデルによって、リストに載る企業は個々の要求を処理するだけでなく、業務フロー全体を引き受け、企業の中で AI を「実行する仕組み」にしています。代表例として、書類のレビュー、起草、案件分析まで法律業務の一連の流れを扱う Harvey、カスタマーサービスを自動化する Sierra、自然言語の説明からソフトウェアの機能全体を作る Cursor を挙げています。

記事では、Transformer モデルとハードウェアを組み合わせるロボット分野の動きにも注目しています。Figure AI は新しいモデル Helix を使う人型ロボットを製造し、Skild AI は各種ロボットに共通で使える基盤モデルを開発しています。Nvidia はこの機会を 50 兆米ドルと見積もっています。著者は、AI が実際に価値のある仕事を担い始めた 2025 年を転換点と捉えています。2026 年には、予定管理、旅行の予約、ファイルの整理を自動で行う一般向け AI アプリが急増すると予測しています。企業で進む変化は、次第に日常生活へ広がっていきます。

## 面白い画像（[ByteByteGo](https://bytebytego.com/) より）

![A Cheatsheet On OOP Design Patterns](https://substack-post-media.s3.amazonaws.com/public/images/65279cf0-3266-445d-852b-a45d6ac9afa4_2250x2862.png)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

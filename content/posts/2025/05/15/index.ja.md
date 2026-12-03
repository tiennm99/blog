---
title: "Newsletter #28"
date: 2025-05-15
tags: [ "AI-Assisted", "Java", "JDK 24", "Garbage Collection", "Project Reactor", "Machine Learning", "Build Automation" ]
categories: [ "Newsletter" ]
---

*Newsletter #28 をお楽しみください。*

## [How Airbnb Measures Listing Lifetime Value](https://medium.com/airbnb-engineering/how-airbnb-measures-listing-lifetime-value-a603bf05142c)

Airbnb のデータサイエンスチームは、多数の売り手と買い手が参加する両面市場で、宿泊施設の生涯価値（Listing Lifetime Value、LTV）を測る枠組みを紹介します。指標は 3 つあります。基本 LTV は、ある施設が今後 365 日間に受けると見込まれる予約の合計です。空き状況、価格、立地、ホストとしての経験年数などを特徴量として機械学習で推定し、現在価値に割り引きます。増分 LTV は基本 LTV から他施設との「共食い」分、つまりその施設が存在しなくても発生したはずの予約を差し引きます。最後に、マーケティングによる増分 LTV は、社内のキャンペーンが実際に上乗せした価値を測ります。

導入には 3 つの課題があります。1 つ目は、学習用ラベルが 365 日後にしか得られず、COVID-19 の時期のように市場が変動すると、モデルの予測がずれやすいことです。チームは学習に使う期間を短縮し、詳細な地理データを追加し、LightGBM に切り替えました。2 つ目は、何が本当の増分だったかは観測できないことです。そこで、各セグメントの総供給と総需要から予約がどう生まれるかを表す生産関数を推定します。需要が高く供給が少ないセグメントでは、新しい施設がより大きな増分価値をもたらします。3 つ目は不確実性への対応です。実際に入った予約数を基に、予測を毎日調整します。

## [Six JDK 24 Features You Should Know About](https://foojay.io/today/six-jdk-24-features-you-should-know-about/)

Azul の Simon Ritter は、2025 年 3 月 18 日にリリースされた JDK 24 の注目機能を 6 つ取り上げます。このリリースの 24 件の JEP は、Java が半年ごとのリリースに移行して以来、最多です。Project Leyden の JEP 483 では、Application Class Data Sharing を土台に、JVM の起動時点でアプリケーションのクラスがロードとリンクを済ませた状態になり、起動時間が短くなります。JEP 485（Stream Gatherers）は Gatherer インターフェースを追加します。Collector が終端操作に使えるのと同じように、開発者は Stream の中間操作を自分で定義できます。JEP 491 は、仮想スレッドの大きな制約を取り除きます。以前は、モニターがキャリアスレッドにひもづいていたため、仮想スレッドが synchronized ブロック内でブロックすると、キャリアスレッドを「ピン留め」していました。今はモニターを仮想スレッド自体にひもづけます。

残る 3 つの JEP は、古い機能の整理に関わります。JEP 486 は、JDK 17 から非推奨で、サーバー側のコードの保護にはほぼ使われなくなっていた Security Manager を恒久的に無効化します。依存しているアプリケーションは、アップグレード時にアーキテクチャの変更が必要になる場合があります。JEP 498 では、sun.misc.Unsafe のメモリアクセスメソッドを初めて呼ぶ際に JVM が警告を出し、VarHandle や Foreign Function & Memory API への移行を促します。JEP 501 は、現在は Linux にだけ残る 32 ビット x86 ポートを将来の削除対象にします。Windows 版は JDK 21 で削除されています。次の長期サポート版である JDK 25 への移行に備えられる、簡潔なまとめです。

## [JavaOne 2025: Function and Memory Access in Pure Java](https://www.infoq.com/news/2025/04/foreign-function-minborg/)

InfoQ の記事は、Oracle の Per-Åke Minborg が JavaOne 2025 で行った、Foreign Function & Memory API（FFM、JEP 454）の講演を伝えています。FFM は JNI の後継として Project Panama の一環で開発され、JDK 22 で正式に導入されました。Minborg によると、JNI は Java と C を壊れやすい形で組み合わせる必要があり、保守とデプロイに手間がかかります。データの受け渡しは煩雑で、扱えるのはプリミティブ型と Java オブジェクトに限られます。能動的にメモリを解放できず、ByteBuffer でアドレス指定できるのは約 2 GB までです。JNA、JNR、JavaCPP なども改善を試みましたが、広く普及するには至りませんでした。

メモリについては、`MemorySegment` が 64 ビットアドレスを持つ連続したメモリ領域を表します。範囲外アクセス、解放後のアクセス、許可されていないスレッドからのアクセスを防ぎます。メモリ領域のライフサイクルは `Arena` が管理し、Global、Auto、Confined、Shared の 4 種類があります。データの構造を `ValueLayout` と `MemoryLayout` で記述し、オフセットを手計算せずに `VarHandle` を取得できます。性能を最大限に引き出すには、各 `VarHandle` を `final` として宣言することが重要です。関数については、`jextract` ツールがネイティブライブラリのヘッダーファイルから Java バインディングを自動生成します。たとえば、C の `qsort` 関数を Java から直接呼び出せます。FFM を使うと、C のコードを書いて保守する手間を省き、純粋な Java のコードでネイティブメモリへ安全かつ効率よくアクセスし、ネイティブ関数を呼び出せます。

## [Ultimate Guide to Project Reactor, Thread-Locals and Context Propagation](https://4comprehension.com/ultimate-guide-to-project-reactor-thread-locals-and-context-propagation/)

Grzegorz Piwowarek は、Project Reactor でコンテキスト伝播が難しい理由を説明します。`ThreadLocal<X>` は本質的には `Map<Thread, X>` のようなものです。リアクティブチェーンは `publishOn()` などの演算子で別のスレッドに移ることがあり、途中で ThreadLocal の値を参照できなくなります。基本の対策は Reactor の Context を使うことです。`contextWrite()` で値を書き込み、読み取るときは `map()` を `flatMap()` に切り替えて `Mono.deferContextual()` と組み合わせます。リアクティブチェーンに入る前に値を取得できるなら、通常の変数を使うほうがシンプルです。

難しいのは、MDC を使うログ記録など、ThreadLocal に依存するツールとの連携です。各ラムダ式の前で値を MDC に復元する必要があり、execute-around パターンを使うと、繰り返し部分を `withMDC` ユーティリティーメソッドにまとめられます。Context にアクセスできない `doOnNext()` の代わりに `doOnEach()` を使い、`onNext` シグナルかどうかを確認してから、`Signal` オブジェクトのコンテキストを取得する方法もあります。最後に、自動のコンテキスト伝播を紹介しています。`io.micrometer:context-propagation` を追加し、`Hooks.enableAutomaticContextPropagation()` を呼び、`ThreadLocalAccessor` を登録すると、Reactor が各ステップで値を復元します。便利ですが手動よりコストがかかる場合があり、JVM 全体の設定なので、プロセス内のすべての Reactor チェーンに影響します。使うかどうかは状況ごとに判断します。

## [JDK 24 G1/Parallel/Serial GC Changes](https://tschatzl.github.io/2025/04/01/jdk24-g1-serial-parallel-gc-changes.html)

Oracle の Thomas Schatzl は、JDK 24 の全停止型（stop-the-world）ガベージコレクターの変更をまとめています。Parallel GC では退避処理ループ内の不要な同期が一部取り除かれ（JDK-8269870）、Serial GC では整理とリファクタリングが進みました。最大の変更は G1 です。G1 は目標停止時間に収めるため、メモリのコピーや参照の更新などのコストを予測します。しかし初期値は昔の SPARC マシンで計測した非常に保守的な値で、適応するまでに約 30 回の GC が必要でした。JDK-8343189 では、最初の実測値でデフォルト値を上書きします。適応が大幅に速くなる一方、最初の数回は目標停止時間を超えることがあります。また、若い世代全体の remembered set を 1 単位として管理するようになり（JDK-8336086）、重複が減り、ネイティブメモリを節約できます。

著者は JDK 25 の予定にも触れています。古い世代のリージョンの remembered set の統合（JDK-8343782）はすでに取り込まれています。G1 のライトバリア（write barrier）は全面的に作り直され、最大 10％ のスループット向上、停止時間の短縮、生成コードの改善が見込まれます。その代わり、ヒープサイズの約 0.2％ にあたる静的なメモリ領域が追加で必要です。また、Microsoft と Google の協力で、ZGC のような Automatic Heap Sizing をこれらのコレクターにも導入することや、リソースの少ない環境でも Serial GC に代えて G1 をデフォルトにすることが議論されています。

## [Making Makefiles for fun and profit](https://dev.to/aws/making-makefiles-for-fun-and-profit-kl6)

AWS の Darko Mesaroš は、変更したファイルの再コンパイルを開発者が忘れずに済むよう Stuart Feldman が作った、48 年の歴史を持つビルド自動化ツール `make` を振り返ります。すべてを再コンパイルする `build.sh` スクリプトと違い、`make` は変更された部分だけをビルドし直します。著者は C プロジェクトの Makefile を分解して、変数（make ではマクロと呼びます）、デフォルトで動く `all` ターゲット、組み込みマクロ `$@` と `$^` を使うリンク規則、個々のファイルをコンパイルするパターン規則 `%.o: %.c`、後片づけを行う `clean` ターゲット、ターゲットと同名のファイルがある場合に衝突を防ぐ `.PHONY` を説明します。

後半では、`make` が C 以外でも幅広く使えることを示します。OS を判別し、`terraform destroy` の前に明確な警告を出す Terraform の自動化、Rust プロジェクト向けに Docker と Postgres、Redis でローカル開発環境を構築する例が登場します。TypeScript と Rust の AWS CDK プロジェクトを管理する例では、インストール、ビルド、一部または全体のデプロイ、DynamoDB Local でのローカルテストのコマンドをまとめます。また、AWS Amplify を併用して静的サイトを S3 にデプロイする例も紹介します。読みにくい構文を扱うため、著者は Amazon Q Developer CLI で Makefile を自動生成し、Amplify のアプリ ID の動的な取得まで任せます。古いツールにも出番があり、AI アシスタントで導入のハードルを下げられると、改めて気づかせる記事です。

## [Improving Pinterest Search Relevance Using Large Language Models](https://medium.com/pinterest-engineering/improving-pinterest-search-relevance-using-large-language-models-4cd938d4e892)

Pinterest のエンジニアリングチームは、大規模言語モデル（LLM）を使い、過去のエンゲージメントだけに頼らず、Pin が検索クエリの意図をどれだけ満たすかという検索結果の関連性を改善した方法を紹介します。「教師」モデルは、検索クエリと Pin の説明テキストを入力とするクロスエンコーダーです。手作業でラベル付けしたデータで、多クラス分類としてファインチューニングしました。Pin のテキストは、タイトルと説明、BLIP モデルが生成した画像キャプション、エンゲージメントの最も高いクエリ、利用者が Pin を保存したボードの名前、リンク先ページのタイトルで補強します。実験では、qLoRA でファインチューニングした Llama-3-8B の正解率が、多言語 BERT を 12.5％、ベースモデルを 19.7％ 上回りました。

LLM を直接提供するには応答が遅くコストも高いため、Pinterest は知識蒸留を使います。教師モデルで数十億行のデータセットに毎日ラベルを付け、SearchSAGE、PinSAGE、画像の埋め込みや、BM25 のようなテキスト一致の特徴量に基づき、軽量な「生徒」モデルを学習させます。多言語の教師モデルのおかげで、ラベル付きデータのない言語や国にもよく汎化します。A/B テストでは、nDCG@20 で測った関連性が 2.18％ 向上し、検索完了率も 1.5％ を超える伸びを示しました。今後は、LLM の直接提供、視覚言語モデルの利用、アクティブラーニングに取り組む予定です。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

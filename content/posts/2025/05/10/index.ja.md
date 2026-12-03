---
title: "Newsletter #23"
date: 2025-05-10
tags: [ "AI-Assisted", "Java", "Software Engineering", "AI", "Career Development", "Performance", "Database" ]
categories: [ "Newsletter" ]
---

*Newsletter #23 をお楽しみください。*

## [LLMs: An Operator's View](https://theengineeringmanager.substack.com/p/llms-an-operators-view)

James Stanier は、エンジニアリング組織を運営する立場から LLM を考察します。著者によると、開発者の生産性の「底上げ」が進んでいます。懐疑的な人でも、Copilot や Cursor などのツールがプロトタイプ作成を速め、コードを提案し、テストも自動生成できることは認めています。そのため、マネージャーはチーム向けの有料プランに積極的に投資し、計画的に導入するとよいとしています。利用状況を調べ、先行して使う人を選んで経験をチームに広め、効果を継続的に追います。生産性が上がると少ない人数でより多くの仕事ができるので、採用を増やす前に、ツールと研修で既存のチームの力を引き出します。シニアエンジニアを 1 人採用するより、はるかに費用が少なく済みます。

一方、コードを生成する速さは品質を保証しません。Stanier は、複数人の承認を求めたり、セキュリティの知識をチームで定期的に確認したりして、レビューを厳格にするよう勧めます。採用面接にも影響があります。オンライン面接で応募者が LLM を使うと評価が難しくなるため、企業は方針を明確にし、応募者へ事前に伝える必要があります。利用を認めて批判的思考の評価に重点を置くか、全面的に禁止するかです。LLM の導入は、今や欠かせない基盤投資であり、コードと採用の質を保つ仕組みも必要です。

## [The Reality of Tech Interviews in 2025](https://newsletter.pragmaticengineer.com/p/the-reality-of-tech-interviews)

Gergely Orosz は、Meta の元スタッフエンジニア Evan King と、Amazon および Meta の元エンジニアリングマネージャー Stefan Mai とともに、回復しつつも厳しさを増す求人市場を描いています。Big Tech の求人は前年より約 40％ 増え、テック業界全体の求人数は、2023 年の底だった 16 万 3,000 件から約 23 万件に戻りました。それでも、2020〜2022 年のピークを大きく下回っています。回復には偏りがあり、AI インフラや ML 運用の職種は報酬が非常に高い一方、新卒のエンジニアは苦戦しています。100 社に連絡して面接は 4 件だけで、半年後も内定がない例もあります。中堅の採用も長期化しており、内定までに 11 回の面接を受けた応募者もいました。

データ構造、アルゴリズム、システム設計の面接問題も明らかに難しくなっています。採用側は、エラー処理や入力の検証も含む完全な解答を期待しています。注目すべき傾向の一つは、長い求職活動の末にスタッフレベルの応募者がシニアの職を受け入れる「downleveling」です。もう一つは、配属先を決めるチームマッチングが追加の選考になり、採用を何カ月も遅らせる場合があることです。著者らは、どの職位でも技術面接と行動面接の両方に十分備え、特に専門性の高い分野では入念に準備するよう勧めています。また、配属先の決定で足止めされないよう、他社からの内定を活用します。

## [Senior Developer Skills in the AI Age: Leveraging Experience for Better Results](https://manuel.kiessling.net/2025/03/31/how-seasoned-developers-can-achieve-great-results-with-ai-coding-agents/)

Manuel Kießling は、Cursor などの AI コーディングエージェントによって、熟練エンジニアの経験はさらに活きると考えています。AI モデルには幅広いプログラミング知識がありますが、個々のプロジェクトのアーキテクチャはほとんど理解していません。そのため、結果は人がどう導くかにかかっています。著者は Joboo のチームでの経験から、3 つの対策を挙げます。1 つ目は、データの関係、システムのアーキテクチャ、作業範囲を明確にした要件で、AI が脇道にそれないようにすることです。2 つ目は、ツールで制約を設けることです。リンター、静的解析、テストスイートが継続的に結果を返すので、チェックに失敗した場合、AI が自分で修正できます。3 つ目は、ファイルで行う「キーフレーミング」です。正しい名前空間と命名規則に沿った空のひな型ファイルを開発者が先に作り、AI が勝手にファイルを作ることを防ぎ、既存の構成に沿ってコードを書かせます。

これらの対策を使い、著者のチームは複数のアプリケーションとリポジトリにまたがる契約管理機能を、数時間かけずに数分で完成させました。著者は Python の経験が浅いにもかかわらず、十分な要件文書と適切な制約を用意することで、監視アプリケーションも AI に数時間で一から作らせました。この経験が示すのは、計画がかつてないほど重要になったことです。AI にはほぼ何でも実装できますが、必要なものを実装させる責任は、経験豊富なエンジニアにあります。

## [JEP 483: Ahead-of-Time Class Loading & Linking](https://www.morling.dev/blog/jep-483-aot-class-loading-linking/)

Gunnar Morling は、Java アプリケーションのコードを変更せずに起動時間を短縮する、Project Leyden の JEP 483 を試しています。この機能は Java 24 で登場しました。既存の Application Class Data Sharing（AppCDS）を土台に、クラスのロードとリンクを実行時からビルド時へ移します。AOT キャッシュを作成するには 2 段階のトレーニング実行が必要です。ロードされたクラスの一覧を構成ファイルに記録し、そのファイルからキャッシュを生成します。トレーニング時と実際の実行時でクラスパスを同じにする必要があります。

Apache Kafka 4.0 では、キャッシュファイルが約 66 MB になり、起動時間は 690 ms から 285 ms へ 59％ 短縮されました。その大部分は、クラスの読み取りと解析を省けたことによるものです。Apache Flink では、最初のメッセージまでの時間が 1.875 秒から 0.913 秒に減り、51％ 短縮されました。制約もあり、カスタムクラスローダーにはまだ対応せず、JVM の起動パラメーターを変更する必要があります。コンテナイメージのビルドにトレーニング実行を組み込むのも複雑になる場合があります。GraalVM のネイティブコンパイルでは数ミリ秒で起動でき、メモリ使用量も少なくなりますが、アプリケーションの変更が必要で、クラスの動的ロードを認めない「閉世界」の仮定があります。Project Leyden はその中間を目指しており、起動の速さが必要なクラウドネイティブサービスに役立ちます。

## [Specifications in Jakarta Data](https://in.relation.to/2025/03/28/repository-specifications/)

Hibernate の Gavin King は、Spring Data でよく使われる「specifications」パターンを Jakarta Data 向けに実装する方法を紹介します。Specification を使うと、JPA Criteria API で、冗長なコードをたくさん書かずにクエリへ柔軟に条件を追加できます。Jakarta Data にはまだ標準機能として備わっていませんが、共通の親インターフェース `JpaRepository<T>` に 2 つのメソッドがあれば実現できます。`session()` は Hibernate の `StatelessSession` を返し、`entityClass()` はエンティティクラスを返します。その上で `find()` と `count()` は、`BiFunction<CriteriaBuilder, Root<T>, Predicate>` として specification を受け取り、対応する Criteria クエリを組み立てます。

JPA の静的メタモデルを使うため型安全で、属性名や型の間違いはコンパイル時に検出できます。著者は、複数の specification を組み合わせるユーティリティメソッド `compose()` も示し、Jakarta Data 1.1 では「ずっと面白い」仕組みを準備中だと明かしています。以下の例では、まずタイトルで書籍を数え、次にタイトルと著者名の両方で書籍を検索します。

```java
library.count((builder, book) ->
    builder.like(book.get(Book_.title), "%" + title + "%"));
```

```java
library.find((builder, book) ->
    builder.and(
        builder.like(book.get(Book_.title), "%" + title + "%"),
        builder.lower(book.join(Book_.authors).get(Author_.name))
            .equalTo(authorName.toLowerCase())
    ));
```

## [There is no Vibe Engineering](https://serce.me/posts/2025-03-31-there-is-no-vibe-engineering)

Sergey Tselovalnikov（SerCe）は、Andrej Karpathy が、直接コードを扱う代わりに主に AI へのプロンプトで開発する手法を指して使った「vibe coding」と、ソフトウェアエンジニアリングの実務を区別します。主張の中心は、「ソフトウェアエンジニアリングは時間の経過とともに積み重なるプログラミングである」という考えです。vibe coding が扱うのは一時点の課題ですが、実際のシステムは現実の条件に耐え、需要に応じて拡張し、セキュリティ上の脅威に対抗し、ユーザーデータを移行し、新しい要件に適応しなければなりません。AI はプロトタイプをすばやく作りますが、これらの要件はプロンプトで伝えにくく、最終結果を眺めるだけでは確認しにくいものです。従来のエンジニアリングでは、修正コストが低いうちに問題を前倒しで扱いますが、vibe coding ではコストが高くなる後工程へ問題を送ってしまいます。

著者は、「vibe engineering」が成り立つ将来像を描きます。AI が生成したコンポーネントを厳密にカプセル化してシステムを構成し、その周囲を厳格なテスト、プロファイリング、トレーシング、カナリアデプロイ、プロトコルの互換性チェックで固めます。エンジニアはアーキテクトとプラットフォームエンジニアを兼ねるような役割に近づき、コードを書く時間を減らして設計に時間をかけます。それでも、新しいツールを使う従来のソフトウェアエンジニアリングです。著者が真の転換点と見るのは、AI がすべて書いたサービスのオンコールを、エンジニアが自信を持って引き受けられるときです。今はそこまで踏み切れる人はほとんどいません。

## [Refining Var-Handles in Valhalla](https://cr.openjdk.org/~jrose/values/atomic-value-access-api.html)

OpenJDK の John Rose による技術文書は、Project Valhalla の値型に対応するために、var-handle をどう変えるべきかを論じています。var-handle は、getfield や putfield に相当する処理や CAS などのアトミック操作で、Java のヒープ上の変数にアクセスする仕組みです。中心となる課題は、一つの変数が複数のレイアウトで格納され得るとき、インタープリター、JIT コンパイラー、JNI が一貫した方法でメモリにアクセスできるようにすることです。列挙型 `LayoutKind` には 6 種類あります。`REFERENCE` は null を許容する従来の管理対象ポインター、`ATOMIC_FLAT` は 64 ビットに収まる値、`NON_ATOMIC_FLAT` は複数のフィールドからなる 64 ビットを超える値に使います。それぞれに null フラグを設けた `NULLABLE_ATOMIC_FLAT` と `NULLABLE_NON_ATOMIC_FLAT`、読み取り専用のコピーを扱う `BUFFERED` もあります。

Rose は、現行の `getValue` メソッドでは要件を満たせないとして、廃止し、3 つのメタデータ照会と 1 つの新しい操作に置き換える案を出しています。`isFlat()` は普通の参照かフラット化された値かを区別し、`isConsistent()` は厳密にアトミックにアクセスできる値かを示します。`isPortableAtomic()` は CAS などの高度なアトミック操作に対応しているかを示し、`copyConsistentValue()` はレイアウトに応じたプロトコルに従い、ヒープ上の 1 ワードをアトミックにコピーします。設計は 2 層に分けます。新しい組み込み処理（intrinsic）が低レベルのアトミックコピーを担当し、既存の Unsafe メソッドは各スレッド専用のバッファ、具体的には要素 1 個の配列上で、値をフィールドに分解したり組み立てたりします。この分離により、var-handle のロジックが GC やメモリレイアウトの複雑な詳細を抱えずに済みます。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

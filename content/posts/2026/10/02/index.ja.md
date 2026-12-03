---
title: "Newsletter #134"
date: 2026-10-02
tags: ["AI-Assisted", "PostgreSQL", "Database", "Performance", "Security", "Linux", "AI Agents"]
categories: ["Newsletter"]
---

*Newsletter #134 をお楽しみください。*

## [The startup's Postgres survival guide](https://hatchet.run/blog/postgres-survival-guide)

Hatchet の CEO、Alexander Belanger は、Postgres を本番で約 2 年運用した経験を、障害対応中に公式マニュアルより引きやすい実用的なガイドにまとめています。スキーマでは、主キーに IDENTITY 列か UUID を使い、時刻には常に `timestamptz` を使い、正規化でクエリが遅くなるなら `jsonb` を検討します。読み取りクエリでは主キーを介して結合し、`ON` の列にも `WHERE` と同様にインデックスを用意します。複合インデックスでは `ORDER BY` の列を末尾に置き、並び順も合わせます。書き込みクエリではトランザクションを短くし、その途中で外部サービスを呼びません。大きなテーブルには常に `CREATE INDEX CONCURRENTLY` を使い、マイグレーションは追加を基本とし、CHECK 制約を追加するときは `NOT VALID` を使います。接続のコストは高いのでプールを利用し、PgBouncer または `pgxpool` を優先します。クエリプランナーは `pg_stats` の統計に依存する「漏れのある抽象化」です。`EXPLAIN (ANALYZE, BUFFERS)` で調べて explain.dalibo.com で可視化し、細かな最適化はやりすぎないようにします。

応用編では、書き込みのバッチ化（たとえば `pgx` の `SendBatch`）でスループットが約 10 倍になったことや、`pg_stat_activity` で autovacuum を監視し、トランザクション ID のラップアラウンドに注意することを扱います。テーブルの肥大化には `pg_repack` を使い、`VACUUM FULL` は避けます。インデックスの肥大化には `REINDEX INDEX CONCURRENTLY` を使います。Hatchet は `FOR UPDATE SKIP LOCKED` でジョブキューを実装し、インスタンス間のリースを管理します。パーティション分割によって各部分に独立して autovacuum を実行でき、古いデータもほぼ即時に削除できるので、時系列データに向いています。巨大なテーブルの移行では、トリガーで新しい書き込みをコピーし、トランザクション外でバッチごとにバックフィルし、一意性制約で重複を防ぎます。

## [What is Orasort? understanding Oracle’s Sorting Aglorithm In Simple Terms](https://deepsystemstuff.com/how-oracles-secret-column-sorting-technique-became-public-after-its-patent-expired-making-sorting-5x-faster/)

Nadeem Shaikh は、Oracle が Mark Callaghan 名義で特許を取得したソート技術 Orasort を紹介します。記事によると、特許は 20 年を経て 2024 年に失効したため、技術は今ではパブリックドメインにあり、データベースのソートを最大 5 倍高速化できるといいます。従来の文字列比較では 1 文字ずつ調べるため、同じドメインのメールアドレスのように共通の接頭辞を持つ長い値では、多くの比較が必要です。Orasort は各値から 8 バイトを取り出し、CPU レジスターに収まる 64 ビット整数に変換して一度に比較します。その 8 バイトで順序が決まれば終了し、一致した場合にだけ次の 8 バイトを調べます。

ソート工程にはほかの工夫もあります。データベースは行全体を読み込まず、キーとレコード ID だけを RAM のバッファーに置きます。数百万行など、RAM に収まらないデータは複数の部分に分けてディスクに保存し、順に読み込んで処理します。ソート済みの結果は、その後のソートを進めながら非同期でディスクに書き出し、最後にディスク上の各部分をマージします。著者は、MySQL や PostgreSQL などのオープンソースデータベースがこの発想を取り入れたか検証中で、クラウド事業者も CPU サイクルを減らして運用費を抑えられると述べています。ただし、5 倍という数値、特許、採用状況について出典が示されていないため、正確な参照資料としてよりも、発想を直感的に理解するための説明として読むのがよいでしょう。

## [Fornax's Guide To Ridiculously Fast Ethernet](https://docs.pixeldrain.com/posts/2024-03-07_network_optimizations/)

ファイル共有サービス pixeldrain を運営する Fornax は、100 GbE のサーバーを借り、すぐに動くと思っていましたが、約 20 Gbit/s に達した時点でクラッシュしました。NIC のマニュアルとカーネルコードを読み、プロファイリングを行い、カーネルにパッチを当てるなどして、1 年以上かけて 100 Gbit/s を達成し、すべての設定をまとめました。sysctl では BBR と qdisc の `fq` を組み合わせます。BBR はパケット損失時にスループットを急には落とさないためです。Cloudflare のパッチが Linux 6.5 で入った `tcp_shrink_window` を有効にすると、TCP バッファーのメモリ使用量が約 80％ 減りました。それまではピーク時に RAM が 1 TB あるサーバーでもメモリが枯渇していました。接続ごとのバッファー上限は帯域幅遅延積に合わせて 1 GiB まで引き上げ、`tcp_mem` はデフォルトの約 5％ に対して、RAM の 40～60％ に設定しました。

ハードウェアでは ConnectX-5／6 カードが最もよく動き、カーネルに同梱のドライバーで十分です。ethtool ではチャネル数をコア数に合わせ、リングバッファーを最大にし、割り込み集約の自動調整を無効にして、100 µs の固定値を使います。BIOS では NUMA を NPS1 に設定し、128 コア以上のマシンでは SMT を無効にします。最も効果が大きかったのは IOMMU を無効にすることで、負荷がかかっても NIC が安定するようになりました。著者は、リクエストごとにカーネルとの境界を何度も行き来する nginx や Caddy などのリバースプロキシを外し、Go の HTTP サーバーに直接つなぎ、`SO_REUSEPORT` で停止時間なしに再起動できるようにしました。HTTP/2 を優先し、HTTP/3 はスループットがその半分にも達しないため外しました。最後に、最小構成の Debian と最新カーネルへ移行しました。6.8 と 6.19 で TCP 性能が大きく改善されたためです。

## [Parity before cutover](https://alexocallaghan.com/parity-before-cutover)

Alex O'Callaghan は、他の多くのチームが依存するサービスに、オンプレミスサーバーで稼働する Python 2 の本番版と、クラウドへの移行後に置き換えるため別ブランチで待機する Python 3 の刷新版が併存していた経験を語ります。書き直しや長期ブランチの維持を経て最後に一度で切り替えるビッグバン方式は、リスクを集中させ、フィードバックを遅らせます。不具合の緊急修正は旧版で行った後に新版にも移す必要があり、忘れれば修正が反映されず、作業も二重になります。新旧の挙動の違いが表面化するのは切り替え後で、その時点では原因をたどりにくくなります。

著者が提案するのは、クラウド上の新版へ直行する代わりに「一歩下がって前に進む」こと、つまり刷新版をまず旧インフラで動かすことです。旧サーバーの OS が Python 3.6 までしか対応していなかったため、チームは回避策を使うのではなく、サービスの Python を 3.7 から 3.6 に下げました。そのうえで、実行時に環境ごとの設定を選び、単一のコードベースを旧サーバーにも Kubernetes にもデプロイできるようにしました。以降はリリースのたびに両環境へ配布し、小刻みな変更で違いがすぐにわかり、旧インフラも切り戻し先として残りました。コードが一致すると、クラウドへの切り替えはインフラのみの変更です。一度に変える変数は 1 つです。教訓として、変更が何か月も開いたまま、あるいは他チームを待っているなら、一度に抱えている作業が多すぎるのかもしれません。後退に見えても、すぐにリリースできる中間状態を探しましょう。

## [The new Go JSON API: twice as fast, or 1.5x slower?](https://lemire.me/blog/2026/08/29/the-new-go-json-api-twice-as-fast-or-1-5x-slower/)

Go 1.27 から、`encoding/json/v2` パッケージを標準ライブラリでデフォルトで使えます。`Marshal` と `Unmarshal` は旧 API とほとんど同じように見えますが、Unicode の検証や大文字・小文字の区別など、挙動が異なるのでそのまま置き換えることはできません。旧 API も新しいエンジン上に書き直されたため、Daniel Lemire は 3 構成を比較します。元の `encoding/json`（`GOEXPERIMENT=nojsonv2` を付けてビルド）、Go 1.27 の新しいバックエンドで動く旧 API、`json/v2` の直接利用です。simdjson の `twitter.json`、`canada.json`、`citm_catalog.json` を `any` 型にパースし、Apple M4 Max と Intel Xeon Emerald Rapids のそれぞれで 1 コアを使って測りました。

コードに手を加えず Go 1.27 に上げるだけで、旧 API のマーシャリングは最大で約 2 倍速くなり、たとえば `twitter.json` は 198 MB/s から 374 MB/s に上がりました。アンマーシャリングも 2 ファイルでは速くなりましたが、`canada.json` では 128 MB/s から 106 MB/s に落ちました。元の実装と比べて `json/v2` のアンマーシャリングは 1.5～2.3 倍、マーシャリングは 1.2～3 倍速くなりました。一方、固定スキーマの小さな構造体 1 万個を往復変換するテストでは、`json/v2` のアンマーシャリングは速くても、マーシャリングには元の約 1.5 倍の時間がかかりました。これは、マーシャリング性能は同等だとする Go 1.27 のリリースノートと食い違います。結論として、直接利用した新版ではアンマーシャリングがすべてのケースで速くなり、マーシャリングはデータ型次第です。特に構造体をマーシャリングするなら、`json/v2` へ移る前に自分の実際の負荷でベンチマークを取りましょう。

## [A deep dive into DeepSec](https://flaviocopes.com/deepsec/)

Flavio Copes は、Vercel のオープンソース（Apache 2.0）の AI セキュリティスキャナー DeepSec を調べています。プルリクエストの変更だけをレビューするツールと異なり、一度もレビューされていない古いコードも含め、リポジトリ全体を調べます。はじめに、ファイルパスと正規表現を組み合わせたマッチャーで、ローカルで高速かつ無料のパターンスキャンを行います。次に、Codex か Claude Code がフラグの付いたファイルを読み、データの流れをたどり、既存の防御策を探し、重大度、確信度、修正方法を添えて指摘を記録します。別のエージェントが指摘を一つずつ再検証し、より低コストのトリアージで P0～P2 の優先度を付けます。再開できるよう、すべての状態を `.deepsec/` に保存します。

ChatGPT のプランを通じて Codex で flaviocopes.com のコードをスキャンすると、DeepSec は 729 ファイルを調べ、504 件の指摘を返しました。うち 1 件が重大度 Critical、16 件が High でした。ただし、462 件はサイトのブラウザー上で動作するツールに集中していました。著者は Codex に指摘を根本原因でまとめさせ、スクリプトやサンプルと本番で実際に問題になる箇所を区別して、決済、講座の復元、公開フォームのフローに絞りました。DeepSec はリポジトリの安全性を証明できず、誤検知もあり、コードをモデル提供元に送ります。教訓として、指摘の総数だけでは誤解を招きやすいので、信頼できない入力が認証、機密データ、金銭、インフラに触れるところから調べ始めましょう。

## [imthenachoman/How-To-Secure-A-Linux-Server: An evolving how-to guide for securing a Linux server.](https://github.com/imthenachoman/How-To-Secure-A-Linux-Server)

オープンソースのこのガイド（CC BY-SA 4.0、GitHub のスター 3 万 1,000 件超）は、Linux サーバーを保護する手順をまとめたものです。著者が Debian マシンを自分で構築した際のメモから始まりました。関連知識は無数の記事に散らばり、多くの人は毎日 Linux をインストールするわけではないので、基本手順を忘れやすいといいます。サーバーがインターネットに公開された時点から標的になり、気づかないうちにデータをコピーされたり、DDoS 攻撃のノードにされたりする可能性があります。著者は、CIS の推奨が優先されるよう、このガイドを先に、CIS Benchmarks を後に読むよう勧めます。

SSH の節では公開鍵と秘密鍵を使うこと、`AllowGroups` でログインを制限すること、`sshd_config` を厳格にすること、短い Diffie-Hellman 鍵を除くこと、2 要素認証を有効にすることを説明します。基本編では `sudo` と `su` の利用者を制限し、FireJail でアプリを隔離し、`/proc` を保護し、強いパスワードを求め、セキュリティパッチを自動適用します。ネットワーク編では UFW をファイアウォールに使い（Docker が UFW を迂回する挙動への対策も含みます）、PSAD で iptables のログから攻撃を検出し、Fail2Ban と CrowdSec で異常なアクセスを遮断します。点検用には AIDE、ClamAV、Rkhunter、logwatch、Lynis、OSSEC を紹介します。最後の「危険区域」では、カーネルの sysctl の強化、GRUB のパスワード設定、root ログインの無効化など、よく検討すべき変更を扱います。これらの手順を自動化するコミュニティ製の Ansible プレイブックもあります。

## [Postgres 19: How Our Advice Has Changed Since We Wrote It](https://www.crunchydata.com/blog/postgres-19-how-our-advice-has-changed-since-we-wrote-it)

Crunchy Data の Christopher Winslett は、主に Postgres 10 や 11 向けに書いたデータ投入、ストレージ、インデックス、パーティション分割の記事を振り返り、どの助言が Postgres 19 でも有効かをベータ版に基づいて検討します。18 からの非同期 I/O でシーケンシャルスキャン、ビットマップヒープスキャン、バキュームが速くなりました。19 では I/O ワーカー数の自動調整、`EXPLAIN (ANALYZE, IO)`、並列 autovacuum が加わり、JIT はデフォルトで無効です。`COPY` も強化され、SIMD による CSV パース、`ON_ERROR set_null`、複数のヘッダー行の読み飛ばし、JSON の直接出力、パーティションテーブルでの `COPY TO` に対応します。TOAST のデフォルト圧縮は LZ4 になりますが、既存データは元の圧縮方式を保持します。また、`VACUUM FULL` と `CLUSTER` に代わる組み込み機能として、`REPACK`（`CONCURRENTLY` に対応）を使えます。

インデックスでは、BRIN に、完全には整列していないデータ向けの演算子クラス `minmax_multi` と、UUID の等価検索に使う bloom が加わりました。18 からの B-tree のスキップスキャンでは、先頭列の異なる値が少なければ、後続列で絞り込むクエリにも複合インデックスが使え、冗長な単一列インデックスを減らせます。パーティション分割では `MERGE PARTITIONS` と `SPLIT PARTITION` が加わりましたが、両方とも `ACCESS EXCLUSIVE` ロックを取るため、メンテナンス時間に限って実行します。結論として、一括投入には `COPY`、JSON の保存には `jsonb` を使い、パーティション分割はまずデータのライフサイクル管理のために使うという根本の助言は覆っていません。Postgres 19 は主にその実践を容易にします。考え方はそのまま保ってコマンドと設定を更新し、アップグレード後に `EXPLAIN (ANALYZE, BUFFERS, IO)` で確かめましょう。

## [How we saved 100 terabytes of memory by optimizing 1.1.1.1’s DNS cache](https://blog.cloudflare.com/dns-cache-memory-optimization-1111/)

1.1.1.1 など Cloudflare の DNS サービスを支える Rust 製基盤 Big Pineapple は、2,500 億件を超えるエントリーをキャッシュします。この規模では、1 件につき 1 バイトの無駄でも、全体で 250 GB を超えます。保存後のエントリーは変更されませんが、フィールドには容量情報を持ち、余裕を見て割り当てる `Vec` と `String` が使われていました。さらに、各レコードのサイズは最大の DNS レコード型に合わせていたため、A や AAAA には多くの余分な領域がありました。チームは実際のトラフィックを模したベンチマークを用意し、カスタムアロケーターで各エントリーのメモリ使用量を追い、遅くなっていないかを見るためスループットとレイテンシも測りました。

チームは 5 つの変更を加えました。`Vec`／`String` を `Box<[T]>`／`Box<str>` に置き換え、3 つのレコードリストを 1 つにして各部分を `u16` のオフセットで示し、クエリ名と一致する場合はオーナー名を省き、TXT や NAPTR などの大きな列挙型のバリアントを `Box` の先に置き、最後にすべてのレコードをパックされたワイヤーフォーマットのバイト列として 1 回の割り当てに収めました。この方式なら、A、AAAA、TXT などのレコードをパースせず、そのままレスポンスにコピーできます。ベンチマークでは、エントリーあたりのメモリが 953 バイトから 420 バイトへと 56％ 減り、挿入スループットが 43％ 上がり、検索レイテンシが 19％ 下がりました。本番では常駐メモリの p99 が 9.3 GB から 5.3 GB に下がり、合計でサーバー約 130 台分に相当する約 100 TB を節約しました。Cloudflare は空いたメモリでキャッシュを増やし、ヒット率を上げ、上流へのクエリを減らす計画です。

## [Agentic Code Quality](https://addyo.substack.com/p/agentic-code-quality)

Addy Osmani は、従来のコードレビューがエージェントの生成量に追いつかないため、品質管理はエージェントを取り巻くハーネス、実行環境、システムに組み込む必要があると考えています。中心となる主張は、ソフトウェアの品質は今やエージェントの周りに設ける制約で決まるということです。その制約には、ユニットテスト、プロパティテスト、受け入れテスト、意図的に入れた不具合を検出できるか確かめるミューテーションテスト、循環的複雑度などの指標があります。コードの確認をどこまで省けるかはリスクによります。試作や使い捨てのコードなら省けますが、重要なコードには人の確認か、非常に厳格な制約が必要です。目的は、エージェントが信頼できるフィードバックを得られ、失敗時にも影響を抑えられる環境を作ることです。

制約は、着手前、作業中のフィードバック、本番へ入る境界の 3 か所に適用します。各検査層は、型安全性、性能、セキュリティスキャンなど、別の責務を担います。コンパイラー、テストの失敗、セキュリティポリシー、CI は、最後の一度のレビューに問題を集めず、早い段階で作業に歯止めをかけます。変更量が検証能力を超えたら、検証システムを拡充するか、コード生成の速度を落とすか、品質基準を下げるかを選べます。著者は最後の選択を最も望ましくないと考えています。人間の注意力は限られているので、意図、センス、アーキテクチャに関わる微妙な判断に振り向け、自動化されたガードレールで対処できなかったときに人が介入します。

### Bonus

**動画：**
[How the JVM Really Works](https://www.youtube.com/watch?v=bF28LFPjFsI)
> ByteByteGo の動画は、Java のコードがバイトコードにコンパイルされてから実行されるまで、Java Virtual Machine の内部がどう動くかを説明します。

**画像：**
![MCP vs RAG vs AI Agents](https://substackcdn.com/image/fetch/$s_!tsAw!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb0fa724e-feb3-4ec6-9c53-50437d9cf884_2484x3002.png)
![9 Distributed Systems Patterns You Should Know](https://substackcdn.com/image/fetch/$s_!aJjm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F79e409f6-979a-4756-9366-de84824ab9d8_2484x3002.png)

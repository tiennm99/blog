---
title: "Newsletter #166"
date: 2026-12-27
tags: ["AI-Assisted", "AI Agents", "Performance", "Rust", "Java", "Database", "Infrastructure"]
categories: ["Newsletter"]
---

*Newsletter #166 をお楽しみください。*

## [Streamlining Code Deployment: The Power of Merging Queues](https://allen.hutchison.org/2026/09/17/the-test-suite-is-the-new-code-review/)

Vycari が AI エージェントにプルリクエストの作成を任せ、Greptile で数分以内にレビューする体制に移行すると、リリースのボトルネックは人間のコードレビューから CI のテストスイートへと移りました。Pepper のモノレポでは 1 回の CI に 13 分かかり、複数のエージェントが連続して変更を送るため 2 人チームでもマージキューの導入が必要になり、手作業の変更が最大 40 分待たされることもありました。マージ後 15 分周期で本番へ自動デプロイされるため夜間の統合テストでは不具合を間に合わせて防げず、リポジトリが肥大化するほど AI エージェントが毎タスクでアーキテクチャ境界を学び直す負担も増えました。

エンジニアのコード出荷量が 8 倍になり CI ジョブが 6 か月で 25 倍に増えた Anthropic のようにテスト影響分析システムを構築する代わりに、著者は明確なコンポーネントを独立したリポジトリへ切り出し、内部 Docker ネットワーク上の明確なインターフェース契約で連携させる道を選びました。最初に切り出した `groups` ではプルリクエストごとの CI 時間が 13 分から約 2 分へ短縮され、完全なイメージビルドは main へのマージ後のみ実行されます。複数リポジトリにまたがる変更にはメタリポジトリと Fable 5.1 で動く UTL 調整エージェントを用意し、計画と Opus、Sonnet、Luna、Flash などのサブエージェントへの委任に専念させることで、調整コストと引き換えに開発速度と AI・新メンバー双方にとって明快な境界を得ています。

## [Design your programming languages right!](https://blog.veritates.love/design-it-right)

著者の `@MonoidMusician` は、新しいプログラミング言語や設定システムの設計者向けに実践的な原則をまとめ、最初から正しく設計すべき既知の課題と、まだ答えが定まっていない繊細な課題に分類しています。前者のグループでは、Dhall や Nix/Lix のようにインデント付き複数行文字列を最初からサポートすべきであり、後回しにすると後方互換性を壊さずに修正するのが極めて難しくなります。設定ファイル内のパスは Docker Compose や Rust の Cargo のような紛らわしい挙動を避け、常に記述元ファイルまたは明確なプロジェクトルートからの相対パスにすべきです。さらに、IDE や検索ツールが認識しやすいよう拡張子を 1〜2 個に固定し、末尾カンマを許容し、数値リテラル・区切り付きエスケープ・記号付きキーワードといった拡張しやすい構文を設計することを勧めています。

より複雑な後者のグループでは、ローカル開発フローと本番リリースの違いを尊重する重要性を強調しています。バージョニングについてはバージョンをまたぐ移行スクリプトのテストの難しさを挙げ、型付き API を検査してバージョン上げ幅を提案するツールを高く評価しつつ、バージョン番号のそばに必ずリリース日を表示するよう提案しています。最後に、ファイル監視やセマンティックなコード検索は外部から後付けするのではなく、最初からビルドシステムと一体で設計すべきだと述べています。

## [NandhaKishorM/laya: Non-autoregressive System 1 decision engine. Typed choice, score and yes/no decisions over any text in a single forward pass, in 100+ languages, with a router that picks the right checkpoint per request.](https://github.com/NandhaKishorM/laya)

Laya は `vegaml.ai`（Embedding Space）による Apache 2.0 ライセンスのオープンソース意思決定エンジンで、AI エージェントやワークフローがテキスト生成を行わず 1 回の順伝播だけで型付きの選択・スコア評価・はい／いいえの判断を行えるようにします。Python 3.10 以上でローカル動作する 2 系統を備え、デフォルトの `laya.Agent()` は軽量な英語 ModernBERT エンコーダー（約 1.5 億〜4.21 億パラメータ、T4 上で 1 判断 33 ミリ秒、多言語版は 100 以上の言語と最大 8,192 トークンに対応）を読み込み、`laya.Agent(vegaml=True)` は 0.8B〜27B の凍結リーダーモデル上に物理ベースのエンジンを載せ、最大 73,728 トークンの文脈に加えてテキスト・画像・音声・動画を処理します。

Laya の特長はキャリブレーション済みの確率と「判断しないべき時」を知る仕組みにあります。各応答は適合予測集合、棄権フラグ `abstain`、分布外フラグ `unbound`、そして開発者が信頼度しきい値を推測せずに済むルーティングラベル `route`（`auto` または `review`）を返します。`Router` は短い英語テキストを高速エンコーダーへ、マルチモーダル・多言語・長文ドキュメントを `vegaml` へ自動で振り分けます。ユーザーはベース重みを変えずに `agent.fit()` で線形分類ヘッドを素早く学習でき、`banking77`（4,928 件のストリーム学習後の 924 件ホールドアウト）では正解率 87.5%、ECE 0.028 を達成し、92.5% を適合率 91.5% で自動ルーティングしました。

## [Whistle: Speech to Text in 16.9 MB](https://cactuscompute.com/blog/whistle)

Cactus Compute が公開した Whistle は、わずか 16.9 MB のオープンソース音声認識モデルで、外部依存なしに CPU 上で動作し、テキストモデル Needle と同じ C++ エンジンおよび `.cact` 形式を共有します。Whistle は任意の長さの 16 kHz モノラル音声（30 秒までは 1 パス、それ以上はウィンドウ処理）を英語・ドイツ語・フランス語・スペイン語・イタリア語・オランダ語・ポーランド語の 7 言語で文字起こしでき、言語自動検出、単語ごとのタイムスタンプと確率の出力、さらにテキストをデコードせずに 80 ミリ秒フレーム単位の音声埋め込みを抽出する機能も備えます。

アーキテクチャ面では、フロントエンドが音声を 80 次元の log-mel ビンに変換し、畳み込みステムで 30 秒あたり 375 フレームへ圧縮します。エンコーダーは Monarch Hadamard MLP を用いた 8 個の双方向 Simple Attention ブロックで構成され、8 層のデコーダーは Needle の Laddered Simple Attention を再利用しつつゲート付きクロスアテンションを追加し、5 本のビーム探索に対してキーと値の射影を 1 回だけで済ませます。Aho-Corasick によるキーワードバイアス、`--audio-depth` によるデコーダー層数削減、無音区間の自動スキップにも対応します。Apple M4 Pro CPU での 10 秒音声の計測では、最初のトークンまでの遅延が 11.1 ミリ秒、デコード速度が 1,319 トークン／秒となり、Whisper base（145.3 MB；73.2 ミリ秒；266 トークン／秒）や Moonshine tiny v2（41.9 MB；22.8 ミリ秒；262 トークン／秒）を大きく上回りました。単一のバイナリで Whistle と Needle の両方を読み込み、17 のターゲットプラットフォーム上で音声を直接ツール呼び出しへ変換できます。

## [Impactful scheduling for GPU clusters](https://huggingface.co/blog/allenai/impactful-scheduling)

Ai2 の AI インフラチームは、88〜1,024 基のクラスターに配置された数千基の NVIDIA H100、B200、B300 GPU を約 150 人の研究者向けに運用しており、需要は常に供給の 2〜3 倍に達しています。従来の優先度ベースかつ非プリエンプション選択可能なスケジューラーでは共有地の悲劇が発生していました。高速にデバッグしたいユーザーが空ジョブで GPU を占有し、全ジョブの 100% が高優先度を指定して低優先度ジョブが飢餓状態になり、オンコール担当者は保守対象ホスト上のジョブ停止交渉に大半の時間を費やしていました。

稼働率と研究インパクトの両立を目指し、Ai2 は階層的な GPU 時間予算制度と 7 日間のスライディングウィンドウを用いたフェアシェアスケジューラー、さらに上限 8 時間の最小実行時間契約へと移行しました。責任者が研究プログラム階層に沿って予算比率を配分し、保護時間内に動くジョブはチームの予算を消費する一方、最小実行時間 0 のジョブは無料ですが空き GPU 活用のため随時プリエンプション可能です。シミュレーター検証を経た 30 日間の本番結果では、各チームが配分済み GPU 時間の 98% を受け取り、クラスター占有率は 98%（うち 18% が未割当分）を維持しました。デバッグジョブの p90 待ち時間は 2 時間から 30 秒へ、最大規模 H100 クラスターの中央値待ち時間は 5 分から 24 秒へ短縮され、人手介入が必要なハードウェア修理も 74% 減少しました。

## [Burn 0.22.0: Faster Builds, Easier Extensions, and Smarter Autotuning](https://tracel.ai/blog/release-0.22.0/)

Burn 0.22.0 は Rust 製ディープラーニングフレームワークの大型リリースで、ユーザー向け API から `B: Backend` と `B: AutodiffBackend` のジェネリック型パラメータを削除した点が最大の目玉です。コンパイル時にモデルコードを特定バックエンドの依存チェーンへ縛る代わりに、**Tensor → Bridge → Dispatch → Backend** 構成を通じて実行時に CUDA、WGPU、Flex などのデバイスを選択できます。この型消去により、モデル編集後のリリース再ビルド時間は CNN ベンチマークで 28.42 秒から 4.57 秒（6.22 倍高速化）、Transformer では 14.73 秒から 1.00 秒（14.73 倍高速化）へと大幅に短縮されました。カスタム演算は引き続き CubeCL カーネルで記述し、`#[backend_extension]` マクロで接続することで自動微分とフュージョンを維持できます。

実行層では CubeCL の適応型メモリプールや畳み込み・BatchNorm 最適化を導入し、RTX 4050 Laptop GPU 上の CNN 学習が 1.80 倍高速化（ステップ時間が 37.96 ミリ秒から 21.13 ミリ秒へ 44.3% 減）し、ピーク VRAM を 49.2% 削減（956 MiB から 486 MiB）、Transformer でも VRAM を 17.7% 削減しました。さらにハードウェアのスループットに基づく適応型オートチューニング、CUDA・HIP・WGPU での GPU グラフキャプチャとリプレイ、コンパイル済みキャッシュを同梱できる `CubeCL Environment`、AMD／NVIDIA GPU 向け LLVM ターゲットを備えた Pliron コンパイラへの移行、LoRA／QLoRA ファインチューニング、Iroh 経由のリモート計算、ONNX エクスポート、Rust 1.95 を要件とする統一保存形式 Burnpack（`.bpk`）も追加されました。

## [Running Claude Code with Ollama and Local Models](https://dev.to/mohammed_sebaa_2610/running-claude-code-with-ollama-and-local-models-4c49)

この記事は、IntelliJ IDEA の内蔵ターミナル上で Claude Code を Ollama と連携させ、ソースコードを外部へ送らず API 費用もかけずに完全ローカル実行する手順を段階的に解説しています。設定は 4 ステップで簡潔に完結します。npm で `@anthropic-ai/claude-code` をグローバルインストールし、IntelliJ IDEA のターミナルを開いて Ollama を導入してコーディングモデル `qwen3.5:9b` を取得した後、環境変数 `ANTHROPIC_AUTH_TOKEN=ollama` と `ANTHROPIC_BASE_URL` で Ollama の Anthropic 互換 API（`http://localhost:11434`）へ接続するか、`ollama launch claude --model qwen3.5:9b` の 1 コマンドで起動します。

著者は 2〜3 クラスで構成されタスクをテキストファイルへ保存する小規模な Java コンソールアプリで動作を検証しています。ローカルモデルと組み合わせた Claude Code はコード生成にとどまらず、ユーザーの承認を得ながら計画立案、ファイル作成、実行テスト、エラー修正まで自律的にこなしました。高速かつ最高品質であるものの課金と API へのコード送信が必要なクラウド版 Claude と比べ、Ollama 構成は無料でプライバシーを保て、手元のハードウェア性能に応じて小規模タスクに適しています。

## [Update DB Schema in Production with Flyway like Syntax](https://dev.to/codenameone/update-db-schema-in-production-with-flyway-like-syntax-2lj6)

Codename One は、クライアントアプリ（iOS、Android、デスクトップ、Web）と Java／Kotlin バックエンドの双方で使える Flyway 風のデータベーススキーママイグレーションエンジンを導入しました。SQL スクリプトは二重アンダースコアの `V1__description.sql` 形式で数値順にバージョン管理し、チェックサム変更時に再実行される `R__description.sql` も併用できます。ビルド時にスクリプトを生成コードへ組み込み、パッケージ化前にバージョン重複や空ファイルを検出するため、複数リリースを飛ばした古い端末でも順次自動アップグレードでき、配布済みスクリプトの改ざんも検知できます。

クライアント側ではデータベースを開いた直後に `Migrations.migrate(db)` を呼ぶか `EntityManager.open()` に任せ、重い処理は UI スレッドから分離しつつ、新しいバージョンのデータを開かないよう `MigrationException.FUTURE_SCHEMA` を処理します。サーバー側ではデータベースロックで複数インスタンスの同時起動を調整し、Maven の `cn1:migrate-info` と `cn1:migrate-validate` でデプロイ前検証を行い、方言固有の SQL は `sqlite`、`postgresql`、`mysql` ディレクトリへ分離します。またトランザクションの境界も整理されており、SQLite と PostgreSQL は失敗時に DDL をロールバックできる一方、MySQL と MariaDB は途中まで確定してしまう可能性があるため履歴修復前に手動確認が必要です。取り消しスクリプトは持たず前方修復マイグレーションを推奨し、既存データベースには明示的なベースライン設定と旧スキーマフィクスチャでのアップグレードテストを求めています。

## [NumPy for Java: Arrays and Broadcasting with jax4j](https://nablatensor.com/blog/numpy-for-java-jax4j)

NablaTensor は、Maven Central（`com.nablatensor:jax4j-core:0.2.1`）で公開されている Apache 2.0 のオープンソースライブラリ `jax4j` を紹介しています。NumPy 風の多次元配列ワークフローと Google JAX に沿った関数変換を Java 25 エコシステムへもたらすもので、ブラウザ上で直接動く対話型 Java ノートブックを使い、3 特徴量を持つ 4 件のセンサー値（うち 1 列は `0/0` を起こしやすい定数列）の標準化、標準偏差の下限 `0.000001` の適用、`[3,2]` 重みとの `matmul` 行列積、NumPy 同様に右端から揃えるブロードキャストによるバイアス加算、`relu()` による負値クリップ、`sum(0)` リダクションによる列集計までを一貫して実演しています。

Java には演算子オーバーロードがないため計算は `x.sub(means)` や `mul` のようなメソッドで明示的に記述し、`Jit.apply` で一連の計算をまとめて `try` ブロック内で中間テンソルのライフサイクルを安全に管理します。著者は、ブラウザノートブックはエミュレートされた OpenJDK 27 と WebGPU での手軽な試用向けであり、実際のネイティブ Java 25 アプリでは JNI ラッパーなしに Foreign Function and Memory（FFM）API 経由でネイティブ GPU ライブラリを直接呼ぶと強調しています（`--enable-native-access=ALL-UNNAMED` や `jax4j-engine-wgpu` 向けの `wgpu-native` 等が必要）。また `jax4j` は NumPy の完全なドロップイン代替ではなく、ブロードキャスト時に拡張オペランドを実体化する場合がある点や、WebGPU ブリッジの対応演算を順次拡充中である点も補足しています。

## [Steering AI Beyond Automation](https://www.normaltech.ai/p/steering-ai-beyond-automation)

Gabriel Unger と Arvind Narayanan は、AI が本当に人間の労働を置き換える全面自動化の道だけを進むべきなのかと問いかけています。シリコンバレーの支配的な方針は、短期的な人件費削減の動機、資本優遇の税制、閉じたベンチマークの扱いやすさ、そしてエンドツーエンドの自律システムを理想視する計算機科学の文化によって支えられています。しかし全面自動化は、完全な自律性・高リスク領域での高い信頼性・真の汎用性の三すくみに直面しており、さらに政治的現実や意義ある仕事を求める多くの人々の願いから乖離したベーシックインカム構想に依存しています。

著者はトップダウンの自動化禁止ではなく、Licklider や Engelbart のヒューマンコンピュータインタラクション（HCI）の系譜を継ぎ、人間の能力拡張と人間・AI 協働を目指すボトムアップのアプローチを提案しています。中核となる 4 つの技術課題として、法律や医療などプログラミング以外の領域でも作業履歴を収集し中間過程を開示する「ホワイトボックス」エージェントの構築、フロー状態を取り戻すリアルタイム水準の低遅延化、ターン制を超えて継続的な介入と同時編集を可能にする共有ワークスペース、そして静的ベンチマークに代わる人間・AI 協働の評価手法を挙げています。さらに集合知、スキル向上、常駐型アンビエントエージェント、的確な公共政策へと視野を広げ、AI の方向性を主体的に舵取りする道筋を示しています。

---

-- *2026 年 12 月 30 日に Antigravity (Gemini 4 Neon) で作成* --

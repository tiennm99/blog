---
title: "Newsletter #167"
date: 2026-12-28
tags: ["AI-Assisted", "AI Agents", "Performance", "Security", "Java", "Rust", "Distributed Systems"]
categories: ["Newsletter"]
---

*Newsletter #167 をお楽しみください。*

## [hindsightai/hindsight: Hindsight: Agent Memory That Learns](https://github.com/vectorize-io/hindsight)

Hindsight（Vectorize が開発し、現在は Hindsight AI に改称、MIT ライセンス）は、AI エージェントが会話履歴を単に記憶するだけでなく時間とともに学習できるようにするオープンソースのメモリシステムです。従来の RAG やナレッジグラフの限界を克服し、LongMemEval ベンチマークで首位を獲得しており、その結果はバージニア工科大学 Sanghani センターおよびワシントン・ポストによって独立に再現されています。Hindsight は人間の記憶を模した 4 つの層で情報を整理します。すなわち、世界に関する事実、エージェント自身の経験、根拠となる引用付きで統合される観察（新しいデータで上書きせず段階的に洗練）、そしてデータベースに回答を事前保存して LLM 呼び出しなしで即座に参照できるメンタルモデルと、自動更新される Markdown ドキュメントとしての Pages です。

システムは bank と呼ばれる隔離された記憶ストア上で 3 つの主要操作を軸に動作します。`retain` は LLM を使ってエンティティ・関係・時刻情報を抽出し、`recall` は 4 つの検索戦略（ベクトル意味検索、BM25、エンティティ／時間／因果グラフ、時間フィルタリング）を並列実行して Reciprocal Rank Fusion で統合しクロスエンコーダで再ランク付けします。`reflect` は懐疑性・文字通りさ・共感性といった気質特性を踏まえた深い分析を行います。LLM コストを抑えるため、3 つの小型専用モデル（`hs-decide-1-flash` 0.8B、`hs-rerank-1` 114M、`hs-embed-1` 112M）も提供しています。25 以上の LLM プロバイダーと 60 以上の統合（組み込み MCP サーバーを含む）に対応し、PostgreSQL + pgvector または Oracle AI Database 23ai 上で動作するほか、デフォルトの多言語保持や 45 パターンの機密・個人情報を検査する Memory Defense も備えています。

## [dream-num/univer: Build your own AI office with Univer Office SDK. Bring editing, calculation, collaboration, and file processing into your product for people and AI agents. Built on an extensible open-source core.](https://github.com/dream-num/univer)

Univer Office SDK は、人間と AI エージェントの双方に向けて、編集・計算・共同編集・ファイル処理機能をアプリケーションへ組み込むためのツールキットです。スプレッドシート、ドキュメント、プレゼンテーション、リレーショナルテーブル、キャンバス、PDF をカバーし、基盤となる Web SDK、リアルタイム共同編集（操作変換 OT に基づく）・変更履歴・OOXML（XLSX、DOCX、PPTX）入出力を提供する Server SDK、さらにエージェント向けの視覚検査や Worktree 下書きレビュー連携を備える AI SDK の 3 部構成となっています。このオープンソースリポジトリでは Web SDK コアを Apache-2.0 ライセンスで公開しており、Sheets の編集・計算機能（数式、フィルタ、並び替え、データ検証、条件付き書式、コメント）、Docs エディタ、Node.js 上での Headless 実行に対応しています。

アーキテクチャ面では、`sheets-filter` がフィルタルールを管理し `sheets-filter-ui` が UI パネルやショートカットを担当するように、ロジックプラグインと UI プラグインを明確に分離し、`DependentOn` 宣言とインスタンス単位の依存性注入で結合します。コマンド体系は業務処理を統括する Command、スナップショット上のデータを更新する Mutation、一時状態を扱う Operation に分かれており、複数機能にまたがる編集と `IUndoRedoService` による統一的な元に戻す／やり直しを協調実行できます。アプリケーションや AI エージェントは Facade API（`FWorkbook`、`FWorksheet`、`FRange`）、型付きイベント（`univerAPI.Event`）、JSON スナップショット（`workbook.save()`）を通じて操作でき、既存のストレージや権限基盤へ容易に統合できます。

## [How I manage my agents](https://arslan.io/2026/09/11/how-i-manage-my-agents/)

Fatih Arslan 氏は、すべての作業計画を独立した Git リポジトリ内の Markdown ファイルとして管理することで、共有のしやすさと変更履歴を同時に得る AI エージェント運用ワークフローを紹介しています。ディレクトリ構成は `drafts/`、`next/`、`open/`、`done/`、`discarded/` と目次となる `README.md` から成り、一連のスキルで回します。`/plan-init` で初期化し、`/plan-add` でアイデアやアラートを周辺コンテキストとともに `drafts/` へ素早く記録、`/plan-write` で高い推論能力を持つモデルを使って原因調査と変更内容・検証コマンドを固めて `next/` へ移します。続いて `/plan-dispatch` で `open/` へ移動し Cloud Agent に実装と Pull Request 作成を任せ、`/plan-sync` でマージ済み PR を照合して `done/` または `discarded/` へ整理し、`/plan-status` で進捗を把握します。

Cursor 入社後、同氏は Projects 機能の長寿命な調整役エージェント（coordinator）によってこの仕組みを進化させました。coordinator 自身はコードを書かず、クラウド・ローカル環境・Linux EC2 サーバー上のエージェントへ指示を出します。専用の `Project Context`（`notes.md`、`docs/`、`internal/`）と共有の `User Context`（`preferences.md`、`skills/`）を持ち、PR や Slack チャンネル、6 時間ごとのスケジュールを購読して CI 完了やレビューコメントへ自動応答します。`notes.md` の更新は毎回 Git にコミットされるため、約 460 メッセージ後にエラー循環へ陥るような障害が起きても 1 ターンで新しい coordinator に置き換えられます。coordinator 同士は Hub を介して `docs/coordinator/inbox/` の受信箱ファイルで間接連携し、`/plan-retro` が完了計画とログを読み返してスキルの改善案を提示することで継続的改善のループを閉じています。

## [Your error budgets don’t know AI exists](https://leaddev.com/ai/your-error-budgets-dont-know-ai-exists)

LeadDev に掲載された Paul LaPosta 氏の記事は、ソフトウェア開発へ AI を深く導入する組織に潜む静かなリスクを指摘しています。それは、エンジニアが運用中のシステムを理解できなくなっていても、従来の信頼性ダッシュボードはすべて正常を示し続け得るという点です。典型的な例として、重要な変更が障害を起こしても迅速にロールバックされ、サービスレベル目標（SLO 99.9%、エラーバジェット 0.1% ＝月約 43 分）を消費せずに収束する場面が挙げられます。ところが事後振り返りでは、チームは承認履歴やテスト通過の事実しか示せず、なぜ障害が起きたのかを説明できません。

著者によれば、エラーバジェットが測るのはサービス停止の許容度であり、チームの理解度ではありません。AI 以前は、自らコードを書いてレビューで議論しデバッグする過程がシステムのメンタルモデルを育てていました。AI はコード・テスト・ドキュメントを生成するコストを大きく下げましたが、それを理解するコストは下げていないため、リリース速度が上がるほど 1 変更あたりの理解が希薄になります。兆候は障害前から、何度も再オープンされるマージリクエストや長引くロールバック論争、上層部への技術判断のエスカレーションとして現れます。機械的な理解度スコアを作るのではなく、中心メンバー不在の場で運用チームと対話し、プロンプト履歴を辿らずに直近の変更を説明できるかを確かめ、理解が薄れた段階で本番のエラーバジェットを燃やす前にリリースを遅らせる権限を与えるべきだと説いています。

## [The Performance Cost of RwLock in Our Read-Heavy Workload](https://pranitha.dev/posts/rwlock-vs-lockfree/)

本記事は、読み込み負荷の極めて高い Rust サービスにおいて読み書きロック（`RwLock`）とロックフリー構造を比較検証した実践事例を解説しています。データモデルはハッシュマップ `Store` と、継続的に更新される `Metrics` フィールドを持つ `Data` への参照を 16,384 件保持する `Block` で構成されます。Apple Silicon 搭載 MacBook Air 上でのベンチマークでは、50 個の Tokio タスクが並行して `Block` 全体を走査し続け、単一の書き込みスレッドが毎秒 500 回の更新を行います。各 `Metrics` を `parking_lot::RwLock` で保護した場合、毎秒 15.93k リードにとどまり、レイテンシは p50 が 441.42 µs、p99 が 1.81 ms でした。

これを `crossbeam_epoch::Atomic` のアトミックポインタとエポックベースの遅延メモリ回収（`defer_destroy`）へ置き換えると、スループットは毎秒 229.07k リードへ急伸し、p50 は 22.44 µs、p99 は 241.97 µs まで低下しました。注目すべきは、書き込みスレッドを完全に止めても `RwLock` が毎秒 16.01k リードとほぼ変わらなかった点です。ボトルネックは読み書き競合ではなく、`parking_lot` が 1 回の走査ごとに 16,384 回の CAS とアトミック減算でリーダー数を増減していたこと（毎秒約 5.24 億回の原子操作）にありました。一方 Crossbeam は `Block` 全体に対して 1 回だけ `pin()` を呼び、各要素ではアトミックポインタのロードのみを行います。著者は要素ごとのコストが残る `ArcSwap` や約 4 GB の本番データ複製が必要な `left-right` を採らなかった理由も説明し、毎秒 1〜2 回しか挿入が起きない `Block` 自体には `Vec` 全体を単一の `RwLock` で囲むだけで毎秒 204.40k リードを達成できたとまとめています。

## [More, Better, Faster: How we automate Metabase releases](https://www.metabase.com/blog/how-we-automate-metabase-releases)

Ryan Laurie 氏は、2022 年当時の煩雑な手動リリースチェックリストから、毎日全自動で継続的デリバリーを行う体制へ Metabase を変革した歩みを振り返っています。当初、リリース担当者は長い手順書に沿って手元マシンでバイナリをビルドし、手動クリックで動作確認したうえでスクリプトを実行してコンテナ化し、Docker Hub と公式サイトへアップロードしていました。手間がかかるうえ障害も起きやすく、開発者が Wi-Fi ルーターから離れすぎてアップロードに失敗した事例すらあったため、当時はマイナー版が隔週、メジャー版が 3〜4 か月ごとのリリースにとどまっていました。

チームはまず、散在していた Bash と Clojure のスクリプトをテスト済みの TypeScript 関数へ書き換えて GitHub Actions へ移行し、Build・Test・Publish の 3 ワークフローに整理しました。テストなしのビルドは不要だと気づいて前段を統合した後、全自動テストを通過済みの最新バイナリをそのままタグ付けして再利用することで約 30 分の重複ビルドを削減しました。これによりリリース時間短縮と信頼性向上を両立し、複数メジャー系列での毎週リリースを実現します。2024 年 8 月からは平日の毎日パッチリリースへ移行し、最終的に直近 2 つのメジャー版を対象とした毎午後の cron 自動配信（および毎週のマイナー版 cron）を完成させました。Metabase Cloud やセルフホスト利用者向けの緊急リリースには、3 クリックで完了する Windows 95 風の社内 UI も整備しています。

## [Faster Post-Quantum Cryptography with JDK Intrinsics](https://inside.java/2026/09/30/faster-post-quantum-cryptography-with-jdk-intrinsics/)

Mark Powers 氏は、HotSpot JVM のイントリンシック（intrinsic）機構を用いて JDK が耐量子暗号アルゴリズム――ML-KEM（FIPS 203、JEP 496）、ML-DSA（FIPS 204、JEP 497）、ハッシュベース署名 HSS/LMS（RFC 8554）――を高速化する仕組みを解説しています。いずれも移植性と信頼できるフォールバックのため Java 実装を維持しつつ、`@IntrinsicCandidate` を付与した高負荷かつ高頻度のメソッドについて、HotSpot が CPU ごとに最適化した機械語へ置き換えることで、ベクタ命令や SHA-256／SHA-3 ハードウェア支援、効率的な剰余演算を活用します。

ML-KEM の鍵生成・カプセル化・デカプセル化におけるホットパスは、256 個の係数を持つ多項式に対する極めて規則的な演算に集中しています。多数の独立したバタフライ演算からなる順／逆数論変換（NTT）、NTT 領域での多項式乗算・加算、Barrett 簡約、ビットパック／アンパックといった均一な反復構造こそが、現代の CPU で並列命令を引き出しやすい理由です。ML-DSA も同じ格子暗号で類似の多項式演算を共有しますが、法の違い（ML-KEM の 3329 に対し ML-DSA は 8380417）や係数表現の違い、`implDilithiumDecomposePoly` のような固有処理があるため個別のイントリンシックが必要となります。HSS/LMS では署名検証時間の大半を SHA-256 が占めるため、SHA-256 イントリンシックが直接効きます。JDK 28 上でのベンチマーク（Linux ARM64 Ampere Altra および Linux x64 Ice Lake-SP サーバー）では純粋な Java 実装比でスループットが大幅に向上しており、218% の高速化は 3.18 倍の速度に相当します。

## [A fully programmable secure web gateway](https://blog.cloudflare.com/programmable-gateway-dlp/)

Cloudflare は、エッジ計算基盤である Cloudflare Workers を Cloudflare Gateway およびデータ損失防止（DLP）へ統合し、許可やブロックといった固定アクションに縛られずポリシー評価経路上で独自コードを実行できる仕組みを発表しました。Gateway と Workers は世界 330 か所以上のデータセンターで同一サーバー上に同居しているため、Worker 呼び出しはネットワークホップを増やさないローカル呼び出しとなり、NGINX などのプロキシ群を自前運用するかベンダー制約を受け入れるかという従来のトレードオフを解消します。

この統合により、すべての Zero Trust プランに 2 つの拡張ポイントが提供されます。1 つ目の *Forward* アクション（パブリックベータ開始）は、ルールに一致した HTTP トラフィックをインラインミドルウェアとしての Worker へ転送し、リクエスト／レスポンスのヘッダーや本文を書き換えたり、Slack や PagerDuty への即時通知、R2 へのファイル保存などを非同期実行できます。2 つ目の *Custom Functions*（年内提供予定）は、HTTP およびレイヤー 4 ネットワークルールの評価中に Worker を呼び出して型付き値（文字列・数値・真偽値）を返し、JWT からのロール抽出や内部リスクスコア計算などを条件セレクタとして利用でき、エラー時のデフォルト値も必須定義とします。これにより、アクセス理由の入力画面（KV でセッション管理、D1 や Hyperdrive 経由で監査ログ保存）や動的 HTTP ヘッダー挿入が容易になります。併せて DLP でも Worker によるカスタム検証が提供開始され、GitHub トークン等のパターン一致時に API で有効性を確認してからブロックすることで、機密データを外部へ渡さず誤検知を減らせます。

## [Apple’s 'Minions' tech turns idle Macs into an AI data center](https://www.computerworld.com/article/4235901/apples-minions-tech-turns-idle-macs-into-an-ai-data-center.html)

Computerworld の記事は、Apple の機械学習チームが新論文で公表した社内分散技術「Minions」を紹介しています。企業内でアイドル状態にある Apple Silicon 搭載 Mac の GPU を束ねて「仮想 GPU クラウド」を形成し、大規模な AI 推論ワークロードを実行する仕組みです。集中型 GPU クラスタが逼迫している環境で特に有効であり、追加のハードウェア投資ゼロで既存資産の計算力を引き出しつつ、機密データを完全に社内ネットワーク内へ留められます。

Minions のアーキテクチャは 3 つの要素から成ります。ジョブを分割してキューへ投入する Minion Server、空き Mac へタスクを振り分ける Executor、そして稼働状況を監視してスリープやシャットダウンされたノードを検知しサブタスクを自動的にキューへ戻して完遂を保証する Watchdog です。現在は Hugging Face のオープンソースモデルを用いた埋め込み生成と、参加端末上でローカル実行する Ollama による LLM 推論（外部 API 呼び出し不要）の 2 種類に対応しており、今後は分散モデル学習への拡張も計画されています。Apple 社内では推論待ち時間が 10 時間超から数分へ短縮されました。短期プロジェクト向けに Slack 経由で柔軟に端末を募れるほか、専用の PostgreSQL データベースと隔離された Executor プールによる機密性確保にも対応していますが、現時点で社外公開の予定は発表されていません。

## [TinyLittleOffice, where the link is the document](https://www.theregister.com/software/2026/10/15/tinylittleoffice-where-the-link-is-the-document/5303328)

The Register の記事は、基本的なワープロ、プレゼン作成、スプレッドシート、カレンダー、描画ツールを備えたミニマルなオフィススイート TinyLittleOffice を紹介しています。最大の特徴は、文書データをサーバー保存や添付ファイルにするのではなく、URL リンクそのものへ直接エンコードして格納する点にあります。Aboard.com 共同創業者の Paul Ford 氏と Rich Ziade 氏が開発し、6 年前に作ったブラウザ表計算アプリ TinySheet の発想を復活・拡張しました。各種形式へのエクスポートや有効期限付き URL 短縮機能も用意されており、リンク切れの懸念を和らげるためサーバー側のソースコードは GitHub で公開されています。

Paul Ford 氏は、チャットへ貼ると URL が長大になる点、画像や動画をアップロードできない点、Google Docs のようなリアルタイム共同編集がない点といったトレードオフを率直に認めています。しかし、それこそが軽量かつ一時的な「使い捨てソフトウェア」の狙いであり、チャットへ貼る資料や街頭に貼る QR コードを素早く作り、肥大化してユーザーを追跡し LLM へ内容を吸い上げる現代のプラットフォームに対抗する試みだといいます。Ford 氏はドメインを少なくとも 5 年間維持すると約束し、必要であればコミュニティのボランティアへ引き継ぐ意向も示しています。

---

-- *2026 年 12 月 30 日に Antigravity (Gemini 4 Neon) で作成* --

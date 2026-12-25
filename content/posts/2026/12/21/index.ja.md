---
title: "Newsletter #153"
date: 2026-12-21
tags: ["AI-Assisted", "AI Agents", "Security", "Rust", "Cloud", "Software Engineering", "Developer Tools"]
categories: ["Newsletter"]
---

*Newsletter #153 をお楽しみください。*

## [Google Search To Become Personal Knowledge Agent](https://www.seroundtable.com/google-search-personal-knowledge-agent-42644.html)

Google 検索の責任者である Liz Reid 氏が 10 月に共有した社内文書によると、同社は 2027 年以降、Google Search を能動的なパーソナルナレッジエージェントへと転換する計画を進めています。単なる情報検索にとどまらず、各ユーザーの興味、文脈、お気に入りのクリエイター、購読サービスを深く理解することが新しいビジョンの狙いです。信頼できる知識基盤をもとに、検索の支援からユーザーの代わりに直接行動する役割へと移行し、日々のさまざまなニーズで時間と手間を省くことを目指しています。

社内文書では、使えば使うほど Google Search が賢くなる点が強調されており、このビジョンを実現する主力製品として Google のモバイルアプリが位置づけられ、特に世界の若年層への訴求が重視されています。Google は Business Insider への公式コメントを控えたものの、この方向性は AI Mode のパーソナルインテリジェンス機能や Google Discover のパーソナライズ体験、Gemini などの取り組みと共通点が多くあります。ただし、AI Mode は従来の検索に比べて広告収益が低いという課題を抱えているため移行は慎重に進んでおり、大きな転換点は 2027 年になる可能性が高いと見られています。

## [Safari's built-in MCP server for AI coding agents](https://flaviocopes.com/safari-mcp/)

macOS 27 の Safari 27 および Safari Technology Preview 247 から、Apple は `/usr/bin/safaridriver` に Model Context Protocol (MCP) サーバーを標準搭載しており、Node パッケージの追加や Chromium のダウンロードは不要になりました。Safari の開発者設定でリモートオートメーションを有効にすれば、`safaridriver --mcp` を通じて Claude Code、OpenAI Codex、Grok Build などのコーディングエージェントを直接接続できます。このサーバーは 17 個の軽量なツールを備え、個人の閲覧履歴や Cookie、自動入力から完全に隔離された Safari ウィンドウを開き、簡潔な `textTree` 形式でのページ抽出や 1 回の呼び出しでの複数操作のバッチ実行に対応しています。

Safari MCP の大きな利点は macOS ネイティブの Touch ID パスキーに対応している点で、AI エージェントにパスワードを渡さずに保護された管理画面へユーザー自身が認証できます。ただし、Safari 27.2 での実検証では、`list_network_requests` が空を返す、`evaluate_javascript` 内の `$uid()` マクロが失敗する、先に `accounts.google.com` でログインしていないと Google の Touch ID ログインで接続が切れるといった不具合も見つかりました。macOS 専用で可視ウィンドウを開き、実行をまたいでセッションを保持しないため、Safari 固有の UI 不具合の確認には向いていますが、継続的な自動テストや詳細なパフォーマンス解析には依然として Playwright や Chrome DevTools MCP の方が適しています。

## [Introducing Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust)

Laravel は Laravel Rust の最初のベータ版を公開し、PHP からの機械的な移植ではなく、Laravel のフルスタック思想を Rust にそのまま持ち込みました。Axum と Tokio 上に非同期前提で構築されており、Laravel Cloud 上の社内ベンチマークでは Laravel PHP の 18 倍の性能を発揮しつつ、CPU とメモリ消費を大幅に削減しています。Rust の厳格な型システムにより、ルーティング、入力検証、認可、データベースのカラム名、パスワード保護はデプロイ前にコンパイラで検証され、新規プロジェクトには AI エージェントが規約に沿ったコードの作成とテストを行うためのスキルも標準で付属します。

機能面でも Laravel Rust は PHP 版にほぼ匹敵しており、N+1 クエリを防ぐデータモデル、バイナリに直接組み込まれるマイグレーション、SQL インジェクションを防ぐ `db::query!` マクロを備えています。さらに、待機中にリソースを消費せず数日にわたる処理を扱える永続ワークフロー、統一されたキュー、メール送信、Rust 製 Reverb サーバーによる WebSockets リアルタイムイベント配信、React・Vue・Svelte 向けの Inertia.js サポートも用意されています。加えて、OpenTelemetry による自動トレーシング、ソーシャルログイン、機能フラグ、インメモリでの隔離テストにより、自社サーバーや Laravel Cloud へ容易にデプロイできます。

## [The Zero-Trust Economy](https://niyikiza.com/posts/zero-trust-economy/)

本記事は、AI エージェントによって知識労働のコストがほぼゼロに近づく中、エージェント経済の最大の障壁はモデル性能ではなく、外部のエージェントと権限をどう共有するかにあると論じています。現在、企業は数か月かかるベンダー評価を通じて信頼を一括購入し、その後に広い権限を付与する傾向があるため、エージェントなら数分で片づく小さな作業もリスクが大きすぎて見送られてしまいます。解決策は元データを複製するのではなくアクションだけを共有し、個別のタスクに厳密に合わせた権限へ絞り込むことです。

TLS、SAML、OAuth 2.0 が盲目的な信頼を検証可能な証明に置き換えて SaaS の時代を切り開いたように、エージェント経済では「このエージェントは、このタスクのために、今何をしてよいのか」という第 4 の問いへの答えが求められます。プロンプトインジェクションに決定的な対策がない以上、エージェントに発行する権限は途中で乗っ取られる前提で設計しなければなりません。有効な認可メカニズムには、ツールと有効期限の厳格な制限、サブエージェントへの委譲時に権限が縮小しかしない仕組み、所有者によるローカル検証、署名付き監査ログの 4 要件が不可欠です。強固なサンドボックスと組み合わせれば、タスク単位の権限付与により複数組織が機械の速度で安全に協業できるようになります。

## [AWS presents a new way to rein in rogue agents](https://www.theregister.com/ai-and-ml/2026/12/01/aws-presents-a-new-way-to-rein-in-rogue-agents/5313531)

re:Invent にて、Amazon は AI エージェント導入時の企業最大の懸念である「顧客データの漏洩や誤った取引を防ぎながら自律性を保つ」という課題に応えるため、AWS Greenlight をパブリックプレビューとして発表しました。このサービスは、ポリシーベースの制御と数理論理に基づく自動推論技術を組み合わせたもので、AWS はすでに S3 Block Public Access や IAM Access Analyzer で同手法を活用しています。組織は安全ルールを自然言語で記述するだけで、システムが数学的確実性を持つ決定論的な制約へと変換し、さらに AWS Context ナレッジグラフや過去のエージェントの挙動からも追加ルールを推論します。

厳格な適用に向けて、AWS Greenlight は時相論理を用いるオープンソースのポリシー言語 Dogwood を統合し、機密データベースを読んだ後のインターネット接続を禁止するといったイベント順序に基づくルールを定義できるほか、Lean 言語も併用して安全性を数学的に証明します。ルール群はオープンソースのサンドボックス Strands Box 内でエージェントの実行ハーネスの外側に置かれたゲートウェイへ展開されるため、エージェント自身がルールを書き換えることはできません。すべてのツール呼び出しは実行前にポリシーと操作履歴に照らして検査され、実運用に応じたルール改善も提案されます。現時点で開発者は Kiro、Claude Code、Codex から Greenlight を利用できます。

## [The latest Microsoft outage won’t be the last – incident response must catch up](https://www.itpro.com/cyber-resilience/incident-response/the-latest-microsoft-outage-wont-be-the-last-incident-response-must-catch-up)

11 月中旬に発生した Microsoft 365 の大規模障害は、ネットワーク容量アップグレード中の不具合に起因し、銀行や学校、医療機関に深刻な影響を与え、世界経済に約 70 億ドルの損失をもたらしたと推計されています。専門家は、クラウドインフラの複雑化に加え、メール、チャット、ファイル、セキュリティツールを単一プロバイダーに依存する集中リスクによって、この種の障害は今後さらに頻度と規模を増すと警告しています。生産性の低下にとどまらず、停止期間中に組織が ID 監視やセキュリティ対応力を失うことで、攻撃者に付け入る隙を与える危険もあります。

今回の障害で露呈した最大の弱点は、多くのインシデント対応計画がサイバー攻撃を前提としており、チームが能動的に調査・封じ込めできる想定になっている一方、プロバイダー障害では復旧を待つしかなくなる点です。対応計画や緊急連絡先を SharePoint、Outlook、Teams に保存していたために開けず、連絡手段として FAX に戻らざるを得なかった組織も少なくありません。専門家は、中核的な依存関係の棚卸し、独立した帯域外通信チャネルの整備、対応計画のオフライン保管、予備の管理者アカウントと代替メール手段の準備を行い、時間的制約のある実践的な訓練を定期的に実施して運用上の穴を塞ぐよう勧めています。

## [Dell boosts AI Data Platform with Nvidia GPU acceleration](https://www.itpro.com/data-analytics/data-platforms/dell-boosts-ai-data-platform-with-nvidia-gpu-acceleration)

Nvidia GTC DC にて、Dell はオープンソースのツールキット Nvidia cuDF を活用し、処理負荷を CPU から Nvidia GPU アクセラレーションへ移行する Dell AI Data Platform の一連の大型アップデートを発表しました。Dell によると、GPU 上で Apache Spark を実行することで AI 向けの構造化データ準備が 4 倍高速になり、Apache Arrow は 5 倍以上高速化されます。GPU を必要としない処理でリソースを浪費せずコストを最適化するため、各 Spark ジョブの特性を自動分析して GPU または CPU ノードへ振り分ける Nvidia cuDF Router も追加され、手動調整や遊休 GPU の確保は不要になります。

あわせて、Dell Data Analytics Engine 内のオープンソース分散 SQL クエリエンジン Trino も cuDF によって高速化され、アナリストやデータパイプライン、AI エージェントがデータを移動したり既存の Dell インフラを入れ替えたりすることなく大規模データセットを素早く照会できます。自律型エージェント時代のガバナンスとセキュリティ面では、Dell は Nvidia OpenShell リファレンスアーキテクチャと Dell PowerScale・ObjectScale ストレージを組み合わせ、2 つの制御層を明確に分離しました。OpenShell が認証情報を持たないサンドボックス内で実行ポリシーを強制し、PowerScale と ObjectScale がファイルおよびオブジェクトへの各アクセス要求を独立して検証・認可・監査します。

## [Xbox announces raft of dev features including faster approvals, AI-ready workflows and easier distribution to playtesters and reviewers](https://www.gamesindustry.biz/xbox-announces-raft-of-dev-features-including-faster-approvals-ai-ready-workflows-and-easier-distribution-to-playtesters-and-reviewers)

Microsoft は、これまで複雑すぎると指摘されてきた開発・公開フローを簡素化するため、Xbox ゲーム開発者向けの一連の大型アップデートを発表しました。技術面では、より低い GPU 負荷で鮮明な映像を実現する AMD FSR 4.1.2 および FSR 4.1.2 Lite のアップスケーリング対応を広げ、シェーダーのコンパイルを 4〜5 倍高速化し実行時性能を最大 16% 向上させる `xdxc.exe` を追加しています。開発者は Advanced Shader Delivery を通じて事前コンパイル済みシェーダーを PC プレイヤーへ自ら配信できるほか、マッチメイキングや進行状況管理などのクロスプラットフォーム機能を備えた PlayFab Foundation Mode を追加費用なしで利用できます。

公開とテストの面では、事前のコンセプト承認ステップが廃止されて最大 14 営業日短縮される一方、法務・安全性・リリース認証の審査は引き続き維持されます。ID@XBOX 参加開発者は市販の Xbox 本体を開発機として有効化でき、リモートデバイスの設定も約 1 分に短縮されたほか、AI エージェントから扱いやすい新しい CLI で Partner Center の設定作業を自動化できます。さらに Playtest 機能により未発売ビルドを最大 10,000 人へ配布でき、12 月 4 日からは 1 回限りのレビューコードも提供されるとともに、クロスプラットフォームでの重複実績の廃止と新規開発者向けの段階的 Gamerscore ポリシーが導入されます。

## [I had my coding agents write formal proofs, and they actually found bugs](https://ryanmccue.ca/writing/coding-agents-formal-proofs/)

マルチモデルによるコードレビューと AI エージェントによるアプリ実機 QA を導入した後、筆者はさらに一歩進めて、TLA+ と Lean 4 を使った形式証明をコーディングエージェントに書かせました。生の実行トレースを読みやすい状態遷移図に変換するスキルを組み合わせ、隔離されたクラウドサンドボックス上で 7 件の検証を並列実行したところ、単体テストが見逃していた複数の実バグを発見できました。具体的には、アカウント統合後に古いファイルを再アップロードした際の重複計上、バックエンドサービスでのタイムアウト時の並行書き込み競合、CLI でのリフレッシュトークン同期競合、さらにデータストアのレプリカ数と書き込みクォーラムに関する暗黙の前提が浮き彫りになりました。

初日から明確な成果が得られた一方で、筆者は長期的な 3 つの大きな課題も挙げています。第 1 に計算コストが高く、一部のモデル検証は数時間かかって 1 億 6,000 万状態を超えたため、範囲の厳密な制限とクラウド基盤が不可欠です。第 2 に、形式モデルは本番コードではなく独立した仕様を検証するためコードコメントと同様に陳腐化しやすく、古いのにパスする証明は数学的確実性に見える分かえって危険です。最後に、意図的な不具合を検知できない空虚な検証や数千行のファイルによるリポジトリの煩雑化があるため、筆者は同期コミットを添えて `tests/formal/` へ移し、複雑な状態機械、並行処理、認証、金銭計算に優先適用する方針を示しています。

## [Your agent team is not an org chart](https://thebeach.dev/posts/agent-human-team-topology-roles/)

企業の AI 導入では、既存の組織図をそのままマルチエージェント構成に写し取り、要件・アーキテクチャ・開発・テスト・セキュリティの各エージェントを従来の流れ作業のように並べる傾向がよく見られます。本記事は、この手法が高価な技術で煩雑な引き継ぎコストを再現してしまう恐れがあると警告し、汎用的なコーディングエージェント 1 体だけでも要件理解から設計、実装、テスト実行、修正までの垂直スライスを一貫して扱えると指摘します。汎用手法の教訓や 1,600 件超のマルチエージェント失敗トレースの分析を踏まえ、筆者は引き継ぎが増えるほど文脈や初期前提が失われやすく、ベンチマーク上の性能向上も控えめにとどまることが多いと述べています。

肩書きで専門分化するのではなく、まずは優れたツールと高速な実行フィードバック、明確な人間の説明責任を備えた環境で、1 体の汎用エージェントに垂直スライスを担当させ、具体的な技術的理由がある場合にのみ分割すべきです。正当な理由には、同じ誤前提を避ける独立テスト、セキュリティ権限の分離、複数案の並列調査、コンテキストウィンドウの上限超過が挙げられます。人とエージェントから成るチームの成熟度は稼働エージェント数ではなく、垂直スライスを完結させる力、明確な検証証拠の提示、柔軟なトポロジー調整、そしてテスト体制とデリバリープロセスの継続的改善で測るべきです。

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

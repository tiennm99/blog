---
title: "Newsletter #168"
date: 2026-12-29
tags: ["AI-Assisted", "AI Agents", "LLM", "Performance", "PostgreSQL", "Cloudflare", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #168 をお楽しみください。*

## [tokens too cheap to meter](https://jyn.dev/tokens-too-cheap-to-meter/)

この記事では、AI の利用コストが指数関数的に低下しており、今後 10 年以内に電気代並みに安くなる可能性がある理由を分析しています。著者は並行して進む複数の改善をまとめています。GPU の電力効率は約 2 年ごとに倍増し、パレートフロンティア上の 1 タスクあたりのコストは過去 1 年で約 100 分の 1 に低下しました。推論エンジンでは vLLM が 15 か月で約 40% の電力効率向上（0.5.4 から 0.11.1）を達成し、NVIDIA MLPerf は 2.0 から 2.1 で最大 50% 改善、Intel は MLPerf 6.0 と 6.1 の間でスループットを 2.4 倍に伸ばしています。アーキテクチャ面では、Mixture-of-Experts が同品質のまま活性パラメータを最大 7 分の 1 に削減し、4-bit 量子化した Mamba-Transformer ハイブリッドの Nemotron-H-47B は 32 GB の VRAM に 100 万トークン超を収めます（Llama-3.1 60B は約 120 GB が必要）。また、特化型分類モデルの Jev は入力 100 万トークンあたり 0.042 ドル、出力は無料です。

これらを合わせると、推論コストは 1 年で約 2.5 桁低下しており、`cargo build` や HTML パースといったローカルツールの実行より安くなる日も近いと述べます。著者は供給側と需要側の双方にジェボンズのパラドックスを当てはめ、トークンが極端に安くなれば企業は計算基盤をさらに増強し、ユーザーは LLM に独自ソフトウェアを作らせるという第 4 の選択肢を得ると予測します。その結果、サイバーセキュリティのリスクが高まり、競争優位はソースコードから運用、セキュリティ、UI 設計、テストへと移っていきます。

## [0-AI-UG/cate: An infinite zoomable canvas for coding. Editor, terminal, and browser panels in a spatial workspace.](https://github.com/0-AI-UG/cate)

Cate は、すべてのコーディングエージェント、ターミナル、エディタ、ブラウザを 1 枚の無限ズーム可能なキャンバスに配置するオープンソースのワークスペース（MIT ライセンス）です。Claude Code、Codex、OpenCode、Pi などのエージェントを複数のターミナルタブで同時に動かすと、どれが稼働中でどれが完了または応答待ちか見失いやすいという課題を解決します。Cate ではタスクごとに専用のブランチと `git worktree`（ローカルブランチ、リモートブランチ、オープン中の pull request から作成可能）および識別色と配置領域が割り当てられ、サイドバーにはユーザー入力を待つエージェントが一覧表示されます。

ターミナルに加え、Monaco エディタ、ブラウザ、エージェント変更のレビュー画面、PDF・画像・Markdown ビューアもキャンバスに統合されており、パネルはフロート表示、タブ・分割へのドッキング、別ウィンドウ化が可能です。注目機能として、ブラウザやエディタ、別エージェントから線を引くだけで、次のプロンプトにコンテキストを渡せます。ローカルフォルダや SSH ホスト、WSL ディストリビューションに対応し、再起動後もセッション履歴を維持します。さらに、エージェントが他パネルを操作できる `cate` CLI を備え、QR コードによるエンドツーエンド暗号化で別の PC や iPhone とも連携できます。

## [google-labs-code/design.md: A format specification for describing a visual identity to coding agents. DESIGN.md gives agents a persistent, structured understanding of a design system.](https://github.com/google-labs-code/design.md)

`DESIGN.md` は、コーディングエージェントがデザインシステムを一貫して理解・適用できるよう、視覚的アイデンティティを永続的かつ構造的に記述するためのフォーマット仕様（現在は `alpha` 版）で、Google Labs が開発しています。1 つの `DESIGN.md` は 2 層で構成されます。機械可読な YAML データ（ファイル先頭または各セクション内に配置）で色、タイポグラフィ、角丸、余白、モーション、UI コンポーネントの基準値を定義し、Markdown 本文で概要や色彩から禁止事項まで最大 10 個の標準セクションに沿って設計意図と適用方法を説明します。コンポーネントは `{path.to.token}` でトークンを相互参照でき、`@<path>` で外部テンプレートファイルにもリンクできます。

付属の CLI パッケージ `@google/design.md`（Windows での拡張子衝突を避けるエイリアス `designmd` を用意）は 4 つの主要コマンドを提供します。`lint` は破損参照、WCAG AA（4.5:1）未満のコントラスト比、未使用トークン、セクション順序違反など 11 のルールを検証してエージェント向けの JSON を出力します。`diff` は 2 版を比較してトークン変更や警告のリグレッションを検出し、`export` は Tailwind v3 設定（`json-tailwind`）、Tailwind v4 の `@theme` ブロック（`css-tailwind`）、W3C DTCG 形式へ変換します。`spec` は仕様全体とルール表を出力し、エージェントのコンテキストへ直接組み込めます。

## [I paid people to try and follow my README](https://shkspr.mobi/blog/2026/10/i-paid-people-to-try-and-follow-my-readme/)

著者の Terence Eden 氏は、ActivityBot プロジェクトの README に沿って実際のユーザーに操作してもらい、謝礼を支払った体験を共有しています。開発者は新しい仮想マシンで手順書をテストしても、`sudo` が必要なコマンドやハイフン 2 つのフラグ、再起動のタイミングなどを無意識に知っているため自分のバイアスから抜け出せません。NLnet の助成金の一環として著者は Mastodon で参加者を募り、1 時間あたり 25 ユーロでビデオ通話テストを実施して合計約 150 ユーロを支払いました。協力者に画面共有と思考の音声化を依頼し、手書きでメモを取りながら 1 回ごとに README を修正して次の参加者で再検証しました。

その結果、デモツールへのリンク切れ、ターミナル上で README を読む人の存在、隠しファイルのリネーム手順の分かりにくさ、混乱を招くジョーク、セクション順の悪さ、説明不足の専門用語、さらにはソフトウェアの用途自体が書かれていない点まで、数多くの誤った前提が露呈しました。「LLM にユーザーを模擬させればよいのでは」という疑問に対し、著者は実在の人と話すことで多様な視点が得られ、特に相手が詰まったときの苛立ちを声から直接感じ取れるため、ドキュメントの質が大きく向上すると述べています。

## [The reverts will continue until morale improves](http://peter.eisentraut.org/blog/2026/10/09/the-reverts-will-continue-until-morale-improves)

Peter Eisentraut 氏は、PostgreSQL 19 の開発サイクルでベータ期間に入ってから約 8〜10 個もの大型機能がリバートされた異例の事態を振り返っています。通常は 1 リリースあたり 1 件程度ですが、今回は非常に遅い段階での取り消しが相次ぎました。コード品質不足や難易度超過の可能性を認めつつ、著者は LLM 支援コードレビューの役割を強調します。リバートされた機能の多くは LLM レビューが実用的になる前に書かれたものですが、現在の手法で検証すると数十件に及ぶエッジケースの不具合が一気に露見します。1 件あたり数行の修正でも全体の対応コストがリリースまでの時間を上回ってしまいます。なお、これらは以前から書かれていたコードであり、「vibe coding」の結果ではないと明言しています。

もう 1 つの大きな要因は、4 月から 8 月にかけてのセキュリティ脆弱性対応に熟練開発者の時間が奪われ、ベータテストが終盤に集中した一方で、コミュニティがリリース日程の遵守を優先した点です。さらに、PostgreSQL の「すべてがすべてと組み合わせて動く」という哲学はデータ型、パーティション、ビュー、トリガーの膨大な組み合わせを生み、手動テストでは網羅しづらいものの LLM 支援ファジングが高速に不具合を突きます。著者は内部インターフェースの強化とメインブランチでの実験的機能の仕組みづくりを提案しつつ、`REPACK CONCURRENTLY`、シーケンスの論理レプリケーション、`pg_plan_advice` を備えた PostgreSQL 19 は依然魅力的なリリースになると述べています。

## [A slightly faster slimmer curl](https://daniel.haxx.se/blog/2026/10/13/a-slightly-faster-slimmer-curl/)

Daniel Stenberg 氏は、curl に新しい自動パフォーマンステストを導入してから 2 か月余りで得られた初期成果をまとめており、多くの改善が 10 月 14 日公開の curl 8.23.0 に含まれます。通常の転送では一般ユーザーが体感しにくいものの、可視化グラフがチームの改善意欲を後押ししました。内部の base64 エンコードは 2 倍超、デコードは 40% 高速化され、URL のパーセントエンコードは約 4 倍、デコードは 2 倍超速くなりました。cookie ヘッダーなどで使う ASCII 日付パースも、曜日・月・タイムゾーンの参照処理を書き換えたことで 2 倍超の高速化を達成しています。

他の基盤処理も大きく向上しました。数百件の URL テストで URL パースが 20〜30% 高速化され、不正 URL のエラー報告精度も向上しました。libcurl 独自の `printf()` は 1 バイトずつではなくチャンク単位で処理することで 5〜15% 速くなり、64-bit の ASCII 数値パースは多くのループで境界チェックを省く工夫により約 2 倍の速度になりました。メモリ面では、`easy handle` 構造体が約 28%（4,256 から 3,064 バイト）、`multi handle` が 27%（900 から 656 バイト）、`connectdata` が 20% 超（824 から 656 バイト）削減されました。その結果、HTTP で 512 MB のファイルをダウンロードするテストではメモリ確保回数が 100 回から 96 回に、ピーク使用量が 130,622 から 126,875 バイトに減り、102,400 バイトのバッファを除くと 15% の省メモリ化となりました。

## [The Decoherence Trap: When AI slop drowns out the signal in an endless sea of noise](https://maevyn.codes/decoherence)

本エッセイは、単一システム内に局所的には妥当でも互いに矛盾・重複するモデルが蓄積し、変更コストの大部分をモデル間の翻訳や副作用回避が占める状態を指す *decoherence*（非整合化）という概念を提示します。建物の配管を部分的に継ぎはぎ修理する比喩を用い、非整合化は時間経過ではなく変更速度に伴って指数関数的に増大すると指摘します。コードベースのグラフシミュレーションでは、整合性の「スイートスポット」から外れると機能開発速度が急落する様子を示します。実証研究も AI コーディングエージェントへの懸念を裏付けています。ハーバード大学の 718 社調査ではコード量が 30% 増えた一方で完了作業は増えず、pull request のレビュー時間が 49% 増加しました。カーネギーメロン大学の研究では Cursor 導入後に複雑性の持続的増加が確認され、30 万件超の AI コミット分析では 11 件に 1 件から 7 件に 1 件が品質問題を引き起こしていました。

この観点から著者は、閉じた環境でのソフトウェア知能爆発仮説を退けます。AI は実験室内で速度やサイズを最適化できても、現実世界からのフィードバックなしにソフトウェアの整合性や数学の実用的価値を検証できません。より大きな危険は、システムが人間の理解を超えつつ AI も解きほぐせない「非整合化崩壊」です。ただし非整合化はシステムを変更するときにしか変わらないため、チームは立ち止まり、オープンソースの精神に倣って粘り強くリファクタリングを続けることができます。

## [The AI NOC Engineer: Building an Autonomous DevOps Agent with Amazon Q and CloudWatch](https://builder.aws.com/content/3KotuBhPXmMVbwub83aZIdfR7Wj/the-ai-noc-engineer-building-an-autonomous-devops-agent-with-amazon-q-and-cloudwatch)

この記事では、アラート疲れを軽減するために AWS 上で自律型 AIOps エージェントを構築するアーキテクチャを紹介しています。アラートの最大 83% が誤検知であり、診断工程だけで平均復旧時間（MTTR）の 40〜60% を消費しています。高負荷時のイベント欠落を防ぎ、AWS Lambda の 15 分制限を回避するため、取り込み経路を分離しています。CloudWatch Alarm が Amazon SNS 経由で SQS キューに通知を送り、AWS Fargate 上の常駐 Python サービスが継続的にメッセージをポーリングしつつ、`ApproximateNumberOfMessagesVisible` 指標に応じてゼロまで自動スケールしてコストを抑えます。

推論オーケストレーションには LangGraph を用い、Python の `TypedDict` 状態と最小権限の IAM を付与したツール関数で CloudWatch Logs Insights や AWS X-Ray を照会し、取得したテレメトリに応じて条件分岐します。「なぜなぜ分析（Five Whys）」による根本原因分析では、Amazon Q が SRE 役として JSON を出力し、続けて Amazon Bedrock 上の Anthropic Claude（tool use 機能を使用）で二次検証して有効な JSON を保証したうえで、Secrets Manager 経由で Slack に Block Kit レポートを投稿します。高リスクな復旧操作には AWS Step Functions の `.waitForTaskToken` パターンで Slack 上に承認・却下ボタンを設けており、エンジニアが承認した場合のみ Jira チケット作成や CodeDeploy による安定版へのロールバックを実行します。

## [Introducing Clairic, a new System One class of extraction models](https://blog.cloudflare.com/clairic-extraction-model/)

Cloudflare は、新たなカテゴリである「System One 抽出モデル」の最初のモデルとして Clairic のプレビュー版を公開しました（Workers AI 上で `@cf/cloudflare/clairic` として提供され、近くオープンウェイト公開予定）。速い思考と遅い思考の対比や Jev・Clef といった判断モデルに着想を得て、Clairic はテキストと最大 4 枚の画像を 1 回の並列フォワードパスで処理し、テキストトークンを生成しません。そのため出力トークン課金がなく、1 秒未満で応答し、宣言した型どおりの値または `null` を信頼度スコアと不在確率（`p_null`）付きで返します。主な機能は 4 つあり、文字オフセット付きのテキスト抽出、正規化値の計算（数値、日時、期間、リスト）、`[min, max]` 範囲内の中央値と 80% 信頼区間を伴う分布推定、そして簡易的な時系列予測（21 日間の TSA 旅客数データで平均誤差 3.3%）に対応します。

Cloudflare は破損商品のクレーム処理を例に System One と System Two の連携を示しています。Clairic が生メールから項目抽出と修理費推定を行い、Clef が型付き要約から返金か無料修理かを判断（prompt injection リスクを低減）、最後に GLM-5.3 が返信文を作成します。全工程を GLM-5.3 で行う場合と比べ、このカスケード構成はレイテンシを 61.7 秒から 19.3 秒へ短縮（約 3.2 倍高速、69% 時間削減）し、100 万件あたりのコストを 11,740 ドルから 6,032 ドルへ削減（49% 節約）しました。なおプレビュー版は長い連鎖計算や専門的な予測よりも、1〜2 ステップの計算に適しています。

## [standup-sloth: a local LLM drafts your standup, and a citation check keeps it honest](https://dev.to/dhanushnehru/standup-sloth-a-local-llm-drafts-your-standup-and-a-citation-check-keeps-it-honest-5h7h)

`standup-sloth` は、Ollama 上でローカル動作するオープンウェイト言語モデルを使い、直近 24 時間の git 履歴から日々のスタンドアップ報告の下書きを作成する軽量な Go 製 CLI ツール（MIT ライセンス）です。コミット読み込みに加え、`gh` CLI 経由でのマージ済み pull request 取得（`--prs`）、作成者フィルタ（`--author`）、期間拡張（週報向けの `--since 168h` など）にも対応します。Qwen2.5（Apache 2.0 ライセンス）を用いて完全にオフラインで完結するため、社内コードや顧客名、未公開機能がローカル環境の外へ出ず、API キーや利用料金も不要です。

実用性を支える核心は必須の引用チェック機構です。各箇条書きには実在するコミットまたは pull request の引用が求められ、捏造や引用漏れのある行は理由付きで「Rejected」セクションへ隔離され、モデルが見落としたコミットは「Not covered」に表示されます。著者は小型モデルが自信満々に作業を捏造しやすい点を挙げ、7 件のコミットを `qwen2.5:1.5b` で試した際（2 CPU コアで約 90 秒）、存在しない `[#12]` を引用した `add()` のユニットテスト作成という行が生成され、チェッカーが即座に弾いた例を紹介しています。一方で、モデルは主にコミットメッセージを言い換えるだけで別の実在コミットを誤って紐づける可能性もあるため、あくまで確認・編集用の下書きとして使うべきだと明記しています。

---

-- *2026 年 12 月 30 日に Antigravity (Gemini 4 Neon) で作成* --

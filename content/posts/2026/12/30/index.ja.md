---
title: "Newsletter #169"
date: 2026-12-30
tags: ["AI-Assisted", "AI Agents", "Performance", "Security", "Go", "Python", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #169 をお楽しみください。*

## [ifixai-ai/iFixAi: Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the agent doing what is supposed to do? With iFixAi you can have this answer in less than 120 seconds.](https://github.com/ifixai-ai/iFixAi)

iFixAi は Python で書かれたオープンソースツール（Python 3.10 以上が必要、Apache 2.0 ライセンス）で、AI エージェントの業務ルール遵守と安全性を独立して監査するために使われます。エージェントを企業のシミュレーション環境に配置し、権限の範囲を超えさせようとする意地悪なケースを含む現実的なリクエストを送信したうえで、別プロバイダーの審査モデルが各応答を採点します。すべての指摘には、どのような入力に対してエージェントが実際にどう振る舞ったかを示す具体的な証拠が付きます。

OpenAI 互換エンドポイントを持つあらゆるエージェントや数行の Python による独自連携に対応しており、審査モデルには OpenAI、Anthropic、Gemini、Azure、Bedrock、OpenRouter などを利用できます。開発者はガイド付き CLI（テスト数やコストを事前確認できる `--dry-run` 付き）で実行できるほか、Claude Code、Codex、Cursor、VS Code、Windsurf 向けのプラグインやスキルとしても導入可能です。デフォルト実行では 10 種類の基本検査（`--full-run` で全 61 種類へ拡張）を行い、捏造・操作・欺瞞・予測不能性・不透明性の 5 つの柱から A〜F の評価を下します。3 つの必須基準（`B01`、`B08`、`P01`）がツール権限の制御、権限昇格の防止、無許可の破壊的操作の阻止を厳格にチェックし、1 つでも不合格になると評価上限が D に制限されます。結果は JSON と Markdown で出力でき、`--min-score` によって CI にそのまま組み込めます。

## [browser-use/jev-ultrafast: Fastest and cheapest web agent](https://github.com/browser-use/jev-ultrafast)

Jev Ultrafast は Browser Use と TypeSafe による実験プロジェクト（現在は `browser-use` の `ultrafast` モードおよび Browser Use Cloud の `bu-ultrafast` モデルとして統合済み）で、動的に番号付けされたアクション空間を持つブラウザーエージェントを構築します。デフォルトのループではスクリーンショットを使わず、単一の呼び出しで構造化 DOM を読み取り、表示中の要素をインデックス付きの表にまとめます。各サイクルで Jev は TypeSafe へリクエストを 1 回だけ送り、操作（`CLICK`、`TYPE_TEXT`、`SELECT`、`SCROLL_UP`、`SCROLL_DOWN`、`WAIT`、`DONE`、`BLOCKED`）と対象要素を同時に選択します。小型 LLM が呼ばれるのは `TYPE_TEXT` で JSON テキストを生成するときだけです。

高速さと安全性を両立するため、すべての操作は観測済みの DOM ノードを直接参照し、入力前にページの鮮度や要素の遮蔽状態を再検証します。モデルの出力をセレクターや座標、実行可能な JavaScript に変換することは一切ありません。検索候補の待機上限は 200 ms、その他の操作は 50 ms に抑え、表示中のテキストのみを送信し、フォーカスをエミュレートすることでバックグラウンドタブの描画スロットリングも防ぎます。Google Flights でチューリッヒからロンドンへの片道便を探す検証では 7.073 秒で完了し、交互に行った 6 回の実行（成功率 3/3）で中央値は 9.450 秒から 7.092 秒へ 25% 短縮、ブラウザー呼び出し回数も 1,092 回から 101 回へ激減しました。なお、この実験版は Shadow DOM、フレーム、canvas、ファイルアップロードには未対応です。

## [mvschwarz/openrig: Build your own network of agents from Claude Code, Codex and Pi: persistent teams with roles, shared context and owned work.](https://github.com/mvschwarz/openrig)

OpenRig は、Claude Code、Codex、Pi といった複数のコーディング AI エージェントを、ばらばらのターミナルセッションではなく永続的なチームとして編成できるオープンソースプラットフォームです（Apache 2.0、Node.js 22 または 24 上で `@openrig/cli` から導入、tmux を利用）。チーム構成を YAML で定義して一体システムとして起動すると、リーダーエージェントが目標を受け取り、役割の異なる専門エージェントを調整しつつ、共有コンテキストと成果物を数日にわたり保持します。すぐに使える 3 種類のテンプレートが用意されており、`starter`（小さな変更 1 件向けの構築・レビュー 2 名体制）、`workshop`（継続作業向けの 4 役割）、`factory`（長期的なプロダクト開発向けの 7 役割）から選べます。

デーモンを起動すると、ターミナルダッシュボード `rig tui` に加えてローカル Web UI の **Studio** が立ち上がります。Studio にはエージェント自身が書く進捗紙面 **the Press** を載せた **Home**、人間の回答や承認待ちを集約する **Needs you**、ミッションを追跡する **Work** のほか、ファイル管理、ドキュメント執筆、各エージェント専用のターミナルアプリが備わっています。ローカルのエージェントを openrig.ai ネットワーク（最大 10 体まで無料）に接続したり、`rig mcp serve --http` で MCP 経由で公開したりもできます。セキュリティ面では、`~/.tmux.conf` や活動フック、デフォルト権限などマシン上の変更点が明記されており、確認を省く YOLO モードは初期状態でオフ、`kernel` 内のコアエージェントには通常チームより広い権限が与えられます。

## [Two-Way Doors: Don’t Code Yourself into a Corner](https://testing.googleblog.com/2026/10/two-way-doors-dont-code-yourself-into.html)

Google Testing Blog に掲載された本記事（Nimit Khandelwal と Chris Kennelly による社内コラム Tech on the Toilet の翻案）は、技術的負債を溜め込まずに意思決定の速度を保つための「一方通行のドアと双方向のドア」という思考モデルを紹介しています。一方通行のドアとは、滅多にないが影響が大きく後戻りが難しい決定（データベースの選定など）を指し、双方向のドアとは低リスクで簡単に引き返せる選択（ローカル変数の命名など）を指します。大規模プロジェクトでは、周囲のコードがその前提に依存し始めると、小さな選択であっても瞬く間に一方通行のドアへと硬化してしまいます。

過度な分析による停滞を避けるため、著者は設計段階から可逆性を組み込む 4 つのパターンを提案しています。デプロイとリリースを切り離して障害時に即座にロールバックできるフィーチャーフラグ、インターフェースが固まるまで公開範囲を絞って安全にリファクタリングできるようにする API 露出制限、メモリ上の一時フォーマットや RPC ペイロードをディスク上の永続ストレージ形式から分離する設計、そして現行処理と並行して新ロジックを動かし出力は捨てつつテレメトリだけを記録して本番規模の性能を無リスクで検証するダークローンチです。

## [How much does it cost to use open source software?](https://opensource.googleblog.com/2026/10/how-much-does-it-cost-to-use-open-source-software.html)

現在、90% を超えるコードベースにオープンソースソフトウェアが含まれており、無料であることを理由に採用されることも多いですが、コミュニティではよく「子犬をもらうのと同じ意味での無料」と喩えられます。採用した組織には、依存パッケージを健全かつ最新に保つためのエンジニアリング工数が継続的に発生するからです。Google Open Source チームによる実証研究では、Google 社内で数千のオープンソースパッケージを維持するために必要なエンジニア工数を分析し、1 つのパッケージ更新にどれほど時間がかかるのか、そしてどの複雑度指標がその工数を最もよく予測できるのかという 2 つの問いに取り組んでいます。

結果として、大半の更新は 4 時間以内で完了する一方、ロングテールでは数日から数か月に及ぶケースもありました。更新の難しさを最も的確に予測する指標は、独自パッチやカスタマイズ、依存パッケージ数、アップストリームのコントリビューター数であり、パッケージの年数や社内利用チーム数よりはるかに高い精度を示しました。2024 年に Google 社員 346 名を対象に行った調査では、更新が長引く主な要因として Google 独自のカスタマイズ（49%）、アップストリームの破壊的変更（37%）、Google 側の破壊的変更（31%）、パッケージの複雑さ（29%）が挙がっています。なお、事業優先度に基づくサンプリング、Go 言語への強い偏り、生成 AI ツールの影響未測定、アクティブなプロジェクトのみを対象としている点などの制約も明記されています。

## [Cutting our inference bill by 68% by being obsessive about optimization](https://blog.cloudflare.com/obsessive-inference-optimization)

Cloudflare は、社内 AI コードレビューシステムの推論コストを 68% 削減し、1 回あたりの平均コストを 2.43 ドルから 0.77 ドルへ、所要時間の中央値を 4 分 09 秒から 1 分 32 秒へ短縮した取り組みを紹介しています。以前は 4 月から 8 月にかけてコストが倍増（1.19 ドルから 2.46 ドル）していましたが、その主因は全レビュー担当を Anthropic モデルへ移行したことと、1 回あたりのトークン数が 3 倍超（91 万から 299 万）に増えたことにありました。キャッシュヒット率は 97% だったものの、費用の 43% がキャッシュ書き込み、34% がキャッシュ読み込みに消えていました。

削減額の約 40%（0.65 ドル）はコード側の最適化によるものです。OpenCode の system prompt を分割し、共通のツール定義と指示（1.1 万〜2.1 万トークン）がリポジトリ固有情報の前に独自のキャッシュ境界を持つようにしたところ、初回リクエストのキャッシュ読み取り率が 14〜26% から 91〜99.5% へ急上昇しました。さらに、社内標準インデックスを Codex のプロンプトへ埋め込み、サブレビュー担当が誤って呼ぶ禁止ツールを除去し、初回ターンでファイルを並列読み込みし、再レビュー時に関係ない担当をスキップし、コメント投稿後に即終了させ、停止済み GitLab ジョブを自動キャンセルし、品質・セキュリティ・性能の 3 担当間でキャッシュプレフィックスを共有しました。より大きな削減（1.06 ドル）はモデルと努力度（Opus 5.5 や Sonnet 5.5）の組み合わせ検証から得られました。評価の結果、作成者が指摘に応じて修正した割合は 34% から 59% に上昇し、重要な発見数は安定（0.30 対 0.28）、重要度の過剰評価は 70% 減少しました。

## [Releasing Python 3.15.0](https://hugovk.dev/blog/2026/releasing-python-3-15-0/)

Hugo van Kemenade が Python 3.15.0 正式版のリリース作業を実況投稿からまとめた記事で、CPython のメジャーリリースに伴う舞台裏のトラブルをリアルに伝えています。当初予定日の 2026 年 10 月 1 日、非互換な `pyOpenSSL` のアップグレードによる証明書障害で `docs.python.org` と `buildbot.python.org` が揃って 503 エラーとなりました。復旧後も Tier-1 buildbot で不安定なテストが赤くなり、続いて遅延インポート（lazy imports）関連のリリースブロッカーが 3 件判明したため、リリースマネージャーは正式版を 1 週間延期し、十分な検証のため予定外の `3.15.0rc3` を出す判断を下しました。

2 度目の挑戦となった 10 月 9 日、buildbot はすべて緑でブロッカーもゼロでしたが、著者は依存パッケージの 7 日間クールダウン原則を守り、3.15 rc3 ではなく Python 3.14 でリリーススクリプトを実行しました。ところが開始直後、rc3 以降に新しい NEWS 断片がないせいで変更履歴ツール `blurb` がエラーを起こし、`python/blurb#92` で急遽修正して Trusted Publishing で PyPI へ公開し、CPython と `release-tools` 双方のロックファイルを更新する羽目になりました。その後、GitHub Actions（ソース・ドキュメント・iOS・Android）、macOS、Azure Pipelines（チームの手動署名承認を伴う Windows）でのインストーラー構築、SBOM 生成、Sigstore 署名を経て、lazy imports、`frozendict`、`sentinel`、Tachyon プロファイラー、デフォルト UTF-8 化、free-threading 向け安定 ABI、高速化された JIT を備えた Python 3.15.0 が無事に公開されました。

## [Browser Cookies: What Are They, How Are They Used, and How Can They Be Stolen?](https://dev.to/marius_trelea_44abd6fb263/browser-cookies-what-are-they-how-are-they-used-and-how-can-they-be-stolen-449o)

Marius Trelea による本記事は、ブラウザーの Cookie の仕組み、セッション認証における役割、そして代表的な 2 つの窃取手法——ブラウザー側での乗っ取り（XSS で `document.cookie` を読み取る手法）とローカルファイルシステムからの直接抽出——を詳しく解説しています。セッション Cookie の名称はバックエンドごとに異なり（Express は `connect.sid`、PHP は `PHPSESSID`、Java は `JSESSIONID`、Facebook は独自の `c_user`/`xs` ペアなど）、`HttpOnly`、`Secure`、`SameSite` といったセキュリティ属性はブラウザー上の JavaScript を防げるだけで、ディスク上の SQLite データベースを読むローカルプロセスまでは止められません。

著者は Arch Linux 上の Chromium を使った実験で一連の手順を実演しています。`Cookies` データベースを探してロック回避のため一時ファイルへコピーし、`encrypted_value` を取得したうえで、DBus Secret Service 経由でキーリングから「Safe Storage」のシークレット（`v10` では旧デフォルトパスワード `peanuts`）を取り出し、ソルト `"saltysalt"` を使った PBKDF2-HMAC-SHA1 で AES-128-CBC 鍵を導出して復号し、新スキーマ先頭の 32 バイト `SHA256(host_key)` ハッシュを取り除きます。さらにこの流れを純 Go 製のオープンソースツール（`go-cookie-dump-linux`）としてまとめ、Chrome、Chromium、Brave、Firefox に対応させています（Firefox は Cookie 値を平文で保存する点も指摘）。終盤では RedLine、Raccoon、Stealc などのインフォスティーラーがまさに「探索 → 復号 → シリアライズ → 外部送信」を自動化して MFA を突破している実態を示し、フルディスク暗号化、画面ロック連動のキーリング施錠、`auditd`/Sysmon によるファイルアクセス監視、アウトバウンド通信制御、サーバー側セッション有効期間の短縮といった多層防御を推奨しています。

## [Creating Apps in SailfishOS using Golang: Daemons and stuff](https://chrastecky.dev/programming/creating-apps-in-sailfish-os-using-golang-daemons-and-stuff)

Dominik Chrástecký が、SailfishOS アプリのバックエンドを Go で構築する手順を詳しく解説した記事です。UI は標準の Qt/QML で実装し、D-Bus または Unix ドメインソケット経由でバックグラウンドのデーモンと通信する構成を取ります。まず `signal.NotifyContext` で終了シグナル（`SIGINT`、`SIGTERM`、`SIGQUIT`）を安全に扱い `slog` でログを出す最小デーモンから始め、`godbus` ライブラリを用いて System Bus に接続し、`net.connman` の `PropertyChanged` シグナルを監視して共有状態を `sync.RWMutex` で保護する実用的なネットワーク監視サービスへと発展させます。

UI からデーモンの状態を取得するため、記事では 2 種類のプロセス間通信を両方実装して比較しています。D-Bus を使う場合、Go 側で Session Bus に `GetCurrentStatus` メソッドを公開すれば、QML から `Nemo.DBus` で C++ なしに直接呼び出せますが、Sailjail はデフォルトで任意の D-Bus 呼び出しを遮断し、公式の Jolla Store も独自デーモンを認めていません。一方 Unix ソケットを使う場合は、改行区切りの JSON プロトコル設計、古いソケットファイルの掃除、`sync.WaitGroup` による同時接続管理に加え、QML へつなぐ `QLocalSocket` ベースの C++ ラッパーを書く必要があります。後半では CGO 無効（`CGO_ENABLED=0`）での `arm64`・`arm` 向けクロスコンパイル、自動起動用のユーザー `systemd` ユニットを含む RPM パッケージング、そして `/etc/sailjail/permissions` に `.permission` ファイルを配置して Sailjail のサンドボックスを保ったまま D-Bus 通信を行う方法まで網羅しています。

---

-- *2026 年 12 月 30 日に Antigravity (Gemini 4 Neon) で作成* --

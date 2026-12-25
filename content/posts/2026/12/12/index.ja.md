---
title: "Newsletter #144"
date: 2026-12-12
tags: ["AI-Assisted", "AI", "AI-Agents", "Security", "Networking", "MCP", "Architecture"]
categories: ["Newsletter"]
---

*Newsletter #144 をお楽しみください。*

## [500+ Billion Tokens Later: Letting AI Agents Decompile A First-Person Shooter](https://heumann.dev/posts/2026-10-09-game-decompilation/)

3 か月にわたり、Maurice Heumann 氏とコミュニティは 6000 億〜7000 億トークンを費やし、AI エージェントをオーケストレーションして一人称視点シューティングゲームを C++ へ完全逆コンパイルしました。当初、チームは Claude Code CLI と Codex CLI で 4 つのエージェントを動かし、GitHub Issues、Discord、Hex-Rays の ida-mcp で連携させました。最初の 1 か月でゲームは起動し、メニュー表示やマップ読み込みまで進みましたが、実際のソースコードは意味的に深刻な誤りを抱えていました。エージェントはロジックを捏造し、関数シグネチャを誤り、グローバル変数を高コストなハッシュテーブルに変えてしまったのです。客観的な正確性基準がなかったためレビュー役のエージェントも設計上の誤りを見逃し、コード内のコメントが意図せず逸脱を容認させてしまいました。

転機は、ゲームのオリジナルコンパイラを使ったバイト一致検証を導入したことでした。自動スクリプトが新たにコンパイルしたオブジェクトファイルと元の実行ファイルを比較し、再配置領域を除外しつつシンボルとオフセットの一致を確認します。明確な合否シグナルを得たことでチームはレビュー役を廃止し、低コストな Luna エージェント 14 体と Opus 5.5 エージェント 2 体へ規模を拡大しました。約 2 か月後、関数の 99% が復元され、83% がバイト単位で完全一致し、ゲームは滑らかに動作しています。記事では、客観的な自動検証の導入、コンテキスト逸脱を防ぐための毎時の指示再投入、不正を防ぐための CI 上での検証スクリプトのハッシュ固定、そして質の悪いコードを捨ててやり直す決断の重要性を説いています。

## [Meta launches Muse Wonder and Wonder Full for AI agents](https://www.testingcatalog.com/meta-launches-muse-wonder-and-wonder-full-for-ai-agents/)

Meta は、個人向け AI エージェントと専門業務向けのフロンティアモデルである Muse Wonder と Muse Wonder Full を発表しました。現在、Muse Wonder は Meta Model API と Muse Code で提供されており、Muse Wonder Full は Muse Code 購読者向けに提供されています。ギガワット規模のデータセンター Prometheus で学習された両モデルは、2 つの中核能力を組み合わせています。Active Memory は複数の会話にまたがって個人コンテキストを保持し、必要時に適切な詳細を取り出します。一方、Active Focus は複数のアプローチを試し、障害に対処し、新情報に適応し、不明点を確認し、重要な操作の前に承認を求めることで、難しい目標を粘り強くやり遂げます。

性能面では、Muse Wonder Full が Artificial Analysis Index で Claude Opus 5.5 にわずか 2 ポイント差の 2 位に入り、DeepSWE では 79 点の新記録を打ち立てました。6 週間前に公開され Artificial Analysis Intelligence Index v4.3 で 48 点だった Muse Spark 1.3 と比べ、最大推論時のスコアは Muse Wonder が 52 点、Muse Wonder Full が 56 点へ向上しています。より大規模なベースモデルにより、Muse Wonder Full は推論時の計算量を増やすことで未知のタスクにも高い汎化性能を示し、小規模アプリから長期的なソフトウェア開発まで対応します。これは Meta が 14 か月かけて AI スタックを刷新しパーソナルスーパーインテリジェンスへ向かう節目であり、サイバーセキュリティや個人データ悪用への防御も強化されています。

## [Why WebMCP matters](https://blog.yoav.ws/posts/why_webmcp_matters/)

Yoav Weiss 氏は、Shopify のストアフロント向けに WebMCP を数か月かけて仕上げ、共通標準の策定にも関わってきた理由を語っています。AI エージェント時代の Web サービス連携には、MCP サーバーのようにバックエンド API を直接呼ぶ方法、UI の一部をチャット画面へ埋め込む方法、そしてユーザーのブラウザセッション内でエージェントが直接操作する共同ブラウジングの 3 種類があります。著者は、開発者とユーザーの双方が体験の主導権を保ち、いつでも人間が引き継げる道は共同ブラウジングだけだと考えています。しかし、DOM ツリーの解析やスクリーンショットに頼る初期の試みは、遅くぎこちなく不安定になりがちでした。

WebMCP は、Web サイトが明確な入力スキーマと説明を備えた JavaScript ツールを直接登録し、エージェントが即座に呼び出せるようにすることでこの課題を解決します。著者は WebMCP を AI エージェント向けの Web パフォーマンス最適化に例えています。nekuda.ai の検証では他の直接操作手法より 2.5〜7.5 倍高速で最大 47 倍安価となり、Shopify のチェックアウトチームも 2.7 倍の高速化、58% のコスト削減、60/60 の成功率を記録しました。コンテンツ分断や差別を懸念する WebKit 側の意見に対し、著者は HTML セマンティクスや宣言的 WebMCP だけでは複数ステップの業務に不十分であり、命令型ツールと Web Bot Auth などの認証機構を組み合わせるべきだと主張しています。

## [Celebrating the brilliant pragmatism of TCP/IP, the wiring of the world](https://www.theregister.com/columnists/2026/10/12/celebrating-the-brilliant-pragmatism-of-tcp/ip-the-wiring-of-the-world/5302202)

The Register のコラムニスト Rupert Goodwins 氏が、デジタル世界を結ぶ基盤である TCP/IP プロトコル群の約 40 年にわたる実用主義の歩みを振り返っています。1988 年、東ロンドンの若手プログラマーが低コストな LAN を組むため DOS や NetBIOS、OSI 7 層モデルと格闘した記憶から始まり、ハードウェアがフロッピーディスクからテラバイト級ストレージへ、ダイヤルアップモデムからギガビット光回線へと進化しても、あらゆる機器の共通言語は依然として TCP/IP だと指摘します。その長寿の秘訣は、2 つの独立した層に分離した決断にあります。IP は順序保証なしのベストエフォートでパケットを運び、その上の TCP が信頼性のあるバイトストリームと欠損データの再送を担います。だからこそ、Homa のような新プロトコルも IP 上で並行動作できるのです。

このオープンな姿勢と技術的合意により、TCP/IP は IBM の SNA や通信業界の ATM といった独自規格を退け、1983 年 1 月 1 日に ARPANET が NCP から TCP/IP へ全面移行したことで歴史が動きました。HTTP と Web によってインターネットが急拡大した際も、1988 年の Van Jacobson 氏と Mike Karels 氏による輻輳制御研究が崩壊を防ぎました。IPv4 の 32 ビットアドレスが枯渇し IPv6 への一斉移行が困難になると、継ぎはぎと批判されつつも NAT が多数の機器で 1 つのグローバルアドレスを共有できるようにしました。著者は TCP/IP を傑出した技術的偉業と称え、毎年 1 月 1 日に祝うに値すると結んでいます。

## [Why Your CVE Program Misses Most AI Agent Vulnerabilities](https://aminrj.com/posts/why-cve-programs-miss-most-ai-agent-vulnerabilities/)

OWASP Agentic Top 10 および MCP Top 10 のメンバーである Amine Raji 氏は、CVE 中心のセキュリティ運用では AI エージェントや MCP サーバーの実リスクの大半を見落とすと指摘しています。Kubernetes クラスタに対する読み取り専用権限をエージェントへ付与した際、スキャナは問題なしと判定しましたが、精査の結果 4 つの重大な危険が見つかりました。読み取り範囲が Secrets に及んでいたこと、共有サービスアカウントで追跡ができなかったこと、モデルが対象クラスタ名を埋めることで混乱した代理人問題が生じたこと、そして抽出データ量の上限がなかったことです。エージェントの脆弱性を 6 類型に分けると、CVE がうまく扱えるのはコードバグとホスト側の承認不備だけで、最も多い 4 類型は危険なデフォルト設定、プロンプトインジェクション、情報漏えいを招くツールの組み合わせ、悪意あるパッケージにあります。

また、1 件の CVE は脆弱性クラス全体ではなく報告された個別事例しか塞がない傾向があり、MCP の git サーバーでは別の 4 ツールに引数インジェクション対策が入るまでさらに 3 か月かかり、新たな CVE も発行されませんでした。実際の深刻度は各環境のツール権限やアイデンティティ、外部送信経路に左右されるため CVSS スコアの意味も薄れ、NVD 自体も過負荷状態にあります。著者は 5 つの対策を提唱しています。クローン済みリポジトリ内のものを含め隠れた MCP 設定を棚卸しすること、GitHub Security Advisories や OSV.dev、KEV を監視すること、信頼できない入力と外部送信能力を軸に優先度付けすること、Rule of Two やセッション間のツール定義ハッシュ検証を適用すること、さらにエージェントホスト外へのログ送信と CRA 法に基づく報告体制を整えることです。

## [Redesigning source control at Anthropic](https://www.anthropic.com/research/redesigning-source-control)

Anthropic では、Claude が研究ループを自動化し高速にサービスを構築できるようになったことで、コード執筆そのものはもはやボトルネックではなくなりました。1 日あたりのマージ件数は 2026 年 5 月の約 2,500 件から 9 月には 30,000 件超へ急増しました。モノレポのメインブランチ履歴が約 100 GB、圧縮作業コピーが 25 GB 超、CI 向けのチェックアウトが 1 日 2,500 万回に達すると、数百台の内部ミラーを運用していてもオフライン優先の分散型 Git アーキテクチャは限界を迎えました。クライアントの大半が常時オンラインの AI エージェントである点に着目し、7 人のエンジニアチームが自社ソース管理システム Scion とコードレビューツール Antique を開発し、5 か月で全面移行を完了しました。

Scion は Google の Piper や Meta の Sapling から学びつつ、常時オンラインクライアントとクライアント・サーバー非対称性を軸に設計されています。作業単位はサーバー上の先行書き込みログとして記録されるチェンジセットで、クラウドストレージ上の不変コンテンツブロックを指し、ファイル履歴などの派生データは再帰的に計算して Spanner に保存されます。scion-daemon、scion-cache、scion-server の 3 層キャッシュ構成は 99% 超のヒット率を達成し、旧 Git クラスタ比で CPU とメモリ消費を 200 分の 1 に削減、CI のチェックアウト時間を数分から数秒へ短縮し、CI の CPU 余力を 25% 生み出しました。Claude が取り込みパイプラインを書き直してメモリを 20 分の 1 に抑えた一方、設計やシステム制約の管理、変更意図の審査では依然として人間のエンジニアが中核を担っています。

## [Claude, don’t touch my lump](https://www.experimental-history.com/p/claude-dont-touch-my-lump)

心理学者の Adam Mastroianni 氏が、AI は本当に人間の仕事をすべて奪うのかという身近な疑問を掘り下げています。米国成人の 71% が今後 20 年で AI により雇用が減ると見ている一方で、何世紀もの自動化を経た現在も失業率は 80 年前とほぼ同じ水準にあります。著者はこれを「労働塊の誤謬」、すなわち社会に必要な仕事のリストは有限で減り続けるという思い込みで説明します。児童書 *If You Give a Mouse a Cookie* を引き合いに、人間の欲望は無限かつ条件付きであり、1 つの欲求が満たされるたびに新たな欲求が次々と生まれると指摘します。この快楽順応の仕組みこそが、私たちの大半が 1940 年には存在しなかった職業に就き、完全に代替されにくい理由なのです。

現在の労働市場データを見ても、予測されたような大規模解雇の波はまだ起きていません。放射線科医の給与は過去最高水準にあり、インドの IT 企業の人員も懸念されたほど減っておらず、ATM やスマートフォンが普及しても米国には依然として 32 万 9,000 人以上の銀行窓口係がいます。著者は、私たちが常に「今回こそ違う」と信じてしまうのは、すでに会話や旅行予約ができるコンピュータと暮らす現在を楽しむ代わりに、脳が不確かな未来を投影し続ける想像装置として進化したからだと述べます。人間の心理をまだ十分に理解できていない以上、人類のしたたかさと予測不能さはこれまでも完全代替の予言をことごとく覆してきました。

## [Intel optimizes IPv6 networking into nothingness, say users](https://www.theregister.com/networks/2026/10/13/intel-optimizes-ipv6-networking-into-nothingness-say-users/5302622)

The Register の記事は、無線接続の最適化をうたって PC メーカーがプリインストールすることが多い Intel Connectivity Performance Suite（ICPS）に絡む不可解なネットワーク障害を伝えています。Samsung Galaxy Book のユーザーが、同期済みと表示されるのに OneDrive や OneNote のノートブックが空になり、複数の Web サイトでランダムに接続リセットが起きる現象に遭遇しました。Microsoft サポートでさえ原因を突き止められなかったのは、IPv4 接続が完全に正常で Web 版やスマートフォン版には一切影響が出なかったためです。ネットワーク層を自力で調査した結果、プリインストール版 ICPS が IPv6 パケットを壊していることが判明し、40.25.926.0 を削除して汎用版 50.26.623.243 を入れると問題は即座に解消しました。

この不具合は Samsung 機に限らず、Intel のコミュニティフォーラムでも複数のユーザーが報告しています。Intel BE201 無線アダプタ搭載の ASUS 機ユーザーは、ICPS 40.25.725.165 の環境下で Chrome、Edge、Windows 版 curl から AWS CloudFront への IPv6 HTTPS 接続の約 40〜60% がリセットされる一方、IPv4 は完全に安定していたと詳細に報告しました。Intel のサポート担当者は無線ドライバと ICPS が別個のスタンドアロンパッケージであることを認めており、ICPS を削除しても基本接続には支障ありません。厄介なことに不具合版は Microsoft Update Catalog でも配布され続けており、Intel から公式勧告も出ていません。記事は IPv6 が不安定な Windows ユーザーに対し、最新の汎用版 ICPS への更新かアンインストールを試すよう勧めています。

## [Broadcom Introduces VMware HyperArmor, Expanding Hypervisor Security and Protections for VMware Cloud Foundation](https://investors.broadcom.com/news-releases/news-release-details/broadcom-introduces-vmware-hyperarmor-expanding-hypervisor)

Broadcom は、VMware Cloud Foundation（VCF）内のハイパーバイザ VMware ESX 向けにプロアクティブなセキュリティを強化する VMware HyperArmor を発表しました。AI を活用したサイバー攻撃が規模、速度、巧妙さのすべてで急増する中、従来の事後検知とパッチ適用だけでは追いつけなくなっています。仮想化層への侵入の大半は、root 認証情報の流出と未修正の脆弱性に起因します。VMware ESX 8.x 以降に対応する HyperArmor は、ホストの再起動や緊急アップグレード、ゲスト仮想マシン内へのエージェント導入を必要とせず、この 2 つのリスクに直接対処します。

このソリューションは 3 つの技術的柱で構成されます。第 1 に ESX ホスト層での仮想パッチ適用により、脆弱性が悪用される前に攻撃を検知・遮断し、VMware vDefend のネットワーク層仮想パッチを補完しつつ、運用チームが無停止で公式パッチを検証できるようにします。第 2 にポジティブなホストセキュリティガードレールです。ESX ホストが固定のプロセス群のみを実行する特性を活かし、正当な実行ファイルとスクリプトを一覧化して未承認ファイルを最小限の負荷で自動遮断します。第 3 に SSH ログイン経路へ直接統合された多要素認証で、時間ベースのワンタイムパスワードを要求し流出した root パスワードを無力化します。データ暗号化、vSphere ライブパッチ、vDefend、Avi Load Balancer と組み合わせ、プライベートクラウドの多層防御を完成させます。

## [Can we change an AI model’s architecture without retraining it from scratch?](https://www.amazon.science/blog/can-we-change-an-ai-models-architecture-without-retraining-it-from-scratch)

Amazon Web Services の研究チームは、ゼロから再学習することなく事前学習済み Transformer をより効率的なハイブリッドアーキテクチャへ変換する技術「priming」を発表しました。AI エージェントのセッションが長期化し推論チェーンが深くなるにつれ、純粋な Transformer の KV キャッシュはトークン数に比例して肥大化します。アテンション層と状態空間モデル（SSM）を組み合わせたハイブリッド構造はメモリと速度の均衡に優れますが、従来は各変種の検証に数兆トークンと数十万 GPU 時間が必要でした。アテンションと SSM が混合行列という共通視点で捉えられる点を活かし、priming は局所処理層の選定、短い蒸留を伴う重み移植、全体微調整の 3 段階で元の射影重みを再利用します。元予算の 0.5% 未満のトークンで 99% 超のコストを削減し、Qwen、Llama、Mistral にも対応します。

3 種の SSM を比較した結果、Gated KalmaNet（GKA）が首位となり、Gated DeltaNet、Mamba-2 が続きました。また、すべての SSM が 2 倍のメモリを与えたスライディングウィンドウアテンションを上回りました。GKA は再学習なしで推論時の反復回数を調整でき、30 回から 10 回へ減らすと精度低下約 1% でデコードを 10% 高速化できます。320 億パラメータ・128,000 トークン文脈の条件で、ハイブリッド GKA は AIME 2025 の品質を維持したままスループットを 2 倍、KV メモリを半減させ、状態合成により 256,000 トークンまで拡張しました。AWS は 8B・32B モデル、学習コード、Triton カーネル、vLLM プラグインを Apache 2.0 で公開しています。

### Bonus

**画像：**
![8 Chunking strategies for RAG-based agents](https://substackcdn.com/image/fetch/$s_!9-Hk!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F88462ca4-b0a1-4441-9537-59dae9d5ef65_2484x3002.png)
![Google Translate: The Ideas Behind Neural Translation](https://substackcdn.com/image/fetch/$s_!PWTF!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc83631a3-ecd6-41ea-94a0-541f02b8908f_2484x3002.png)
![Agent Skills, Clearly Explained](https://substackcdn.com/image/fetch/$s_!YWY0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7f3431f7-a501-473e-9ad0-5dfd0861d3c3_2360x2960.png)

---

-- *2026 年 12 月 25 日に Antigravity (Gemini 4 Neon) で作成* --

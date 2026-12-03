---
title: "Newsletter #65"
date: 2025-12-08
tags: ["AI-Assisted", "Engineering Leadership", "Incidents", "Linux", "Build Systems", "Claude Code", "AI Coding"]
categories: ["Newsletter"]
---

*~~最近、OpenRouter の無料モデルは使えたり使えなかったりして不安定です。残高が数ドルあるので、今日のうちに使い切って iFlow に乗り換えます（iFlow が無料でなくなるまで :v）。~~ Newsletter #65 をお楽しみください。~~この記事は [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[OpenRouter](https://openrouter.ai)、[Anthropic: Claude Sonnet 4.5](https://openrouter.ai/anthropic/claude-sonnet-4.5)（今回はいいモデルです、へへ）で作成しました。~~*

## [Scaling Engineering Teams: Lessons from Google, Facebook, and Netflix](https://greenido.dev/2025/09/25/scaling-engineering-teams-lessons-from-google-facebook-and-netflix/)

Google、Facebook、Netflix で 10 年以上エンジニアリングを率いた Ido Green は、10 人から 1,000 人超に拡大するときにチームがうまくいくか崩れるかは、体系的に目標を立てること、コード品質を徹底すること、文化を意識して育てることの三つで決まると考えています。Google では野心的な OKR を立て、各チームに 3〜5 個の目標と 2〜4 個の測定可能な成果を設定します。理想は 60〜70% の達成で、100% なら目標が低すぎます。Facebook ではすべてのコード行がレビューされ、リポジトリの各部分に責任者がいて、新しいコードには 80% 以上のテストカバレッジが求められます。Netflix は Chaos Monkey でサーバーをランダムに停止してあえて障害を起こし、障害対応を演習し、まず利用者の 1% にカナリアデプロイします。

文化の面では、Google は月に一度、午後を実験に充てます。Facebook では新人が 6 週間のブートキャンプでシステム全体のバグを直してから、所属チームを自分で選びます。Netflix は優秀な人を雇い、高い報酬を払い、大人として扱います。著者は、デプロイ頻度や復旧時間など四つの DORA 指標を追うよう勧めます。最大の教訓は、英雄頼みの文化、手作業、口伝の知識は 10 人なら回っても、100 人では破綻するということです。規模を広げられるのは、仕組み、文書、自動化、明確な担当です。表面だけまねず、一貫して実行し、本当に重要なものを測ります。

## [The Trap of Excessive AI Use](https://dpereira.substack.com/p/the-trap-of-excessive-ai-use)

『Untrapping Product Teams』の著者 David Pereira は、AI を使いすぎると腕が上がるどころか凡庸になると述べます。反対しているのは AI 自体ではなく、AI にできるなら自分は気にしなくていいという「何でも自動化しよう」という考え方です。AI で速くはなっても、賢明になるとは限りません。優先順位を AI に決めさせる、製品で何が重要か自分で考えず要求文書を書かせる、じっくり学ぶ代わりに何でも要約させる、実際の調査を AI の見解で置き換える、といった習慣を懸念しています。批判的に考え、人の行動を理解し、前提を疑うのは自分の仕事です。大勢が急いで AI にすべてを任せるほど、そうしない人の価値が上がるのは皮肉です。

Pereira は、メッセージをすべて読み、考える時間を取るためメールを自分で書き、本は一冊ずつ読み切り、手でメモを取り、一度に一つのことをするという「時代遅れ」の習慣を、競争上の強みと見ています。それでも、議事録の下書きや競合機能の整理といった価値の低い作業を速め、代替案を調べ、前提を問い直し、相手に合わせて文面を書き直し、多くの実験案から素早く学ぶには AI が役立ちます。原則は「AI は下書きできるが、決めるのは私」です。作業は任せても、責任は渡しません。AI に決めさせれば、道具を使うことから責任を手放すことへと変わります。

## [How Google, Amazon, and CrowdStrike Broke Millions of Systems](https://newsletter.techworld-with-milan.com/p/how-google-amazon-and-crowdstrike)

Milan Milanović は、非常に大きな規模では単純なバグでも大惨事になりうると示す三つの障害を分析します。2025 年 10 月、us-east-1 の DynamoDB の自動 DNS 管理で競合状態が起き、AWS の 113 サービスが 15 時間影響を受けました。遅れていた DNS Enactor が古い計画で Route 53 を上書きした時に、別の Enactor が「期限切れ」の計画を削除したため、DNS レコードが消えました。確認時点と使用時点のずれによる典型的な TOCTOU です。DNS は約 3 時間で修正されましたが、連鎖した問題はさらに 12 時間続きました。2025 年 6 月には Google Cloud が約 7 時間停止しました。すべての API 呼び出しの入口となる Service Control の新コードに null チェックとフィーチャーフラグがなく、14 日間問題が表面化しませんでした。ところが空のフィールドを持つポリシーを Spanner が数秒で全世界に複製したことで障害が起きました。

三つ目は 2024 年 7 月です。Channel File 291 の更新で CrowdStrike のカーネルモードのインタープリターが配列の範囲外を読み、Windows マシン 850 万台が再起動を繰り返しました。一台ずつセーフモードで手動復旧が必要でした。共通するのは、速度を安全より優先し、単一障害点の影響範囲が大きすぎ、自動復旧の仕組み自体が障害源になったことです。書き込みを原子的にし、復旧にサーキットブレーカーとジッター付きバックオフを組み込み、カナリアで段階的に展開し、全世界に複製する前にデータを検査し、設定もコードと同様にテストする、という教訓です。

## [The Linux Boot Process: From Power Button to Kernel](https://www.0xkato.xyz/linux-boot/)

この記事は、x86 マシンの電源を入れてから Linux カーネルが動き出すまでを、主に従来の BIOS の流れで説明します。UEFI や別のブートローダーでは一部の手順を省くことがあります。通電すると CPU は 8086 の時代からある 16 ビットのリアルモードにリセットされ、`0xFFFFFFF0` のリセットベクターへ移ります。そこにはファームウェアのコードへ飛ぶ命令があります。旧式の BIOS は先頭 512 バイトのセクターが `0x55` `0xAA` で終わるディスクを探します。現代の UEFI はファイルシステムを読み、より大きな起動プログラムをロードできます。GRUB などのブートローダーはカーネルをメモリに読み込み、セットアップヘッダーを埋めてセットアッププログラムに制御を渡します。そこでセグメントレジスターをそろえ、スタックを作り、BSS をクリアし、e820 でファームウェアに RAM マップを問い合わせて、予測可能な環境を整えます。その後、割り込みを無効化し、A20 ラインを開き、最小限の GDT と IDT をロードし、CR0 の PE ビットを立てて 32 ビットのプロテクトモードへ移ります。さらに CR4 で PAE を有効にし、恒等写像のページテーブルを作り、そのアドレスを CR3 に書き込み、EFER の LME ビットを立てて 64 ビットのロングモードへ移ります。

64 ビットモードでは `extract_kernel` が gzip、xz、zstd などで圧縮されたカーネルを展開し、ELF ヘッダーを読んでコードとデータの配置を決めます。既定のアドレスにない場合は再配置を適用し、`start_kernel` にジャンプします。記事は kASLR も説明します。展開側は、initrd など保持すべき領域を避けながら、空きメモリーから物理・仮想ベースアドレスをランダムに選び、攻撃者がカーネルの位置を推測しにくくします。適切な空き領域がなければ既定のアドレスを使います。初心者にも役立つ用語集が付いています。

## [Build System Tradeoffs](https://jyn.dev/build-system-tradeoffs)

Rust コンパイラーのビルドシステムを開発する jyn は、ビルドシステムに関する連載の初回として、複雑なプロジェクトが考慮すべきことを概観します。ビルドしたばかりのプログラムを実行すること（例えば結合テストが `cargo test` の中で `cargo build` を呼ぶ場合）、依存関係を正確に追うこと、対象用のコンパイラー、標準ライブラリ、リンカーを要するクロスコンパイル、動的リンクと静的リンクの選択、安全にキャッシュを使う条件となる再現可能なビルドです。最もありがちな誤りは設定を専用言語に押し込むことだと著者は言います。「宣言的」なビルドは幻想であり、普通のプログラミング言語を使って、ビルドグラフを Ninja のような最小限の形式にシリアライズするほうがよいという考えです。

依存関係を追う方法は四つあります。`gcc -M` のようなコンパイラーの支援があっても、手動で宣言すると間違えやすくなります。常に最初からビルドすれば正確ですが、高くつきます。Bazel、Buck2、Nix のような hermetic ビルドでは宣言した入力しか使えず、リモートキャッシュが使えます。Tup、Ekam などの追跡型ビルドはシステムコールを監視して依存関係を自動で見つけるので宣言は不要ですが、ほぼ Linux に限られ、グラフが事前に分からないため大規模になると難しくなります。正しさを優先すると必ずトレードオフが生まれます。追跡と hermetic ビルドの組み合わせが有望で、通常の言語でビルドルールを書いてグラフに変換する方法は、意外なほど欠点が少ないと著者は結論づけています。

## [How I Use Every Claude Code Feature](https://blog.sshh.io/p/how-i-use-every-claude-code-feature)

Shrivu Shankar は、Claude Code のほぼ全機能をどう使うかまとめました。土台はエージェントの「憲法」となるルートの `CLAUDE.md` です。職場では 13 KB に抑え、エンジニアの 30% 以上が使うツールだけを記載します。手引きを書くより Claude がよく犯すミスを基に対策から始め、文脈を膨らませる `@` での文書の埋め込みは避け、禁止するなら代案も示します。20 万トークンのコンテキストウィンドウでも、制御しにくい `/compact` は避け、`/clear` の後に自作の `/catchup` で変更済みファイルを読み直させるか、Claude に進捗を `.md` ファイルへ書かせて新しいセッションを開きます。カスタムのサブエージェントは、文脈を隠し、人が決めた手順を押しつけるので使いません。代わりにメインのエージェントが `Task(...)` で自分自身の複製を作ります。著者はこれを「Master-Clone」と呼びます。

企業のリポジトリではフックが重要です。テストが通っていなければコミットを止めるフックと、操作は止めず助言だけを出すフックを使います。ファイルの書き込み時に止めると途中でエージェントが混乱するため、避けます。Simon Willison と同様に、単発のプロンプトやツール呼び出しの次に来る「スクリプトを書く」層を正式化する点で、Skills は MCP より重要かもしれないと考えています。MCP は Playwright のような状態を持つ環境への安全な入口に絞ります。最も過小評価されているのは GitHub Action です。コンテナを完全に制御でき、サンドボックスは厳密で、ログもそろうので、定期的に分析して `CLAUDE.md` やツールを改善できます。

## [If you don't tinker, you don't have taste](https://seated.ro/blog/tinkering-a-lost-art)

seatedro は、小さなものをいじって良くしていく「tinkering」を、生涯にわたる学びの手段として紹介します。ギター、美術、武術など何でも試したのに、プログラミングでは長らく試行錯誤をしませんでした。その習慣が身についたのは遅く、今では学びの中心なので、もっと早く始めればよかったと思っています。ゲームのマウス感度を何時間も調整する、好きだからという理由で Linux のウィンドウマネージャーの設定に何日もかける、メカニカルキーボードを分解しキーキャップを替えてスイッチを試す、といった行為です。目標に役立つときだけやる人も、好きだからやる人もいます。理想は両方です。著者は @ludwigABAP の言葉を引き、作って捨てる試行錯誤そのものが練習であり、練習は一時的で、探索的で、日常的であるべきだと述べます。

著者の感覚では、GitHub Desktop ではなくコマンドラインで Git を使うことや、vim のショートカットを知ることは、珍しい技能というより最低限です。ただしバランスも必要で、最後に neovim の設定を変えたのは半年前でした。必要に迫られたわけでもないのに、わずか 1 週間の間に初めて GLSL のフラグメントシェーダー、Rust の手続きマクロ、C++ のテンプレート、Swift のアプリを書き、Helix エディターも使いました。凡庸なものと優れたものを見分ける「センス」は、いろいろ試し、気に入ったものを残し、合わないものを捨てるうちに身につきます。だから、毎日、慣習を疑い、試しては壊してみようという話です。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![10 Key Data Structures We Use Every Day](https://substackcdn.com/image/fetch/$s_!Fxka!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60f07f90-6f22-4b1f-ab2e-d98e8ccc755a_3000x3900.png)
![IP Address Cheat Sheet Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!Nizo!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fffa24eaf-4fc7-4278-a0df-faddb41c765f_2048x2662.png)
![Which Protocols Run on TCP and UDP](https://substackcdn.com/image/fetch/$s_!ZdF6!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fef416976-ae0f-48f5-86e1-0189c0b9be88_2360x2664.png)

**評価：** *うわ、最後の URL を処理していたら上限に達しました。最初は 2 ドル（約 5 万 2,000 ドン）あったのに、URL は 7 件しか処理できなかったので、1 記事あたり約 7,500 ドン。けっこう高いですね :v 結果も今ひとつで、最後の記事を見れば分かるとおり、まだ英語を使いすぎています。自分の AGENTS.md に原因があるのかもしれないので、あとで調整します。とにかく残高を使い切って無料のツールに戻るという目的は果たせました :v では、また次の記事で :D*

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

---
title: "Newsletter #64"
date: 2025-12-06
tags: ["AI-Assisted", "Caching", "Consistent Hashing", "Linux", "Java", "Performance", "Career"]
categories: ["Newsletter"]
---

*Newsletter #64 をお楽しみください。 ~~この記事は [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[iFlow Open Platform](https://platform.iflow.cn)、Qwen3-Coder-Plus[^qwen3-coder-plus] で作成しました。~~*

[^qwen3-coder-plus]: ~~Qwen3-Coder-480B-A35B-Instruct~~

## [Caching](https://planetscale.com/blog/caching)

記事はキャッシュの基本原理を説明します。高速で高価な少量のメモリと、低速で安価な大容量のメモリを組み合わせ、よく参照されるデータを高速な層に置きます。最も重要な指標はヒット率、つまり全リクエストのうち、キャッシュでデータが見つかった割合です。ヒット率が高いほど、低速なストレージにアクセスする回数が減ります。身近な例として、CPU の L1、L2、L3 キャッシュ、ディスクのキャッシュとして使う RAM、新しい投稿は高速なメモリに置き、古い投稿は低速なストレージへ移す SNS が挙げられます。

著者は 2 種類の局所性を分析します。時間的局所性とは、直前にアクセスしたデータにはまたすぐアクセスする傾向です。たとえば直近 48 時間の投稿をキャッシュします。空間的局所性とは、ある要素にアクセスすると、その近くの要素も必要になる傾向です。写真アプリで前後の写真を先読みする例があります。CDN はデータのコピーを利用者の近くに置き、地理的な距離の問題を解消します。キャッシュが満杯になれば、何を削除するか決める必要があります。FIFO は単純ですが効率が低く、LRU は最も長く使われていない要素を削除するので、実際の利用に合います。有効期限付きの LRU は古いデータを自動で削除します。PostgreSQL は shared_buffers と OS のページキャッシュを組み合わせ、MySQL はバッファプールを使います。こうした多層キャッシュでも ACID は保たれます。

## [Consistent Hashing](https://eli.thegreenplace.net/2025/consistent-hashing/)

`hash % N` でデータを N 個のノードへ分配する単純な方法は、ノード数が変わるまではうまく機能します。一つ増減するだけでほぼすべての要素の割り当て先が変わり、システムに高負荷がかかっているときに大量のキャッシュミスが起きます。コンシステントハッシュでは、同じハッシュ関数でノードと要素を円上に配置し、各要素を時計回りで最初に見つかるノードに割り当てます。ノード数が変わっても、配置に偏りがないと仮定すると、移動が必要なのは約 M/N 個の要素だけです。M は要素の総数、N はノード数です。

実装では、離散的な円上のノード位置をソート済みの配列に保持します。ある要素を担当するノードは 1 回の二分探索で見つかるため、高速でキャッシュ効率にも優れます。残る問題は、ランダムな配置によってノード間隔が大きくばらつくことです。20 ノードの例では、ノードによって受け持つ要素数に約 40 倍の差がありました。実ノードを円上の複数の位置に割り当てる仮想ノードで解決できます。実ノードごとに仮想ノードを 10 個設けた実験では、分布が大幅に均等になりました。この技術は Web キャッシュの問題を解くために MIT で生まれ、Akamai の基盤となり、AWS のストレージシステム Dynamo に影響を与えました。

## [How to stop Linux threads cleanly](https://mazzo.li/posts/stopping-linux-threads.html)

記事は、Linux でスレッドを作るよりはるかに難しい、後片づけの機会を残してスレッドを止める問題を扱います。最も簡単なのは準ビジーループ（quasi-busy loop）です。各作業が十分早く終わることを前提に、スレッドが作業を 1 回行うたびにアトミックなフラグを確認します。分かりやすいものの、コードの構造を変える必要があります。`pthread_cancel()` は一見魅力的ですが、重大な問題があります。glibc/libstdc++ のキャンセルは強制アンワインドを使うため、デストラクター内でキャンセルされるなど、`noexcept` の境界を越えると、プログラムが終了する場合があります。また、トランザクションの途中でキャンセルすると、データの整合性が崩れます。

SIGUSR1 などのシグナルとシグナルマスクの制御を組み合わせると、ブロック中のシステムコールを中断できます。ただし、フラグ確認とシステムコールを一体のアトミックな操作にしにくいため、競合状態は残ります。`ppoll`、`pselect`、`epoll_pwait` など、シグナルマスクを指定できる変種がある場合は、この問題を簡潔に解決できます。残るシステムコール向けに、著者は Linux 4.18 から使える rseq（restartable sequences）で、フラグ確認とシステムコールを一つのアトミックなブロックにまとめる手法を紹介します。途中でスレッドが中断されると、カーネルがブロックを中止します。万能な解決策はありません。著者によれば、ほとんどのアプリケーションはフラグを確認するループで足り、I/O の多いコードにはシグナルが適しています。rseq はインラインアセンブリが必要なので、特殊な場合に限ります。

## [Advice for New Principal Tech ICs (i.e., Notes to Myself)](https://eugeneyan.com/writing/principal/)

Eugene Yan は、先を行く人たちを観察し、プリンシパルに昇格したばかりのエンジニアと科学者に向けて 31 の助言をまとめています。下の職位で成果につながった仕事は、ここでは優先度が下がります。信頼を保ち、状況を理解するには技術の現場に近くいる必要がありますが、自らコードを書くのが最善の時間の使い方とは限りません。技術を深く掘り下げる人や部署を横断して影響を及ぼす人など、プリンシパルにもさまざまなタイプがあります。PM、デザイナー、組織文化を育てる人の役割も一部担うことがよくあります。考えが正しいだけでは足りず、周囲に関心を持ち、動いてもらう必要があります。あるメンターによると、提案書 10 件のうち実行に移るのは約 3 件です。

著者は、自分がいなければ実現しない仕事のうち、自分の強みと組織で手が回っていない領域が重なるものを選ぶよう勧めています。時間は、主導（約 50％）、後援（20％）、助言（30％）の 3 つの役割に配分します。影響を広げるには、自分ならどう判断するかを他の人も理解して判断できるようにし、インターンも含めて育成する時間を毎週確保します。会議では質問して他の人が話せるようにし、確かに知っていることと、単に疑問に思っていることを明確に分け、発言が意図せず命令にならないようにします。裁量が増えれば説明責任も増します。考える時間を確保し、組織が自分に頼らずに動ける状態を目指します。

## [How fast is java? Teaching an old dog new tricks](https://dgerrells.com/blog/how-fast-is-java-teaching-an-old-dog-new-tricks)

著者は、新しい Vector API で SIMD 計算を行う粒子シミュレーションを使い、今の Java が Rust と競えるかを調べます。API は「species」という概念で各 CPU のベクトル命令を抽象化し、一度書いたコードを複数のアーキテクチャで実行できるようにします。最適化では、物理計算を UI のイベント処理スレッドから切り離し、並列ストリームの代わりにワーカースレッドを自分で管理しました。ワーカーごとに独自のピクセルバッファーを持たせてから合成することで、複数のスレッドが同時に書き込む際のキャッシュ競合を避けます。

M1 Air では、ほとんどの規模で Rust が依然として約 2 倍速く、たとえば 1 億個の粒子では、1 フレームあたり Rust が約 69 ms、Java が 119 ms でした。Java はヒープ割り当てによる基本コストも高く、Rust のメモリ割り当てははるかに高速でした。ラムダ式と Vector API により Java は大きく進歩しましたが、著者はエコシステムを弱点に挙げています。小さなライブラリをいくつか取り込むだけでも、ビルド環境の設定は面倒です。「老犬も新しい芸を覚えられるが、古いインフラに縛られている」という結論です。

## [50 things I know](https://usefulfictions.substack.com/p/50-things-i-know)

Cate Hall は、人間関係、意思決定、自分自身の成長から学んだ 50 のことを共有しています。人間関係では、気持ちを返してくれない相手を思いやることもでき、見返りを求めず愛せることが利他的であることだと考えています。憧れ、執着、一時の恋心と本当の愛を区別し、人は自分自身が自分にとっての罰なので、復讐が役立つことはめったにないとも述べます。社会的な力学には逆説が多く、自分から見て弱さに見える行動でも、謝らずに行えば、他の人には強さに映ります。

意思決定では、努力に時間を掛ければ成果になるという考えに反論します。片方の方向に判断を誤るほうが、もう片方より高くつくという、結果の非対称性に気づくことを重視します。計画錯誤を完全には補正できないため、見積もった時間と予算は常に 2 倍にするよう勧めます。よりよい意見を持ちたければ、まず意見を持つ数を減らしてみます。いつ諦めるべきかを知るのは貴重なスキルです。あらゆる例外に耐える倫理の教義はないので、著者は何もかも説明しようとする思想を避けます。最後に、長く気分をよくしてくれる唯一のことは人の役に立つこと、10 年後に振り返れば今の自分がどれほど素晴らしかったかに気づくのだから、今からそう考えてもよいのではないか、といった言葉を残しています。

## [Programming Languages That Blew My Mind](https://yoric.github.io/post/programming-languages-that-blew-my-mind/)

David Teller は、プログラミングの考え方を変えた言語を振り返ります。最初は、配列と GOTO/GOSUB による制御フローを備えた Basic です。Turbo Pascal では IDE、デバッガー、構造化プログラミング、モジュールを知り、x86 アセンブリでは、メモリアドレス、レジスター、ハードウェアを直接扱う方法を理解しました。HyperCard はビジュアルプログラミング、自然言語に近いスクリプト言語、ガベージコレクションを紹介してくれました。パラメトリック多相、型推論、パターンマッチング、高階関数を備えた OCaml では、自分がまだ未熟だと感じました。Prolog では、アルゴリズムを書く代わりに、プログラムに考え方を教える宣言型プログラミングを学びました。

実務の分野では、Java の充実した標準ライブラリ、優れたドキュメント、JVM が印象に残りました。Erlang では「失敗させておく」（let it fail）という考え方と、分散システム向けのアクターモデルが印象的でした。Coq は仕様を型に、プログラムを形式的に検証できる証明に変えます。Opalang は複数層へのコンパイルを試み、クライアント、サーバー、データベース向けのコードを自動で分けます。Rust は関数型言語の保証とシステムプログラミングの性能を組み合わせます。著者は、研究用の言語で生まれた多くの考え方が、時間とともに広く使われるソフトウェアに入っていくと強調し、次に本当に画期的なプログラミングモデルが現れるのを待っています。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![Docker vs Kubernetes](https://substack-post-media.s3.amazonaws.com/public/images/9cfa2d94-1602-47c2-8942-b585c1d8d285_2252x2752.jpeg)
![Batch vs Stream Processing](https://substackcdn.com/image/fetch/$s_!P-gB!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8c9090b5-77c7-4f04-88bc-481df27de32d.tif)
![What are Modular Monoliths?](https://substackcdn.com/image/fetch/$s_!f0s-!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb6d1ef48-faea-4d57-b2ea-f8411efc8334_2360x2770.png)
![What is the difference between Process and Thread?](https://substackcdn.com/image/fetch/$s_!MDHC!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7cf3f3a0-726f-47a3-94e4-755fa9aa8036_2196x2319.jpeg)
![How to Debug a Slow API?](https://substackcdn.com/image/fetch/$s_!-jEP!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7885eb0-3b6d-4be3-bbb7-332b3f9fc0e0_2360x2920.jpeg)
![Top Service-to-Service Communication Patterns](https://substackcdn.com/image/fetch/$s_!uW-M!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd7494e44-82ec-43fc-bd7f-eabea7776dd1_2250x2624.png)

**評価：** *全体としては、まずまずの質の記事になりました。ただ、要約は少し長いので、もう少し改善が必要です。*

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

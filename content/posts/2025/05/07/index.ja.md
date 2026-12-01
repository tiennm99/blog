---
title: "Newsletter #20"
date: 2025-05-07
tags: [ "AI-Assisted", "Java", "JDK 24", "Memory Management", "Git", "Vibe Coding", "Algorithms" ]
categories: [ "Newsletter" ]
---

*Newsletter #20 をお楽しみください。*

## [Performance Improvements in JDK 24](https://inside.java/2025/03/19/performance-improvements-in-jdk24/)

Inside.java のこの記事は、JDK 23 と比べた JDK 24 の主な性能改善を、JDK の課題管理システムの項目ごとにまとめています。コアライブラリでは、Foreign Function & Memory API の `MemorySegment::fill`、`copy`、`mismatch` などの一括操作が、メモリ領域が十分に小さい場合に純粋な Java コードで処理されるようになりました。Unsafe 経由でネイティブコードに切り替えるコストがかかりません。文字列の連結では、中間の `MethodHandle` を多数作る代わりに、キャッシュして再利用できる隠しクラス（hidden class）を使います。SHA3 アルゴリズムは、byte 配列と long 配列の変換が減り、最大 27% 高速化しました。ClassFile API への移行も、起動時間への影響を抑えるよう最適化されています。

ランタイムでは、JEP 491 により、`synchronized` ブロック内で待機する仮想スレッドが、キャリアスレッドに固定されず、キャリアスレッドを解放できるようになりました。`synchronized` を使うコードのスケーラビリティが高まります。AVX2 を備えた x64 環境では、`String::indexOf` が約 1.3 倍高速です。Project Leyden の最初の成果である JEP 483（Ahead-of-Time Class Loading & Linking）は AOT キャッシュを用い、記事の例では起動時間を約 42% 短縮しました。JEP 450 は 8 バイトのオブジェクトヘッダーを試験導入し、一般的なワークロードでメモリ使用量を 10〜20% 減らします。RISC-V でも CRC32 や Adler32 などの組み込み関数が増え、文字列比較やバイト順反転が最適化されました。

## [Clean your Memory: From Finalize to Cleaner](https://blog.frankel.ch/java-cleaner/)

Stefano Fago は、Java のガベージコレクター（GC）が管理するのはメモリであり、ソケットやファイルハンドルなどの外部リソースは自動的に解放しないと説明します。管理を誤ると、リソースが漏れ、アプリケーションが徐々に遅くなったり、停止したりします。従来は `finalize()` をオーバーライドする手法がありましたが、このメソッドは非推奨になりました。実行のタイミングを予測できず、オブジェクトの回収に余分な GC サイクルが必要で、意図せず参照を保持してリークを起こすこともあります。専用の Finalizer スレッドは競合の原因にもなりがちです。代替手段は Java 9 からの Cleaner API です。内部では `PhantomReference` とバックグラウンドのデーモンスレッドを使いますが、Reference クラスの複雑さは表に出しません。オブジェクトとクリーンアップ処理を登録すると、オブジェクトが到達不能になった時点で、その処理がキューに入り、バックグラウンドスレッドで実行されます。

Cleaner は `AutoCloseable` と組み合わせられます。`close()` メソッドで `clean()` を呼んで必要なときにすぐ片付け、Cleaner は最後の保険として使います。ただし著者は、try-with-resources や明示的な `close()` の呼び出しで解放できない場合に限って使うべきだと強調します。クリーンアップが非同期で、バックグラウンドスレッドが必要なぶんオーバーヘッドがあるからです。クリーンアップ処理には、対象オブジェクトのフィールドを参照するラムダを避ける必要があります。誤って対象そのものへの参照を保持すると、回収されなくなります。同じ Cleaner で複数の処理が並行して動くことがあるため、処理は短く、ブロックしないようにします。

## [5 Hidden Git Tips for Java Developers](https://www.azul.com/blog/5-hidden-git-tips-for-java-developers/)

Azul のブログで Luqman Saeed は、使い慣れた commit、push、pull 以外に知っておくと便利な Git の機能を、Java プロジェクトの例とともに五つ紹介します。最初は `git bisect` です。バグを持ち込んだ commit が分からなければ、問題のある現在の commit を `git bisect bad`、正しく動く古い commit を `git bisect good <commit-hash>` で指定します。Git が途中の commit を順にチェックアウトして二分探索するので、原因が見つかるまでテストし、最後に `git bisect reset` で終了します。次の `git blame <tên-tệp>` は、各行を最後に変更した人と時刻を表示します。`-L 50,60` で範囲を指定でき、デバッグやリファクタリング前に背景を調べるのに役立ちます。途中で別の作業に切り替えるときは、`git stash` で未コミットの変更を退避し、`git stash pop` で戻します。`git stash list` と `git stash apply <stash-id>` を使えば複数の退避を管理できます。

Maven や Gradle が生成した `.class` や `target/` などの一時ファイルを整理する場合、`git clean -n` で削除対象を確認できます。`-f` は追跡されていないファイル、`-fd` はディレクトリも削除し、`-x` は `.idea/` のような無視対象も含めて削除します。最後に、git hooks は commit、push、merge などのイベントの前後で自動実行されるスクリプトです。例えば、`.git/hooks` の `pre-commit` hook で `mvn test` を実行し、テストに失敗したら commit を中止できます。おまけに、`git checkout -` はブランチ名を打ち直さず直前に作業していたブランチへ戻る方法で、手間も入力ミスも減らせます。

## [Simplify Your System by Challenging the Status-Quo and Learning from Other Ecosystems](https://www.infoq.com/podcasts/simplify-system-learning-ecosystems/)

InfoQ のポッドキャストで、Red Hat の Distinguished Engineer で JBang の作者でもある Max Rydahl Andersen は、Java から 1 年離れて戻ったとき、コミュニティに複雑さが積もりすぎていると気づいたと語ります。「紙で千回切られる」（thousand paper cuts）ように、小さな機能はそれぞれ役立っても、積み重なると負担になります。彼が参加する Quarkus は従来のやり方を逆転させ、大半の処理を実行時からビルド時に移して起動を大幅に速めました。その速度は開発体験も改善します。ホットリロードや継続的なテストが可能になり、Dev Services で PostgreSQL や Kafka を自動起動でき、Dev UI 内のチャット画面から LangChain4J 経由で AI サービスを試せます。

JBang は Python と Node.js から発想を得て、ファイル一つだけで Java を実行できるようにしました。JDK が入っていなければ、それも自動でダウンロードします。もっと簡単にセットアップできる開発環境が見つかるなら、それは JBang のバグだと彼は言います。また、AI はソフトウェアエンジニアリングの基礎やシステム思考に取って代われないと考えています。一方で脆弱性（CVE）の悪用は AI で速くなるため、古いシステムはより頻繁に更新すべきだと指摘します。対談全体を通じたメッセージは、現状を疑い、ほかのエコシステムから学んでシステムをシンプルに保つことです。

## [About "vibe coding"](https://tryingthings.wordpress.com/2025/03/24/about-vibe-coding/)

Sorin Costea は、プログラマーの代わりに AI にコードを書かせる「vibe coding」の流行について手短に書いています。「Vibe coding vs Reality」を読み、疑問に思っているのは自分だけではないと感じました。実際に Java Maven のプロジェクトで Cursor を試すと、クラス一つの名前すら正しく変更できませんでした。クラス名を変えてもファイル名は変えず、頼み直すと新しい名前の空ファイルを作り、同じことが二度起きたそうです。

Hacker News で共有すると、「笑、Java か」のような反応しか返ってきませんでした。Cursor は人気のフロントエンドフレームワーク向けにしか学習されていないのか、それとも支持者が実際の用途を気にしないのかと彼は疑問に思います。結局 Cursor をアンインストールし、「魔法」のような AI ソリューションにはますます懐疑的になりました。ただし、今後変わる可能性は残しています。「でも来年は？ 来年になれば分かります。」

## [Visual-Focused Algorithms Cheat Sheet](https://photonlines.substack.com/p/visual-focused-algorithms-cheat-sheet)

Nick M は先に作ったデータ構造の早見表に続き、実務で使われる重要なアルゴリズムを図中心の早見表にまとめました。各アルゴリズムを身近な例と図で説明します。ソートの章は、単純ですが O(n²) の選択ソートと挿入ソートから始まります。続いて O(n log n) のヒープソートとマージソート、平均 O(n log n) で最悪 O(n²) のクイックソート、Python と Java で使われる挿入ソートとマージソートの混成アルゴリズム Tim Sort を紹介します。探索の章には O(log n) の二分探索と、グラフの深さ優先・幅優先探索である DFS と BFS があります。グラフの章では、最小全域木を求める Prim と Kruskal、最短経路を求める Dijkstra と Bellman-Ford（後者は負の重みも扱えます）、ヒューリスティックを使う A*、そして Union-Find と Ford-Fulkerson を取り上げます。

後半では、文字列探索、データ圧縮と符号化（Huffman、LZ、フーリエ変換、JPEG 画像圧縮）、最適化（シンプレックス法、焼きなまし法）、機械学習とデータサイエンス、セキュリティと暗号のアルゴリズムを扱います。末尾には「14 Patterns to Ace Any Coding Interview」や「5 Simple Steps for Solving Dynamic Programming Problems」などの面接対策資料もあり、面接を控えた駆け出しの開発者に役立ちます。

## Bonus：[ByteByteGo](https://bytebytego.com/) の面白い画像

![3 Steps to Master Your Software](https://substack-post-media.s3.amazonaws.com/public/images/81074d22-5821-4aec-bb2d-0a099d06b6ac_1600x840.png)
![The Ultimate Software Architect Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/67c39b9a-9a91-4e57-9e24-7714b4f806dd_1280x1349.gif)
![How Two-factor Authentication (2FA) Works?](https://substack-post-media.s3.amazonaws.com/public/images/fb1b1cd1-eac3-4b66-a391-9ec73f6c37f3_1280x1502.gif)
![How Amazon S3 Works?](https://substack-post-media.s3.amazonaws.com/public/images/3efae3ad-8c45-4fb2-a79f-6b3387b0751e_1280x1601.gif)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

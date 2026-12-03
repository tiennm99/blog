---
title: "Newsletter #80"
date: 2026-02-03
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Go", "Databases", "Developer Tools", "IntelliJ IDEA"]
categories: ["Newsletter"]
---

*Newsletter #80 をお楽しみください。*

## [The Agent Skills Directory](https://www.skills.sh/)

Skills.sh は、AI エージェント向けのスキルを集めたオープンなディレクトリです。インターフェース設計の手順、React や Next.js のベストプラクティス、コードレビューやデバッグの進め方など、個別の能力をまとめ、コマンド一つでエージェントに導入できます。毎回手探りで始めず、整理された手順の知識を参照できるようになります。

サイトでは累計インストール数のランキングに加え、直近 24 時間のトレンドや注目のスキルを紹介しており、用途に合ったものを探せます。Vercel、Anthropic、Expo、Supabase などのスキル集がある一方、誰でも作成して共有できるコミュニティの仕組みです。新しく始める開発者にとっては、コーディングやテストからデプロイ、運用までの能力をエージェントに手軽に追加できる場所です。

## [Results from the 2025 Go Developer Survey](https://go.dev/blog/survey2025)

Go チームは 5,379 人が参加した 2025 年の調査結果を発表しました。主な発見は三つです。第一に、Go の開発者はベストプラクティスを見つけて適用し、標準ライブラリを使いこなすための支援を求め、言語とツール群にも現代的な機能を望んでいます。第二に、多くの人が情報収集や定型コードに AI コーディングツールを使う一方、満足度は中程度です。第三に、意外なほど多くの参加者が `go build`、`go run`、`go mod` といった基本的なコマンドの説明を頻繁に調べ直しており、`go` コマンドのヘルプに改善の余地があります。

全体では 91% が Go での作業に満足し、約 3 分の 2 は「非常に満足」と回答しました。この傾向は 2019 年から変わりません。主な難点は、Go らしいコードを書くこと、他言語で使い慣れた機能の不足、信頼できるモジュールを見つけにくいことです。AI ツールは 53% が毎日使いますが、「非常に満足」は 13% だけで、主な理由は生成コードが動かないか品質が低いことです。主な用途は引き続きコマンドラインツールと API サービスで、55% が両方を作っています。3 分の 1 超がクラウドインフラのツールを作り、11% が機械学習モデル、ツール、エージェントを扱います。開発環境は macOS が 60%、Linux が 58% で、96% が Linux ベースのシステムにデプロイしています。

## [An Honest Review of Go](https://benraz.dev/blog/golang_review.html)

Rust を使ってきた著者が、小さなプロジェクトで数か月 Go を書いた第一印象を語ります。一番の強みは並行処理です。goroutine とチャネルが言語に組み込まれていて使いやすく、他の並行処理モデルにありがちな「色付き関数」の問題も避けられます。型システムは意図的に単純で、複雑な継承ツリーはなく、構造体の埋め込みも構文上の省略です。型がインターフェースを実装することを明示的に宣言しなくてよいので、`Printf` のような関数やテンプレートライブラリをマクロなしで書きやすくなります。簡潔な構文と、名前の先頭の大文字・小文字で公開範囲を決める規則も気に入っています。

一方で、Go には大きな弱点もあります。本物の列挙型がなく、定数と `iota` で代用しても値を閉じた集合に制限できず、`switch` は網羅性を検査しません。真の不変性もありません。`const` はコンパイル時に決まる値に限られ、`var` で宣言してパッケージ外に公開した変数は誰でも変更できます。また `error` は `Error()` メソッドを持つインターフェースなので、細かなエラー情報が隠れがちです。`errors.Is` や `errors.As` で調べられますが、著者には Rust の列挙型や直和型ほど役に立たないと感じられます。

## [The challenges of soft delete](https://atlas9.dev/blog/soft-delete.html)

ソフトデリートは、テーブルに `archived_at` や `deleted` 列を追加するだけなので簡単に見えますが、後から複雑さが増します。アーカイブされたレコードの 99% は二度と読まれず、不要なデータがデータベースにたまります。すべてのクエリとインデックスで除外を忘れず、マイグレーションでは過去のレコードも考慮する必要があります。復元時も外部システムへの呼び出しが必要な場合があり、単に `archived_at = null` に戻せばよいとは限りません。

著者は PostgreSQL でアーカイブと使用中のデータを分ける三つの方法を挙げます。アプリケーション層で削除時にイベントを発行し、別のサービスに保存させるとデータベースはすっきりしますが、障害時に失われる可能性があり、インフラを追加します。トリガーで削除前の行を JSON 形式のアーカイブテーブルに複製すると、主テーブルをきれいに保てて後片付けも簡単です。Debezium などで先行書き込みログ（WAL）から変更データを取り込む CDC なら、アプリは変えずに済みますが、運用は複雑で、コンシューマーが遅れるとプライマリのディスクが埋まることがあります。DELETE を適用しないレプリカという未検証の案もあります。新しく始めるなら、構成が簡単で追加インフラが要らず、必要に応じてアーカイブを検索できるトリガーを選ぶそうです。

## [I got paid minimum wage to solve an impossible problem.](https://tiespetersen.substack.com/p/i-got-paid-minimum-wage-to-solve)

著者はコンピューター科学の学生で、Albert Heijn のスーパーで床を掃くアルバイトをしていました。ほうきで掃くだけで終わらせず、店内図を格子状のグラフに変え、Processing で視覚的なエディターを作り、焼きなまし法と 2-opt 変換を用いる C++ の経路最適化ツールを書きました。巡回セールスマン問題の一種です。初めの「最適」経路は距離だけならほぼ最短でしたが、急な方向転換だらけで実際には通れません。アルゴリズムは指示には忠実で、問いのほうが間違っていました。コスト関数に曲がるときのペナルティーを加えると少し長くても滑らかで通れる経路になりました。その重みを変えることで、純粋な効率と実用性の間で調整できます。

著者は教訓を他分野へ広げます。ソーシャルメディアのアルゴリズムは幸福より反応を、推薦システムは視聴時間を優先して利用者に陰謀論を 6 時間見せかねません。LLM は正しさより自信がありそうに見えることに最適化され、企業は環境や倫理を無視して利益を追います。核となるメッセージは、間違った問題を解いているなら技術的な正確さに意味はなく、最初に何を最適化すべきか決めることが最も重要だ、ということです。

## [Command completion (..) in IntelliJ IDEA](https://foojay.io/today/command-completion-intellij-idea/)

コマンド補完は IntelliJ IDEA の新機能で、コード補完を拡張し、ショートカットを覚えずにエディターから IDE の操作を探して実行できます。`.` を一つ入力すると API 候補や後置補完と一緒に文脈に合うコマンドが出ます。`..` ではコマンドだけが表示され、一覧内を検索できます。エラーと警告の修正では `Alt+Enter` より選択肢が多く、空行からファイル全体の整形や import の最適化もできます。クラス、メソッド、フィールドの作成、`toString()` の生成、クラスからレコードへの変換にも使えます。

移動、`..rename` での名前変更、メソッドの抽出、ローカル変数の作成、JavaDoc の追加にも使えます。読み取り専用ファイルで使うには、設定で該当項目を有効にします。`..rename` に対する `..change name` のような別名があるコマンドもあり、正確な名前を覚えなくて済みます。コマンド補完はショートカット、後置補完、ライブテンプレートを置き換えるものではなく、補うものです。作業の流れを保ち、操作方法より何をしたいかに集中でき、知らなかった強力な機能も発見できます。

### Bonus

**画像：**
![The Must-Know Fundamentals of Distributed Systems](https://substack-post-media.s3.amazonaws.com/public/images/8d53556e-5fbc-4ceb-ac64-cc5f3b211c5d_2250x2624.png)
![What Happens When You Enter Google.com](https://substackcdn.com/image/fetch/$s_!yb_V!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F16cec58a-02f8-4daf-8669-d1208ac5fc18_2360x2960.jpeg)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!LIIv!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F631f49cf-2eff-4941-ba22-b2c482eb24ec_2360x2960.png)
![Symmetric vs. Asymmetric Encryption](https://substackcdn.com/image/fetch/$s_!gxq4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F11498f7e-5457-425f-9d50-90f5ebc31187_2360x2960.jpeg)
![Network Troubleshooting Test Flow](https://substackcdn.com/image/fetch/$s_!XFaF!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5140ecd2-ac9e-46d1-bde6-00f727309778_800x1003.jpeg)


**動画：**
[What Are AI Agents & How Do They Work?](https://www.youtube.com/watch?v=oP6DS_x5K0Y)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

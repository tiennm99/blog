---
title: "Newsletter #44"
date: 2025-08-03
tags:
  [
    "AI-Assisted",
    "Công cụ lập trình",
    "Cursor",
    "Quy trình phát triển",
    "Kỹ năng chuyên môn",
    "AI Coding",
    "Git",
  ]
categories: ["Newsletter"]
---

_~~前に触れたとおり、今日は Roo Code でニュースレターを書いてみます。次の投稿からは Roo Code + Qwen 3 Coder を使います。~~ Newsletter #44 をお楽しみください。_

## [Cursor Unveils Game-Changing Web App for AI Coding Agents](https://opentools.ai/news/cursor-unveils-game-changing-web-app-for-ai-coding-agents)

AI エディター Cursor を開発する Anysphere は、AI コーディングエージェントをブラウザーで管理できる Web アプリを公開しました。IDE を開かなくても、インターネットにつながる任意の端末から、自然言語でエージェントに作業を割り当て、進捗を確認し、エージェントが作ったコードの変更をマージできます。このアプリは既存の IDE を置き換えるものではなく、補完するもので、公開当初は Pro 以上のプランの利用者が対象でした。

記事は背景にも触れています。Cursor の年間経常収益は 5 億米ドルを超え、Fortune 500 企業の半数を超える企業が利用しています。Anysphere の CEO は、2026 年までに AI エージェントがソフトウェアエンジニア一人の作業量の約 20％ を担うと予測しています。コミュニティの反応はおおむね好意的ですが、大規模なリポジトリを扱えるか、料金やプライバシーはどうかといった懸念は残っています。駆け出しの開発者にとっては、AI エージェントに仕事を割り当て、作業を管理するスキルが、日常業務の一部になりつつあることを示しています。

## [The Heart of Software Engineering Still Beats](https://annievella.com/posts/the-heart-of-software-engineering-still-beats/)

Annie Vella は、AI ツールがソフトウェアの作り方を大きく変えても、仕事の核心にある価値は変わらないと考えています。著者によると、コードを書くことの本質はモデリングです。プロセス、システム、アイデアを頭の中で構造化し、コンピューターが実行できる形で表現します。設計も独立した段階ではなく、コーディング、テスト、デバッグ、実際のシステムの運用を通して続きます。このように抽象化の各層を磨くことが、エンジニアの腕を育てます。

生成 AI が仕事のアイデンティティーを揺るがしていることも、記事は認めています。多くのエンジニアが最も誇りにしていた、考えをコードにする作業が自動化され、自分の仕事なのに部外者のように感じる人も少なくありません。ただ、著者は、エンジニアは引き続き必要とされ、その役割が進化していると捉えています。モデリングのスキルは、コードを書く段階から、AI ツールに渡すコンテキストを整える、より上位の段階へ移りつつあります。これはコンテキストエンジニアリングとも呼ばれます。目に見えないシステムを形づくり、アイデアが少しずつ形になるのを見る喜びは、表れ方が変わっても残っています。

## [Expert Generalist](https://martinfowler.com/articles/expert-generalist.html)

Martin Fowler、Unmesh Joshi、Gitanjali Venkatraman は、ソフトウェア組織が狭い専門性を重視しすぎていると考えています。現代のソフトウェア開発で価値を発揮するのは、幅広い知識を持ち、いくつかの分野は深く掘り下げている「エキスパート・ジェネラリスト」（expert generalist）です。記事は 6 つの特徴を挙げています。新しい技術や業務への好奇心があること、未知の分野では進んで協力し、専門家から謙虚に学ぶこと、顧客を中心に据えて好奇心を向ける先を決めること、一時的なツールよりも長く通用する原則や設計パターンなどの基礎知識を優先すること、T 字型のモデルより複雑なスキルの組み合わせを持つこと、そして、機械技術者でなくても車を理解しているレーサーのように、隣接分野への「共感」があることです。

組織に対しては、特定のツールの経験よりも学ぶ速さと協働する力を重視して採用し、社員がさまざまな分野を経験できるようローテーションを促すことを勧めています。また、エキスパート・ジェネラリストと、中核技術ごとに少数の深い専門性を持つ人を組み合わせ、専門家向けと同じくらい本格的な研修を用意します。たとえば、Kafka、Kubernetes、Delta Lake の小型版を自分で作る実習で、内部の設計パターンを学びます。昇進の審査でも、幅広い分野で力を発揮できることを評価すべきだとしています。

_ここまでの記事には Roo Code と Qwen 3 Coder を使いました。全体的にやや遅く、リクエスト数もかなり多めでした。ここからは Roo Code と Kimi K2 を試してみます。_

## [Writing code was never the bottleneck](https://ordep.dev/posts/writing-code-was-never-the-bottleneck)

著者は、大規模言語モデル（LLM）がソフトウェアエンジニアリングの根本的な課題を解決したという見方に反論します。コードを書くことは、そもそも本当のボトルネックではありませんでした。時間がかかるのはずっと、コードレビュー、知識の引き継ぎ、テスト、デバッグ、チーム内の調整といった、メンバーが考え、共通の理解を持つ必要がある作業です。

LLM はコード生成を速めますが、検証が同じだけ速くなるわけではありません。ボトルネックは別の場所に移るだけです。コードは作りやすくなっても検証しにくくなり、チーム全体が速く進めるとは限りません。コードの動作を理解し、バグを見つけ、品質を保つには、相変わらず手間がかかります。自動生成されたコードは、かえって読みにくく、レビューしづらい場合もあります。コード生成の速度がチームで意思疎通できる速度を上回ると、レビュアーの負担が増え、品質が損なわれやすくなります。コードを書くコストは下がっても、チーム全体がシステムを理解するためのコストは下がりません。そこが本当のボトルネックです。

## [Building Tiny AI Tools](https://www.seangoedecke.com/building-tiny-ai-tools/)

Sean Goedecke は、エージェントを使ったコーディングや一般向けの AI 製品のほかに、あまり注目されていない AI の活用法を挙げます。繰り返しの作業を自動化する、自分に合った小さなツールを作ることです。著者は、戦略的な判断を下す「経営的な思考」と、情報を読み、分析し、要約する「機械的な思考」を区別します。今では後者を AI に任せられます。

一つの例は、GitHub CLI の拡張機能 gh-standup です。コミット履歴を自動で取得して AI にプロンプトで渡し、手作業で履歴を見返すより役立つスタンドアップ用の報告を作ります。もう一つは、各エンジニアの進捗報告を、チーム全体の週報にまとめる GitHub Action です。社内でしか使わなくても、大幅な時間の節約になります。こうしたツールは用途が限定され、幅広く販売するには向いていませんが、社内では大きな価値があります。動かなくなると、同僚がすぐに声を上げるのが、その何よりの証拠です。モデルが改善するにつれて、こうした自動化はさらに普及し、自分のチーム向けに作るうえで最も有利な立場にいるのはソフトウェアエンジニアだと、著者は考えています。

## [Modern Git Commands and Features You Should Be Using](https://martinheinz.dev/blog/109)

私たちの多くは毎日 Git を使っていますが、まるでまだ 2005 年であるかのように、`add`、`commit`、`push`、`pull` ばかり使っています。Martin Heinz は、より新しいコマンドを紹介します。`git switch`（Git 2.23）はブランチの切り替えで `git checkout` に代わるもので、データの消失を防ぐ安全チェックや、直前のブランチに戻る `git switch -` などの機能があります。`git restore` は、`reset` と `checkout` に分散していたファイルの復元機能を、より分かりやすい構文にまとめています。`git sparse-checkout`（Git 2.25）は、大きなモノレポの作業ディレクトリに必要なディレクトリだけを展開し、部分クローンと組み合わせればダウンロード量も減らせます。`git worktree` なら、stash や追加のクローンをせず、別々のディレクトリで複数のブランチを同時に開けます。`git bisect` は二分探索でバグを持ち込んだコミットを特定します。

```bash
git switch other-branch
git switch -  # 直前のブランチに戻る
git switch remote-branch  # リモートブランチに切り替え、自動で追跡する
```

```bash
# 変更をステージから外す
git restore --staged some-file.py

# ステージから外し、変更を破棄する
git restore --staged --worktree some-file.py

# 指定したコミットの状態にファイルを戻す
git restore --source HEAD~2 some-file.py
```

```bash
git clone --no-checkout https://github.com/example/monorepo
cd monorepo
git sparse-checkout init --cone
git checkout main  # ルート直下のファイルだけをチェックアウトする
git sparse-checkout set service/common  # 必要なディレクトリだけを取得する
```

```bash
git worktree add ../hotfix master  # master から新しいワークツリーを作成する
cd ../hotfix  # 独立して作業する
git worktree list  # ワークツリーの一覧を表示する
```

```bash
git bisect start
git bisect bad HEAD      # 現在のコミットにバグがある
git bisect good abc123   # 最後に正常に動作したコミット
# Git が途中のコミットを自動でチェックアウトする
git bisect good/bad      # テストして結果を報告する
git bisect reset         # 最初のコミットに戻る
```

著者は、Git で問題にぶつかったら、StackOverflow の古い回答に頼らず、最新の公式ドキュメントを確認するよう勧めています。Git は大きく進化しており、より簡単で安全な解決策がすでに用意されている可能性があるからです。

_試してみると、Cline でも Roo Code でも、Kimi K2 は常に Qwen 3 Coder より応答が速く、Roo Code は Cline よりも多くのリクエストを送っていました。ただ、結果への満足度はどちらもほぼ同じでした。OpenRouter の上限は合計トークン数ではなくリクエスト数で決まるので、Claude Code が利用枠に達したときの代わりには、Cline + Kimi K2 を選ぼうと思います。_

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・編集され、2026 年 11 月 16 日に Claude Code と Sonnet 5.5 で再確認されました。*

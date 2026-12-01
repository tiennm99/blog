---
title: "Newsletter #27"
date: 2025-05-14
tags: [ "AI-Assisted", "Vite", "Cloudflare", "Frontend", "AI Coding", "Data Engineering", "Career Development" ]
categories: [ "Newsletter" ]
---

*Newsletter #27 をお楽しみください。*

## ["Just use Vite"... with the Workers runtime](https://blog.cloudflare.com/introducing-the-cloudflare-vite-plugin/)

Cloudflare は Cloudflare Vite plugin のバージョン 1.0 と、React Router v7 の正式サポートを発表しました。従来の Vite 開発サーバーは、Cloudflare Workers にデプロイするアプリケーションでも、サーバー側のコードを常に Node.js で実行していました。そのため、開発と本番の環境に気づきにくい差が生まれていました。Vite 6 で試験導入された Environment API により、新しいプラグインは実際の Workers ランタイム（workerd）で開発中も Worker のコードを動かし、本番に近い挙動を再現します。

React、Vue、Svelte などのシングルページアプリケーション（SPA）なら、CLI の `create-cloudflare` で新規プロジェクトを作れます。既存プロジェクトには、Vite の設定に `@cloudflare/vite-plugin` を加え、`wrangler.jsonc` を作るだけです。サーバー側の Worker を変更すると、Vite はブラウザー側の UI 状態を保ったまま Worker の環境を更新します。`vite build` で両方を出力し、`vite preview` で Workers ランタイム上のビルドを確認し、追加のパッケージ化なしで `wrangler deploy` できます。Remix の後継である React Router v7 では、一つのファイルで開発用とビルド用の Worker を定義でき、専用アダプターは不要です。KV、D1、Durable Objects、Workers AI など、プラットフォーム全体にも対応します。

## [The Best Programmers I Know](https://endler.dev/2025/best-programmers/)

Matthias Endler は、今まで出会った最も優秀なプログラマーに共通する特徴を、新人時代に欲しかったリストとしてまとめます。最初の基本は、当てずっぽうで考えたり Stack Overflow や大規模言語モデルに頼ったりせず、一次資料を読むことです。次は、使う道具を深く理解することです。成り立ち、誰が保守しているか、限界、周辺のエコシステムを把握します。優れた人はエラーメッセージを丁寧に読み、難しい問題を単純な問題に分け、見慣れないコードにも手を入れます。やがてチーム全体から頼られる人になります。

技術力に加え、他の人を快く助け、上手に文章を書き、学び続けます。文章の書き方には思考の仕方が表れます。60 歳を超えても若手を大きく上回る人がいます。肩書きを重視せず、広く知られた成果で信頼を築き、コンピューターにも人にも忍耐強く接します。一見ランダムな不具合でもコンピューターのせいにせず、「分かりません」と言えます。情報が曖昧なら憶測せず、単純なコードを優先します。著者は、これはチェックリストでも競争でもないものの、練習を省ける近道はないことを強調しています。

## [RDEL #87: How do AI coding tools actually change developer work?](https://rdel.substack.com/p/rdel-87-how-do-ai-coding-tools-actually)

Research-Driven Engineering Leadership シリーズで Lizzie Matusov が紹介するのは、Microsoft と Institute for Work Life が世界規模のソフトウェア企業のエンジニア 228 人を対象に行った、3 週間のランダム化比較試験です。対象者を Copilot を新たに使えるようになった群、AI ツールを使わない群、以前から Copilot を使っている群に分け、毎日の記録とテレメトリーを組み合わせました。開始前の時点で、経験者の 86% が AI コーディングツールを有用と評価し、未経験者では 44% でした。まだ試していない人の理由で最も多かったのは、忙しすぎることでした。

3 週間後、好意的な評価と有用性の認識がはっきり上がりました。84% が、退屈な作業に時間を取られなくなり、仕事への意欲が増すなど、Copilot が働き方を良い方向に変えたと答えています。定型コードの生成だけでなく、Web 検索の代わりやアイデア出し、設計にも用いられました。一方、テレメトリーでは、コードの行数、PR 数、コードを書く時間に統計的に有意な差は見られず、AI が生成したコードへの信頼度も変わりませんでした。著者は技術リーダーに、SPACE フレームワークに沿って満足度や集中できる状態も生産性の指標に加え、チームが試す時間を取り、AI に反復作業を任せて設計や学びに集中できるようにすることを勧めます。

## [Overclocking dbt: Discord's Custom Solution in Processing Petabytes of Data](https://discord.com/blog/overclocking-dbt-discords-custom-solution-in-processing-petabytes-of-data)

Discord のデータエンジニア、Chris Dong は、100 人を超える開発者が 2,500 を超えるモデルを共同で扱うなかで、ペタバイト規模のデータを処理できるよう dbt（data build tool）を拡張した方法を紹介します。初期構成ではすぐに処理が追いつかなくなりました。全プロジェクトの再コンパイルに毎回 20 分以上かかり、既定の増分更新方式はデータ量に合わず、開発者同士でテストテーブルを上書きしていました。そこで `generate_alias_name` マクロを上書きして環境を分離しました。ローカル開発ではユーザー名、CI/CD では pull request 番号か commit ID をテーブル名に付け、本番では元の名前を使います。

性能面では、最新のタイムスタンプで絞り込む増分更新を、二つの変数 `start_date` と `end_date` に置き換えました。全体のスキャンを引き起こしていたのは従来の方式でタイムスタンプを取得するクエリで、`is_incremental()` マクロ自体が常にデータをスキャンするわけではありません。部分パースに使うハッシュも修正し、BigQuery のパーティションコピーを活用しました。一連の最適化により処理が 5 倍速くなったと報告されています。履歴データの再取り込みは、`meta` フィールドにセマンティックバージョンを付けて自動化しています。メジャーバージョンを上げるとテーブル全体と下流の依存テーブルを再取り込みし、マイナーバージョンなら日付の範囲を区切り、選択的に再取り込みできます。共通のマクロライブラリと Buildkite の CI/CD で、デプロイ前にクエリの費用、依存関係、影響範囲を確認します。

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直され、2026 年 11 月 9 日に Codex と GPT 6.1 Sol でレビュー・修正されました。*

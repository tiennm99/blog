---
title: "Newsletter #88"
date: 2026-03-13
tags: ["AI-Assisted", "Newsletter", "Debugging", "Web Performance", "Frontend", "Code Quality", "Browser Rendering"]
categories: ["Newsletter"]
---

*Newsletter #88 をお楽しみください。*

## [A Broken Heart](https://allenpike.com/2026/a-broken-heart/)

Allen Pike は、印象に残ったデバッグの経験を振り返ります。開発中のウェブアプリのダッシュボードは、それまで 1 秒で読み込めていたのに、突然 10 秒かかるようになりました。すぐに React を疑って Claude に調査を頼みましたが、余計な再レンダリングやメモ化の不足を直しても、ほとんど改善しませんでした。詳しく調べると問題は Safari でしか起きず、パフォーマンス測定ツールでは、ブラウザーが CPU 時間の 94％ をレイアウト処理に費やし、1 回あたり 1,600 ms 以上と、通常の約 100 倍もかかっていました。そこで、コーディングエージェントと二分探索の要領で UI の一部を順に外し、範囲を絞りました。約 10 分で、「Send Feedback」ボタン内のハートの絵文字 ❤️ が原因だとわかりました。この絵文字を外すと、レイアウト処理はわずか 2 ms になりました。

コーディングエージェントのおかげで、バグ報告に添える最小限の再現例をすぐに作れました。本当の原因は、Linux でも絵文字の見た目をそろえるために追加していた Google の Noto Color Emoji フォントでした。このフォントは COLRv1 規格に基づき、Safari など非対応のブラウザー向けには SVG にフォールバックします。WebKit のチームは、処理が遅いのは Apple の CoreSVG だと確認しました。症状は文字によっても異なり、❤️ と 🤯 は 1,600 ms かかる一方、🧺 と 🫠 はわずか 0.2 ms でした。暫定対処は、font-family の指定で「Apple Color Emoji」を Noto Color Emoji より先に置くことです。皮肉なことに、このフォントを最初に勧めたのも Claude でした。著者はコーディングエージェントをチェーンソーにたとえます。極めて役に立つ一方、それに見合う危険もあります。

## [Wrapping Code Comments](https://matklad.github.io/2026/02/21/wrapping-code-comments.html)

この短い記事で matklad は、行の折り返しについて 2 つ指摘します。コードとコメントには別々の折り返し幅を使い、コメントの幅はコメントが始まる位置を基準に測るべきです。コードは 100 桁前後ならエディターウィンドウを 2 つ横に並べられるので、妥当な上限です。一方、文章は 60～70 桁が最も読みやすいといいます。コードではインデントが幅を取るうえ、文章ほど文字が密に並ばないため、この差が生じます。そこで著者は、コードは 100 桁で折り返し、コメント本文は約 70 桁で折り返したいと考えています。深くネストしたブロックのコメントは右にずれますが、行全体が 100 桁を超えない範囲で、本文の幅は同じに保ちます。

一見当たり前のようですが、一般的なツールの対応は十分ではありません。VS Code の拡張機能 Rewrap ではコメント専用の幅を指定できますが、行頭を基準にした絶対位置なので、深くインデントしたコメントほど本文が狭くなります。Emacs の `M-q` コマンドも、デフォルトでは開始位置を基準にした折り返しを行いません。著者は、エディターの表示上の自動折り返しに頼れない理由も説明します。適切に折り返すには文の構造を理解する必要があります。たとえば Markdown の長いリスト項目を折り返すときは、その項目に合わせて続きの行もインデントする必要があり、それには内容を Markdown として解析する必要があります。

### Bonus

**画像：**
![RabbitMQ vs Kafka vs Pulsar](https://substackcdn.com/image/fetch/$s_!h2M_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1d6d88ea-4355-4f29-96fa-9770907beebb_2360x2960.png)
![REST vs GraphQL](https://substackcdn.com/image/fetch/$s_!8P-v!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6039d506-e02f-4313-ab97-2c04f8c94d90_2360x2960.png)
![Eventual Consistency in Modern Databases](https://substackcdn.com/image/fetch/$s_!yela!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5ac3310f-e380-48c2-93ff-051f7606b533_2250x2624.png)
![Strong Consistency In Databases](https://substackcdn.com/image/fetch/$s_!vB9v!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbc02c74f-e91f-438a-8ad8-d5ba6831e7f0_2250x2624.png)
![PostgreSQL versus MySQL](https://substackcdn.com/image/fetch/$s_!h8d0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc5f67fe5-0efa-4fc6-98da-d176b60b1a92_2508x3000.jpeg)
![Network Protocols Explained](https://substackcdn.com/image/fetch/$s_!_roW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdbdb9cae-3bda-4a62-9077-3f9d1e13fede_2360x2960.jpeg)

**動画：**
[Video: What Is Redis Really About? - ByteByteGo](https://www.youtube.com/watch?v=z_NbVtbgBJw)

---

*この記事は 2026 年 9 月 27 日に Claude Code と Opus 5.5 で書き直されました。*

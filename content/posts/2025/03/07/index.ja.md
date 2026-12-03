---
title: "GitHub Actions Cache でビルド時間を短縮する"
date: 2025-03-07
tags: [ "GitHub", "CI/CD", "Hugo", "AI-Assisted" ]
---

最近、Newsletter に画像をたくさん載せるようになりました。Hugo でサイトをビルドすると、読み込み時間を短縮するため、画像ごとにサイズの異なるファイルが生成されます。その処理でビルドにかかる時間が大幅に伸び、ときには 4 分にもなりました。そこで GitHub Actions Cache を調べて取り入れ、ビルド時間を短縮しました。

## GitHub Actions Cache とは？

GitHub Actions Cache は、ワークフローをまたいでファイルやディレクトリを保存できる機能です。変更のない依存関係やファイルをダウンロードし直したり生成し直したりする手間が省けるので、ワークフローの実行時間を大幅に短縮できます。

キャッシュがよく使われる例を挙げます。

- プロジェクトの依存関係（node_modules、vendor など）
- ビルドの出力（resources、artifacts など）
- データベースや大きなデータファイル

## ビルド時間を短縮する理由

Hugo では冒頭で触れたとおり、小さな変更のたびにサイト全体をビルドし直すと時間がかかります。ほとんどの場合、変わるのはサイトのごく一部で、画像やスタイルシートなど、残りのリソースは前回のビルドですでに処理されています。

Hugo の `resources` ディレクトリには、リサイズ済みの画像や、SCSS からコンパイルされた CSS など、処理済みのファイルが入ります。このディレクトリをキャッシュすれば、変更のないファイルを処理し直さずに済みます。

## Hugo で GitHub Actions Cache を使う

Hugo のサイトを GitHub Pages にデプロイするために使っている GitHub Actions のワークフローです。`resources` ディレクトリをキャッシュしています。

```yaml
name: Deploy site to GitHub Pages

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

defaults:
  run:
    shell: bash

jobs:
  build:
    runs-on: ubuntu-latest
    env:
      HUGO_VERSION: 0.140.2
    steps:
      - name: Install Hugo CLI
        run: |
          wget -O ${{ runner.temp }}/hugo.deb https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_linux-amd64.deb \
          && sudo dpkg -i ${{ runner.temp }}/hugo.deb
      - name: Checkout
        uses: actions/checkout@v4
        with:
          submodules: recursive
          fetch-depth: 0
      - name: Setup Pages
        id: pages
        uses: actions/configure-pages@v5
      - name: Restore resources
        uses: actions/cache/restore@v4
        with:
          path: |
            resources
          key: ${{ runner.os }}-resources-${{ github.run_id }}
          restore-keys: |
            ${{ runner.os }}-resources-
      - name: Build with Hugo
        env:
          HUGO_CACHEDIR: ${{ runner.temp }}/hugo_cache
          HUGO_ENVIRONMENT: production
          TZ: Asia/Ho_Chi_Minh
        run: |
          hugo \
            --gc \
            --minify \
            --baseURL "${{ steps.pages.outputs.base_url }}/"
      - name: Save resources
        uses: actions/cache/save@v4
        with:
          path: |
            resources
          key: ${{ runner.os }}-resources-${{ github.run_id }}
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./public

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### キャッシュの使い方

上のワークフローには、キャッシュに関わるステップが 2 つあります。

1. **Restore resources**：過去の実行で保存したキャッシュを復元します。

```yaml
- name: Restore resources
  uses: actions/cache/restore@v4
  with:
    path: |
      resources
    key: ${{ runner.os }}-resources-${{ github.run_id }}
    restore-keys: |
      ${{ runner.os }}-resources-
```

2. **Save resources**：ビルド後に新しいキャッシュを保存します。

```yaml
- name: Save resources
  uses: actions/cache/save@v4
  with:
    path: |
      resources
    key: ${{ runner.os }}-resources-${{ github.run_id }}
```

### キャッシュキーの仕組み

キャッシュの設定には次のパラメーターを使います。

- **path**：キャッシュするディレクトリまたはファイルのパスです。ここでは Hugo の `resources` ディレクトリを指定しています。
- **key**：キャッシュを識別する一意のキーです。よく使われる形式は `${{ runner.os }}-[cache-name]-[hash]` です。
- **restore-keys**：キーが完全に一致するキャッシュがない場合に、使えるキャッシュを探すためのキープレフィックスの一覧です。

この例のキーを分解すると、次のようになります。

- `${{ runner.os }}` によって、同じ OS でのみキャッシュが使われます。
- `resources` はキャッシュの名前です。
- `${{ github.run_id }}` はワークフローの実行ごとに割り当てられる一意の ID です。

この設定では、`${{ runner.os }}-resources-${{ github.run_id }}` に完全に一致するキャッシュがなければ、GitHub Actions は `${{ runner.os }}-resources-` で始まる最新のキャッシュを探します。

## ビルド時間の比較

キャッシュを取り入れたところ、ビルド時間が大幅に短くなりました。

| 条件 | 平均ビルド時間 |
|------------|----------------------------|
| キャッシュなし | 約 4 分 19 秒 |
| キャッシュあり | 約 25 秒 |

規模の大きなプロジェクトでは、差が数分から数十分に達することもあります。

![Trước khi cache](img/before.png)
![Sau khi cache](img/after.png)

## ほかの依存関係にもキャッシュを使う

Hugo のリソースと同じやり方で、ほかの依存関係もキャッシュできます。

### Node.js の依存関係（node_modules）

```yaml
- name: Restore node_modules
  uses: actions/cache/restore@v4
  with:
    path: |
      node_modules
    key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
    restore-keys: |
      ${{ runner.os }}-node-
```

### Go モジュール

```yaml
- name: Restore Go modules
  uses: actions/cache/restore@v4
  with:
    path: |
      ~/go/pkg/mod
    key: ${{ runner.os }}-go-${{ hashFiles('**/go.sum') }}
    restore-keys: |
      ${{ runner.os }}-go-
```

## キャッシュを最適化する

キャッシュを効率よく使うには、次の工夫が考えられます。

1. **対象を絞る**：本当に必要なファイルだけをキャッシュし、一時ファイルやログは除きます。
2. **依存関係を定義するファイルをハッシュ化する**：package-lock.json などのファイルのハッシュをキーに使えば、依存関係の変更時にキャッシュが更新されます。
3. **キャッシュを分ける**：アプリケーションの構成要素ごとに、別々のキャッシュを使います。

## まとめ

GitHub Actions Cache は、CI/CD の効率を上げるのに役立ちます。Hugo では `resources` ディレクトリをキャッシュすることで、特に処理する画像やスタイルシートが多い場合、ビルド時間を大幅に短縮できます。

この記事は GitHub Actions Cache の基本的な使い方の一例です。実際には、プロジェクトによって、もう少し複雑なキャッシュ方法が必要になることもあります。

詳しくは、GitHub Actions Cache のリポジトリ [https://github.com/actions/cache](https://github.com/actions/cache) や、公式ドキュメント [https://docs.github.com/en/actions/guides/caching-dependencies-to-speed-up-workflows](https://docs.github.com/en/actions/guides/caching-dependencies-to-speed-up-workflows) を参照してください。

この記事が、プロジェクトの CI/CD を効率化する助けになればうれしいです。質問や意見があれば、気軽に下のコメント欄へどうぞ。

私が使っているワークフロー全体は [私の GitHub リポジトリ](https://github.com/tiennm99/tiennm99.github.io) にあります。この記事の例をコピーして使うこともできます。

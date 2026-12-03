---
title: "GitLab リポジトリを GitHub にミラーリングする"
date: 2025-03-26
tags: [ "GitLab", "GitHub" ]
categories: []
---

GitHub で新しいリポジトリを作るとき、ほかの Git サービスから[リポジトリをインポート](https://github.com/new/import)できるのはご存じかと思います。

![](img/1.png)

ただ、コードの更新は GitLab で続けつつ、GitHub のリポジトリも最新に保ちたいことがあります。今回はその手順を紹介します。

GitLab から GitHub へのミラーリングは、次の手順で設定します。

1. まず GitHub の個人用アクセストークンを作ります。

- `GitHub Settings` > `Developer settings` > `Personal access tokens` > `Fine-grained tokens` を開きます。https://github.com/settings/personal-access-tokens
- `Generate new token` をクリックします。
- トークンに名前を付けて、必要なアクセス権を設定します。
  - `Expiration` には有効期限を設定しておくとよいです。
  - `Repository access` は自由に選べますが、`Only select repositories` を選び、実際に必要なリポジトリだけに絞るのが一番おすすめです。同じリソース所有者のリポジトリを複数設定し、あとで個別に変更する手間を省きたいなら、`All repositories` も選択肢です。
  - `Permissions` の `Contents` で `Access: Read and write` を選び、リポジトリの読み書きを許可します。
- 生成されたトークンをコピーします。表示されるのは一度だけです。

![](img/2.png)
![](img/3.png)

1.1. GitHub の Organization では、事前にいくつか設定します。

- Organization の `Settings` を開きます。例は https://github.com/organizations/ngamtheproject/settings/personal-access-tokens
- `Personal access tokens` で `Fine-grained tokens` タブを開きます。
- `Fine-grained personal access tokens` では `Allow access via fine-grained personal access tokens` を選びます。
- `Require approval of fine-grained personal access tokens` は、どちらの設定でも構いません。
  - `Require administrator approval` を選ぶと、PAT の作成後に承認が必要です。
  - `Do not require administrator approval` を選ぶと、承認は不要です。
- 選択したら、それぞれの項目で `Save` を押します。

![](img/5.png)

- その後、手順 1 に戻って PAT を作成します。

2. GitLab でミラーリングを設定します。
   - GitLab のプロジェクトを開きます。
   - `Settings` > `Repository` を選びます。
   - `Mirroring repositories` を展開します。例は https://gitlab.com/miti99/demo-gitlab-mirror/-/settings/repository#js-push-remote-settings
   - `+` をクリックします。
   - 各項目を入力します。
     - `Git repository URL`: `https://github.com/GROUP/PROJECT.git`
       （GROUP と PROJECT は GitHub 上のグループ名とプロジェクト名に置き換えます。例は https://github.com/tiennm99/demo-gitlab-mirror.git ）
     - `Username` には GitHub アカウントのユーザー名を入力します。
     - `Password` には手順 1 で作った GitHub の個人用アクセストークンを入力します。
   - `Mirror repository` をクリックします。

![](img/4.png)  

3. 状態を確認します。

- 設定後は、リポジトリが次の形式の URL で一覧に表示されます。

    ```
    https://*****:*****@github.com/<your_github_group>/<your_github_project>.git
    ```

- ミラーリングが動作しているかは、次のように確認できます。
  - 新しいコミットを GitLab にプッシュします。
  - 約 5 分待ちます。「Only mirror protected branches」を有効にしている場合は約 1 分です。
  - GitHub でコミットが同期されたか確かめます。
- すぐに同期したい場合は「Update now」（再試行ボタン）をクリックします。

注意点

- 新しいコミットは GitLab から GitHub に自動で同期されます。
- ブランチがデフォルトブランチにマージされ、元のプロジェクトで削除されると、次回のプッシュ時にミラーからも削除されます。
- 未マージの変更があるブランチは残ります。
- ブランチの履歴が分岐した場合は、「Mirroring repositories」にエラーが表示されます。

参考資料

1. https://meesvandongen.nl/posts/mirror-gitlab-github
2. https://docs.gitlab.com/user/project/repository/mirror/push/#set-up-a-push-mirror-from-gitlab-to-github

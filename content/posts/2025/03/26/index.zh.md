---
title: "将 GitLab 仓库镜像到 GitHub"
date: 2025-03-26
tags: [ "GitLab", "GitHub" ]
categories: []
---

在 GitHub 上新建仓库时，想必大家知道可以从其他 Git 来源[导入仓库](https://github.com/new/import)。

![](img/1.png)

不过，有时我们想继续在 GitLab 上更新代码，同时让 GitHub 上的仓库跟上最新版本。这篇文章就介绍怎么做。

按照下面的步骤设置从 GitLab 到 GitHub 的镜像。

1. 首先创建 GitHub 个人访问令牌：

- 打开 `GitHub Settings` > `Developer settings` > `Personal access tokens` > `Fine-grained tokens`： https://github.com/settings/personal-access-tokens
- 点击 `Generate new token`
- 为令牌命名并设置所需权限：
  - `Expiration`：建议设置有效期。
  - `Repository access`：最好选 `Only select repositories`，只授权给实际需要的仓库。如果要为同一个资源所有者设置多个仓库，又不想以后再逐个调整，可以考虑 `All repositories`。
  - `Permissions`：在 `Contents` 中选择 `Access: Read and write`，授予读写仓库的权限。
- 复制生成的令牌。令牌只会显示一次。

![](img/2.png)
![](img/3.png)

1.1. 如果是 GitHub 组织，需要先做几项设置：

- 打开组织的 `Settings`。例如 https://github.com/organizations/ngamtheproject/settings/personal-access-tokens
- 进入 `Personal access tokens` 的 `Fine-grained tokens` 选项卡。
- 在 `Fine-grained personal access tokens` 中选择 `Allow access via fine-grained personal access tokens`。
- `Require approval of fine-grained personal access tokens` 的两项都可以选。
  - 如果选择 `Require administrator approval`，创建 PAT 后需要审批。
  - 如果选择 `Do not require administrator approval`，则无须审批。
- 每项设置选好后，点击对应的 `Save`。

![](img/5.png)

- 然后回到第 1 步创建 PAT。

2. 在 GitLab 上设置镜像：
   - 打开 GitLab 项目。
   - 选择 `Settings` > `Repository`。
   - 展开 `Mirroring repositories`。例如 https://gitlab.com/miti99/demo-gitlab-mirror/-/settings/repository#js-push-remote-settings
   - 点击 `+`。
   - 填写以下信息：
     - `Git repository URL`: `https://github.com/GROUP/PROJECT.git`
       （把 GROUP 和 PROJECT 换成 GitHub 上的组名和项目名。例如 https://github.com/tiennm99/demo-gitlab-mirror.git）
     - `Username`：GitHub 账号的用户名。
     - `Password`：第 1 步创建的 GitHub 个人访问令牌。
   - 点击 `Mirror repository`。

![](img/4.png)  

3. 检查状态：

- 设置完成后，列表中会出现以下格式的仓库 URL：

    ```
    https://*****:*****@github.com/<your_github_group>/<your_github_project>.git
    ```

- 要确认镜像正常工作，可以这样做：
  - 向 GitLab 推送一个新提交。
  - 等约 5 分钟，如果开启了「Only mirror protected branches」，等 1 分钟。
  - 在 GitHub 检查该提交是否已同步。
- 如果想马上同步，点击「Update now」（重试按钮）。

注意事项：

- 新提交会自动从 GitLab 同步到 GitHub。
- 如果一个分支已合并到默认分支，并在源项目中删除，下次推送时镜像也会删掉该分支。
- 如果分支上还有未合并的更改，则会保留该分支。
- 如果分支已经分叉，「Mirroring repositories」会显示错误。

参考资料：

1. https://meesvandongen.nl/posts/mirror-gitlab-github
2. https://docs.gitlab.com/user/project/repository/mirror/push/#set-up-a-push-mirror-from-gitlab-to-github

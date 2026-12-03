---
title: "GitLab 저장소를 GitHub로 미러링하기"
date: 2025-03-26
tags: [ "GitLab", "GitHub" ]
categories: []
---

GitHub에서 새 저장소를 만들 때 다른 Git 소스에서 [저장소를 가져올](https://github.com/new/import) 수 있다는 건 아마 아실 겁니다.

![](img/1.png)

하지만 GitLab에서 계속 코드를 수정하면서 GitHub 저장소에도 최신 상태를 반영하고 싶을 때가 있습니다. 오늘은 그 방법을 소개하겠습니다.

다음과 같이 GitLab에서 GitHub로 미러링을 설정합니다.

1. 먼저 GitHub 개인 액세스 토큰을 만듭니다.

- `GitHub Settings` > `Developer settings` > `Personal access tokens` > `Fine-grained tokens`로 이동합니다. https://github.com/settings/personal-access-tokens
- `Generate new token`을 클릭합니다.
- 토큰 이름을 지정하고 필요한 권한을 고릅니다.
  - `Expiration`에서 만료일을 정해 두는 것이 좋습니다.
  - `Repository access`는 자유롭게 정하면 되지만, `Only select repositories`를 골라 실제로 필요한 저장소에만 접근을 허용하는 편이 좋습니다. 같은 리소스 소유자의 여러 저장소를 설정하고 나중에 하나씩 수정하는 번거로움을 줄이고 싶다면 `All repositories`도 고려할 수 있습니다.
  - `Permissions`의 `Contents`에서 `Access: Read and write`를 골라 저장소 읽기와 쓰기를 허용합니다.
- 생성된 토큰을 복사합니다. 토큰은 한 번만 표시됩니다.

![](img/2.png)
![](img/3.png)

1.1. GitHub 조직에서는 먼저 몇 가지 설정을 해 둡니다.

- 조직의 `Settings`를 엽니다. 예시는 https://github.com/organizations/ngamtheproject/settings/personal-access-tokens
- `Personal access tokens`에서 `Fine-grained tokens` 탭을 엽니다.
- `Fine-grained personal access tokens`에서 `Allow access via fine-grained personal access tokens`를 선택합니다.
- `Require approval of fine-grained personal access tokens`는 어느 쪽을 골라도 됩니다.
  - `Require administrator approval`을 고르면 PAT를 만든 뒤 승인이 필요합니다.
  - `Do not require administrator approval`을 고르면 승인이 필요 없습니다.
- 선택을 마치면 각 항목에서 `Save`를 누릅니다.

![](img/5.png)

- 그런 다음 1단계로 돌아가 PAT를 만듭니다.

2. GitLab에서 미러링을 설정합니다.
   - GitLab에서 프로젝트를 엽니다.
   - `Settings` > `Repository`를 선택합니다.
   - `Mirroring repositories`를 펼칩니다. 예시는 https://gitlab.com/miti99/demo-gitlab-mirror/-/settings/repository#js-push-remote-settings
   - `+`를 누릅니다.
   - 각 항목을 입력합니다.
     - `Git repository URL`: `https://github.com/GROUP/PROJECT.git`
       (GROUP과 PROJECT를 GitHub의 그룹 이름과 프로젝트 이름으로 바꿉니다. 예시는 https://github.com/tiennm99/demo-gitlab-mirror.git )
     - `Username`에 GitHub 계정 사용자 이름을 입력합니다.
     - `Password`에 1단계에서 만든 GitHub 개인 액세스 토큰을 입력합니다.
   - `Mirror repository`를 클릭합니다.

![](img/4.png)  

3. 상태를 확인합니다.

- 설정을 마치면 목록에 다음 형식의 저장소 URL이 표시됩니다.

    ```
    https://*****:*****@github.com/<your_github_group>/<your_github_project>.git
    ```

- 미러링이 동작하는지 다음과 같이 확인할 수 있습니다.
  - 새 커밋을 GitLab에 푸시합니다.
  - 약 5분 기다립니다. “Only mirror protected branches”를 켰다면 약 1분입니다.
  - GitHub에서 커밋이 동기화됐는지 확인합니다.
- 바로 동기화하려면 “Update now”(다시 시도 버튼)를 클릭합니다.

참고

- 새 커밋은 GitLab에서 GitHub로 자동 동기화됩니다.
- 브랜치가 기본 브랜치에 병합된 뒤 원본 프로젝트에서 삭제되면 다음 푸시 때 미러에서도 삭제됩니다.
- 병합하지 않은 변경 사항이 있는 브랜치는 그대로 유지됩니다.
- 브랜치 이력이 갈라졌다면 “Mirroring repositories”에 오류가 표시됩니다.

참고 자료

1. https://meesvandongen.nl/posts/mirror-gitlab-github
2. https://docs.gitlab.com/user/project/repository/mirror/push/#set-up-a-push-mirror-from-gitlab-to-github

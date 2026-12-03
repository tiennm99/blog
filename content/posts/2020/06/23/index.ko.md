---
title: "Hugo로 블로그 쓰기"
date: 2020-06-23
tags: [ "Hugo", "Blog" ]
---

아시다시피 이 블로그는 Hugo로 만들었습니다. 이 글에서는 Hugo로 비슷한 정적 웹사이트를 만드는 방법을 소개하겠습니다.

1. 먼저 Hugo를 설치합니다.

```shell
yay -S hugo
```

2. 작업 디렉터리로 이동해 Hugo로 새 사이트를 담을 디렉터리를 만듭니다. 여기서는 `miti99`를 예로 들겠습니다.

```shell
hugo new site miti99
```

Git 저장소를 이미 만들어서 클론했고 그 디렉터리에 사이트를 만들려면 끝에 `--force`를 붙이면 됩니다.

```shell
hugo new site miti99 --force
```

3. 방금 만든 디렉터리로 이동해 사이트에 쓸 테마를 다운로드합니다. Hugo 테마 사이트(<https://themes.gohugo.io/>)에서 찾을 수 있습니다. 여기서는 [`Beautiful Hugo`](https://themes.gohugo.io/beautifulhugo/)를 골랐습니다.

```shell
cd miti99
git init # 사이트 저장소를 git clone으로 가져왔다면 이 단계는 건너뜁니다
git submodule add https://github.com/halogenica/beautifulhugo.git themes/beautifulhugo
```

exampleSite를 복사해서 살펴봅시다.

```shell
\cp -rf themes/beautifulhugo/exampleSite/* .
```

4. 다음 명령으로 사이트를 미리 봅니다.

```shell
hugo server
```

5. `config.toml`과 `content` 안의 파일을 수정해 나만의 사이트를 만듭니다. 더 꾸미고 싶다면 다른 파일도 수정하면 됩니다. 선택한 테마의 기능을 최대한 활용할 수 있도록 함께 제공되는 예제 파일을 참고하세요!

사이트를 빌드해 GitLab Pages, GitHub Pages 또는 Firebase Hosting 등에 배포하는 방법은 다른 글에서 소개하겠습니다. 다음에 뵙겠습니다!

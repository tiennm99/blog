---
title: "GitHub Actions Cache로 빌드 시간 줄이기"
date: 2025-03-07
tags: [ "GitHub", "CI/CD", "Hugo", "AI-Assisted" ]
---

최근 뉴스레터를 올리면서 이미지를 많이 첨부했습니다. Hugo는 빌드할 때 이 이미지들을 여러 크기로 만들어 페이지 로딩 시간을 줄입니다. 그만큼 빌드 시간이 크게 늘어 길게는 4분까지 걸렸습니다. 이 문제를 해결하려고 GitHub Actions Cache를 알아보고 빌드에 적용했습니다.

## GitHub Actions Cache란?

GitHub Actions Cache는 워크플로를 실행하고 나서도 파일이나 디렉터리를 보관해 다음 실행에서 쓸 수 있게 하는 GitHub Actions의 기능입니다. 변경되지 않은 의존성이나 파일을 다시 다운로드하거나 생성할 필요가 없어 워크플로 실행 시간을 크게 줄일 수 있습니다.

보통 다음과 같은 항목을 캐시합니다.

- 프로젝트 의존성(node_modules, vendor 등)
- 빌드 결과물(resources, artifacts 등)
- 데이터베이스나 대용량 데이터 파일

## 빌드 시간을 줄여야 하는 이유

앞에서 이야기했듯 Hugo로 빌드할 때는 작은 변경이 생길 때마다 사이트 전체를 다시 빌드하느라 시간이 오래 걸릴 수 있습니다. 대부분은 웹사이트의 일부만 바뀌고, 이미지와 스타일시트 같은 나머지 리소스는 이전 빌드에서 이미 처리한 상태입니다.

Hugo의 `resources` 디렉터리에는 크기를 조정한 이미지와 SCSS를 컴파일해 만든 CSS 등 처리된 파일이 들어 있습니다. 이 디렉터리를 캐시하면 변경되지 않은 파일을 다시 처리하지 않아도 됩니다.

## Hugo에 GitHub Actions Cache 적용하기

아래는 제가 Hugo 사이트를 GitHub Pages에 배포하는 데 사용하는 GitHub Actions 워크플로입니다. `resources` 디렉터리를 캐시합니다.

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

### 캐시 사용 방법 자세히 보기

위 워크플로에는 캐시와 관련된 단계가 두 개 있습니다.

1. **Restore resources**에서 이전 실행의 캐시를 복원합니다.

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

2. **Save resources**에서 빌드가 끝난 뒤 새 캐시를 저장합니다.

```yaml
- name: Save resources
  uses: actions/cache/save@v4
  with:
    path: |
      resources
    key: ${{ runner.os }}-resources-${{ github.run_id }}
```

### 캐시 키의 동작 방식

캐시를 설정하는 매개변수는 다음과 같습니다.

- **path**는 캐시할 디렉터리나 파일의 경로입니다. 여기서는 Hugo의 `resources` 디렉터리입니다.
- **key**는 캐시를 식별하는 고유 키입니다. `${{ runner.os }}-[cache-name]-[hash]` 형식을 흔히 사용합니다.
- **restore-keys**는 키가 정확히 일치하는 캐시를 찾지 못했을 때 사용할 키 접두사 목록입니다.

이 예제에서는 다음 값을 사용합니다.

- `${{ runner.os }}`를 사용하면 같은 운영체제에서만 캐시를 사용합니다.
- `resources`는 캐시의 이름입니다.
- `${{ github.run_id }}`는 각 워크플로 실행의 고유 ID입니다.

이렇게 설정하면 GitHub Actions는 `${{ runner.os }}-resources-${{ github.run_id }}`와 키가 정확히 일치하는 캐시를 먼저 찾습니다. 일치하는 항목이 없으면 키가 `${{ runner.os }}-resources-`로 시작하는 가장 최근 캐시를 찾습니다.

## 성능 비교

캐시를 적용하자 빌드 시간이 크게 줄었습니다.

| 상태 | 평균 빌드 시간 |
| --- | --- |
| 캐시 미사용 | 약 4분 19초 |
| 캐시 사용 | 약 25초 |

규모가 큰 프로젝트에서는 차이가 몇 분에서 수십 분에 달할 수도 있습니다.

![Trước khi cache](img/before.png)
![Sau khi cache](img/after.png)

## 다른 의존성도 캐시하기

Hugo 리소스를 캐시한 것처럼 다른 의존성에도 같은 방식을 적용할 수 있습니다.

### Node.js 의존성(node_modules)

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

### Go 모듈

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

## 캐시 최적화하기

캐시를 더 효율적으로 쓰려면 다음 방법을 고려해 볼 수 있습니다.

1. **필요한 파일만 캐시하고** 임시 파일과 로그 파일은 제외합니다.
2. package-lock.json 같은 **의존성 파일의 해시**로 키를 만들면 의존성이 바뀔 때 캐시도 갱신됩니다.
3. 애플리케이션 **구성 요소마다 별도의 캐시**를 사용합니다.

## 마무리

GitHub Actions Cache는 CI/CD 워크플로를 최적화하는 데 도움이 되는 강력한 도구입니다. Hugo에서는 `resources` 디렉터리를 캐시하면 빌드 시간을 크게 줄일 수 있습니다. 처리해야 할 이미지나 스타일시트가 많은 프로젝트라면 특히 효과가 큽니다.

이 글은 GitHub Actions Cache를 사용하는 기본 예제일 뿐입니다. 실제로는 프로젝트에 따라 더 복잡한 캐시 전략이 필요할 수 있습니다.

자세한 내용은 GitHub Actions Cache 저장소 [https://github.com/actions/cache](https://github.com/actions/cache) 또는 GitHub 문서 [https://docs.github.com/en/actions/guides/caching-dependencies-to-speed-up-workflows](https://docs.github.com/en/actions/guides/caching-dependencies-to-speed-up-workflows)에서 확인할 수 있습니다.

이 글이 프로젝트의 CI/CD 워크플로를 최적화하는 데 도움이 되면 좋겠습니다. 궁금한 점이나 의견이 있으면 아래에 댓글을 남겨 주세요.

제가 사용하는 전체 워크플로는 [제 GitHub 저장소](https://github.com/tiennm99/tiennm99.github.io)에서 확인할 수 있습니다. 이 글의 예제를 복사해도 됩니다.

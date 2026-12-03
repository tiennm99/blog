---
title: "maxHeapSize 설정으로 Gradle 테스트 메모리 부족 해결하기"
date: 2026-04-08
tags: ["AI-Assisted", "Gradle", "Java", "Testing"]
categories: ["Sharing"]
---

예전에 알아낸 작은 팁인데 이제야 공유합니다.

## 문제

`./gradlew test`를 실행하면 테스트 도중에 `OutOfMemoryError`가 나거나 워커 프로세스가 “disappeared unexpectedly”라는 메시지와 함께 종료될 때가 있습니다. 다시 돌려도 통과할 때와 실패할 때가 있어 결과가 불안정합니다.

## 원인

Gradle은 별도의 JVM 워커에서 테스트를 실행하며 기본 힙 크기는 보통 512MB로 작습니다. Spring 컨텍스트, H2, 대량의 테스트 데이터 등을 쓰는 무거운 테스트 스위트는 이 한도에 쉽게 도달합니다.

## 해결 방법

`build.gradle`에 다음 설정을 추가합니다.

```groovy
test {
  maxHeapSize = "1024m"
}
```

`build.gradle.kts`를 쓴다면 다음과 같이 설정합니다.

```kotlin
tasks.test {
  maxHeapSize = "1024m"
}
```

이렇게 하면 됩니다. 그래도 종료된다면 `"2048m"`으로 늘려 보세요.

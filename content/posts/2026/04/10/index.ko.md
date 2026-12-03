---
title: "Hibernate merge로 엔티티 ID를 올바르게 가져오기"
date: 2026-04-10
tags: ["AI-Assisted", "Hibernate", "JPA", "Java"]
categories: ["Sharing"]
---

예전에 이 작은 오류를 디버깅하느라 한참 애를 먹었습니다.

## 문제

`EntityManager.merge()`로 새 엔티티를 저장할 때 흔히 다음과 같이 작성합니다.

```java
entityManager.merge(entity);
Long id = entity.getId(); // null이거나 이전 값!
```

그런데… `id`에 기대한 값이 들어 있지 않습니다.

## 원인

`merge()`는 전달한 객체를 **갱신하지 않습니다**. 해당 객체의 상태를 **새 관리 인스턴스**에 복사하고 그 인스턴스를 반환합니다. 원본 객체는 분리(detached) 상태로 남아 Hibernate가 그 객체에 ID를 할당하지 않습니다.

## 올바른 사용법

`merge()`가 **반환한 객체**를 사용합니다.

```java
MyEntity managed = entityManager.merge(entity);
Long id = managed.getId();
```

이게 전부입니다. `persist()`는 넘겨준 객체를 직접 수정하므로 이런 문제가 생기지 않습니다.

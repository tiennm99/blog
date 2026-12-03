---
title: "Hibernate merge：如何正确获取实体 ID"
date: 2026-04-10
tags: ["AI-Assisted", "Hibernate", "JPA", "Java"]
categories: ["Sharing"]
---

这个小问题曾经让我调试了好一阵。

## 问题

用 `EntityManager.merge()` 保存新实体时，很多人习惯这样写：

```java
entityManager.merge(entity);
Long id = entity.getId(); // null 或旧值！
```

结果……`id` 并不是预期的值。

## 原因

`merge()` **不会更新**你传进去的对象。它把该对象的状态复制到一个**新的托管实例**中，然后返回该实例。原对象仍处于游离状态，Hibernate 不会给它分配 ID。

## 正确用法

使用 `merge()` **返回的对象**：

```java
MyEntity managed = entityManager.merge(entity);
Long id = managed.getId();
```

就这么简单。`persist()` 则会直接修改传入的对象，所以没有这个问题。

---
title: "Hibernate の merge でエンティティの ID を正しく取得する"
date: 2026-04-10
tags: ["AI-Assisted", "Hibernate", "JPA", "Java"]
categories: ["Sharing"]
---

ちょっとしたミスですが、以前これでかなりデバッグに時間を取られました。

## 問題

`EntityManager.merge()` で新しいエンティティを保存するとき、つい次のように書きがちです。

```java
entityManager.merge(entity);
Long id = entity.getId(); // null または古い値！
```

すると……`id` が期待した値になりません。

## 原因

`merge()` は引数に渡したオブジェクトを**更新しません**。その状態を**新しい管理対象インスタンス**にコピーし、そのインスタンスを返します。元のオブジェクトは管理対象外のままで、Hibernate はそこに ID を設定しません。

## 正しい使い方

`merge()` の**戻り値のオブジェクト**を使います。

```java
MyEntity managed = entityManager.merge(entity);
Long id = managed.getId();
```

これだけです。`persist()` は渡したオブジェクトを直接更新するため、この問題は起きません。

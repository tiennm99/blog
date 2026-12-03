---
title: "Gradle のテストがメモリ不足で落ちるときは maxHeapSize を設定する"
date: 2026-04-08
tags: ["AI-Assisted", "Gradle", "Java", "Testing"]
categories: ["Sharing"]
---

だいぶ前に見つけた小技ですが、ようやく紹介する機会ができました。

## 問題

`./gradlew test` を実行すると、途中で `OutOfMemoryError` が出たり、ワーカープロセスが「disappeared unexpectedly」と報告されたりして、テストが落ちることがあります。再実行しても通ったり落ちたりで安定しません。

## 原因

Gradle は独立した JVM ワーカーでテストを実行します。デフォルトのヒープサイズは小さめで、通常は 512 MB です。Spring のコンテキストや H2、大量のテストデータを使う重いテストスイートでは、上限に達しやすくなります。

## 対処方法

`build.gradle` に次の設定を追加します。

```groovy
test {
  maxHeapSize = "1024m"
}
```

`build.gradle.kts` の場合は次のようにします。

```kotlin
tasks.test {
  maxHeapSize = "1024m"
}
```

これで完了です。それでも落ちる場合は `"2048m"` に増やしてください。

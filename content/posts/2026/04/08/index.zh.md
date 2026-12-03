---
title: "给 Gradle 测试设置 maxHeapSize，解决内存不足崩溃"
date: 2026-04-08
tags: ["AI-Assisted", "Gradle", "Java", "Testing"]
categories: ["Sharing"]
---

很早以前就摸索出这个小技巧了，到现在才有机会分享。

## 问题

运行 `./gradlew test` 时，测试有时会跑到一半就崩溃，报 `OutOfMemoryError`，或者提示工作进程「disappeared unexpectedly」。重跑时又时而通过、时而失败，很不稳定。

## 原因

Gradle 在单独的 JVM 工作进程里跑测试，默认堆内存上限较小，通常只有 512 MB。加载了 Spring 上下文、H2 或大量测试数据的测试套件很容易触到上限。

## 解决方法

在 `build.gradle` 里添加以下配置：

```groovy
test {
  maxHeapSize = "1024m"
}
```

如果用的是 `build.gradle.kts`：

```kotlin
tasks.test {
  maxHeapSize = "1024m"
}
```

这样就好了。如果还是崩溃，就把上限调到 `"2048m"`。

---
title: "Java で時刻をモックする：時刻に依存するロジックを手軽にテストする方法"
date: 2026-04-11
tags: ["AI-Assisted", "Java", "Testing", "Clean Code"]
categories: ["Sharing"]
---

Java でコードを書いていると、現在時刻に依存する業務ロジックに出会うことがあると思います。注文は 30 分で期限切れになり、クーポンは特定の時間帯だけ使えます。cron ジョブは深夜 0 時に動き、トークンは 1 時間後に更新します。こうしたコードをユニットテストするとき、時刻を早送りしたり巻き戻したりするには、どうすればよいでしょうか？

この記事では、私が [mitisrv](https://github.com/tiennm99/mitisrv) で使っている方法を紹介します。とても単純で、大がかりなフレームワークは必要ありません。DZone の記事 [Mock Java Date/Time for Testing](https://dzone.com/articles/mock-java-datetime-for-testing) がきっかけです。

## 問題

例えば、次のようなコードがあるとします。

```java
public boolean isExpired(Order order) {
  return LocalDateTime.now().isAfter(order.getExpiredAt());
}
```

テストでは、次のようなケースを考えます。

- 過去の `expiredAt` を持つ注文を作る → 期限切れのケース ✓
- 未来の `expiredAt` を持つ注文を作る → 期限内のケース ✓
- では、「期限ちょうど」のケースはどうでしょうか？ 明日の 00:00 ちょうどに動くロジックは、どうテストすればよいでしょうか？

`LocalDateTime.now()` を直接呼ぶと、コードは**非決定的**になります。11:59 に通ったテストが、00:01 には失敗するかもしれません。CI/CD では頭の痛い問題です。

## よく使われる方法

### 1. `java.time.Clock` を注入する

Java 8 以降では、必要な箇所に `Clock` を注入する方法が推奨されています。

```java
public class OrderService {
  private final Clock clock;

  public OrderService(Clock clock) {
    this.clock = clock;
  }

  public boolean isExpired(Order order) {
    return LocalDateTime.now(clock).isAfter(order.getExpiredAt());
  }
}
```

テストでは `Clock.fixed(...)` で時刻を固定します。**長所：** コードがすっきりし、標準的なやり方に沿っています。**短所：** クラスごとに `Clock` を注入するため、コードベース全体を変更する必要があります。すでに規模の大きなプロジェクトでは手間がかかります。

### 2. PowerMock／Mockito で static メソッドをモックする

```java
try (MockedStatic<LocalDateTime> mocked = mockStatic(LocalDateTime.class)) {
  mocked.when(LocalDateTime::now).thenReturn(fixedTime);
  // test code
}
```

**長所：** 本番コードを変える必要がありません。**短所：** static メソッドのモックは遅く、別のテストに影響が漏れやすいうえ、`mockStatic` は Mockito 3.4 以降でのみ使えます。`LocalDate.now()`、`Instant.now()`、`ZonedDateTime.now()` が混在していれば、一つずつモックする必要があります。

### 3. オフセットを持つ独自の Time ユーティリティーを使う

mitisrv ではこの方法を選びました。現在時刻を取得する処理をすべて `Time` クラスに置き換え、その内部に「モック時刻」と実際のシステム時刻との差分を `deltaMillis` として持たせます。

## mitisrv での実装

以下は [`Time.java`](https://github.com/tiennm99/mitisrv/blob/main/src/main/java/com/miti99/mitisrv/util/time/Time.java) の全文です。

```java
package com.miti99.mitisrv.util.time;

import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.TimeZone;

public class Time {
  private static final TimeZone TIME_ZONE = TimeZone.getDefault();
  private static final ZoneId ZONE_ID = TIME_ZONE.toZoneId();
  private static volatile long deltaMillis = 0L;

  public static LocalDate currentDate() {
    return LocalDate.ofInstant(currentInstant(), ZONE_ID);
  }

  public static LocalTime currentTime() {
    return LocalTime.ofInstant(currentInstant(), ZONE_ID);
  }

  public static LocalDateTime currentDateTime() {
    return LocalDateTime.ofInstant(currentInstant(), ZONE_ID);
  }

  public static OffsetDateTime currentOffsetDateTime() {
    return OffsetDateTime.ofInstant(currentInstant(), ZONE_ID);
  }

  public static ZonedDateTime currentZonedDateTime() {
    return ZonedDateTime.ofInstant(currentInstant(), ZONE_ID);
  }

  public static Instant currentInstant() {
    return Instant.ofEpochMilli(currentTimeMillis());
  }

  public static long currentTimeMillis() {
    return System.currentTimeMillis() + deltaMillis;
  }

  public static void useMockTime(LocalDateTime dateTime, ZoneId zoneId) {
    deltaMillis = dateTime.atZone(zoneId).toInstant().toEpochMilli() - System.currentTimeMillis();
  }

  public static void useSystemDefaultZoneClock() {
    deltaMillis = 0L;
  }
}
```

注目したい点がいくつかあります。

- **時刻を取得する API はすべて**（`currentDate`、`currentDateTime`、`currentInstant` など）、一つのメソッド `currentTimeMillis()` を経由します。1 か所をモックするだけで、システム全体の時刻がそろいます。
- **`deltaMillis` は `volatile` です。** スレッド間で変更がすぐに見えるようにしています。マルチスレッド環境でテストする際に重要です。
- **`useMockTime()` は時刻を止めず、ずらすだけです。** 時間は進み続けるので、モック時刻を `2026-01-01 00:00:00` に設定して実際に 5 秒待つと、`Time.currentDateTime()` は `2026-01-01 00:00:05` を返します。異なる起点から時間が「流れる」のが、`Clock.fixed()` との大きな違いです。
- **`useSystemDefaultZoneClock()` でリセットできます。** 実際の時刻に戻すメソッドで、テストケース同士が影響しないよう `@AfterEach` で呼びます。

## 使い方

本番コードでは `LocalDateTime.now()` の代わりに `Time.currentDateTime()` を呼びます。

```java
public boolean isExpired(Order order) {
  return Time.currentDateTime().isAfter(order.getExpiredAt());
}
```

テストでは、次のように使います。

```java
@Test
void orderShouldBeExpiredAfter30Minutes() {
  Order order = new Order();
  order.setExpiredAt(LocalDateTime.of(2026, 1, 1, 12, 30, 0));

  // 時刻を 12:31 まで進める
  Time.useMockTime(
      LocalDateTime.of(2026, 1, 1, 12, 31, 0),
      ZoneId.systemDefault()
  );

  assertTrue(service.isExpired(order));

  Time.useSystemDefaultZoneClock(); // reset
}
```

`@AfterEach` を使うと確実にリセットできます。

```java
@AfterEach
void tearDown() {
  Time.useSystemDefaultZoneClock();
}
```

## 方法の比較

| 比較項目 | `Clock` の注入 | `mockStatic` | 独自の `Time` ユーティリティー |
|---|---|---|---|
| 本番コードの変更 | 多い（Clock の注入） | 不要 | 1 回（`.now()` の置き換え） |
| フレームワークへの依存 | なし | Mockito 3.4+ | なし |
| テストの速度 | 速い | 遅い | 速い |
| 時間が進むか | 進まない（Clock.fixed） | 進まない | 進む |
| スレッドセーフ | はい | はい（スコープ内） | はい（volatile） |
| Java らしさ | ✓✓✓ | ✓ | ✓ |

## 独自の `Time` ユーティリティーの短所

完璧な方法はありません。この方法にもいくつか弱点があります。

- **グローバルな状態：** `deltaMillis` は `static` なので、同じ JVM でテストを並行実行すると互いに干渉します。並行実行が必要なら、テストフレームワークでクラスごとに別の JVM を使うか、`volatile` の代わりに `ThreadLocal` を使います。
- **コード全体の変更が必要です。** `LocalDateTime.now()` を直接呼ばないようにします。サードパーティーのライブラリが `.now()` を呼ぶ場合、その時刻はこのユーティリティーでは制御できません。
- **Java の標準的な書き方から外れます。** プロジェクトに加わったばかりの人は、`LocalDateTime.now()` の代わりに `Time.currentDateTime()` が使われているのを見て驚くかもしれません。

## どの方法を選ぶか

- **新しく小規模で、チームが DI に慣れているプロジェクト：** 標準のやり方に沿って `Clock` を注入します。
- **大規模なリファクタリングを避けたいレガシープロジェクト：** 速度との引き換えに、テストごとに `mockStatic` を使います。
- **単純な仕組みで時間の流れを制御したく、テストは順次実行するプロジェクト：** mitisrv のような独自の `Time` ユーティリティーを使います。

私にとって `Time` ユーティリティーは単純で、理解しやすく、保守も容易です。新しいフレームワークを学ぶ必要もありません。その代わり、コードを書く際は常に `LocalDateTime.now()` の代わりに `Time.xxx()` を呼ぶという規律が必要です。PR のレビューに簡単な lint ルールがあれば、守るには十分です。

## 参考資料

- [Mock Java Date/Time for Testing - DZone](https://dzone.com/articles/mock-java-datetime-for-testing)
- [mitisrv の `Time.java`](https://github.com/tiennm99/mitisrv/blob/main/src/main/java/com/miti99/mitisrv/util/time/Time.java)
- [Java `Clock` documentation](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html)

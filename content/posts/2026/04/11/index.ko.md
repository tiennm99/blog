---
title: "Java 시간 모킹으로 시간 의존 로직을 쉽게 테스트하기"
date: 2026-04-11
tags: ["AI-Assisted", "Java", "Testing", "Clean Code"]
categories: ["Sharing"]
---

Java 코드를 쓰다 보면 현재 시각에 따라 동작이 달라지는 비즈니스 로직을 한 번쯤 마주칩니다. 주문은 30분 뒤에 만료되고, 쿠폰은 특정 시간대에만 쓸 수 있고, cron 작업은 자정에 실행되고, 토큰은 한 시간 뒤에 갱신되는 식입니다. 이런 코드를 단위 테스트할 때 시간을 어떻게 빨리 감거나 되돌릴 수 있을까요?

이 글에서는 제가 [mitisrv](https://github.com/tiennm99/mitisrv) 프로젝트에서 쓰는 방법을 소개합니다. 무거운 프레임워크 없이 아주 간단하게 구현할 수 있습니다. DZone의 [Mock Java Date/Time for Testing](https://dzone.com/articles/mock-java-datetime-for-testing)에서 아이디어를 얻었습니다.

## 문제

다음과 같은 코드가 있다고 가정해 봅시다.

```java
public boolean isExpired(Order order) {
  return LocalDateTime.now().isAfter(order.getExpiredAt());
}
```

테스트할 때는 다음과 같은 경우를 고려합니다.

- `expiredAt`이 과거인 주문을 만들어 만료된 경우를 테스트합니다. ✓
- `expiredAt`이 미래인 주문을 만들어 아직 유효한 경우를 테스트합니다. ✓
- 만료 시각과 정확히 같은 순간은 어떻게 테스트할까요? 내일 정확히 00:00에 실행되는 로직은요?

`LocalDateTime.now()`를 직접 호출하면 코드는 **비결정적**이 됩니다. 11시 59분에 통과한 테스트가 0시 1분에는 실패할 수 있습니다. CI/CD에서는 악몽 같은 일입니다.

## 널리 쓰이는 접근법

### 1. `java.time.Clock` 주입하기

Java 8 이상에서는 `Clock`을 쓰고 필요한 곳에 주입하는 방식을 권장합니다.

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

테스트에서는 `Clock.fixed(...)`로 시간을 고정합니다. **장점**은 깔끔하고 Java의 관례를 따른다는 점입니다. **단점**은 각 클래스에 `Clock`을 주입하도록 코드베이스 전체를 고쳐야 해서 프로젝트가 이미 크다면 번거롭다는 점입니다.

### 2. PowerMock이나 Mockito로 정적 메서드 모킹하기

```java
try (MockedStatic<LocalDateTime> mocked = mockStatic(LocalDateTime.class)) {
  mocked.when(LocalDateTime::now).thenReturn(fixedTime);
  // test code
}
```

**장점**은 프로덕션 코드를 수정할 필요가 없다는 점입니다. **단점**은 정적 모킹이 느리고 다른 테스트에 영향을 주기 쉬우며, `mockStatic`은 Mockito 3.4부터 지원된다는 점입니다. 코드에서 `LocalDate.now()`, `Instant.now()`, `ZonedDateTime.now()`를 섞어 쓰면 각각 모킹해야 합니다.

### 3. 시간 차이를 적용하는 `Time` 유틸리티 만들기

제가 mitisrv에서 선택한 방식입니다. 현재 시간을 가져오는 모든 호출을 `Time` 클래스로 바꾸고, 가짜 시간과 실제 시스템 시간의 차이를 `deltaMillis`에 저장합니다.

## mitisrv의 구현

다음은 [`Time.java`](https://github.com/tiennm99/mitisrv/blob/main/src/main/java/com/miti99/mitisrv/util/time/Time.java) 파일 전체입니다.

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

눈여겨볼 점이 몇 가지 있습니다.

- `currentDate`, `currentDateTime`, `currentInstant` 등 **시간을 가져오는 모든 API**는 `currentTimeMillis()`를 거칩니다. 한 곳만 모킹해도 시스템 전체가 같은 시간을 사용합니다.
- **`deltaMillis`는 `volatile`**이라 변경 사항이 다른 스레드에도 바로 보입니다. 멀티스레드 환경에서 테스트할 때 중요한 점입니다.
- **`useMockTime()`은 시간을 고정하지 않고** 시작 시각을 **이동**합니다. `2026-01-01 00:00:00`으로 설정한 뒤 실제로 5초 기다리면 `Time.currentDateTime()`은 `2026-01-01 00:00:05`를 반환합니다. `Clock.fixed()`와의 중요한 차이는 시간이 다른 지점에서 출발해 계속 흐른다는 것입니다.
- **`useSystemDefaultZoneClock()`은 실제 시스템 시간으로 되돌립니다.** 테스트끼리 영향을 주지 않도록 `@AfterEach`에서 호출합니다.

## 사용 방법

프로덕션 코드에서는 `LocalDateTime.now()` 대신 `Time.currentDateTime()`을 호출합니다.

```java
public boolean isExpired(Order order) {
  return Time.currentDateTime().isAfter(order.getExpiredAt());
}
```

테스트에서는 다음과 같이 사용합니다.

```java
@Test
void orderShouldBeExpiredAfter30Minutes() {
  Order order = new Order();
  order.setExpiredAt(LocalDateTime.of(2026, 1, 1, 12, 30, 0));

  // 시간을 12:31까지 빨리 감습니다.
  Time.useMockTime(
      LocalDateTime.of(2026, 1, 1, 12, 31, 0),
      ZoneId.systemDefault()
  );

  assertTrue(service.isExpired(order));

  Time.useSystemDefaultZoneClock(); // reset
}
```

테스트가 끝날 때마다 시간을 되돌리려면 `@AfterEach`를 사용합니다.

```java
@AfterEach
void tearDown() {
  Time.useSystemDefaultZoneClock();
}
```

## 접근법 비교

| 기준 | `Clock` 주입 | `mockStatic` | 자체 `Time` 유틸리티 |
|---|---|---|---|
| 프로덕션 코드 수정 | 많음(Clock 주입) | 필요 없음 | 한 번(`.now()` 교체) |
| 프레임워크 의존성 | 없음 | Mockito 3.4+ | 없음 |
| 테스트 속도 | 빠름 | 느림 | 빠름 |
| 시간이 계속 흐름 | 아니요(Clock.fixed) | 아니요 | 예 |
| 스레드 안전성 | 예 | 예(모킹 범위 내) | 예(volatile) |
| Java 관례를 따름 | ✓✓✓ | ✓ | ✓ |

## 자체 `Time` 유틸리티의 단점

완벽한 방법은 없습니다. 이 방식에도 약점이 몇 가지 있습니다.

- **전역 상태를 사용합니다.** `deltaMillis`가 `static`이므로 같은 JVM에서 테스트를 병렬로 실행하면 서로 영향을 줍니다. 병렬 실행이 필요하다면 테스트 프레임워크에서 클래스마다 별도 JVM을 사용하도록 설정하거나, `volatile` 대신 `ThreadLocal`을 사용해야 합니다.
- **코드 전체를 수정해야 합니다.** `LocalDateTime.now()`를 직접 호출하는 곳이 없어야 합니다. 서드파티 라이브러리가 `.now()`를 호출한다면 이 유틸리티로는 제어할 수 없습니다.
- **Java의 일반적인 관례와 다릅니다.** 프로젝트에 처음 온 사람은 `LocalDateTime.now()` 대신 `Time.currentDateTime()`을 보고 낯설어할 수 있습니다.

## 상황에 따라 어떤 방식을 쓸까?

- **규모가 작고 팀이 의존성 주입(DI)에 익숙한 새 프로젝트**에서는 Java 관례에 따라 `Clock`을 주입합니다.
- **대규모 리팩터링을 피하고 싶은 레거시 프로젝트**에서는 속도가 느려지는 것을 감수하고 테스트마다 `mockStatic`을 적용합니다.
- **간단한 구현으로 시간의 흐름까지 제어하고, 테스트를 순차 실행하는 프로젝트**에서는 mitisrv처럼 자체 `Time` 유틸리티를 사용합니다.

제게 `Time` 유틸리티는 단순하고 이해하기 쉬우며 유지보수도 편합니다. 프레임워크를 새로 배울 필요도 없습니다. 대신 코드를 작성할 때 `LocalDateTime.now()` 대신 항상 `Time.xxx()`를 호출하는 규칙을 지켜야 합니다. PR을 검토할 때 간단한 린트 규칙을 적용하는 것으로 충분합니다.

## 참고 자료

- [Mock Java Date/Time for Testing - DZone](https://dzone.com/articles/mock-java-datetime-for-testing)
- [mitisrv의 `Time.java`](https://github.com/tiennm99/mitisrv/blob/main/src/main/java/com/miti99/mitisrv/util/time/Time.java)
- [Java `Clock` documentation](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html)

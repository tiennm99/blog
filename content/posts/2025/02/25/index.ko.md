---
title: "TaskBus로 Java 작업을 실행기에 분배하기"
date: 2025-02-25
tags: [ "Java", "Game Server" ]
---

게임 서버를 개발할 때 클라이언트 요청이나 서버 이벤트 같은 작은 작업을 여러 모듈에 알리기 위해 흔히 옵서버 패턴을 사용합니다.

예를 들어 사용자의 결제가 성공하면 리소스 모듈에 구매한 리소스를 반영하고, 세그먼트 모듈에 사용자의 결제 세그먼트를 갱신하고, 메트릭 모듈에 로그를 남기도록 알려야 합니다.

성능을 높이려면 스레드가 많은 풀에서 여러 작업을 동시에 처리할 수 있습니다. 다만 작업 B가 작업 A의 데이터에 의존하거나 데이터를 동시에 다루기 까다로운 경우처럼, 같은 사용자의 작업 실행 순서를 제어해야 할 때도 있습니다. 이 글에서 MiTi는 작업을 실행기에 분배해 사용자별 실행 순서를 보장하는 TaskBus를 소개합니다.

## 기본 타입

먼저 `Task` 인터페이스에는 다음 메서드가 있습니다.

```java
public interface Task {

  int hash();

  void execute();
}
```

그리고 `Bus` 인터페이스에는 다음 메서드가 있습니다.

```java
public interface Bus {

  void submit(Task task);
}
```

### Task 구현

`Task` 구현을 몇 가지 작성합니다.

```java
public interface Event extends Task {
  int userId();

  @Override
  default int hash() {
    return userId();
  }
}
```

```java
@Slf4j
public record UserLoginEvent(int userId) implements Event {

  @Override
  public void execute() {
    log.info("User {} logged in", userId);
  }
}
```

```java
public interface Request extends Task {
  int userId();

  @Override
  default int hash() {
    return userId();
  }
}

```

```java
@Slf4j
public record SendMessageRequest(int userId, String message) implements Request {

  @Override
  public void execute() {
    log.info("User {} sent message: {}", userId, message);
  }
}
```

## 테스트

다음 테스트로 각 버스의 출력을 확인합니다.

```java
  void submitTasks(Bus bus) {
    bus.submit(new UserLoginEvent(1));
    bus.submit(new SendMessageRequest(1, "msg1"));
    bus.submit(new SendMessageRequest(1, "msg2"));
    bus.submit(new UserLoginEvent(2));
    bus.submit(new SendMessageRequest(2, "msg1"));
    bus.submit(new SendMessageRequest(2, "msg2"));
    bus.submit(new SendMessageRequest(1, "msg3"));
    bus.submit(new SendMessageRequest(1, "msg4"));
    bus.submit(new SendMessageRequest(2, "msg3"));
    bus.submit(new SendMessageRequest(2, "msg4"));
  }
```

## NormalBus

일반적인 `NormalBus`는 다음과 같이 구현할 수 있습니다.

```java
public class NormalBus implements Bus {
  private final ExecutorService executors =
      Executors.newFixedThreadPool(Runtime.getRuntime().availableProcessors());

  @Override
  public void submit(Task task) {
    executors.submit(task::execute);
  }
}
```

테스트를 실행했을 때의 출력 예입니다.

```
[pool-1-thread-1] INFO com.miti99.taskbus.task.event.UserLoginEvent - User 1 logged in
[pool-1-thread-10] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg4
[pool-1-thread-9] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg3
[pool-1-thread-8] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg4
[pool-1-thread-2] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg1
[pool-1-thread-6] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg2
[pool-1-thread-7] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg3
[pool-1-thread-5] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg1
[pool-1-thread-3] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg2
[pool-1-thread-4] INFO com.miti99.taskbus.task.event.UserLoginEvent - User 2 logged in
```

작업이 여러 스레드에서 실행되므로 같은 사용자의 작업도 제출한 순서대로 출력되지 않습니다.

**주의:** 스레드 풀의 스케줄링에 따라 테스트 출력은 실행할 때마다 달라질 수 있습니다.

## TaskBus

이를 개선하려면 사용자마다 실행기를 하나 지정하고 해당 사용자의 작업을 그 실행기로 보냅니다. 이를 위해 `TaskBus` 클래스를 구현합니다.

```java
public class TaskBus implements Bus {
  private final ExecutorService[] executors;
  private final int poolSize;

  public TaskBus(int poolSize) {
    this.poolSize = poolSize;
    executors = new ExecutorService[poolSize];
    for (int i = 0; i < poolSize; i++) {
      executors[i] = Executors.newSingleThreadExecutor();
    }
  }

  public TaskBus() {
    this(Runtime.getRuntime().availableProcessors());
  }

  @Override
  public void submit(Task task) {
    int executorId = task.hash() % poolSize;
    executors[executorId].submit(task::execute);
  }
}
```

테스트를 실행했을 때의 출력 예입니다.

```
[pool-3-thread-1] INFO com.miti99.taskbus.task.event.UserLoginEvent - User 2 logged in
[pool-2-thread-1] INFO com.miti99.taskbus.task.event.UserLoginEvent - User 1 logged in
[pool-3-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg1
[pool-2-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg1
[pool-3-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg2
[pool-2-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg2
[pool-3-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg3
[pool-2-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg3
[pool-3-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 2 sent message: msg4
[pool-2-thread-1] INFO com.miti99.taskbus.task.request.SendMessageRequest - User 1 sent message: msg4
```

같은 사용자의 작업은 모두 같은 스레드에서 실행됩니다. 이 출력에서 사용자 1은 `pool-2-thread-1`, 사용자 2는 `pool-3-thread-1`이 담당합니다. 사용자 간 순서는 보장되지 않지만, 각 사용자의 작업은 제출한 순서대로 실행됩니다.

## 마무리

이 코드는 TaskBus의 기본 구현일 뿐입니다. 실제로는 작업 우선순위, 실행 시간 모니터링, 작업 중 발생한 예외 처리 같은 문제도 고려해야 합니다. 이 방식은 실행 순서를 보장하는 대가로 처리 시간이 길어질 수 있습니다.

사용자별로 작업 실행 순서를 유지할 방법을 찾는 데 이 글이 도움이 되면 좋겠습니다.

전체 소스 코드는 제 GitHub에서 볼 수 있습니다. [https://github.com/tiennm99/jvm-labs/tree/main/taskbus](https://github.com/tiennm99/jvm-labs/tree/main/taskbus) (예전에는 별도 저장소 `tiennm99/taskbus`에 있었고, 지금은 `jvm-labs`에 통합했습니다.)

---
title: "TaskBus：在 Java 中把任务分配给执行器"
date: 2025-02-25
tags: [ "Java", "Game Server" ]
---

开发游戏服务器时，如果要通知多个模块，我们通常会用观察者模式处理各种小任务，比如客户端请求或服务器事件。

比如用户付款成功后，要通知资源模块更新用户购买的资源、通知分群模块更新用户的付费分群，还要让指标模块写日志。

为了提高性能，可以用有多个线程的线程池同时处理任务。不过有时也要控制同一用户的任务执行顺序，比如任务 B 依赖任务 A 的数据，或是多个任务同时处理数据时容易出问题。在这篇文章中，MiTi 会介绍 TaskBus，一种有控制地把任务分派给执行器、保证同一用户任务按顺序执行的方法。

## 基本类型

首先是 `Task` 接口，它定义了以下方法：

```java
public interface Task {

  int hash();

  void execute();
}
```

接下来是 `Bus` 接口，它定义了以下方法：

```java
public interface Bus {

  void submit(Task task);
}
```

### Task 的实现

接下来实现几种 `Task`：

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

## 测试

下面这个测试用来查看不同总线的输出：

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

常见的 `NormalBus` 可以这样实现：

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

一次测试运行的输出如下：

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

可以看到，任务在多个不同的线程上运行。同一用户的任务在输出中没有按提交顺序出现。

**注意：** 由于线程池的调度，每次运行的输出可能不同。

## TaskBus

为了改进，可以给每个用户指定一个执行器，让该用户的任务都交给这个执行器。为此，我们实现 `TaskBus` 类：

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

一次测试运行的输出如下：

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

同一用户的任务现在都由同一线程执行。在这段输出里，用户 1 的线程是 `pool-2-thread-1`，用户 2 的线程是 `pool-3-thread-1`。不同用户的任务之间没有顺序保证，但同一用户的任务会按提交顺序执行。

## 总结

这只是 TaskBus 的基本实现。实际使用时，还得考虑任务优先级、监控运行时长、处理任务执行时的异常等问题。为了保证任务顺序，这个方案也会在执行时间上有所取舍。

希望这篇文章能帮你找到一种保持同一用户的任务执行顺序的办法。

完整源码在我的 GitHub 上：[https://github.com/tiennm99/jvm-labs/tree/main/taskbus](https://github.com/tiennm99/jvm-labs/tree/main/taskbus)（以前是独立的 `tiennm99/taskbus` 仓库，现在已并入 `jvm-labs`）。

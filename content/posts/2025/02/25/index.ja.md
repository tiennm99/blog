---
title: "TaskBus：Java でタスクを Executor に振り分ける"
date: 2025-02-25
tags: [ "Java", "Game Server" ]
---

ゲームサーバーの開発では、クライアントからのリクエストやサーバーのイベントなど、小さなタスクを複数のモジュールに通知する際によく Observer パターンを使います。

例えばユーザーの決済が成功したら、リソースモジュールに購入したリソースを反映させ、セグメントモジュールにそのユーザーの課金セグメントを更新させ、メトリクスモジュールにログを記録させる、といった具合です。

性能を上げるには、スレッド数の多いプールで複数のタスクを同時に処理できます。一方で、タスク B がタスク A のデータに依存していたり、データの並行処理が難しくなったりする場合は、同じユーザーのタスクの実行順を制御したいことがあります。今回は、タスクを Executor に振り分け、ユーザー単位で実行順を保証する TaskBus を紹介します。

## 基本の型

まず `Task` インターフェースには次のメソッドがあります。

```java
public interface Task {

  int hash();

  void execute();
}
```

次に `Bus` インターフェースのメソッドを定義します。

```java
public interface Bus {

  void submit(Task task);
}
```

### Task の実装

`Task` を実装して、いくつかのタスクを用意します。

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

## テスト

次のテストで各バスの出力を確認します。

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

一般的な `NormalBus` の実装は次のようになります。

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

テストを実行したときの出力例です。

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

タスクが複数のスレッドで実行されていて、同じユーザーのタスクでも出力の順序がそろっていません。

**注意:** スレッドプールのスケジューリングにより、テストの出力は実行するたびに変わることがあります。

## TaskBus

改善するには、ユーザーごとに担当する Executor を割り当て、そのユーザーのタスクをすべてそこに渡します。そのために `TaskBus` クラスを実装します。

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

テストを実行したときの出力例です。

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

同じユーザーのタスクは、すべて同じスレッドで実行されます。この出力ではユーザー 1 が `pool-2-thread-1`、ユーザー 2 が `pool-3-thread-1` です。ユーザーをまたぐ順序は保証されませんが、ユーザーごとに見れば、タスクは投入した順に実行されます。

## まとめ

これは TaskBus の基本的な実装です。実際にはタスクの優先度や実行時間の監視、実行中に例外が発生したときの処理なども考える必要があります。この方式では実行順を保証する代わりに、処理時間が延びることもあります。

ユーザーごとに実行順を保つ方法を探すときに、この記事が役に立てばうれしいです。

完全なソースコードは私の GitHub にあります。[https://github.com/tiennm99/jvm-labs/tree/main/taskbus](https://github.com/tiennm99/jvm-labs/tree/main/taskbus)（以前は `tiennm99/taskbus` という独立したリポジトリでしたが、今は `jvm-labs` に統合しています）。

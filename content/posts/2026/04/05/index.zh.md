---
title: "解决通过 Docker 连接 OpenClaw 时的 Pairing Required 错误"
date: 2026-04-05
tags: ["AI-Assisted", "OpenClaw", "Docker", "Self-hosted"]
categories: ["Sharing"]
---

如果你用 Docker 自托管 [OpenClaw](https://github.com/open-claw/open-claw)，在浏览器里看到 **“disconnected (1008): pairing required”**，这篇文章介绍一种快速修复方法。

## 问题

在 Ubuntu 上用 Docker 部署 OpenClaw 后，浏览器显示以下错误：

```
disconnected (1008): pairing required
```

如果改用 CLI 审批设备，又会遇到 **“gateway token mismatch”**。Docker 容器里的 CLI 未能从配置文件中正确获取身份验证令牌。

## 原因

主机和 Docker 容器使用的身份验证令牌不一致。容器里的 CLI 未能从 `openclaw.json` 中读到正确的令牌，所以无法列出或审批设备。

## 修复方法

### 第 1 步：获取主机上的网关令牌

```bash
cat ~/.openclaw/openclaw.json | grep -A5 '"auth"'
```

复制 `gateway.auth` 下的令牌值。

### 第 2 步：检查容器里的令牌

```bash
docker ps  # 获取 openclaw-gateway 的 CONTAINER_ID
docker exec -it <CONTAINER_ID> cat /home/node/.openclaw/openclaw.json | grep -A5 '"auth"'
```

确认主机和容器中的令牌是否一致。

### 第 3 步：覆盖令牌以列出设备

在容器内运行命令时，用 `-e` 通过环境变量直接传入令牌：

```bash
docker exec -e OPENCLAW_GATEWAY_TOKEN=<YOUR_TOKEN> -it <CONTAINER_ID> \
  openclaw devices list
```

这条命令会列出等待审批的设备及其 **Request ID**。

### 第 4 步：审批设备

```bash
docker compose exec openclaw-gateway \
  openclaw devices approve <REQUEST_ID>
```

### 第 5 步：验证结果

在浏览器中重新打开 `http://localhost:18789`，配对错误应该就消失了。

## 注意事项

这个修复方法的关键是通过环境变量（`-e OPENCLAW_GATEWAY_TOKEN=...`）传入令牌，而不是用命令行选项传递，因为 Docker 中的 CLI 无法正确处理令牌选项。

## 参考资料

- [Fixing OpenClaw Docker's "Pairing Required" Dead End on Ubuntu - Rik Banerjee](https://www.linkedin.com/pulse/fixing-openclaw-dockers-pairing-required-dead-end-ubuntu-rik-banerjee-j09de/)

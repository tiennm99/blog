---
title: "如何关闭 Oracle Cloud Infrastructure（OCI）上 Ubuntu 的防火墙"
date: 2024-09-25
tags: [ "Linux", "OCI" ]
---

在 Oracle Cloud 上使用 Ubuntu 时，有时服务已经运行，外网却访问不到。这是默认防火墙配置拦截了部分连接。下面介绍如何关闭 OCI 上 Ubuntu 的防火墙。

**注意：** 以下操作会关闭防火墙，可能导致严重的安全问题。建议优先考虑按需配置防火墙，避免彻底关闭。

## 如何关闭防火墙

OCI 上的 Ubuntu 使用 `iptables` 管理防火墙。执行下列操作即可清空并保存规则：

1. **清除防火墙规则：**

   ```bash
   sudo iptables -F
   ```

   **说明：** `iptables -F` 会清空当前规则。连接是否放行仍取决于默认策略。

2. **保存规则：**

   ```bash
   sudo netfilter-persistent save
   ```

   **说明：** 该命令会保存清空规则后的配置，以免重启后自动恢复旧规则。

## 总结

关闭 Ubuntu 的防火墙时，Oracle Cloud 侧也要妥善配置安全控制。务必确认 `VCN` 内的 `Security Lists` 配置正确。

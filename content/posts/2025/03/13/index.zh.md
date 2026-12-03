---
title: "解决通过 Coolify 部署的 Nextcloud 无法从客户端登录的问题"
date: 2025-03-13
tags: [ "Nextcloud", "Coolify", "Self-hosted"]
---

*Coolify 的细节或许会另写一篇文章介绍。今天只说说我碰到的问题怎么解决。*

## 问题

用 Coolify 部署好 Nextcloud 后，用 IP 地址或域名都能正常访问网页界面。但用 Nextcloud 客户端登录时，会遇到下面的错误：

*The polling URL does not start with HTTPS despite the login URL started with HTTPS. Login will not be possible because this might be a security issue. Please contact your administrator.*

![](img/1.png)

## 解决方法

1. 打开 Nextcloud 的终端。
2. 运行以下命令打开 Nextcloud 配置文件：

```bash
nano /config/www/nextcloud/config/config.php
```

3. 按下面的内容更新配置：

```
'overwrite.cli.url' => 'https://yourdomain.com',
'overwriteprotocol' => 'https',
```

*把 `yourdomain.com` 换成你的域名。*

4. 保存文件并重启 Nextcloud。

5. 再从客户端登录一次。

谢谢阅读，祝你顺利！

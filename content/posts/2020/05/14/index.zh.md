---
title: "在 Linux 上连接胡志明市百科大学的 HCMUT01 Wi-Fi"
date: 2020-05-14
tags: [ "Linux", "Wifi" ]
---

在 Windows 上，连接时会直接显示用户名和密码的输入框。下面我来讲讲 Linux 上怎么连。

按下面的内容设置：

```shell
Security: WPA & WPA Enterprise
Authentication: Tunneled TLS
Anonymous identity: （你的用户名，也就是登录 myBK 用的那个）
Domain: hcmut.edu.vn
CA cerificate: (None)
CA certificate password: （留空）
Show passwords: （不勾选）
No CA certificate is required: （勾选）
Inner authentication: PAP
Username: （你的用户名，和上面的 identity 一样）
Password: 密码
```

设置好就可以连接了。祝大家顺利！

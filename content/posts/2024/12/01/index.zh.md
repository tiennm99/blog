---
title: "如何在 Oracle Cloud Infrastructure（OCI）上扩展磁盘"
date: 2024-12-01
tags: [ "Linux", "OCI" ]
---

在 Oracle Cloud 上设置时明明选了 200 GB 的启动卷，系统却只认到 50 GB？

这是因为系统还没有用上 Oracle Cloud 中给启动卷分配的全部空间。需要扩展磁盘才能用满所选容量。

## 操作方法

运行以下命令：

```bash
sudo /usr/libexec/oci-growfs -y
```

参考资料：
- [https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm](https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm)
- [https://docs.oracle.com/en-us/iaas/oracle-linux/oci-utils/index.htm#oci-growfs](https://docs.oracle.com/en-us/iaas/oracle-linux/oci-utils/index.htm#oci-growfs)

---
title: "Oracle Cloud Infrastructure（OCI）でディスクを拡張する方法"
date: 2024-12-01
tags: [ "Linux", "OCI" ]
---

Oracle Cloud のセットアップ時にブート・ボリュームを 200 GB にしたのに、OS からは 50 GB しか見えませんか？

割り当てた容量をまだ使い切れる状態になっていないためです。指定した容量をすべて使うには、ディスクを拡張する必要があります。

## 手順

次のコマンドを実行します。

```bash
sudo /usr/libexec/oci-growfs -y
```

参考資料：
- [https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm](https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm)
- [https://docs.oracle.com/en-us/iaas/oracle-linux/oci-utils/index.htm#oci-growfs](https://docs.oracle.com/en-us/iaas/oracle-linux/oci-utils/index.htm#oci-growfs)

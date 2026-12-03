---
title: "Firefox 的几个小调整"
date: 2020-04-18
tags: [ "Arch", "Linux", "Firefox" ]
---

## 将缓存放在内存中

Firefox 默认同时使用内存和磁盘缓存。放到内存里，访问缓存会更快，也能减少磁盘写入次数，对 SSD 尤其有好处。设置方法如下：
在 Firefox 地址栏输入 `about:config`。  
将 `browser.cache.disk.enable` 设为 `false`。  
确认 `browser.cache.memory.enable` 为 `true`。  
也可以用 `browser.cache.memory.capacity` 调整 Firefox 用于缓存的内存量。保留默认值 -1，Firefox 就会自动选择容量。

## 关闭 Pocket

Firefox 默认带有 Pocket，但我不怎么用，所以把它关了 :D。还是在上面的 `about:config` 里找到 `extensions.pocket.enabled`，把它设为 false 就好！😀

## 用 tmpfs 把整个配置档放进内存

**请确保内存有足够空间容纳配置档，否则会遇到内存不足的问题！**

tmpfs（`tmp.mount` 服务）默认就会启动。既然 /tmp 已经通过内存挂载，还可以用 tmpfs 把 Firefox 的整个配置档放到内存中。先安装 Profile-sync-daemon：

```shell
yay -S profile-sync-daemon
```

编辑 `~/.config/psd/psd.conf`，将 firefox 加进 BROWSERS 列表。例如：

```shell
BROWSERS=”firefox”
```

Profile-sync-daemon 也支持 google-chrome，详细信息就在这个文件里，可以把你用的浏览器加到上面的列表。
让 Profile-sync-daemon 随系统启动：

```shell
systemctl --user enable psd.service
```

这样就搞定了。还想看看其他调整，可以参考 <https://wiki.archlinux.org/index.php/Firefox/Tweaks>。

其他文章里再见！

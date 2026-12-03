---
title: "用 Hugo 写博客"
date: 2020-06-23
tags: [ "Hugo", "Blog" ]
---

大家可能已经知道了，我的博客就是用 Hugo 搭的。这篇文章会带你用 Hugo 搭一个类似的静态网站。

1. 首先安装 Hugo：

```shell
yay -S hugo
```

2. 进入你的工作目录，用 Hugo 创建一个存放新网站的目录。这里以 `miti99` 为例：

```shell
hugo new site miti99
```

如果你已经创建并克隆了 Git 仓库，想直接在克隆下来的目录中创建网站，就在命令末尾加上 `--force`。例如：

```shell
hugo new site miti99 --force
```

3. 进入刚建好的目录，为网站下载一个主题。可以到 Hugo 主题网站（<https://themes.gohugo.io/>）找。我这里选的是 [`Beautiful Hugo`](https://themes.gohugo.io/beautifulhugo/)：

```shell
cd miti99
git init # 如果网站目录是用 git clone 得到的，就跳过这一步
git submodule add https://github.com/halogenica/beautifulhugo.git themes/beautifulhugo
```

复制 exampleSite 来试试看：

```shell
\cp -rf themes/beautifulhugo/exampleSite/* .
```

4. 运行下面的命令预览网站：

```shell
hugo server
```

5. 编辑 `config.toml` 和 `content` 里的文件（需要进一步自定义的话，也可以改其他文件），把它变成自己的网站。记得参考主题自带的示例文件，充分用上这个主题的功能！

如何构建网站并部署到 GitLab Pages、GitHub Pages 或 Firebase Hosting 等平台，我会另外写篇文章介绍。下次见！

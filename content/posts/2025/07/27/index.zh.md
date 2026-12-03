---
title: "在 Windows 上配置 Claude Code 和 Serena MCP"
date: 2025-07-27
tags: ["Claude", "Claude Code", "Serena", "MCP"]
---

_最近连着发了不少 AI 写的 Newsletter，有点单调。正好试着折腾了 Claude Code 和 Serena 这套组合，感觉还不错，所以今天自己写一篇分享，换换口味。_

## 前言

最近我花钱买了 Claude Pro，里面包括 Claude Code，玩起来还挺有意思。和其他智能体相比，我更喜欢它的一点是能在 CLI 里用，不必再装一个 IDE。我用 JetBrains 的 IDE 比 VS Code 更顺手，而且 Cursor 和 Windsurf 有一点让我不太舒服，它们没法在不同机器之间同步设置。Claude Code 可以共享项目配置。再说了，Claude 模型本来就是 Anthropic 自家的，在 Claude Code 里用，优化应该也会好不少吧 :v

这篇会介绍怎样在 Windows 上配置 Claude Code 和 Serena。虽然 [Claude Code 已经支持 Windows](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md#:~:text=Added%20support%20for%20native%20Windows)，但我最近试用时，创建新文件还是经常出错。我猜可能和路径里的 `/` 和 `\` 有关，所以目前依然通过 WSL 使用 Claude Code。这篇也会介绍怎么给 Java 项目配置 Serena。

来，开始吧！

## 安装 WSL

这一步很简单，照这份指南做就行。<https://learn.microsoft.com/en-us/windows/wsl/install>

简要步骤是运行下面的命令。

```
wsl --install
```

等命令运行完再重启。重启后会安装 Ubuntu，按提示为这个发行版设置用户名和密码。

## 安装 Claude Code

### 安装 Node.js

虽然目前 [Claude Code 只要求 Node.js 18 或更高版本](https://docs.anthropic.com/en/docs/claude-code/setup#:~:text=Software%3A%20Node.js%2018%2B)，WSL 安装的 Ubuntu 24.04 默认提供的 nodejs 软件包也已经是 18.x，但我觉得还是用最新的 Node.js LTS 更好，目前是 22.x。说不定以后 Claude Code 改了要求，我还能继续用呢 :v 所以下面按这份指南来装。<https://nodesource.com/products/distributions>

简要命令如下。

```
sudo apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v
```

接下来要设置 npm 的全局安装前缀，把软件包安装到主目录下的子目录里，避免以非 root 用户身份运行时碰到权限错误。具体做法见这份指南。<https://docs.anthropic.com/en/docs/claude-code/troubleshooting#alternative-solution%3A-create-a-user-writable-npm-prefix-for-global-installs>

简要命令如下。

```
mkdir -p ~/.npm-global
npm config set prefix ~/.npm-global
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### 安装 Claude Code

按这份指南操作。<https://docs.anthropic.com/en/docs/claude-code/setup>

简要命令如下。

```
npm install -g @anthropic-ai/claude-code
```

接着运行 `claude`，用 Claude Pro 账号或 Anthropic API_KEY 登录。

## 安装 Serena

### 安装 uv

按这份指南操作。<https://docs.astral.sh/uv/getting-started/installation/>

简要命令如下。

```
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 为项目配置 Serena

用 `cd` 进入项目目录，再运行下面的命令。

```
claude mcp add -s project serena -- uvx --from git+https://github.com/oraios/serena serena-mcp-server --context ide-assistant --project $(pwd)
```

这样就好了。以后每次在这个项目里运行 `claude`，Serena MCP 也会一起启动。运行 `claude` 时记得留意提示，Claude Code 可能会问你要运行哪些 MCP 服务。

## 为 Java 项目配置 Serena

目前 [Serena 在 Linux 和 macOS 上处理 Java 项目存在问题](https://github.com/oraios/serena?tab=readme-ov-file#claude-code:~:text=There%20may%20be%20issues%20with%20java%20on%20macos%20and%20linux)。我用一个 Gradle 项目试过，常常因为权限错误而跑不了 java 命令。可同一条命令在终端里能正常运行，路径和 chmod 之类也没有问题。所以这里有个土办法，在 Windows 上运行 Serena，再让 Serena MCP 客户端通过 SSE 连过去。具体步骤如下。

### 在 Windows 中操作

#### 安装 Python

这一步很简单，去官网下载安装即可。<https://www.python.org/downloads/>

#### 安装 uv

简要命令如下。

```
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

也可以用下面的命令。

```
pip install uv
```

#### 运行 Serena 服务端

进入项目目录，打开 cmd 或 PowerShell，然后运行下面的命令。

```
uvx --from git+https://github.com/oraios/serena serena-mcp-server --context ide-assistant --project . --transport sse --port 9121
```

### 在 WSL 中操作

#### 查找宿主机的 IP

按这份指南查找 WSL 访问宿主机时用的 IP。<https://learn.microsoft.com/en-us/windows/wsl/networking>

简要命令如下。

```
ip route show | grep -i default | awk '{ print $3}'
```

记下输出里的 IP。比如我这里是 `172.21.0.1`。

**说明：** 用 WSL1 的话，IP 就是 127.0.0.1。

#### 配置 Serena MCP 客户端

用 `cd` 进入项目目录，运行下面的命令。

```
claude mcp add -s project --transport sse serena http://172.21.0.1:9121/sse
```

记得把 `172.21.0.1` 换成上一步输出的 IP。

接着运行 `claude`，就能连到宿主机上运行的 MCP 服务端了。

**注意：** Java 项目的 Serena 初始化比较慢，可能要几分钟。可以在仪表盘上看进度，默认地址是 <http://127.0.0.1:24282/dashboard/index.html>。

## 总结

这就是我在 Windows 上配置 Claude Code 和 Serena MCP 的方法。谢谢你读到这里。遇到问题的话可以在下面留言，我之后会回复。下篇文章见。

附言。我现在正用 Claude Code 折腾一个重构任务。要是做完了、效果也不错，又碰上我肯动笔，说不定会再写一篇跟大家分享，嘿嘿 :v

## 2025 年 7 月 29 日更新

对于较大的项目，建议先运行 `index-project`，再启动 `serena-mcp-server`。参考命令是 uvx --from git+https://github.com/oraios/serena index-project

简要命令如下。

```
uvx --from git+https://github.com/oraios/serena serena project index
```

---
title: "Windows에서 Claude Code와 Serena MCP 설정하기"
date: 2025-07-27
tags: ["Claude", "Claude Code", "Serena", "MCP"]
---

_요즘 AI로 쓴 뉴스레터를 꽤 많이 올려서 조금 단조로웠습니다. 마침 최근에 Claude Code와 Serena 조합을 써 보니 괜찮아서, 오늘은 기분 전환 삼아 직접 글을 써 봅니다._

## 들어가며

최근 Claude Code가 포함된 Claude Pro를 결제했는데 써 보는 재미가 있었습니다. CLI에서 쓸 수 있어서 새 IDE를 설치할 필요가 없다는 점은 다른 에이전트보다 높게 평가합니다. 저는 VS Code보다 JetBrains IDE에 익숙하거든요. Cursor와 Windsurf는 기기 간에 설정을 동기화할 수 없어서 아쉬웠는데, Claude Code는 프로젝트 설정을 공유할 수 있습니다. Anthropic의 Claude 모델을 자사 Claude Code에서 쓰면 최적화도 훨씬 잘되어 있겠죠 :v

이 글에서는 Windows에 Claude Code와 Serena를 설정하는 방법을 소개합니다. [Claude Code는 이미 Windows를 지원하지만](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md#:~:text=Added%20support%20for%20native%20Windows), 최근 제가 써 봤을 때는 새 파일을 만들다가 오류가 자주 났습니다. 경로의 `/`와 `\` 때문인 것 같아서 지금도 WSL에서 Claude Code를 씁니다. Java 프로젝트에 Serena를 설정하는 방법도 소개하겠습니다.

그럼 시작해 봅시다!

## WSL 설치

간단합니다. Microsoft의 설치 안내를 따르면 됩니다. <https://learn.microsoft.com/en-us/windows/wsl/install>

요약하면 다음 명령을 실행합니다.

```
wsl --install
```

명령이 끝나면 재시작합니다. 재시작 후 Ubuntu가 설치되면 안내에 따라 배포판에서 쓸 사용자 이름과 비밀번호를 설정합니다.

## Claude Code 설치

### Node.js 설치

이 글을 쓸 당시 [Claude Code에는 Node.js 18 이상만 필요했고](https://docs.anthropic.com/en/docs/claude-code/setup#:~:text=Software%3A%20Node.js%2018%2B), WSL에 설치되는 Ubuntu 24.04의 기본 `nodejs` 패키지도 이미 18.x였습니다. 그래도 저는 최신 Node.js LTS 버전(당시 22.x)을 쓰는 게 좋다고 생각합니다. 나중에 Claude Code의 요구 사항이 바뀌어도 계속 쓸 수 있을지 모르니까요 :v. 다음 안내를 따릅니다. <https://nodesource.com/products/distributions>

요약하면 다음과 같습니다.

```
sudo apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v
```

이제 npm의 전역 접두 경로를 설정해 홈 디렉터리의 하위 폴더에 패키지를 설치하도록 합니다. 이렇게 하면 루트 권한 없이 실행할 때 권한 오류를 피할 수 있습니다. <https://docs.anthropic.com/en/docs/claude-code/troubleshooting#alternative-solution%3A-create-a-user-writable-npm-prefix-for-global-installs>

요약하면 다음과 같습니다.

```
mkdir -p ~/.npm-global
npm config set prefix ~/.npm-global
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### Claude Code 설치

다음 안내를 따릅니다. <https://docs.anthropic.com/en/docs/claude-code/setup>

요약하면 다음과 같습니다.

```
npm install -g @anthropic-ai/claude-code
```

그런 다음 `claude` 명령을 실행하고 Claude Pro 계정이나 Anthropic API_KEY로 로그인합니다.

## Serena 설치

### uv 설치

다음 설치 안내를 따릅니다. <https://docs.astral.sh/uv/getting-started/installation/>

요약하면 다음과 같습니다.

```
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### 프로젝트에 Serena 설정

`cd`로 프로젝트 디렉터리에 이동한 다음 아래 명령을 실행합니다.

```
claude mcp add -s project serena -- uvx --from git+https://github.com/oraios/serena serena-mcp-server --context ide-assistant --project $(pwd)
```

이제 프로젝트 안에서 `claude`를 실행할 때마다 Serena MCP도 함께 실행됩니다. Claude Code가 실행할 MCP 서버를 물을 수 있으니 `claude`를 실행한 뒤 표시되는 메시지를 확인하세요.

## Java 프로젝트에 Serena 설치

이 글을 쓸 당시 [Serena는 Linux와 macOS에서 Java 프로젝트를 다룰 때 문제가 있었습니다](https://github.com/oraios/serena?tab=readme-ov-file#claude-code:~:text=There%20may%20be%20issues%20with%20java%20on%20macos%20and%20linux). Gradle 프로젝트에서 시험해 보니 터미널에서 Java 명령이 정상적으로 실행되고 경로나 chmod에도 문제가 없었는데, Serena에서는 권한 오류가 나면서 자주 실행되지 않았습니다. 임시방편으로 Windows에서 Serena를 실행하고 Serena MCP 클라이언트가 SSE로 연결하도록 했습니다. 자세한 방법은 다음과 같습니다.

### Windows에서

#### Python 설치

공식 사이트에서 내려받아 설치하면 됩니다. <https://www.python.org/downloads/>

#### uv 설치

요약하면 다음과 같습니다.

```
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

또는 다음과 같이 설치합니다.

```
pip install uv
```

#### Serena 서버 실행

프로젝트 디렉터리에서 명령 프롬프트나 PowerShell을 열어 다음 명령을 실행합니다.

```
uvx --from git+https://github.com/oraios/serena serena-mcp-server --context ide-assistant --project . --transport sse --port 9121
```

### WSL에서

#### 호스트 IP 주소 확인

다음 안내에 따라 WSL에서 접근할 호스트의 IP 주소를 찾습니다. <https://learn.microsoft.com/en-us/windows/wsl/networking>

요약하면 다음과 같습니다.

```
ip route show | grep -i default | awk '{ print $3}'
```

출력에 나온 IP 주소를 기억해 둡니다. 제 경우에는 `172.21.0.1`입니다.

**참고:** WSL 1에서는 IP 주소로 127.0.0.1을 쓰면 됩니다.

#### Serena MCP 클라이언트 설정

`cd`로 프로젝트 디렉터리에 이동한 다음 아래 명령을 실행합니다.

```
claude mcp add -s project --transport sse serena http://172.21.0.1:9121/sse
```

`172.21.0.1`을 위 단계의 출력에 나온 IP 주소로 바꾸세요.

이제 `claude`를 실행하면 호스트에서 돌아가는 MCP 서버에 연결됩니다.

**참고:** Java 프로젝트에서는 Serena를 설정하는 데 몇 분이 걸릴 수 있습니다. 대시보드에서 진행 상황을 확인하세요. 기본 주소는 <http://127.0.0.1:24282/dashboard/index.html>입니다.

## 마무리

Windows에서 Claude Code와 Serena MCP를 설정하는 방법을 살펴봤습니다. 읽어 주셔서 감사합니다. 문제가 있으면 아래 댓글을 남겨 주세요. 나중에 답변드리겠습니다. 다음 글에서 뵐게요.

추신. 요즘 Claude Code로 리팩터링 작업을 해 보고 있습니다. 끝까지 해 보고 효과가 있으면, 제가 조금 부지런해지는 날에 경험을 나눠 보겠습니다. 헤헤 :v

## 2025년 7월 29일 업데이트

규모가 큰 프로젝트에서는 `serena-mcp-server`를 실행하기 전에 `index-project`를 실행하는 편이 좋습니다. 원문에서 소개한 형식은 `uvx --from git+https://github.com/oraios/serena index-project`입니다.

요약하면 다음과 같습니다.

```
uvx --from git+https://github.com/oraios/serena serena project index
```

---
title: "Newsletter #155"
date: 2026-12-23
tags: ["AI-Assisted", "Go", "System Design", "AI Agents", "eBPF", "Git", "LLM"]
categories: ["Newsletter"]
---

*Newsletter #155를 즐겨 주세요.*

## [Incident Report: Ingestion Outage](https://www.honeycomb.io/blog/incident-report-ingestion-outage)

Honeycomb의 장애 보고서는 2026년 11월 25일 미국 리전의 텔레메트리 수집 서비스에서 발생한 52분간의 장애(42분간의 심각한 성능 저하와 10분간의 완전 중단)를 분석합니다. 처음에는 성수기 대비 최적화를 위해 Kafka 클라이언트를 Sarama에서 Franz-go로 전환한 변경이 원인으로 보였으며, 이 변경은 이미 수 주간의 고부하 테스트를 통과한 상태였습니다. 하지만 Franz-go와 최신 Kafka 사이의 드문 경합 버그로 연결이 멈추면서 대기 요청과 메모리 사용량이 급증했습니다. 부하 차단과 자동 확장이 메모리 부족으로 연쇄 중단되는 서버를 감당하지 못해 시스템이 준안정 장애 상태에 빠졌고, 결국 팀은 복구를 위해 10분간 인입 트래픽을 완전히 차단해야 했습니다.

이 분석의 핵심은 시스템 최적화의 역설에 있습니다. 11월 내내 Honeycomb은 이벤트당 CPU 사용량을 줄이는 여러 개선을 적용해 클러스터 규모를 36% 축소했습니다. 자동 확장 임계값이 여전히 CPU 기준에 묶여 있었기 때문에 노드당 동시 부하가 거의 55% 늘어나면서, 중앙 `sync.RWMutex` 락과 가비지 컬렉션 압박이 맞물린 숨겨진 병목이 드러났습니다. 운영 엔지니어가 얻을 교훈은 신뢰성이 전역적인 시스템 특성이라는 점입니다. 단일 지표 최적화는 확장이 막 시작되는 순간 시스템을 더 취약하게 만들 수 있으며, 철저한 사전 테스트는 롤백이 필요한 순간 망설임을 키우기도 합니다.

## [sync: RWMutex leaves a woken writer waiting ~60µs for a P while it holds the lock; throughput cliff at moderate write rates · Issue #83472 · golang/go · GitHub](https://github.com/golang/go/issues/83472)

Go 저장소의 이 기술 이슈는 CPU 여유가 충분한데도 초당 수만 회 수준의 쓰기 빈도에서 `sync.RWMutex` 처리량이 급락하는 근본 원인을 짚습니다. 문제는 마지막 리더가 `RUnlock`에서 다음 라이터를 깨우는 방식에 있습니다. 깨어난 라이터는 이미 락을 소유한 채 리더의 논리 프로세서 P의 `runnext`에 배치됩니다. 리더가 계산을 계속하면 다른 프로세서가 라이터를 훔쳐 실행하기 전에 3마이크로초 대기를 거치는데, Linux의 기본 타이머 슬랙 때문에 실제로는 56~60마이크로초가 걸립니다. 그 시간 동안 락이 빈 채로 점유되면서 다른 고루틴들이 줄줄이 대기해 스스로 회복할 수 없는 락 컨보이가 형성됩니다.

이를 해결하기 위해 작성자는 라이터를 깨울 때 `handoff=true`를 전달하는 `CL 868181`을 제안해, `sync.Mutex`의 기아 모드처럼 마지막 리더가 즉시 자신의 P를 라이터에게 양보하도록 했습니다. 표준 재현기와 Sarama 및 Franz-go를 결합한 실전 시나리오 테스트 결과, 이 패치는 락 컨보이를 완전히 제거하고 p99 지연 시간을 수백 밀리초에서 수 마이크로초로 낮추면서 CPU를 최대한 활용했습니다. 인위적인 마이크로벤치마크 하나에서는 컨텍스트 전환 증가로 소폭 하락했지만, 실제 워크로드에서의 뚜렷한 개선은 이 해법이 안전함을 뒷받침합니다.

## [Variable-Length Integers in Go](https://kmcd.dev/posts/variable-length-integers/)

이 글은 Go에서 사용하는 여섯 가지 정수 인코딩 방식인 Protobuf LEB128, QUIC, OmniBuf, Prefix-9, MessagePack, 고정 64비트 정수(Fixed64)를 전송 크기, 인코딩·디코딩 속도, 분기 예측, 압축성 측면에서 비교합니다. 작은 숫자에 불필요한 0 비트가 가득한 8바이트를 보내는 대신, 가변 길이 형식은 연속 비트나 길이 접두사를 사용해 대역폭을 절약합니다. 작성자는 각 설계의 트레이드오프를 분석합니다. LEB128은 간결하지만 바이트마다 루프로 확인해야 하고 큰 수에는 최대 10바이트가 필요하며, QUIC은 빅엔디안 기준 최대 62비트까지만 지원하고, OmniBuf는 리틀엔디안 첫 바이트의 끝자리 0 비트 개수를 활용해 단 한 번의 비트 시프트로 값을 읽습니다.

Go 1.27 환경에서 여섯 개 데이터셋을 벤치마킹한 결과 흥미로운 사실들이 드러났습니다. 첫째, 인코딩 전에 입력을 정렬하는 것만으로 CPU 분기 예측 실패가 크게 줄어 여러 디코더 속도가 2배에서 3.5배까지 빨라졌습니다. 둘째, Prefix-9 같은 분기 없는 디코딩은 루프 간 데이터 의존성과 추가 비트 시프트 때문에 1바이트 빠른 경로보다 실제로 더 느렸습니다. 가장 눈에 띄는 것은 Fixed64의 강점으로, `unsafe` 버전은 가변 길이 디코더보다 수십 배 빠르게 복사하며 인덱스 기반 임의 접근도 가능하지만, 작은 숫자가 많은 데이터셋에서는 zstd 압축을 적용해도 용량과 CPU 측면에서 OmniBuf보다 불리합니다.

## [eBPF Docker Monitor with Go](https://dayio.dev/posts/ebpf-docker-monitor/)

이 실습 가이드는 Linux에서 eBPF와 Go를 사용해 Docker 컨테이너의 네트워크 트래픽과 파일 접근을 모니터링하는 도구를 단계별로 구축하는 방법을 다룹니다. 컨테이너가 재시작되거나 확장될 때마다 바뀌는 프로세스 ID 대신, 작성자는 Linux 커널의 핵심 특성을 활용합니다. systemd 기반 시스템에서는 각 컨테이너가 고유한 cgroup v2 디렉터리에 위치하며, 이 디렉터리의 64비트 inode 번호가 eBPF의 `cgroup_id`와 정확히 일치합니다. 이 통합 식별자 덕분에 Go 애플리케이션은 시스템 디렉터리를 스캔하고 무거운 SDK 없이 Unix socket으로 Docker API를 직접 호출해 컨테이너 이름을 매핑합니다.

커널 영역에서는 `bpf2go`와 CO-RE 표준을 통해 C 프로그램을 컴파일해 Go 코드에 내장함으로써 다양한 커널 버전에서 동작하게 합니다. 작성자는 `tracked_cgroups` 해시 맵으로 대상 컨테이너만 필터링하고, 송수신 방향의 `cgroup_skb` 훅에서 원자적 연산으로 바이트 수를 누적해 CPU 코어 간 경합을 방지합니다. 동시에 `sys_enter_openat` 트레이스포인트와 제로 카피 링 버퍼를 결합해 eBPF의 512바이트 스택 제한을 지키면서 파일 열기 이벤트를 사용자 공간으로 전달합니다. 끝으로 이 도구를 Prometheus 메트릭 노출 및 Grafana 대시보드 시각화로 확장하는 방향을 제시합니다.

## [Avent of TinyGo: //go:inline](https://dave.cheney.net/2026/12/07/avent-of-tinygo-go-inline)

Dave Cheney의 이 글은 TinyGo의 컴파일러 최적화 수준이 LLVM의 함수 인라이닝에 어떤 영향을 미치는지, 그리고 `//go:inline` 지시어가 실제로 언제 효과를 발휘하는지 설명합니다. 작성자는 두 지시어를 명확히 구분합니다. `//go:noinline`은 테스트나 디버깅에 주로 쓰이는 인라이닝 금지 강제 명령인 반면, `//go:inline`은 원래 하드웨어 레지스터 접근을 위해 TinyGo에 추가된 가벼운 힌트일 뿐입니다. 인라이닝은 포인터 의미론, 스택 동작, 언어 규칙을 지켜야 하므로 컴파일러는 언제든 이 힌트를 무시할 수 있습니다.

글의 핵심은 TinyGo 0.45와 LLVM 22의 다섯 가지 최적화 수준 분석으로, 메모리가 적은 마이크로컨트롤러를 위해 속도가 아니라 바이너리 크기 순으로 설계되어 있습니다. 기본값인 `-opt=z`에서는 최소 크기를 우선하기 위해 모든 함수에 `minsize` 속성이 붙으며, 이 속성이 `inlinehint`를 완전히 덮어써 `//go:inline`이 무력화됩니다. `-opt=0`에서는 인라이너가 아예 실행되지 않고, `-opt=1`과 `-opt=2`에서는 기본 임계값이 이미 넉넉해 중간 비용의 일부 함수에만 영향을 줍니다. 아이러니하게도 `//go:inline`이 가장 크게 작용하는 `-opt=s`에서는 오히려 프로그램이 커지므로 대부분의 개발자는 굳이 쓸 필요가 없습니다.

## [Release v1.0.0](https://github.com/charmbracelet/crush/releases/tag/v1.0.0)

v1.0.0 릴리스는 Charm 팀이 만든 터미널 기반 코딩 에이전트 Crush의 성숙을 알리는 이정표로, macOS, Linux, Windows, FreeBSD, OpenBSD를 지원하는 가벼운 단일 바이너리로 제공됩니다. 가장 돋보이는 개선은 편집기 바로 위에 붙는 실제 대화형 터미널입니다. `git commit`, Python REPL, 2단계 인증처럼 입력이 필요한 프로그램에서 멈추는 대신, 사용자가 지켜보는 가운데 에이전트가 명령을 실행하고 `ctrl+t` 단축키로 키보드를 넘겨받아 비밀번호 입력이나 편집을 마친 뒤 다시 제어권을 돌려줄 수 있습니다.

또한 Crush v1.0.0은 긴 코딩 세션을 위한 컨텍스트 압축 메커니즘을 대폭 개선했습니다. 컨텍스트가 설정 임계치에 도달하면 최근 대화는 한 글자도 바꾸지 않고 유지하며 이전 기록만 요약하고, 256 KiB를 넘는 큰 도구 출력은 별도 파일로 잘라내면서 참고용 전체 기록을 보관합니다. 이번 버전에서는 Go로 작성된 시스템 유틸리티 모음 Turtle도 모든 플랫폼에서 기본 활성화되어 `cp`, `mv`, `grep`, `sed` 같은 명령이 동일하게 동작합니다. 전용 문서 사이트, 직관적인 모드 선택기, `.crush/plans/` 자동 계획 저장, 클릭 가능한 링크, 각 응답의 완료 시각 표시 등 다양한 편의 기능도 추가되었습니다.

## [I released vz v4.0.0](https://blog.codehex.dev/en/posts/vz_v4_0_0/)

공개 6주년에 맞춰 Go 라이브러리 `vz`의 작성자가 v4.0.0을 발표했습니다. Mac에서 Lima, vfkit, Podman 등을 떠받치는 Linux·macOS 가상화 계층의 역대 최대 개편입니다. 이번 릴리스는 오랫동안 쌓여 있던 과제를 한꺼번에 해소합니다. 실행 중인 가상 머신의 공유 디렉터리·네트워크·디스플레이 재구성, `VirtualMachineView`를 통한 Fyne·Wails v3·Gio·MyGo 등 Go 앱 창 내부의 게스트 UI 임베딩, Go로 작성하는 커스텀 Virtio 장치, `diskimagekit` 기반 계층형 디스크 이미지, 그리고 `signal.Notify` 방식의 논블로킹 상태 알림 API를 지원합니다.

내부적으로는 느린 cgo 브리지의 대부분을 `purego` 기반 자동 생성 Go 바인딩으로 교체하고, 큐와 창 처리에만 소량의 Objective-C를 남겼습니다. Swift 컴파일러나 외부 아카이브가 필요 없어지면서 GUI 예제의 클린 빌드 시간이 16.13초에서 5.60초로 줄었고 Homebrew 배포도 수월해졌습니다. 가장 까다로웠던 `vmnet` 가상 네트워크 패키지는 AI 에이전트 Codex의 도움을 받아 처음부터 다시 작성했으며, 패킷 일괄 처리 덕분에 호스트-게스트 간 TCP 처리량이 0.68에서 7.88 Gbit/s로 급상승하고 GiB당 CPU 시간은 32.81초에서 1.83초로 대폭 단축되었습니다.

## [Inside GitHub’s new Git storage architecture](https://blog.github.com/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/)

GitHub 팀의 이 글은 수천 개의 AI 에이전트가 단일 저장소에서 병렬로 작업하는 시대를 위해 설계된 차세대 Git 스토리지 시스템인 Project Rubicon의 내부 아키텍처를 공개합니다. 내부 테스트에서 이 시스템은 한 저장소에 동시 접속한 5,000개 에이전트의 초당 7,200회 푸시를 처리하면서도 일관되게 낮은 읽기 지연 시간을 유지했습니다. Rubicon은 동기화 조정 최소화와 스토리지·컴퓨팅 분리라는 두 원칙에 기반합니다. Git 객체가 불변이고 내용 기반으로 식별된다는 특성을 활용해 모든 팩 데이터와 읽기 가속 인덱스를 Azure Blob Storage에 저장하고, 가상 레플리카는 언제든 교체 가능한 일회성 컴퓨팅 계층으로만 동작합니다.

핵심 돌파구는 대규모 쓰기와 유지보수 병목을 해결하는 두 컴포넌트에 있습니다. 참조 상태를 Blob Storage에 직접 저장하려다 단일 쓰기 한계나 읽기 지연에 부딪힌 뒤, GitHub은 전용 복제 로그 서비스인 Ref-CAS를 구축했습니다. 이 서비스는 저장소 전체가 아닌 개별 참조 단위로 락과 합의를 처리하고 버전 번호를 부여해 변경이 없는 읽기를 단 한 번의 비교로 끝냅니다. 한편 팩 병합과 가비지 컬렉션은 리스 기반으로 샤드별 독립 동작하는 백그라운드 압축 서버 군으로 분리되어 팩 수를 일정하게 유지하며, 클론 없는 작업 흐름과 다중 파일 원자적 커밋 API 같은 향후 개선의 토대를 마련합니다.

## [A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)

30개 이상의 일러스트를 담은 Maarten Grootendorst의 이 가이드는 에이전트 하네스(agent harness) 개념을 해부합니다. 이는 대규모 언어 모델을 감싸 순수 텍스트 처리 엔진을 기억, 도구 호출, 환경 상호작용이 가능한 에이전트로 바꾸는 소프트웨어 계층 전체를 뜻합니다. 작성자는 600줄 규모로 ReAct 루프를 사용하는 `TinyAgent`부터 Pi, OpenCode, Hermes, OpenClaw까지 다섯 개 오픈소스 프로젝트의 소스 코드를 복잡도 순으로 분석합니다. 핵심 메시지는 동일한 LLM이라도 서로 다른 네 개의 하네스에 넣으면 완전히 다른 행동을 보이는 네 개의 에이전트가 만들어진다는 점입니다.

독자는 명령줄 코딩 도구에서 상시 가동되는 개인 비서로의 진화 과정을 한눈에 볼 수 있습니다. Pi는 네 가지 핵심 도구로 미니멀한 설계를 유지하며, Git처럼 분기되는 JSONL 형식으로 세션을 저장하고, 컨텍스트가 차면 기록을 압축하며, 긴 로그를 잘라내고 실행 중 방향 전환을 지원합니다. OpenCode는 SQLite를 공유하는 HTTP 서버로 루프를 터미널에서 분리하고, CodeAct 패턴으로 명령을 묶어 실행하는 코드 모드, 권한 규칙 하나로 전환하는 계획 모드, 검색 컨텍스트를 격리하는 서브에이전트를 도입했습니다. 개인 비서 계층에서는 Hermes가 메모리 파일을 스스로 갱신하고 필요 시 스킬을 불러오며 리뷰 에이전트로 새 스킬을 생성하고, OpenClaw은 다중 채팅 게이트웨이, 30분 주기 하트비트, 하이브리드 검색, 야간 메모리 통합까지 확장합니다.

## [Apertus: Democratizing Open and Compliant LLMs for Global Language Environments](https://arxiv.org/abs/2509.14233)

Project Apertus의 이 연구 논문은 오늘날 오픈 모델 생태계의 두 가지 구조적 약점인 데이터 규정 준수와 글로벌 언어 포괄성을 해결하기 위해 8B 및 70B 파라미터 규모의 완전 개방형 대규모 언어 모델 제품군을 소개합니다. 데이터 파이프라인을 공개하지 않거나 콘텐츠 소유자의 권리를 무시한 채 가중치만 배포하는 많은 프로젝트와 달리, Apertus는 재현 가능한 공개 데이터만으로 사전 학습되었습니다. 연구진은 `robots.txt` 제외 규칙을 소급 적용해 존중했으며, 적절한 라이선스가 없는 콘텐츠, 유해 텍스트, 개인 식별 정보를 학습 전에 철저히 걸러냈습니다.

데이터 투명성 외에도 Apertus는 개인정보 보호와 다국어 역량을 위한 주목할 만한 기술을 적용했습니다. 모델이 원문 데이터를 그대로 암기해 재현하는 위험을 줄이기 위해 사전 학습에 Goldfish 목적 함수를 도입해, 실전 작업 성능을 유지하면서도 원문 반복을 강하게 억제했습니다. 언어 범위 면에서는 1,800개 이상의 언어에서 수집한 15조 토큰으로 학습했으며 그중 약 40%를 비영어권 언어에 할당해 여러 다국어 벤치마크에서 오픈 웨이트 모델에 필적하거나 이를 능가하는 성과를 거두었습니다. 데이터 처리 코드, 학습 코드, 중간 체크포인트, 평가 도구까지 모두 개방형 라이선스로 공개되었습니다.

### Bonus

**이미지:**
![How to Evaluate an AI Agent (Free Live Workshop)](https://substackcdn.com/image/fetch/$s_!ZTYJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9b1def06-e0f8-44e8-a862-c90094d7f538_1280x1464.jpeg)
![9 Popular MCP Servers Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!nwH_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc16da429-0988-47ba-81ba-b0391d845c4b_1695x2048.png)
![Blue-Green vs Canary vs Rolling Deployments](https://substackcdn.com/image/fetch/$s_!Jc65!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd2b1afaf-8cdc-4ddb-8b13-8290edd17006_1695x2048.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --

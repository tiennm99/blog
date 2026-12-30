---
title: "Newsletter #168"
date: 2026-12-29
tags: ["AI-Assisted", "AI Agents", "LLM", "Performance", "PostgreSQL", "Cloudflare", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #168을 즐겨 주세요.*

## [tokens too cheap to meter](https://jyn.dev/tokens-too-cheap-to-meter/)

이 글은 인공지능 사용 비용이 기하급수적으로 하락해 향후 10년 안에 전기요금만큼 저렴해질 수 있는 이유를 분석합니다. 저자는 동시에 진행되는 여러 개선을 정리합니다. GPU 에너지 효율은 약 2년마다 두 배로 높아지고 있으며, 파레토 프런티어 기준 작업당 비용은 지난 1년간 약 100배 감소했습니다. 추론 엔진에서는 vLLM이 15개월 만에 에너지 효율을 약 40%(0.5.4에서 0.11.1) 높였고, NVIDIA MLPerf는 2.0에서 2.1로 최대 50% 개선되었으며, Intel은 MLPerf 6.0과 6.1 사이에서 처리량을 2.4배 끌어올렸습니다. 아키텍처 측면에서는 Mixture-of-Experts가 동일한 품질을 유지하면서 활성 파라미터를 최대 7배 줄이고, 4-bit 양자화된 Mamba-Transformer 하이브리드인 Nemotron-H-47B는 32 GB VRAM에 100만 토큰 이상을 담습니다(Llama-3.1 60B는 약 120 GB 필요). 특화 분류 모델인 Jev는 입력 100만 토큰당 0.042달러에 출력은 무료입니다.

이를 종합하면 추론 비용은 1년 만에 약 2.5자릿수 하락했으며, 곧 `cargo build`나 HTML 파싱 같은 로컬 도구 호출보다 저렴해질 전망입니다. 저자는 공급과 수요 양쪽에 제번스의 역설을 적용해, 토큰이 초저가가 되면 기업은 컴퓨팅 인프라를 더 확충하고 사용자는 LLM에게 맞춤형 소프트웨어를 직접 만들게 하는 네 번째 선택지를 얻게 된다고 예측합니다. 이에 따라 사이버 보안 위험은 커지고, 경쟁 우위는 소스 코드에서 운영, 보안, UI 설계, 테스트로 이동하게 됩니다.

## [0-AI-UG/cate: An infinite zoomable canvas for coding. Editor, terminal, and browser panels in a spatial workspace.](https://github.com/0-AI-UG/cate)

Cate는 모든 코딩 에이전트, 터미널, 에디터, 브라우저를 하나의 무한 확대·축소 캔버스에 올려두는 오픈소스 워크스페이스(MIT 라이선스)입니다. Claude Code, Codex, OpenCode, Pi 같은 에이전트를 여러 터미널 탭에서 동시에 실행할 때 어느 쪽이 작업 중이고 어느 쪽이 완료되었거나 응답을 기다리는지 놓치기 쉬운 혼란을 해결합니다. Cate에서는 작업마다 고유한 브랜치와 `git worktree`(로컬 브랜치, 원격 브랜치 또는 열려 있는 pull request에서 생성)가 지정되고 구분 색상과 캔버스 구역이 부여되며, 사이드바에 사용자 입력을 기다리는 모든 에이전트가 정리됩니다.

터미널 외에도 Monaco 에디터, 브라우저, 에이전트 변경 사항 리뷰 화면, PDF·이미지·Markdown 뷰어가 통합되어 있으며 패널을 띄우거나 탭·분할로 도킹하고 별도 창으로 분리할 수 있습니다. 주목할 기능은 브라우저, 에디터 또는 다른 에이전트에서 선을 이어 다음 프롬프트로 컨텍스트를 바로 전달하는 패널 연결입니다. 로컬 폴더, SSH 호스트, WSL 배포판을 열 수 있고 재시작 후에도 세션 기록을 유지하며, 에이전트가 다른 패널을 제어할 수 있는 `cate` CLI와 QR 코드 기반 종단간 암호화로 다른 컴퓨터나 iPhone을 연동하는 기능을 제공합니다.

## [google-labs-code/design.md: A format specification for describing a visual identity to coding agents. DESIGN.md gives agents a persistent, structured understanding of a design system.](https://github.com/google-labs-code/design.md)

`DESIGN.md`는 코딩 에이전트가 디자인 시스템을 일관되게 이해하고 적용할 수 있도록 시각적 정체성을 지속적이고 구조화된 형태로 기술하는 형식 명세(현재 `alpha` 버전)로, Google Labs가 개발했습니다. 하나의 `DESIGN.md` 파일은 두 계층으로 구성됩니다. 기계가 읽을 수 있는 YAML 데이터(파일 상단 또는 각 섹션 사이에 배치)가 색상, 타이포그래피, 모서리 둥글기, 간격, 모션, UI 컴포넌트의 기준값을 정의하고, Markdown 본문이 개요와 색상부터 권장·금지 사항까지 최대 10개의 표준 섹션 순서로 설계 의도와 적용 방법을 설명합니다. 컴포넌트는 `{path.to.token}` 구문으로 토큰을 상호 참조하고 `@<path>` 표기로 외부 템플릿 파일을 연결할 수 있습니다.

프로젝트에는 `@google/design.md` CLI 패키지(Windows 파일 확장자 충돌을 피하기 위한 별칭 `designmd` 포함)가 함께 제공되며 네 가지 핵심 명령을 지원합니다. `lint`는 깨진 참조, WCAG AA(4.5:1) 미만 대비율, 미사용 토큰, 섹션 순서 오류 등 11개 규칙을 검증해 에이전트가 처리할 JSON을 출력합니다. `diff`는 두 버전을 비교해 토큰 변경과 경고 회귀를 감지하고, `export`는 Tailwind v3 설정(`json-tailwind`), Tailwind v4 `@theme` 블록(`css-tailwind`), W3C DTCG 형식으로 변환합니다. `spec`은 전체 명세와 규칙 표를 출력해 에이전트 컨텍스트에 바로 주입할 수 있게 합니다.

## [I paid people to try and follow my README](https://shkspr.mobi/blog/2026/10/i-paid-people-to-try-and-follow-my-readme/)

저자 Terence Eden은 ActivityBot 프로젝트의 README 지침을 실제 사용자에게 비용을 지불하고 따라 해 보게 한 경험을 공유합니다. 개발자가 새 가상 머신에서 설치 문서를 직접 테스트하더라도, 어떤 명령에 `sudo`가 필요한지, 어떤 플래그가 하이픈 두 개인지, 언제 재부팅해야 하는지를 이미 알고 있어 자신의 편향에서 벗어나기 어렵습니다. NLnet 지원금의 일환으로 저자는 Mastodon에서 지원자를 모집해 화상 통화 테스트 시간당 25유로를 지급했고 총 약 150유로를 썼습니다. 각 지원자는 화면을 공유하며 설치 과정의 생각을 소리 내어 말했고, 저자는 손으로 메모한 뒤 세션이 끝날 때마다 README를 고쳐 다음 참가자에게 다시 검증했습니다.

그 결과 데모 도구 링크 오류, 터미널에서 README를 바로 읽는 사용자, 숨김 파일 이름 변경 안내의 모호함, 오히려 혼란을 주는 농담, 뒤섞인 섹션 순서, 설명 없는 기술 용어, 심지어 소프트웨어가 무슨 일을 하는지조차 설명하지 않은 점 등 미처 몰랐던 잘못된 가정이 줄줄이 드러났습니다. 왜 LLM으로 사용자를 시뮬레이션하지 않았느냐는 질문에 저자는 실제 사람과 대화하면 다양한 시각을 얻을 수 있고, 특히 막혔을 때 목소리에서 묻어나는 답답함을 직접 들을 수 있어 문서 품질이 확연히 나아진다고 강조합니다.

## [The reverts will continue until morale improves](http://peter.eisentraut.org/blog/2026/10/09/the-reverts-will-continue-until-morale-improves)

Peter Eisentraut는 PostgreSQL 19 개발 주기에서 베타 진입 이후 약 8~10개의 대형 기능이 되돌려진 이례적인 상황을 돌아봅니다. 보통 릴리스당 한 건 정도에 그치는 데 비해 이번에는 매우 늦은 시점의 리버트가 잇따랐습니다. 일부 코드 품질 부족이나 난이도 문제를 인정하면서도, 저자는 LLM 기반 코드 리뷰의 역할을 짚습니다. 되돌려진 기능 상당수는 LLM 리뷰가 효과적이기 전에 작성되었지만, 현재 기준으로 점검하자 수십 건의 엣지 케이스 결함이 한꺼번에 드러났습니다. 각 수정이 몇 줄에 불과해도 누적 처리 비용이 출시 전 남은 시간을 초과한 것입니다. 저자는 이 코드가 오래전에 작성되었으므로 'vibe coding' 탓은 아니라고 선을 긋습니다.

또 다른 큰 원인은 4월부터 8월까지 이어진 보안 취약점 대응에 숙련 개발자들의 시간이 집중되면서 베타 테스트가 막판으로 밀렸고, 커뮤니티가 출시 일정 준수를 우선시했다는 점입니다. 게다가 PostgreSQL의 '모든 것이 모든 것과 함께 동작한다'는 철학은 데이터 타입, 파티션, 뷰, 트리거 간의 방대한 상호작용 조합을 만들어 수동 테스트로 덮기 어렵지만 LLM 기반 퍼징은 이를 빠르게 찾아냅니다. 저자는 내부 인터페이스 강화와 메인 브랜치의 실험적 기능 도입 체계 마련을 제안하며, `REPACK CONCURRENTLY`, 시퀀스 논리 복제, `pg_plan_advice`를 갖춘 PostgreSQL 19가 여전히 매력적인 릴리스가 될 것이라고 덧붙입니다.

## [A slightly faster slimmer curl](https://daniel.haxx.se/blog/2026/10/13/a-slightly-faster-slimmer-curl/)

Daniel Stenberg는 curl에 새로운 자동 성능 테스트를 도입한 지 두 달 남짓 만에 거둔 초기 성과를 정리하며, 여러 개선 사항이 10월 14일 출시되는 curl 8.23.0에 포함된다고 전합니다. 일반적인 전송에서는 사용자가 체감하기 어렵더라도 시각화 차트가 팀의 최적화 동기를 자극했습니다. 내부 base64 인코딩은 2배 이상, 디코딩은 40% 빨라졌고, URL 퍼센트 인코딩은 약 4배, 디코딩은 2배 이상 빨라졌습니다. cookie 헤더 등에 쓰이는 ASCII 날짜 파싱도 요일·월·시간대 조회 로직을 새로 작성해 2배 이상 빨라졌습니다.

다른 핵심 구성 요소도 눈에 띄게 빨라졌습니다. 수백 개의 테스트 URL에서 URL 파싱이 20~30% 빨라졌고 잘못된 URL에 대한 오류 보고 정확도도 높아졌습니다. libcurl 내부 `printf()`는 바이트 단위가 아닌 청크 단위로 처리해 5~15% 빨라졌으며, 64-bit ASCII 숫자 파싱은 대부분 루프에서 경계 검사를 줄여 거의 2배 속도를 냈습니다. 메모리 측면에서는 `easy handle` 구조체가 약 28%(4,256에서 3,064바이트), `multi handle`이 27%(900에서 656바이트), `connectdata`가 20% 이상(824에서 656바이트) 줄었습니다. 그 결과 HTTP로 512 MB 파일을 내려받는 테스트에서 메모리 할당 횟수가 100회에서 96회로, 최대 사용량이 130,622바이트에서 126,875바이트로 낮아졌으며, 102,400바이트 다운로드 버퍼를 제외하면 15%의 메모리를 절감했습니다.

## [The Decoherence Trap: When AI slop drowns out the signal in an endless sea of noise](https://maevyn.codes/decoherence)

이 에세이는 단일 시스템 안에 국소적으로는 타당하지만 서로 충돌하거나 중복되는 모델이 쌓여, 변경 비용 대부분이 모델 간 변환과 부작용 방지에 쓰이는 상태인 *비일관화*(decoherence) 개념을 소개합니다. 건물 배관을 조각조각 땜질하는 비유를 통해, 저자는 비일관화가 시간이 아니라 변경 속도에 따라 기하급수적으로 폭발한다고 설명합니다. 코드베이스 그래프 시뮬레이션은 일관성의 '스위트 스팟'을 벗어나면 기능 개발 속도가 급락함을 보여 줍니다. 실증 연구들도 AI 코딩 에이전트에 대한 우려를 뒷받침합니다. 하버드 대학의 718개 기업 조사에서는 코드량이 30% 늘었지만 완료된 작업은 늘지 않았고 pull request 리뷰 시간이 49% 길어졌습니다. 카네기멜론 대학 연구는 Cursor 도입 후 복잡성이 지속적으로 증가했음을 확인했고, 30만 건 이상의 AI 커밋 분석에서는 11건 중 1건에서 7건 중 1건꼴로 품질 문제가 발생했습니다.

이 관점에서 저자는 폐쇄 환경에서의 소프트웨어 지능 폭발 가설을 반박합니다. AI가 실험실에서 속도나 크기를 최적화할 수는 있어도 현실 세계의 피드백 없이는 소프트웨어의 일관성이나 수학의 실질적 가치를 검증할 수 없습니다. 더 큰 위험은 시스템이 인간의 역량을 넘어서면서도 AI가 풀어내지 못하는 '비일관화 붕괴'입니다. 다행히 비일관화는 시스템을 수정할 때만 변하므로, 팀은 멈춰 서서 오픈소스 정신에 따라 꾸준히 리팩터링할 수 있습니다.

## [The AI NOC Engineer: Building an Autonomous DevOps Agent with Amazon Q and CloudWatch](https://builder.aws.com/content/3KotuBhPXmMVbwub83aZIdfR7Wj/the-ai-noc-engineer-building-an-autonomous-devops-agent-with-amazon-q-and-cloudwatch)

이 글은 경보 피로를 줄이기 위해 AWS 위에 자율 AIOps 에이전트를 구축하는 아키텍처를 소개합니다. 경보의 최대 83%가 오탐이며 진단 단계만으로도 평균 복구 시간(MTTR)의 40~60%를 차지합니다. 높은 부하에서 이벤트 유실을 막고 AWS Lambda의 15분 제한을 우회하기 위해 수집 경로를 분리합니다. CloudWatch Alarm이 Amazon SNS를 거쳐 SQS 큐로 알림을 보내면, AWS Fargate의 상시 실행 Python 서비스가 메시지를 계속 폴링하면서 `ApproximateNumberOfMessagesVisible` 지표에 따라 0까지 자동 축소되어 비용을 절감합니다.

추론 오케스트레이션에는 LangGraph를 사용하며, Python `TypedDict` 상태와 최소 IAM 권한을 갖춘 도구 함수로 CloudWatch Logs Insights 및 AWS X-Ray를 조회하고 수집된 텔레메트리에 따라 조건부 분기를 수행합니다. 'Five Whys' 근본 원인 분석 단계에서는 Amazon Q가 SRE 역할로 JSON 보고서를 생성하고, 이어서 Amazon Bedrock의 Anthropic Claude(tool use 기능 활용)를 한 번 더 호출해 유효한 JSON을 보장한 뒤 Secrets Manager를 통해 Slack에 Block Kit 보고서를 전송합니다. 고위험 복구 작업에는 AWS Step Functions의 `.waitForTaskToken` 패턴으로 Slack에 승인·거부 버튼을 배치해, 엔지니어가 승인한 경우에만 Jira 티켓을 생성하거나 CodeDeploy로 배포를 마지막 안정 상태로 롤백합니다.

## [Introducing Clairic, a new System One class of extraction models](https://blog.cloudflare.com/clairic-extraction-model/)

Cloudflare가 새로운 범주인 'System One 추출 모델'의 첫 모델 Clairic 프리뷰를 공개했습니다(Workers AI의 `@cf/cloudflare/clairic`으로 제공되며 조만간 오픈 웨이트 공개 예정). 빠른 사고와 느린 사고 개념 및 Jev·Clef 같은 판단 모델에서 영감을 받은 Clairic은 텍스트와 최대 4장의 이미지를 단 한 번의 병렬 순전파로 처리하며 텍스트 토큰을 생성하지 않습니다. 따라서 출력 토큰 비용이 없고 1초 이내에 응답하며, 선언된 타입의 값 또는 `null`을 신뢰도 점수와 부재 확률(`p_null`)과 함께 반환합니다. Clairic은 문자 오프셋을 포함한 텍스트 추출, 정규화 값 계산(숫자, 날짜·시간, 기간, 리스트), `[min, max]` 범위 내 중앙값과 80% 구간을 제공하는 분포 추정, 기초 시계열 예측(21일간 TSA 승객 수 테스트에서 평균 오차 3.3%)의 네 가지 기능을 지원합니다.

Cloudflare는 파손 주문 클레임 처리로 System One과 System Two의 결합을 시연합니다. Clairic이 원본 이메일에서 항목을 추출하고 수리비를 추정하면, Clef가 타입이 지정된 요약을 바탕으로 환불 또는 무상 수리를 결정해 prompt injection 위험을 줄이고, 마지막으로 GLM-5.3이 답변을 작성합니다. 전 과정을 GLM-5.3으로 처리할 때와 비교하면 이 파이프라인은 지연 시간을 61.7초에서 19.3초로 줄였고(약 3.2배 빠름, 69% 단축), 100만 건당 비용도 11,740달러에서 6,032달러로 낮췄습니다(49% 절감). 프리뷰 버전은 긴 연쇄 계산이나 전문 예측보다는 1~2단계 계산에 적합합니다.

## [standup-sloth: a local LLM drafts your standup, and a citation check keeps it honest](https://dev.to/dhanushnehru/standup-sloth-a-local-llm-drafts-your-standup-and-a-citation-check-keeps-it-honest-5h7h)

`standup-sloth`는 Ollama에서 로컬로 실행되는 오픈 웨이트 언어 모델을 활용해 최근 24시간의 git 이력으로부터 일일 스탠드업 보고 초안을 작성하는 가벼운 Go CLI 도구(MIT 라이선스)입니다. 커밋 읽기 외에도 `gh` CLI로 병합된 pull request를 가져오거나(`--prs`), 작성자별 필터링(`--author`), 기간 확장(주간 보고용 `--since 168h` 등)을 지원합니다. Qwen2.5(Apache 2.0 라이선스) 기반으로 완전히 오프라인에서 동작하므로 사내 코드, 고객명, 미출시 기능이 로컬 머신을 벗어나지 않으며 API 키나 사용료도 필요 없습니다.

도구의 실용성을 좌우하는 핵심은 필수 인용 검사입니다. 초안의 모든 항목은 실제 커밋이나 pull request를 인용해야 하며, 지어냈거나 인용이 빠진 줄은 사유와 함께 'Rejected' 섹션으로 이동하고 모델이 놓친 커밋은 'Not covered'에 표시됩니다. 저자는 소형 모델이 작업을 그럴듯하게 지어내기 쉽다고 지적하며, 7개 커밋을 `qwen2.5:1.5b`로 테스트했을 때(2 CPU 코어 기준 약 90초 소요) 모델이 존재하지 않는 `[#12]`를 인용해 `add()` 단위 테스트 작성 항목을 만들어 냈고 검사기가 즉시 걸러 낸 사례를 들었습니다. 또한 모델이 주로 커밋 메시지를 바꿔 쓸 뿐 다른 실제 커밋을 잘못 연결할 수도 있으므로 반드시 검토하고 수정해 써야 하는 초안이라는 한계도 분명히 밝힙니다.

---

-- *2026년 12월 30일에 Antigravity (Gemini 4 Neon)로 작성* --

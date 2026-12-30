---
title: "Newsletter #166"
date: 2026-12-27
tags: ["AI-Assisted", "AI Agents", "Performance", "Rust", "Java", "Database", "Infrastructure"]
categories: ["Newsletter"]
---

*Newsletter #166을 즐겨 주세요.*

## [Streamlining Code Deployment: The Power of Merging Queues](https://allen.hutchison.org/2026/09/17/the-test-suite-is-the-new-code-review/)

Vycari가 AI 에이전트로 풀 리퀘스트를 열고 Greptile로 몇 분 만에 리뷰를 끝내기 시작하자, 배포 병목은 사람의 코드 리뷰가 아니라 CI 테스트 스위트로 옮겨 갔습니다. Pepper의 모노레포에서는 CI 실행 한 번에 13분이 걸렸고, 여러 에이전트가 끊임없이 변경을 올리면서 2인 팀도 머지 큐를 도입해야 했으며 수동으로 작성한 변경이 최대 40분까지 대기하는 일도 생겼습니다. 머지 후 15분 주기로 프로덕션에 자동 배포되는 구조에서는 야간 통합 테스트가 버그를 제때 막지 못했고, 저장소가 커질수록 AI 에이전트가 매 작업마다 아키텍처 경계를 처음부터 다시 파악해야 했습니다.

엔지니어의 코드 배포량이 8배로 늘고 6개월 만에 CI 작업이 25배 증가한 Anthropic처럼 테스트 영향 분석 시스템을 구축하는 대신, 저자는 역할이 명확한 구성 요소를 독립 저장소로 분리하고 내부 Docker 네트워크 위의 명시적인 인터페이스 계약으로 연결했습니다. 처음 분리한 `groups`는 풀 리퀘스트당 CI 시간을 13분에서 약 2분으로 줄였고, 전체 이미지 빌드는 메인 브랜치 머지 후에만 실행합니다. 여러 저장소에 걸친 변경을 위해서는 메타 저장소와 Fable 5.1 기반의 UTL 조율 에이전트를 두어 계획 수립과 Opus, Sonnet, Luna, Flash 같은 서브에이전트 위임만 전담하게 했으며, 추가 조율 비용을 감수하는 대신 속도와 AI 및 신규 엔지니어 모두에게 분명한 경계를 얻었습니다.

## [Design your programming languages right!](https://blog.veritates.love/design-it-right)

저자 `@MonoidMusician`은 새 프로그래밍 언어와 설정 시스템 설계자를 위한 실용 원칙을 정리하며, 이미 해법이 뚜렷해 처음부터 제대로 만들어야 하는 문제와 여전히 미묘한 과제로 나누어 설명합니다. 첫 번째 범주에서는 코드 들여쓰기를 망가뜨리지 않도록 Dhall이나 Nix/Lix처럼 들여쓰기 지원 여러 줄 문자열을 기본 제공해야 하며, 초기에 빠뜨리면 하위 호환성을 깨지 않고 고치기 매우 어렵습니다. 설정 파일의 경로는 Docker Compose나 Rust의 Cargo처럼 혼란을 주지 않도록 항상 해당 파일 기준이나 명확한 프로젝트 루트 기준의 상대 경로로 해석해야 합니다. 또한 IDE와 검색 도구가 쉽게 인식하도록 파일 확장자를 한두 개로 고정하고, 후행 쉼표를 허용하며, 숫자 리터럴·구분자가 있는 이스케이프 시퀀스·기호가 붙은 키워드 등 확장 가능한 문법을 설계하라고 권합니다.

더 복잡한 두 번째 범주에서는 로컬 개발 흐름과 정식 배포 환경의 차이를 존중해야 한다고 강조합니다. 버전 관리와 관련해 여러 버전에 걸친 마이그레이션 스크립트 테스트의 어려움을 짚고, 타입 기반 API 검사로 버전 상승 폭을 제안하는 도구를 높이 평가하는 한편, 버전 번호 옆에 항상 릴리스 날짜를 함께 표시하자고 제안합니다. 마지막으로 파일 감시와 시맨틱 코드 검색은 외부에서 덧붙이지 말고 처음부터 빌드 시스템과 통합해 설계해야 한다고 말합니다.

## [NandhaKishorM/laya: Non-autoregressive System 1 decision engine. Typed choice, score and yes/no decisions over any text in a single forward pass, in 100+ languages, with a router that picks the right checkpoint per request.](https://github.com/NandhaKishorM/laya)

Laya는 `vegaml.ai`(Embedding Space)가 Apache 2.0 라이선스로 공개한 오픈소스 의사결정 엔진으로, AI 에이전트와 워크플로가 텍스트를 생성하지 않고 단 한 번의 순전파만으로 타입이 지정된 선택, 점수 평가, 예/아니오 판단을 내릴 수 있게 합니다. Python 3.10 이상에서 로컬로 실행되는 두 경로를 제공하며, 기본값인 `laya.Agent()`는 경량 영어 ModernBERT 인코더(약 1.5억~4.21억 파라미터, T4에서 결정당 33밀리초, 다국어 체크포인트는 100개 이상 언어와 최대 8,192토큰 지원)를 불러오고, `laya.Agent(vegaml=True)`는 0.8B~27B 동결 리더 모델 위에 물리 기반 엔진을 얹어 최대 73,728토큰 문맥과 텍스트·이미지·오디오·비디오를 처리합니다.

Laya의 차별점은 보정된 확률과 결정을 내리지 말아야 할 때를 스스로 아는 구조에 있습니다. 모든 응답은 등각 예측 집합, 기권 플래그 `abstain`, 분포 외 플래그 `unbound`, 그리고 개발자가 신뢰도 임계값을 추측하지 않아도 되는 라우팅 라벨 `route`(`auto` 또는 `review`)를 반환합니다. `Router`는 짧은 영어 텍스트를 빠른 인코더로 보내고 멀티모달·다국어·긴 문서는 `vegaml`로 자동 라우팅합니다. 사용자는 기본 가중치를 건드리지 않고 `agent.fit()`으로 선형 분류 헤드를 빠르게 학습시킬 수 있으며, `banking77`(4,928건 스트리밍 학습 후 924건 홀드아웃)에서 정확도 87.5%, ECE 0.028을 기록하고 92.5%를 정밀도 91.5%로 자동 라우팅했습니다.

## [Whistle: Speech to Text in 16.9 MB](https://cactuscompute.com/blog/whistle)

Cactus Compute가 공개한 Whistle은 용량이 16.9 MB에 불과한 오픈소스 음성 인식 모델로, 외부 의존성 없이 CPU에서 직접 실행되며 텍스트 모델 Needle과 동일한 C++ 엔진 및 `.cact` 컨테이너 형식을 공유합니다. Whistle은 임의 길이의 16 kHz 모노 오디오(30초 이하는 단일 패스, 그 이상은 윈도우 분할)를 영어, 독일어, 프랑스어, 스페인어, 이탈리아어, 네덜란드어, 폴란드어 등 7개 언어로 전사하며, 언어 자동 감지, 단어별 타임스탬프와 확률 출력, 텍스트 디코딩 없이 80밀리초 프레임 단위로 음성 임베딩을 추출하는 기능까지 제공합니다.

아키텍처 측면에서 프론트엔드는 오디오를 80개 log-mel 빈으로 변환한 뒤 합성곱 스템을 거쳐 30초당 375프레임으로 축소합니다. 인코더는 Monarch Hadamard MLP를 쓰는 8개의 양방향 Simple Attention 블록으로 구성되고, 8층 디코더는 Needle의 Laddered Simple Attention을 재사용하면서 게이트 교차 어텐션을 더해 5개 빔 서치 전체에서 키와 값 투영을 한 번만 수행합니다. Aho-Corasick 기반 키워드 바이어싱, `--audio-depth`를 통한 디코더 층 축소, 무음 구간 자동 건너뛰기도 지원합니다. Apple M4 Pro CPU에서 10초 오디오를 측정한 결과 첫 토큰 지연 11.1밀리초, 디코딩 속도 초당 1,319토큰으로 Whisper base(145.3 MB; 73.2밀리초; 초당 266토큰)와 Moonshine tiny v2(41.9 MB; 22.8밀리초; 초당 262토큰)를 크게 앞섰습니다. 단일 바이너리에 Whistle과 Needle을 함께 올려 17개 타깃 플랫폼에서 음성을 곧바로 도구 호출로 바꿀 수 있습니다.

## [Impactful scheduling for GPU clusters](https://huggingface.co/blog/allenai/impactful-scheduling)

Ai2의 AI 인프라 팀은 88~1,024장 규모 클러스터에 배치된 수천 장의 NVIDIA H100, B200, B300 GPU를 약 150명의 연구원에게 제공하며, 수요는 항상 가용 용량의 2~3배를 웃돕니다. 우선순위 기반이면서 선점 면제를 허용하던 기존 스케줄러는 공유지의 비극을 낳았습니다. 빠른 디버깅을 위해 빈 작업으로 GPU를 점유하는 관행이 생겼고, 전체 작업의 100%가 높은 우선순위를 써서 낮은 우선순위 작업이 굶주렸으며, 온콜 엔지니어는 유지보수가 필요한 호스트의 작업 중단을 협상하는 데 대부분의 시간을 쏟았습니다.

점유율과 연구 임팩트를 함께 높이기 위해 Ai2는 계층형 GPU 시간 예산 제도와 7일 슬라이딩 윈도우 공정 공유 스케줄러, 최대 8시간의 최소 실행 시간 계약으로 전환했습니다. 리더십이 연구 프로그램 트리에 따라 예산 비율을 배분하고, 보호 시간 동안 실행되는 작업은 팀 예산에서 차감되며, 최소 실행 시간을 0으로 둔 작업은 무료이지만 유휴 GPU 활용을 위해 언제든 선점될 수 있습니다. 시뮬레이터 검증 후 30일간 프로덕션에 적용한 결과, 각 팀은 배정된 GPU 시간의 98%를 받았고 클러스터 점유율은 98%(이 중 18%는 미배정 시간)를 유지했습니다. 디버깅 작업의 p90 대기 시간은 2시간에서 30초로, 최대 H100 클러스터의 중앙값 대기 시간은 5분에서 24초로 줄었고, 사람 개입이 필요한 하드웨어 복구 건수도 74% 감소했습니다.

## [Burn 0.22.0: Faster Builds, Easier Extensions, and Smarter Autotuning](https://tracel.ai/blog/release-0.22.0/)

Burn 0.22.0은 Rust 딥러닝 프레임워크의 대규모 릴리스로, 사용자 API에서 `B: Backend`와 `B: AutodiffBackend` 제네릭 타입 파라미터를 제거한 것이 핵심입니다. 컴파일 시점에 모델 코드를 특정 백엔드의 의존성 사슬에 묶는 대신 **Tensor → Bridge → Dispatch → Backend** 구조를 통해 런타임에 CUDA, WGPU, Flex 같은 디바이스를 선택합니다. 이러한 타입 소거 덕분에 모델 수정 후 릴리스 재빌드 시간은 CNN 벤치마크에서 28.42초에서 4.57초(6.22배 단축)로, Transformer에서는 14.73초에서 1.00초(14.73배 단축)로 크게 줄었습니다. 커스텀 연산은 기존처럼 CubeCL 커널로 작성하고 `#[backend_extension]` 매크로로 연결해 자동 미분과 연산 융합을 그대로 유지할 수 있습니다.

실행 계층에서는 CubeCL의 적응형 메모리 풀과 합성곱·BatchNorm 최적화를 도입해 RTX 4050 Laptop GPU에서 CNN 학습 속도를 1.80배 높이고(스텝 시간 37.96밀리초에서 21.13밀리초로 44.3% 감소) 피크 VRAM을 49.2%(956 MiB에서 486 MiB) 절감했으며, Transformer VRAM도 17.7% 줄였습니다. 이 밖에도 하드웨어 처리량 기반 적응형 오토튜닝, CUDA·HIP·WGPU의 GPU 그래프 캡처 및 재생, 예열된 컴파일 캐시를 함께 배포하는 `CubeCL Environment`, AMD/NVIDIA GPU용 LLVM 타깃을 지원하는 Pliron 컴파일러 전환, LoRA 및 QLoRA 파인튜닝, Iroh 기반 원격 연산, ONNX 내보내기, Rust 1.95를 요구하는 통합 체크포인트 형식 Burnpack(`.bpk`)이 추가되었습니다.

## [Running Claude Code with Ollama and Local Models](https://dev.to/mohammed_sebaa_2610/running-claude-code-with-ollama-and-local-models-4c49)

이 글은 IntelliJ IDEA의 내장 터미널에서 Claude Code를 Ollama와 연결해 소스 코드를 외부로 보내지 않고 API 비용 없이 완전히 로컬로 실행하는 방법을 단계별로 안내합니다. 설정은 네 단계로 간결합니다. npm으로 `@anthropic-ai/claude-code`를 전역 설치하고, IntelliJ IDEA 터미널을 연 뒤 Ollama를 설치해 코딩 모델 `qwen3.5:9b`를 내려받은 다음, `ANTHROPIC_AUTH_TOKEN=ollama`와 `ANTHROPIC_BASE_URL` 환경 변수로 Ollama의 Anthropic 호환 API(`http://localhost:11434`)에 연결하거나 `ollama launch claude --model qwen3.5:9b` 한 줄로 실행합니다.

저자는 2~3개 클래스로 구성되어 작업을 텍스트 파일에 저장하는 소규모 Java 콘솔 작업 관리자 프로젝트로 구성을 검증합니다. 로컬 모델과 결합한 Claude Code는 단순 코드 생성을 넘어 사용자 승인을 받아 작업 계획 수립, 파일 생성, 실행 테스트, 오류 수정까지 처리했습니다. 속도가 빠르고 품질이 가장 높지만 비용이 들고 코드를 API로 전송해야 하는 클라우드 Claude와 비교해, Ollama 구성은 무료이며 데이터를 로컬에 보관할 수 있어 개인 하드웨어 사양에 맞는 소규모 작업에 적합합니다.

## [Update DB Schema in Production with Flyway like Syntax](https://dev.to/codenameone/update-db-schema-in-production-with-flyway-like-syntax-2lj6)

Codename One은 클라이언트 앱(iOS, Android, 데스크톱, 웹)과 Java 또는 Kotlin 백엔드 양쪽에 공통으로 쓰는 Flyway 스타일 데이터베이스 스키마 마이그레이션 엔진을 도입했습니다. SQL 스크립트는 이중 밑줄을 쓰는 `V1__description.sql` 명명 규칙으로 버전을 숫자 순으로 정렬하고, 체크섬이 바뀔 때마다 다시 실행되는 반복 스크립트 `R__description.sql`을 함께 지원합니다. 빌드 단계에서 스크립트를 생성 코드에 컴파일해 넣고 패키징 전에 중복 버전이나 빈 파일을 차단하므로, 여러 릴리스를 건너뛴 구버전 기기도 순차 업그레이드되며 배포된 스크립트의 무단 수정도 감지합니다.

클라이언트에서는 데이터베이스를 연 직후 `Migrations.migrate(db)`를 호출하거나 `EntityManager.open()`에 맡기며, 무거운 작업은 UI 스레드에서 분리하고 `MigrationException.FUTURE_SCHEMA`를 처리해 상위 버전 데이터를 여는 일을 막습니다. 서버에서는 데이터베이스 락으로 동시 기동하는 여러 인스턴스를 조율하고, Maven 명령 `cn1:migrate-info`와 `cn1:migrate-validate`로 배포 전 검증을 수행하며, 방언별 SQL은 `sqlite`, `postgresql`, `mysql` 디렉터리로 분리합니다. 저자는 트랜잭션 경계도 짚습니다. SQLite와 PostgreSQL은 실패 시 DDL을 롤백할 수 있지만 MySQL과 MariaDB는 일부가 커밋될 수 있어 이력 복구 전 수동 확인이 필요합니다. 이 엔진은 되돌리기 스크립트 대신 전방 복구 마이그레이션, 기존 데이터베이스의 명시적 베이스라인 설정, 구버전 스키마 픽스처 기반 업그레이드 테스트를 권장합니다.

## [NumPy for Java: Arrays and Broadcasting with jax4j](https://nablatensor.com/blog/numpy-for-java-jax4j)

NablaTensor는 Maven Central(`com.nablatensor:jax4j-core:0.2.1`)에 공개된 Apache 2.0 오픈소스 라이브러리 `jax4j`를 소개하며, NumPy 스타일 다차원 배열 워크플로와 Google JAX 지향 함수 변환을 Java 25 생태계로 가져옵니다. 브라우저에서 직접 실행되는 대화형 Java 노트북을 통해, 특징 3개를 가진 센서 측정값 4건(그중 한 열은 `0/0`을 유발하기 쉬운 상수 열)의 표준화, 표준편차 하한 `0.000001` 적용, `[3,2]` 가중치와의 `matmul` 행렬 곱, NumPy처럼 오른쪽부터 맞추는 브로드캐스팅을 활용한 편향 더하기, `relu()`로 음수 자르기, `sum(0)` 축소 연산으로 열 합산하기까지 전 과정을 시연합니다.

Java에는 연산자 오버로딩이 없어 `x.sub(means)`나 `mul` 같은 메서드로 연산을 명시적으로 호출하며, `Jit.apply`로 전체 계산을 묶고 `try` 블록 안에서 중간 텐서 수명을 안전하게 관리합니다. 저자는 브라우저 노트북이 에뮬레이션된 OpenJDK 27과 WebGPU에서 빠르게 체험하기 위한 용도일 뿐이며, 실제 네이티브 Java 25 애플리케이션에서는 JNI 래퍼 없이 Foreign Function and Memory(FFM) API로 네이티브 GPU 라이브러리를 직접 호출한다고 강조합니다(`--enable-native-access=ALL-UNNAMED` 및 `jax4j-engine-wgpu`용 `wgpu-native` 등 필요). 또한 `jax4j`는 NumPy의 완전한 대체품이 아니며 브로드캐스팅 시 확장된 피연산자를 실체화할 수 있고 WebGPU 브리지의 지원 연산도 점차 확장 중이라고 덧붙입니다.

## [Steering AI Beyond Automation](https://www.normaltech.ai/p/steering-ai-beyond-automation)

Gabriel Unger와 Arvind Narayanan은 AI가 과연 인간 노동을 대체하는 전면 자동화의 길로만 가야 하는지 근본적인 질문을 던집니다. 현재 실리콘밸리의 지배적 흐름은 단기 인건비 절감 동기, 자본에 유리한 조세 정책, 폐쇄형 벤치마크의 편의성, 그리고 종단간 자율 시스템을 이상으로 여기는 컴퓨터과학 문화의 영향을 받고 있습니다. 그러나 전면 자동화는 완전한 자율성, 고위험 환경에서의 높은 신뢰성, 진정한 범용성 사이의 트릴레마에 부딪히고 있으며, 정치적 현실과 의미 있는 일을 원하는 다수의 바람과는 거리가 먼 기본소득 구상에 기대고 있습니다.

저자들은 하향식 자동화 금지 대신 Licklider와 Engelbart의 인간-컴퓨터 상호작용(HCI) 전통을 이어받아 인간 역량 증강과 인간-AI 협업에 초점을 맞춘 상향식 접근을 제안합니다. 네 가지 핵심 기술 과제로는 법률·의료 등 비프로그래밍 분야의 작업 과정을 수집해 중간 단계를 드러내는 "화이트박스" 에이전트 구축, 몰입(flow) 상태를 되찾아 주는 실시간 수준 저지연, 턴 기반 방식을 넘어 지속적 개입과 동시 편집을 지원하는 공유 작업 공간, 그리고 정적 벤치마크를 대체할 인간-AI 협업 평가 방법론을 제시합니다. 아울러 집단 지성, 역량 향상, 상시 동작하는 앰비언트 에이전트, 목표 지향적 공공 정책으로 논의를 넓혀 AI의 방향을 능동적으로 이끌자고 제안합니다.

---

-- *2026년 12월 30일에 Antigravity (Gemini 4 Neon)으로 작성* --

---
title: "Newsletter #160"
date: 2026-12-21
tags: ["AI-Assisted", "AI Agents", "Security", "Go", "Rust", "Java", "Performance"]
categories: ["Newsletter"]
---

*Newsletter #160을 즐겨 주세요.*

## [Your agent is not production-ready until it can recover](https://arpio.io/https-arpio-io-your-agent-is-not-prodution-ready-until-it-can-recover/)

AI 에이전트가 고객 지원의 최전선을 맡게 되면 더 이상 실험이 아니라 서비스 수준 계약(SLA)이 걸린 운영 인프라가 됩니다. 이 글은 가상의 B2C 기업 Digitata가 Amazon Bedrock AgentCore에 Knowledge Base, Guardrails, AgentCore Memory 및 ECR, S3, OpenSearch Serverless, IAM, VPC 같은 AWS 리소스를 결합해 고객 응대 에이전트를 구축하는 시나리오를 통해, 출시 전 가장 큰 공백인 목표 복구 시간(RTO) 1시간의 재해 복구 역량을 짚습니다.

많은 팀이 모든 구성을 Terraform에 담아 두면 충분하다고 생각하지만, 코드형 인프라는 리소스 껍데기만 재생성할 뿐 내부 상태 데이터는 옮기지 못합니다. 수동 복구 계획을 직접 구축하려면 Digitata는 다섯 가지 작업을 처리해야 합니다. 리전과 계정에 독립적인 IaC 리팩터링, 대화 메모리를 백업하는 Kinesis 파이프라인 구축, ECR 컨테이너 이미지와 S3 문서 복제 및 OpenSearch Serverless 벡터 재적재 비용 판단, 의존성 순서에 맞춘 복구 스크립트 작성, 그리고 정기 훈련입니다. 더 우려되는 것은 랜섬웨어 공격으로, 일반 복제는 손상되거나 삭제된 데이터까지 그대로 복제해 버립니다. 글은 자동화 해법으로 Arpio를 소개하며, 전체 AWS 환경과 에이전트의 의존성을 스캔해 운영 자격 증명이 닿지 않는 격리 계정에 이력 복구 지점을 보관함으로써 RPO 15분과 RTO 15분을 지원하고 언제든 격리 환경에서 훈련할 수 있게 해 준다고 설명합니다.

## [EDG is open source.](https://edgcpp.org/)

업계에서 유일한 실무용 상용 C++ 소스-대-소스 변환 프런트엔드로 30년을 이어 온 EDG가 2026년 9월 30일 `github.com/edgcpp/compiler`에 공식적으로 오픈소스로 공개되었습니다. 사용자 커뮤니티에 장기적인 기술 품질을 유지하기 위해 EDG는 비영리 단체인 The C++ Alliance의 후원 아래로 이전했으며, 이 단체는 2024년부터 Boost 라이브러리의 재정 후원을 맡고 있고 LLVM과 Clang에 직접 기여하는 컴파일러 엔지니어 팀을 보유하고 있습니다.

새 개발 모델은 단일 저장소에서 세 가지 트랙으로 운영됩니다. 커뮤니티가 풀 리퀘스트로 제출한 버그 수정과 기능을 숙련된 EDG 개발자가 검토하는 트랙, The C++ Alliance 엔지니어들이 유지보수를 수행하며 수정 사항을 즉시 공개하는 트랙, 그리고 대형 기능을 기업들이 자체 인력을 투입하는 대신 공동 재정 후원으로 개발해 조기 접근 특권 없이 모두에게 동시 배포하는 트랙입니다. John Spicer가 의장을 맡고 커뮤니티 자원봉사자가 참여하는 재정 후원 위원회(FSC)가 코드 리뷰와 우선순위를 감독하지만, 컴파일러 핵심과 지원하는 C++ 표준, 연락 창구는 그대로 유지됩니다.

## [Announcing Rust 1.99.0](https://blog.rust-lang.org/2026/10/01/Rust-1.99.0/)

Rust 팀이 안정판 1.99.0을 출시했으며 `rustup`으로 설치한 사용자는 `rustup update stable` 명령으로 바로 업그레이드할 수 있습니다. 이번 릴리스의 핵심은 `"C"` 및 `"C-unwind"` 규약을 사용하는 C-ABI 가변 인자 함수를 직접 정의하는 기능의 안정화입니다. 기존에는 `libc::printf` 같은 외부 가변 인자 함수를 호출하는 것만 가능했지만, 이제 C의 `va_list`와 호환되고 `VaArgSafe` 트레이트로 타입 안전성을 보장하는 `VaList`를 통해 Rust 코드로 직접 작성할 수 있으며, 다른 ABI용 인라인 어셈블리 기반 naked 가변 인자 함수도 지원합니다.

또한 Rust 1.99.0은 `Layout::for_value_raw`, `mem::size_of_val_raw`, `mem::align_of_val_raw` 세 함수를 안정화해 `Sized` 및 비-`Sized` 타입 모두에서 원시 포인터로부터 크기와 정렬 정보를 얻는 안전성 요구사항을 정리했습니다. `Box::leak`과 표준 라이브러리의 다른 `leak` 함수 문서도 개정되어 컴파일러 최적화 및 곧 안정화될 커스텀 할당기와 충돌할 수 있는 누수 메모리 역해제 패턴을 피하고 대신 `Box::into_non_null`이나 `Box::into_raw`를 쓰도록 권고합니다. 이 밖에도 `Box<[T; N]>`용 `IntoIterator`, `VecDeque::retain_back`, `Vec::into_parts`, `Vec::from_parts`, `String::from_utf8_lossy_owned`, 파일 시간 설정 함수 `std::fs::set_times` 등이 안정화되었습니다.

## [(Post-Quantum) Cryptographic Right Answers](https://words.filippo.io/right-answers/)

Colin Percival(2009), Thomas Ptacek(2015), Latacora(2018, 2024)로 이어진 개발자용 암호 선택 가이드의 전통을 이어 Filippo Valsorda가 2026년 초 양자내성 전환 일정이 크게 앞당겨져 2029년 완료가 합의된 현실에 맞춰 권장안을 전면 개정했습니다. 대칭 암호는 Grover 알고리즘이 128비트 이상에서 실질적 위협이 되지 않아 여전히 안전하지만, 비대칭 암호 권장안은 모두 바뀌었습니다. 메모리 안전 언어 선택에 더해 저자는 2026년의 새 원칙으로 감당할 수 있는 최고 수준의 LLM에게 암호 버그 리뷰를 받으라고 제안합니다.

대칭 암호에서는 클라우드라면 KMS를, 로컬이라면 무작위 nonce를 쓰는 XAES-256-GCM이나 XChaCha20Poly1305를 선택하고, 수 메가바이트 이상의 데이터는 Cobblestone-128 같은 인증 청크 방식을 사용해야 합니다. 대칭 키는 256비트, 대칭 서명은 원본 바이트 문자열에 대한 HMAC-SHA-256, 해시는 SHA-2(다중 필드 해시에는 SequenceHash), 무작위 ID는 OS CSPRNG에서 얻은 32바이트, 비밀번호는 Argon2id(`m=64 MiB, t=2, p=1`)나 scrypt를 쓰되 가급적 passkeys로 전환하는 편이 좋습니다. 비대칭 영역에서는 선 수집 후 복호화 공격에 대비해 키 교환에 X25519+ML-KEM-768을 반드시 도입하고, 비대칭 암호화는 X-Wing 기반 HPKE나 `age1pq` 키를 쓰는 `age`를, 디지털 서명은 RSA나 Ed25519 대신 ML-DSA-44를 사용합니다. 마지막으로 전송 보안은 클라우드 ALB/NLB나 OpenSSL 대신 rustls, Go의 `crypto/tls`, BoringSSL, AWS-LC, s2n-tls를 택하고, 온라인 백업은 Tarsnap 대신 `restic`을 권장합니다.

## [38 things we've learned about building AI products](https://newsletter.posthog.com/p/38-things-weve-learned-about-building)

PostHog AI, 자동 설치 마법사, Replay Vision, Scouts 등 월간 사용자 약 10만 명이 이용하는 10개의 AI 제품을 만든 뒤 PostHog 팀이 38가지 실전 교훈을 정리했습니다. 먼저 AI를 제품에 붙이는 것이 항상 좋은 선택은 아니며 느리고 불안정해질 수 있습니다. 오히려 AI를 위한 MCP 서버를 구축하는 편이 훨씬 효과적인 경우가 많으며, 실제로 PostHog의 MCP 서버 일간 사용자는 PostHog AI의 5배에 달합니다. 가장 좋은 기회는 반복 작업이나 SQL 같은 전문 언어가 필요한 영역으로, 자동 설치 마법사는 2시간 걸리던 설정을 약 8분으로 줄이고 유료 전환율을 5배, 활성화 속도를 2배로 끌어올렸습니다.

아키텍처 측면에서 경쟁력의 원천은 1년 만에 세 번이나 교체한 하네스가 아니라 컨텍스트와 데이터입니다. 제품 옆에 붙은 어시스턴트 대신 깊게 통합된 시스템을 만들고, 에이전트가 샌드박스에서 코드를 실행하게 하며, 절차를 스킬로 묶고 실제 사용자와 동일한 작업 권한을 부여해야 합니다. 화려한 기능보다 신뢰성이 항상 우선이므로 첫날부터 LLM 관측성을 갖추고 단위 비용을 측정하며, 캐시를 공유하지 않는 서브에이전트 남용을 피하고, 긴 문서 대신 구체적인 예제 코드를 제공하며 프롬프트 인젝션을 방어해야 합니다. 끝으로 작은 샘플로 평가를 시작해 처리 단계를 투명하게 보여 주고 승인·되돌리기 중심 UI를 설계해야 하며, 제품 개발의 본질적 원칙은 결코 낡지 않는다고 강조합니다.

## [Faster Fourier Transforms](https://www.argmin.net/p/faster-fourier-transforms)

Ben Recht는 OpenAI의 수학 논문 저장소에서 공개된 1965년 고전 Cooley-Tukey 알고리즘보다 빠르다는 푸리에 변환 알고리즘 주장을 해부합니다. 저자는 먼저 디지털 신호 처리에서 FFT의 가치를 짚습니다. 직접 계산하면 `n²`번의 연산이 필요하지만 Cooley-Tukey의 재귀 분할 정복은 `5 n log₂ n`회 미만으로 줄여 `n = 1,000`에서 20배, `n = 1,000,000`에서 10,000배 속도를 높입니다. 학계가 오랫동안 `log n` 계수를 깨려 해 왔기에 더 작은 점근 상한을 제시한 OpenAI의 주장은 큰 관심을 끌었습니다.

그러나 자세히 들여다보면 이는 Richard Lipton과 Ken Regan이 명명한 '은하 알고리즘(galactic algorithm)'에 해당합니다. Big-O 표기법은 `n`이 무한대로 갈 때만 따지며 거대한 상수를 감추는데, OpenAI 결과는 `N = 10¹²`일 때 추정 상수가 `10¹⁰⁰`에 달해 `n = 10¹⁰⁰`에서도 Cooley-Tukey가 여전히 `10⁹⁹`배 더 빠릅니다. 더 심각한 문제는 논문의 계산 모델이 크기가 초다항식적으로 커지는 복소수를 완벽한 정밀도로 저장하고 단일 연산에 곱할 수 있다고 가정한다는 점으로, 필요한 메모리가 지수적으로 늘어나 현실의 컴퓨터에서는 불가능합니다. 저자는 거대한 계수나 심각한 수치 불안정성 없이는 `n log n`을 넘을 수 없음을 증명한 Jacques Morgenstern(1973)과 40년 뒤 Nir Ailon의 정리를 인용하며, 실제 컴퓨터와 동떨어진 이론 전산학 문화와 이를 증폭하는 AI의 현상을 비판합니다.

## [Native Desktop Themes for Production Apps](https://dev.to/codenameone/native-desktop-themes-for-production-apps-4nfa)

제대로 된 데스크톱 앱은 모바일 컨트롤을 단순히 키우는 것만으로 부족합니다. 대화상자는 별도 창을 가져야 하며 제목 표시줄, 스크롤바, 키보드 포커스도 운영체제 관습에 맞아야 합니다. 주간 시리즈를 마무리하는 이 글에서 단일 Java 또는 Kotlin 코드베이스로 크로스플랫폼 앱을 만드는 오픈소스 프레임워크 Codename One은 Windows용 Fluent, macOS용 Aqua, Linux용 Adwaita 네이티브 데스크톱 테마를 라이트·다크 모드와 함께 정식 도입하고 자체 도구인 Codename One Settings에도 적용했다고 발표합니다.

JavaSE 빌드에서는 빌드 힌트에 `desktop.themeMode=native`(또는 `auto`)만 추가하면 호스트 OS 테마가 자동 선택되며 특정 테마를 직접 지정할 수도 있습니다. 미설정 시 기존 스타일이 유지되어 기존 앱이 깨지지 않으며, 별도의 네이티브 macOS 포트는 이미 Aqua가 기본값입니다. 앱은 `theme.css`에서 `cn1-derive`로 `TextField`, `RaisedButton`, `GroupBox` 같은 네이티브 역할을 상속하고 `Container`에 컴파일러 폴백 변수를 둔 뒤 `#Constants`에서만 라이트·다크 브랜드 색상을 재정의합니다. 새 테마는 `defaultNativeWindowModeBool`을 활성화해 `Dialog`를 실제 OS 창으로 열면서도 컨텍스트 메뉴와 콤보박스는 팝업 동작을 유지하고, 패키징 시 네이티브 제목 표시줄을 기본 적용하며 플랫폼에 충실한 스크롤바와 호버 상태까지 다듬었습니다. 저자는 긴 라벨, 검증 오류, 대화상자가 있는 실제 화면에서 바로 테스트해 레이아웃 문제를 조기에 잡으라고 권합니다.

## [Code Review: When Checkout Success Still Breaks Inventory](https://dev.to/lukman-ss/code-review-when-checkout-success-still-breaks-inventory-3ok3)

결제 흐름은 재고를 차감한 뒤 주문을 생성하지 않은 채 성공을 반환하거나, 재고가 하나만 남았는데 두 번 판매해 버릴 수 있습니다. Lab 09의 Go 코드에서 단순 구현 `CheckoutNaive`와 개선판 `CheckoutImproved`를 대조하며, 이 글은 재고 정합성과 인가가 위험한 상황에서 네이밍 지적을 서두르기보다 비즈니스 요구사항, 변경된 동작, 장애 모드, 영향, 최소 충분 수정, 테스트 증거 순으로 코드 리뷰를 진행해야 한다고 제안합니다.

코드와 테스트 스위트에서 도출된 여섯 가지 기술적 발견이 구체적으로 분석됩니다. 첫째, 기존 버전은 반복문에서 재고를 차감한 뒤 주문 생성 오류를 무시하지만 개선판은 재고 예약과 주문 생성을 단일 원자적 트랜잭션으로 묶어 오류 시 전체를 롤백합니다. 둘째, 메모리 뮤텍스만으로는 SQL의 `AND stock >= $1` 절 같은 잔여 수량 조건 없이는 초과 판매를 막지 못하며 `-race` 플래그 역시 데이터 경합만 잡을 뿐 비즈니스 불변식을 보호하지 못합니다. 셋째, 재시도 방지는 단순 키 조회가 아니라 사용자별 상태 머신 클레임(`PROCESSING`, 완료, 충돌)이 필요하며 현재 요청 해시에는 장바구니 내용이 포함되지 않은 한계도 짚습니다. 나머지 세 가지는 장바구니 소유권 검증, N+1 조회를 없애는 상품 배치 로딩, 그리고 비즈니스 트랜잭션 커밋 이후 멱등성 완료 표시나 알림 전송이 실패할 때 생기는 원자성 공백을 다룹니다. 저자는 이것이 인메모리 교육용 모델이므로 목 테스트가 실제로 증명하는 범위를 분명히 구분해야 한다고 강조합니다.

## [Porting MIKE, a fast and compact post-quantum non-interactive key exchange, to Go with Assembly & SIMD](https://dw1.io/blog/2026/10/09/mike-for-go/)

Dwi Siswanto는 2026년 발표된 타원곡선 동종사상 기반 양자내성 비대화형 키 교환 프로토콜 MIKE(Module Isogeny Key Exchange)를 Go로 포팅하고, 원저자의 수작업 어셈블리가 포함된 C 구현보다 빠르게 최적화한 과정을 공유합니다. 암호문을 주고받아야 하는 ML-KEM과 달리 MIKE는 X25519처럼 양측이 공개키를 한 번만 공개하면 공유 비밀을 계산할 수 있어 Noise, WireGuard, Signal의 X3DH 같은 프로토콜에 잘 맞습니다. NIST 레벨 I에서 MIKE 공개키는 80바이트에 불과해 220 KB인 SWOOSH보다 훨씬 작고 CSIDH보다 빠릅니다.

초기 순수 Go 구현은 `crypto/ecdh` API를 따르며 6개 파라미터 세트 모두에서 Rust 참조 구현 테스트를 통과했고 속도도 약 1.2배 느린 수준이었습니다. 그러나 제네릭 사용으로 공유 키 계산당 약 90,000회의 힙 할당과 실행 시간의 3분의 1에 달하는 타입 디스패치가 발생해 소수별로 코드를 생성하도록 바꿨습니다. 이어 Go 1.27의 `GOEXPERIMENT=simd`로 AVX2 `VPMULUDQ` 명령을 활용해 `SharedSecret`을 25%~48% 가속했고, `avo`로 `MULX`(BMI2)와 `ADCX`/`ADOX`(ADX)를 쓰는 x86-64 어셈블리를 생성해 12림 곱셈의 스택 스필을 없앴습니다. 여기에 불필요한 점 두 배 연산 제거, 레지스터 내 3단계 제곱, 동적 계획법 기반 동종사상 전략, `GF(p^2)` 과도한 인라이닝 회피 등 네 가지 알고리즘 최적화를 더해 `BMI2 + ADX + AVX2` 구성은 `Fast1` 3.6 ms, `Rigorous5` 64 ms를 달성해 `mike_c`의 4.96 ms와 70.8 ms를 앞질렀습니다. 다만 MIKE는 매우 새롭고 감사를 거치지 않았으므로 저자는 실제 데이터 보호에 단독 사용하지 말라고 경고합니다.

## [How did Apple Silicon get 50% faster in three years?](https://lemire.me/blog/2026/09/19/how-did-apple-silicon-get-50-faster-in-three-years/)

AMD Ryzen 분석에 이어 Daniel Lemire는 기본형 Apple Silicon 칩이 M2(2022), M3(2023), M4(2024), M5(2025)를 거치며 불과 3년 만에 약 50% 빨라진 비결을 파헤칩니다. Geekbench 6 기준으로 싱글코어 점수는 M2의 2,401에서 M5의 3,642로 꾸준히 올라 52% 빨라졌고, 멀티코어 점수는 9,814에서 17,955로 83% 상승했으며 특정 세대의 급격한 도약 없이 점진적인 발전을 이뤘습니다.

AMD와 달리 Apple은 클럭 속도를 크게 끌어올렸습니다. 성능 코어는 M2의 3.5 GHz에서 M5의 4.6 GHz로 30% 상승했고 효율 코어도 2.4 GHz에서 3.0 GHz로 높아져, 이것만으로 싱글코어 성능 향상의 상당 부분이 설명됩니다. 클럭을 동일하게 보정해도 마이크로아키텍처 개선 덕분에 M5는 M2보다 뚜렷하게 빠릅니다. 트랜지스터 수는 M2의 200억 개에서 M4의 280억 개로 40% 늘어나(M5는 미공개) M4와 M5에서 효율 코어를 두 개 추가해 4P+4E에서 4P+6E로 확장했고, 디코드 폭도 M2의 사이클당 8개 명령어에서 10개로 넓혀 대부분의 경쟁사를 앞섰습니다. M4와 M5 사이의 격차에는 메모리 대역폭이 100 GB/s(LPDDR5-6400)와 120 GB/s(LPDDR5X-7500)에서 M5의 154 GB/s(LPDDR5X-9600)로 뛴 점도 작용했습니다. 데이터 병렬성 면에서 Apple은 Zen 5의 AVX-512처럼 512비트 유닛 4개로 늘리지 않고 128비트 NEON 유닛 4개를 유지하되 M4부터 512비트 SME 행렬 유닛을 추가했습니다. 슈퍼 코어 2개를 포함해 12코어로 확장한 M6까지 출시되면서, 저자는 CPU가 여전히 빠르게 진화하고 있다고 결론짓습니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)으로 작성* --

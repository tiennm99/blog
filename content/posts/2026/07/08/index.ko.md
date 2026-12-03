---
title: "Newsletter #120"
date: 2026-07-08
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Go", "Java", "Performance", "Security"]
categories: ["Newsletter"]
---

*Newsletter #120을 즐겨 주세요.*

## [Lessons from building Claude Code: How we use skills](https://claude.com/blog/lessons-from-building-claude-code-how-we-use-skills)

Anthropic의 Claude Code 팀에서 일하는 Thariq Shihipar가 수백 개의 내부 스킬을 만들고 사용하면서 얻은 교훈을 정리합니다. 스킬은 지침을 적은 Markdown 파일 하나를 넘어, 스크립트, 리소스, 참조 데이터, 훅, 설정을 담을 수 있는 디렉터리입니다. 정보를 단계적으로 공개할 수 있는 구조입니다. 에이전트는 먼저 `SKILL.md`를 읽고, 작업에 필요할 때만 추가 문서나 스크립트를 열어 컨텍스트를 작게 유지합니다. 저자는 라이브러리·API 문서, 제품 검증, 데이터 분석, 워크플로 자동화, 코드 뼈대 생성, 코드 리뷰, CI/CD, 런북, 인프라 운영의 아홉 가지로 스킬을 나눕니다.

스킬을 작성할 때는 Claude가 이미 아는 내용을 반복하기보다, 기본적인 사고방식에서 벗어나야 하는 부분에 집중합니다. 에이전트가 자주 놓치는 오류, 관례, 예외를 실제 실패가 생길 때마다 기록하는 ‘gotchas’가 특히 중요합니다. 단계를 일일이 고정하기보다 목표를 적고, 로그나 JSON 파일 같은 기억 장치를 마련해 세션 사이에 상태를 유지합니다. 보조 스크립트도 붙여 두면 에이전트가 모든 작업을 스스로 다시 추론하지 않고 기존 도구를 조합할 수 있습니다. 큰 팀은 스킬을 저장소에 넣거나 내부 플러그인 마켓플레이스에서 배포할 수 있습니다. 필요한 스킬만 골라 설치하면 컨텍스트가 불어나지 않습니다. 훅으로 사용 빈도를 추적해 범위가 지나치게 넓거나 거의 호출되지 않는 스킬을 정리할 수도 있습니다.

## [Bulkhead Pattern - Go](https://dev.to/kamal_namdeo/bulkhead-pattern-go-362c)

Kamal Namdeo는 Go의 벌크헤드 패턴을 설명합니다. 의존 서비스별로 자원을 격리해, 한 서비스가 느려지거나 고장 나도 전체 시스템의 고루틴과 연결, 대기 시간을 소진하지 않도록 하는 방식입니다. 모든 HTTP 호출에서 `http.DefaultTransport`를 공유하는 대신, 각 백엔드 서비스에 세 겹의 격리 장치를 마련합니다. 세마포어로 처리 중인 요청 수를 제한하고, 한도에 도달하면 `TryAcquire`로 즉시 거절합니다. `MaxConnsPerHost`로 별도의 연결 풀을 구성해 한 호스트가 TCP 연결을 독차지하지 못하게 합니다. 짧은 타임아웃으로 상대 서비스의 장애 시 자원을 빠르게 해제합니다. 인증 서비스가 막혀도 결제나 S3는 정상적으로 동작할 수 있습니다.

글은 동시성 한도를 정하는 방법도 제안합니다. 리틀의 법칙은 동시 요청 수의 평균을 처리량 및 평균 처리 시간과 연결합니다. p99에 30%를 더해 여유를 잡는 것은 글에서 제안한 경험칙이며, 법칙 자체는 아닙니다. 같은 처리량을 유지하려면 의존 서비스가 느릴수록 더 많은 슬롯이 필요합니다. 장애의 영향 범위는 `ResponseHeaderTimeout`(p99의 약 1.2배), 요청 전 생애를 제한하는 `Client.Timeout`, 1~2초의 TCP 핸드셰이크 타임아웃, SLA에서 백엔드 지연을 뺀 `QueueTimeout` 등으로 제한합니다. Go에서 흔히 놓치는 점도 있습니다. 네트워크를 기다리는 고루틴은 CPU를 쓰지 않으므로 I/O 동시성을 `runtime.NumCPU()`로 정하는 것은 적절하지 않습니다. 연결을 재사용하려면 응답 본문을 끝까지 읽은 뒤 닫습니다. 서비스 간에 유휴 연결을 밀어내지 않게 하려면 `MaxIdleConns`를 각 호스트의 유휴 연결 한도를 합한 값으로 정합니다.

## [Max Consecutive Ones](https://dev.to/jaspreet_singh_86ae1740ac/max-consecutive-ones-13mj)

Jaspreet Singh은 기본 LeetCode 문제를 Java로 풉니다. 이진 배열에서 `1`이 연속하는 구간 중 가장 긴 길이를 찾는 문제입니다. 완전 탐색은 값이 `1`인 각 위치에서 뒤로 더 훑으며 현재 구간의 길이를 세고 최댓값을 갱신합니다. 면접에서 설명하기 쉽지만 같은 원소를 여러 번 검사하므로 시간 복잡도는 `O(N²)`입니다. 메모리는 `O(1)`만 필요합니다.

최적 해법은 단순한 관찰에서 나옵니다. 연속 구간은 `1`일 때만 늘어나고 `0`을 만나면 끊기므로, 현재 길이만 알면 됩니다. 현재까지 이어진 길이와 지금까지의 최댓값을 변수로 둡니다. `1`을 만나면 카운터를 늘려 최댓값을 갱신하고, `0`을 만나면 카운터를 0으로 되돌립니다. 중첩 반복문 없이 배열을 한 번 순회하므로 시간은 `O(N)`, 메모리는 `O(1)`입니다. ‘현재 길이를 유지하고, 최댓값을 갱신하고, 조건이 깨지면 초기화한다’는 패턴을 알아보면 가장 긴 연속 구간을 묻는 다른 면접 문제도 빨리 풀 수 있습니다.

## [double, BigDecimal, or Fixed-Point?](https://blog.frankel.ch/bigdecimal-vs-double/)

Stefano Fago는 ‘돈에는 무조건 `BigDecimal`’이나 ‘`double`은 잘못됐다’ 같은 구호에 반박합니다. IEEE 754의 `double`은 이진 근삿값이라 `0.1` 같은 십진수를 정확히 표현하지 못합니다. 이는 의도한 절충입니다. 분석, 머신러닝, 시뮬레이션처럼 데이터 자체가 근사치라면, 빠르고 하드웨어에서 직접 계산할 수 있는 `double`이 적절한 경우가 많습니다. `==` 대신 허용 오차로 비교하고, `NaN`과 `-0.0`을 처리합니다. 누적 오차를 줄이려면 Kahan 합산, Neumaier 합산, 쌍별 합산, `Math.fma()` 등을 활용합니다.

세금, 청구서, 회계처럼 십진 정밀도와 명시적인 반올림 규칙, 감사 가능성이 필요할 때는 `BigDecimal`이 맞습니다. 대신 객체 할당과 임의 정밀도 연산의 비용이 듭니다. 함정도 많습니다. `new BigDecimal(0.1)`은 `double`의 오차를 물려받으므로 `new BigDecimal("0.1")`이나 `BigDecimal.valueOf(0.1)`을 써야 합니다. 객체가 불변인데 결과를 다시 대입하지 않거나, `compareTo()` 대신 소수 자릿수인 scale까지 비교하는 `equals()`를 쓰는 실수도 있습니다. 고성능 금융 시스템에서는 `long`으로 고정소수점을 구현하는 것이 실용적입니다. `19.99`를 `1999`센트로 보관하고 `Math.addExact`나 `multiplyExact`로 오버플로를 확인한 뒤, 시스템 경계에서 `BigDecimal`로 바꿉니다. 저자는 JSON 직렬화 시 scale이 사라지거나 병렬 `DoubleStream`의 결과가 재현되지 않는 문제도 짚습니다. 숫자 타입은 구호 대신 도메인의 정밀도, 반올림 방식, 성능 제약에 맞춰 고릅니다.

## [Can Java Microservices Be As Fast As Go? A 2026 Benchmark Update](https://medium.com/helidon/can-java-microservices-be-as-fast-as-go-a-2026-benchmark-update-e16a2e262fc4)

6년 후 Mark Nelson은 다시 묻습니다. 작은 Java 마이크로서비스가 Go만큼 빠를까요? Go 1.26.3의 `net/http`를 Oracle JDK 26.0.1에서 가상 스레드로 요청을 처리하는 Helidon SE 4.4.1과 비교하고, Leyden AOT 캐시를 사용한 경우도 측정합니다. 서비스는 일부러 작고 단순한 합성 워크로드로 만들었습니다. 엔드포인트에서 7, 128, 2,048 또는 8,192바이트 입력 데이터를 만든 뒤 대문자 및 소문자 변환, 문자열 뒤집기, CRC32 계산을 `WORK_FACTOR=10`으로 수행하고 JSON을 반환합니다. 측정은 번갈아 실행하고, 각각 워밍업하며, 로깅은 끕니다. 측정 전에 저자는 재사용한 HTTP/1.1 연결에서 Helidon의 큰 응답이 최소 약 44~48ms 걸리는 것을 발견했습니다. `tcpNoDelay(true)`를 켜자 문제가 사라졌습니다.

결과에서 주목할 부분은 ‘Java가 Go를 이겼다’는 한 줄보다 성능 곡선의 모양입니다. 데이터가 작고 동시성이 낮으면 세 구성의 성능이 비슷합니다. 동시 연결 수와 입력이 늘면 Java의 확장성이 눈에 띄게 좋아집니다. 2KB에서 Go는 초당 약 17,000건, 일반 JVM은 약 39,500건, Leyden AOT는 약 41,600건이 최고치였습니다. 모든 데이터 크기에서 Leyden AOT의 최대 처리량이 가장 높았습니다. Go는 입력이 가장 작은 경우에는 근접했지만 어떤 측정 조건에서도 앞서지 못했습니다. 저자는 이 숫자로 회사 전체의 언어 정책을 정하지 말고 실제 워크로드를 직접 측정하라고 강조합니다. 런타임, 프레임워크, 하드웨어, 워밍업, 로깅, 소켓 설정도 언어만큼 중요할 때가 많습니다.

## [Stop Using Conventional Commits](https://sumnerevans.com/posts/software-engineering/stop-using-conventional-commits/)

Sumner Evans는 Conventional Commits가 엉뚱한 부분에 초점을 둔다고 비판합니다. 커밋 메시지에서 가장 중요한 정보는 변경된 코드 영역, 하위 시스템, 패키지, 서비스 같은 범위라고 봅니다. 이력을 보는 사람은 보통 리베이스하거나, 디버깅하거나, 장애를 조사하므로 어떤 부분이 바뀌었는지 바로 알아야 합니다. 하지만 Conventional Commits는 `fix`, `feat`, `chore` 같은 변경 유형을 맨 앞에 두고 범위는 선택 사항으로 둡니다. 유형은 설명만 봐도 드러나는 경우가 많고, 한 커밋이 수정, 리팩터링, 기능 추가를 동시에 하면 분류 자체가 논쟁이 되기도 합니다.

글은 Conventional Commits가 내세운 장점에 차례로 반박합니다. 커밋 이력으로 변경 기록을 자동 생성하면 결과가 좋지 않습니다. 사용자용 변경 기록과 개발자용 커밋 로그에는 서로 다른 수준의 정보가 필요하기 때문입니다. 시맨틱 버전을 자동으로 올리는 일도 되돌리기가 있거나 호환성을 깨는 변경이 뒤늦게 드러나거나 수정되면 실수하기 쉽습니다. 커밋 유형으로 파이프라인을 실행하는 데는 보안 위험도 있습니다. 자동화는 사람이 입력한 제목보다 실제로 변경된 파일을 근거로 삼아야 합니다. 대신 Linux, FreeBSD, Git, Go, Node.js처럼 범위부터 쓰는 방식을 권합니다. 형식은 `scope: 설명`이고, 예를 들면 `net/http/cookiejar: add godoc links`입니다. 범위는 각 프로젝트의 자연스러운 구성에 맞춥니다.

## [Stop using JWTs!](https://gist.github.com/samsch/0d1f3d3b4745d778f78b230cf6061452)

Sam Schlinkert는 브라우저 로그인에 서버 측 세션을 우선 권합니다. 상태가 없는 JWT 체계를 직접 만드는 것보다 권한 철회, 로그아웃, 수명 주기를 관리하기 쉬운 경우가 많기 때문입니다. 다만 JWT 사양이 최대 약 5분만 유효한 토큰을 위한 것이라는 gist의 설명은 정확하지 않습니다. RFC 7519에는 그런 제한이 없습니다. JWT는 클레임을 담는 형식입니다. 안전성은 프로토콜, 키, 검증 방법에 따라 달라지므로 모든 JWT 사용 방식이 안전하지 않다고 결론 내릴 수는 없습니다.

글은 인증 정보를 `localStorage`에 저장하면 XSS의 영향이 커질 수 있다고 경고합니다. 쿠키 기반 세션에서는 `Secure`와 `HttpOnly`가 유용한 방어 수단이지만, 아키텍처에 따라 CSRF와 XSS, 세션 만료도 처리해야 합니다. JWT가 꼭 필요하다면 RFC 8725에 따라 허용 알고리즘을 제한하고 서명과 발급자, 대상 등 클레임을 검증합니다. PASETO는 더 안전하도록 설계됐지만 모든 세션 관리 문제를 자동으로 해결하지는 않습니다. 초보 개발자에게는 프레임워크에 내장된 세션 기능부터 쓰는 편이 실용적입니다. `Secure`와 `HttpOnly`를 붙인 쿠키에 Redis나 데이터베이스 같은 세션 저장소를 조합하고, 권한 철회 요구나 신뢰 경계가 분명한 경우에만 별도의 토큰을 도입합니다.

### Bonus

**이미지:**
![The AI Agent Stack, Explained](https://substackcdn.com/image/fetch/$s_!N2N1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5edb76e4-d060-48d2-bd73-afe04f1cff5a_1284x1536.jpeg)
![Understanding Git Reset Modes](https://substackcdn.com/image/fetch/$s_!wI2g!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F148840a3-d7df-4308-adad-c227f4d280e8_2360x2960.png)
![How NAT Works](https://substackcdn.com/image/fetch/$s_!CKOS!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8d2521b0-1dd8-4b28-afbd-34f2bb44ee50_2360x2960.png)
![SLMs vs. LLMs, Clearly Explained](https://substackcdn.com/image/fetch/$s_!HMwY!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6af9e24b-9be2-4a45-9f81-14ec6f4330ca_2484x3002.png)
![Single Agent vs. Multi-Agent Architecture](https://substackcdn.com/image/fetch/$s_!Z5zI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5233378c-3c59-40b1-9de2-6515b9d3e928_2484x3002.png)
![7 Permission Modes Every Claude Code User Should Know](https://substackcdn.com/image/fetch/$s_!U8C6!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1b849efb-0467-4a5d-b735-f2296b125e9f_2484x3002.png)

**동영상:**
[Running LLMs Locally for Learning and Privacy](https://www.youtube.com/watch?v=U8lGbSaCCYI)
> ByteByteGo 영상은 개인 기기에서 직접 LLM을 실행하는 것이 학습과 실험, 개인정보 보호에 어떤 이점이 있는지 설명합니다. 데이터를 외부 서비스로 보내지 않아도 되고, 오프라인에서도 쓸 수 있으며, 비용을 더 잘 통제할 수 있습니다. 개인 실험부터 고성능 추론 서비스까지 목적에 따라 Ollama, LM Studio, MLX-LM, vLLM, SGLang 같은 도구도 살펴봅니다.

---

*이 글은 2026년 9월 27일 Claude Code(Opus 5.5)로 다시 작성했고, 2026년 11월 9일 Codex(GPT 6.1 Sol)로 검토·수정했으며, 2026년 11월 16일 Claude Code(Sonnet 5.5)로 다시 검토했습니다.*

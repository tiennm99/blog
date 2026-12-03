---
title: "Newsletter #91"
date: 2026-03-17
tags: ["AI-Assisted", "Newsletter", "Go", "Performance", "Concurrency", "AI Coding", "Algorithms"]
categories: ["Newsletter"]
---

*Newsletter #91을 즐겨 주세요.*

## [How Go Slices Work Under the Hood: What Makes Them Stand Out from Other Languages](https://dev.to/ganesh-kumar/how-go-slices-work-under-the-hood-what-makes-them-stand-out-from-other-languages-42o4)

슬라이스는 Go에서 가장 많이 쓰이는 자료 구조 중 하나입니다. 겉보기에는 단순한 동적 배열 같지만, 각 슬라이스는 내부적으로 기반 배열을 가리키는 포인터, 길이(`len`), 용량(`cap`) 세 가지로만 구성됩니다. `[start:end]` 구문으로 슬라이스를 자르면 Go는 데이터를 복사하지 않고 같은 기반 배열을 가리키는 새 슬라이스만 만들므로 비용이 매우 낮습니다. 저자는 슬라이스를 자를 때마다 `len`과 `cap`을 출력하는 예제를 보여 주고, `var s []int`로 선언한 슬라이스의 값이 `nil`이고 `len`과 `cap`이 모두 0인 이유도 설명합니다.

특히 눈여겨볼 부분은 `runtime/slice.go`의 소스 코드를 직접 분석해 설명하는 `append`의 확장 알고리즘입니다. 슬라이스가 가득 차면 Go는 더 큰 새 배열을 할당합니다. 현재 용량이 원소 256개 미만이면 두 배로 늘리고, 256개 이상이면 증가 배율이 2배에서 약 1.25배로 점차 낮아집니다. Go 1.18 이전에는 이 기준이 1024개였습니다. 원소를 한꺼번에 추가해 필요한 용량이 기존의 두 배를 넘으면, 필요한 용량으로 바로 늘린 뒤 메모리 크기 클래스에 맞춰 올림합니다. 재할당 비용은 매우 크므로 필요한 크기를 미리 알고 있다면 `make([]T, len, cap)`으로 용량을 미리 확보하는 것이 좋습니다.

## [Why Go Can't Try](https://niketpatel.com/essays/why-go-cant-try)

이 글은 Go가 Zig나 Rust처럼 `try` 키워드를 도입하기 어려운 이유를 설명합니다. Go 팀이 “명시성을 선호한다”는 점이 근본적인 이유는 아닙니다. 역설적으로 Zig가 Go보다 더 명시적입니다. `!Config` 같은 반환 타입은 함수가 실패할 수 있음을 나타내며, 컴파일러는 발생 가능한 오류를 모두 파악하고 빠짐없이 처리하도록 강제합니다. 반면 Go에서는 `data, _ := os.ReadFile(path)`라고 써도 컴파일러가 오류로 보고하지 않으므로 `if err != nil`의 명시성은 대체로 관례에 불과합니다. Go 팀은 `try`가 코드에서 알아보기 어려운 암묵적인 종료 지점을 만든다고 주장하지만, 저자는 이것이 문제의 근본 원인은 아니라고 봅니다.

근본 원인은 `error` 타입에 있습니다. 이 타입은 `Error() string` 메서드가 있는 인터페이스일 뿐이라 컴파일러는 함수가 어떤 오류를 반환할 수 있는지 알지 못합니다. `errors.Is()`나 `errors.As()`, `fmt.Errorf("%w")` 등은 모두 런타임 관례입니다. 반대로 Zig의 오류 집합은 유한하며 컴파일러가 추적합니다. 각 오류는 오버헤드 없는 16비트 정수일 뿐이지만, 그 때문에 추가 맥락을 담을 수 없습니다. Zig는 오류가 반환된 경로를 추적하는 error return trace로 이를 보완합니다. `error` 타입을 고치지 않고 `try`를 추가하면 문법만 간결해질 뿐 오류를 빠짐없이 처리하는지 검사할 수는 없습니다. 반대로 `error` 타입을 고치면 표준 라이브러리 전체와 기존 Go 프로그램이 모두 깨집니다. 그래서 `if err != nil`은 오래 남을 것입니다.

## [The Scheduler — Understanding the Go Runtime](https://internals-for-interns.com/posts/go-runtime-scheduler)

이 글은 “어떤 고루틴을 다음에 실행할까?”라는 질문에 답하고 수백만 고루틴을 소수의 운영체제 스레드에서 실행하게 해 주는 Go 런타임의 스케줄러를 설명합니다. 기반은 GMP 모델입니다. G는 고루틴으로, 운영체제 스레드의 1–8MB에 비해 겨우 2KB인 스택으로 시작합니다. M은 실제로 코드를 실행하는 운영체제 스레드입니다. P는 스케줄링 컨텍스트로, 고루틴을 최대 256개 담는 로컬 큐를 갖고 있으며 P의 개수는 `GOMAXPROCS`와 같습니다. P와 M을 분리해 두면 스레드 하나가 시스템 호출에 막혔을 때 다른 스레드로 P를 넘겨 나머지 고루틴을 계속 실행할 수 있습니다. 중앙 스케줄러 스레드가 없다는 점도 흥미롭습니다. 고루틴은 스스로 멈추고 채널의 대기열에 들어가며, 종료할 때도 재사용될 수 있도록 스스로 정리합니다.

`findRunnable()` 함수는 먼저 GC 작업을 찾고, 기아를 막기 위해 스케줄링 61회마다 전역 큐에서 고루틴 하나를 가져옵니다. 그다음 로컬 큐, 전역 큐, 네트워크 폴러 순서로 확인하고 마지막으로 다른 P의 작업을 절반 가져옵니다(work stealing). 할 일이 없는 스레드는 잠들기 전에 잠시 순환하며 작업을 찾습니다. 이렇게 스핀하는 스레드 수에는 한도가 있습니다. 글은 함수 진입 시 검사하는 협력적 선점과 `SIGURG` 신호를 통한 비동기 선점도 다룹니다. 저장할 상태가 아주 작아 고루틴 간 전환에는 약 50–100나노초만 걸리며, 운영체제 스레드 간 전환보다 10–40배 빠릅니다.

## [Go String Concatenation Performance Benchmark](https://www.winterjung.dev/en/string-concat-performance-benchmark-in-go/)

저자는 Go에서 문자열을 연결하는 여러 방식의 성능과 메모리 사용량을 비교합니다. `+`, `+=`, `fmt.Sprintf()`, `fmt.Sprint()`, `strings.Join()`, `bytes.Buffer`, 그리고 미리 할당하기 위해 `Grow()`를 호출하는 경우와 호출하지 않는 경우의 `strings.Builder`를 살펴봅니다. 측정은 흔한 두 시나리오로 나뉩니다. 여러 데이터 필드로 캐시 키를 만들 때처럼 문자열 수가 고정된 경우와, 쿼리 조건을 조합할 때처럼 문자열 수가 달라지는 경우입니다. 독자가 결과를 재현할 수 있게 전체 소스 코드와 벤치마크 코드를 공개했습니다.

결론은 꽤 분명합니다. 대부분의 측정 시나리오에서 `Grow()`를 호출한 `strings.Builder`와 `strings.Join()`이 가장 빠르고 메모리도 적게 썼습니다. 연결할 문자열이 적고 개수가 고정되어 있다면 간단한 `+` 연산자로 충분하며, `fmt.Sprintf()`는 눈에 띄게 느립니다. 문자열 256개를 연결하는 경우 선두의 두 방식은 메모리를 한 번만 할당하고 약 2.6–2.8마이크로초가 걸렸습니다. 루프에서 `+=`를 쓰는 방식은 문자열을 연결할 때마다 새 문자열을 만들기 때문에 37마이크로초 이상 걸리고 메모리를 약 185KB 사용했으며 할당도 255번 발생했습니다. 초보 개발자에게 주는 교훈은 루프에서 문자열을 연결할 때 `strings.Builder`나 `strings.Join()`을 쓰라는 것입니다.

## [Message Passing Is Shared Mutable State](https://causality.blog/essays/message-passing-is-shared-mutable-state/)

이 글은 메시지 전달(message passing)이 변경 가능한 공유 상태를 없애지 못하고 다른 곳으로 옮길 뿐이라고 주장합니다. Edward Lee는 2006년에 이미 “공유 메모리냐 메시지 전달이냐”는 양자택일이 성립하지 않는다고 봤습니다. 락에서 메시지로 조율 수단을 바꿔도 오류가 다른 형태로 나타날 뿐이기 때문입니다. “통신으로 메모리를 공유하라”는 Go의 철학은 가장 큰 실전 실험이 됐습니다. 2019년 Docker, Kubernetes, etcd, gRPC, CockroachDB의 동시성 오류 171건을 분석한 연구에 따르면, 고루틴이 멈추는 차단 오류의 약 58%가 메시지 전달에서 생겼습니다. Go의 내장 교착 상태 감지기는 실험한 차단 오류 21건 중 2건만 잡았습니다.

저자에 따르면 Go의 채널은 송신과 수신 끝점이 분리되지 않은 공유 동시성 큐입니다. 그래서 공유 상태에서 흔히 보는 오류가 모두 대응되는 형태로 나타납니다. 교착 상태, 고루틴 누수, 여러 고루틴이 동시에 읽을 때의 경쟁, 닫힌 채널에 값을 보내는 등의 프로토콜 위반이 그 예입니다. 대표적으로 Kubernetes에서는 타임아웃 이후 아무도 채널을 읽지 않아 자식 고루틴이 영원히 멈춘 버그가 있었습니다. 원소 하나를 담는 버퍼를 추가하는 것만으로 해결됐습니다. 완전히 격리된 프로세스를 쓰는 Erlang에서도 성능을 위해 추가한 공유 메모리인 ETS 테이블을 둘러싼 경쟁이 발견됐습니다.

## [Things I've Done with AI](https://sjer.red/blog/2026/built-with-ai/)

약 7년의 실무 경험에 7년의 독학 경험을 더한 저자는 프로그래밍에서 AI를 회의적으로 보다가 받아들이기까지의 과정을 들려줍니다. 한때 GitHub Copilot을 피하고 Cursor가 과대평가됐다고 생각했습니다. 아키텍처, 타입 시스템, 유지보수성을 중요하게 여겼기 때문입니다. 전환점은 왜 그런 요소가 필요한지 스스로 물어본 때였습니다. 업무에서 중요한 것은 사업에 가치를 더하는 일입니다. AI가 스스로 코드를 다룰 수 있을 만큼 테스트가 충분하다면 코드가 전통적인 의미에서 “아름다울” 필요는 없다고 봤습니다. 2025년 10월부터는 더 이상 직접 코드를 쓰지 않고 프롬프트를 작성하고 결과를 검토하기만 합니다.

9개월 동안 Cursor와 Claude Code로 개인 프로젝트를 열 개 넘게 마쳤습니다. 모든 프로젝트를 모노레포에 모으고, CI를 Buildkite와 Bazel로 옮겼으며, 여러 코딩 에이전트를 조율하는 Clauderon과 Discord 봇, 모바일 앱을 만들었습니다. 회사에서는 AI가 설계 문서 작성, 조사 도구 개발, 운영 자동화를 돕습니다. 제품 관리자가 요청하는 작은 작업은 이제 거의 비용 없이 처리할 수 있고, 남는 일은 코드 리뷰와 수동 테스트뿐입니다. 그래도 이 방식은 꽤 피곤하고, 테스트와 문서가 새 병목이 됐다고 인정합니다. 업계가 테스트 도구에 더 투자해야 한다는 생각입니다.

## [Pushing and Pulling: Three Reactivity Algorithms](https://jonathan-frere.com/posts/reactivity-algorithms/)

이 글은 데이터가 바뀌면 스스로 갱신되는 반응형 시스템을 만드는 알고리즘 세 가지를 비교합니다. 한 셀을 수정하면 그 셀에 의존하는 모든 셀을 다시 계산해야 하는 스프레드시트를 떠올리면 쉽습니다. 저자는 셀마다 최대 한 번만 다시 계산하는 효율성, 실제로 영향받은 셀만 갱신하는 세밀함, 서로 어긋난 중간 상태가 드러나지 않는 특성(glitchless), 동적 의존성 지원을 기준으로 삼습니다. 푸시(push) 방식에서는 각 노드가 자신에 의존하는 노드에 알리므로 갱신이 세밀합니다. 하지만 한 노드를 여러 번 계산할 수 있고 그래프 전체를 위상 정렬하지 않으면 중간 상태가 드러나기 쉽습니다. 풀(pull) 방식은 중첩 함수 호출의 연쇄와 비슷합니다. 중간 상태 불일치를 피하기 쉽고 추가 비용 없이 동적 의존성을 지원하지만, 어떤 노드가 바뀌었는지 몰라 많은 부분을 다시 계산하거나 무효화하기 어려운 캐시에 의존해야 합니다.

푸시와 풀을 결합하면 두 문제를 모두 해결할 수 있습니다. 푸시 단계에서는 순회 순서와 관계없이 영향받은 노드에 “dirty” 표시를 붙이고 갱신할 출력 노드의 목록을 기록하기만 합니다. 다음 풀 단계에서는 dirty 상태인 노드만 다시 계산한 뒤 깨끗한 상태로 표시합니다. 각 단계에서 노드마다 최대 한 번만 방문하므로, 갱신할 노드 수를 n으로 두면 복잡도는 O(n)이며 네 기준을 모두 충족합니다. 단, 입력이 다음으로 바뀌기 전에 풀 단계 전체를 끝내야 하므로 오래 실행되는 작업은 따로 처리해야 합니다.

### Bonus

**이미지:**
![Git Workflow: Essential Commands](https://substackcdn.com/image/fetch/$s_!Fevp!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Feb1ae3fa-80a7-464d-97a2-869170caaa2f_2360x2960.png)
![How can Cache Systems go wrong?](https://substackcdn.com/image/fetch/$s_!huHJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9262eb79-a1cc-4308-8f72-01fdf91e429d_1388x1782.jpeg)
![Top Cyber Attacks Explained](https://substackcdn.com/image/fetch/$s_!7p1w!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd5ebb98a-9f98-4c32-9268-2d14086569d8_2360x2960.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*

---
title: "Newsletter #80"
date: 2026-02-03
tags: ["AI-Assisted", "Newsletter", "AI Agents", "Go", "Databases", "Developer Tools", "IntelliJ IDEA"]
categories: ["Newsletter"]
---

*Newsletter #80을 즐겨 주세요.*

## [The Agent Skills Directory](https://www.skills.sh/)

Skills.sh는 AI 에이전트용 스킬을 모아 놓은 공개 디렉터리입니다. 각 스킬은 UI 설계 절차, React와 Next.js의 모범 사례, 코드 리뷰나 디버깅 방법처럼 특정 역량을 묶어 제공합니다. 명령어 하나로 에이전트에 설치할 수 있습니다. 덕분에 에이전트는 작업할 때마다 처음부터 방법을 찾을 필요 없이 표준화된 업무 절차를 활용할 수 있습니다.

사이트는 누적 설치 수를 기준으로 스킬 순위를 매기고, 최근 24시간 동향과 주목받는 스킬도 소개합니다. 사용자는 필요에 맞는 스킬을 쉽게 찾아 고를 수 있습니다. 생태계는 커뮤니티 중심으로 운영됩니다. Vercel, Anthropic, Expo, Supabase 같은 곳에서 만든 스킬 모음이 있고, 누구나 스킬을 만들어 기여하고 공유할 수 있습니다. 초보 개발자가 코딩과 테스트부터 배포와 운영까지 AI 에이전트에 필요한 역량을 더하기 편리한 곳입니다.

## [Results from the 2025 Go Developer Survey](https://go.dev/blog/survey2025)

Go 개발팀은 5,379명이 참여한 2025년 설문 조사 결과를 발표했습니다. 핵심 결과는 세 가지입니다. 첫째, Go 개발자는 모범 사례를 파악하고 적용하며 표준 라이브러리를 최대한 활용할 수 있도록 더 많은 지원을 원합니다. 언어와 도구 모음에 더 현대적인 기능이 추가되기를 바라기도 합니다. 둘째, 대다수가 정보를 찾거나 반복적인 코드를 작성하는 데 AI 코딩 도구를 사용했지만 만족도는 보통 수준에 그쳤습니다. 셋째, 예상보다 많은 응답자가 `go build`, `go run`, `go mod` 같은 기본 명령의 문서를 자주 다시 확인합니다. `go` 명령의 도움말을 개선할 여지가 크다는 뜻입니다.

응답자의 91%가 Go로 일하는 데 만족했고, 거의 3분의 2는 “매우 만족”한다고 답했습니다. 이 수치는 2019년부터 안정적으로 유지됐습니다. 가장 큰 어려움 세 가지는 Go의 관용적인 방식(idiom)에 맞춰 코드 작성하기, 다른 언어에서 익숙한 기능의 부재, 신뢰할 만한 모듈 찾기입니다. AI 도구는 53%가 매일 사용하지만 “매우 만족”하는 비율은 13%뿐입니다. 생성된 코드가 실행되지 않거나 품질이 낮은 경우가 많기 때문입니다. 주된 용도는 여전히 명령줄 도구와 API 서비스이며 55%가 둘 다 개발합니다. 3분의 1 넘게 클라우드 인프라 도구를 만들고, 11%는 머신러닝 모델이나 도구 또는 에이전트를 다룹니다. 개발 환경으로는 60%가 macOS, 58%가 Linux를 쓰며, 96%가 Linux 기반 시스템에 배포합니다.

## [An Honest Review of Go](https://benraz.dev/blog/golang_review.html)

Rust를 쓰던 저자가 작은 프로젝트에서 몇 달 동안 Go를 사용한 뒤 첫인상을 공유합니다. 가장 두드러지는 장점은 동시성 처리입니다. 고루틴과 채널이 언어에 내장되어 쓰기 쉽고, 다른 동시성 모델에서 흔히 겪는 “함수 색깔” 문제(colored functions)도 피할 수 있습니다. 타입 시스템은 의도적으로 단순하게 유지되어 복잡한 상속 트리가 없습니다. 구조체 임베딩은 실질적으로 문법을 간소화하는 장치일 뿐입니다. 타입이 인터페이스를 구현한다고 명시적으로 선언할 필요가 없어 `Printf` 같은 함수나 템플릿 라이브러리를 매크로 없이 쉽게 작성할 수 있습니다. 저자는 간결한 문법과 이름의 첫 글자가 대문자인지 소문자인지에 따라 접근 범위를 정하는 규칙도 마음에 들어 합니다.

반면 Go에는 뚜렷한 단점이 있습니다. 제대로 된 열거형(enum)이 없어 상수와 `iota`로 대신해도 값이 정해진 집합에 속한다고 보장할 수 없고, `switch` 문도 모든 경우를 다뤘는지 검사하지 않습니다. 진정한 불변성도 부족합니다. `const`는 컴파일할 때 확정되는 값만 받을 수 있고, `var`로 선언해 패키지 외부로 공개한 변수는 누구나 수정할 수 있습니다. 마지막으로 `error` 타입은 `Error()` 메서드 하나를 가진 인터페이스라 오류의 세부 정보가 가려지기 쉽습니다. `errors.Is`/`errors.As`로 검사할 수 있지만 저자는 여전히 Go의 오류가 Rust의 enum과 합 타입(sum type)보다 덜 유용하다고 봅니다.

## [The challenges of soft delete](https://atlas9.dev/blog/soft-delete.html)

테이블에 `archived_at`이나 `deleted` 열을 추가하는 소프트 삭제는 처음에는 간단해 보이지만 시간이 지날수록 복잡해진다고 저자는 말합니다. 보관한 레코드의 99%는 다시 읽지 않아 데이터베이스에 쓰이지 않는 데이터가 쌓입니다. 모든 쿼리와 인덱스에서 이런 레코드를 빠뜨리지 않고 제외해야 하며, 데이터 마이그레이션에서는 오래된 레코드까지 고려해야 합니다. 외부 시스템을 호출해야 할 수도 있어서 레코드를 복원하는 일도 `archived_at = null`로 설정하는 것만큼 단순하지 않습니다.

저자는 PostgreSQL에서 보관 데이터와 사용 중인 데이터를 분리하는 대안 세 가지를 제안합니다. 첫째는 애플리케이션 계층에서 보관하는 방법입니다. 삭제할 때 이벤트를 발행해 별도 서비스가 데이터를 보관하게 하면 데이터베이스가 깔끔해지지만, 오류가 나면 데이터를 잃기 쉽고 인프라도 추가로 필요합니다. 둘째는 트리거를 사용해 삭제하기 전에 행을 JSON 형식으로 보관 테이블에 복사하는 방법입니다. 기본 테이블을 깔끔하게 유지하고 정리하기 쉽습니다. 셋째는 Debezium 같은 도구를 사용해 선행 기록 로그(WAL)에서 변경 데이터 캡처(CDC)를 하는 방법입니다. 애플리케이션 코드를 수정할 필요는 없지만 운영이 복잡하고, 소비 측 처리가 느리면 주 서버의 디스크가 가득 찰 수 있습니다. 저자는 DELETE 명령을 처리하지 않는 복제본이라는 미검증 아이디어도 언급합니다. 새 프로젝트를 시작한다면 설정이 쉽고 추가 인프라가 필요 없으며 필요할 때 보관 테이블을 조회할 수 있는 트리거 방식을 택하겠다고 합니다.

## [I got paid minimum wage to solve an impossible problem.](https://tiespetersen.substack.com/p/i-got-paid-minimum-wage-to-solve)

저자는 Albert Heijn 슈퍼마켓의 바닥을 쓸며 아르바이트하던 컴퓨터 과학 전공 학생이었습니다. 그는 빗자루질만 하는 대신 매장 도면을 격자 그래프로 바꾸고 Processing으로 시각 편집기를 만들었습니다. C++로는 2-opt 변환을 곁들인 모의 담금질(simulated annealing)을 사용해 동선을 최적화하는 프로그램을 작성했습니다. 본질적으로 외판원 문제의 변형입니다. 처음 나온 “최적” 동선은 거리가 거의 최단이었지만 아무도 따라갈 수 없는 급회전이 가득해 전혀 쓸모없었습니다. 알고리즘은 시킨 일을 제대로 했고, 문제가 잘못 설정되어 있었습니다. 비용 함수에 “회전 페널티”를 추가하자 동선이 조금 길어져도 부드러워지고 실제로 따라갈 수 있게 됐습니다. 페널티를 조정하는 일은 순수한 효율과 현실적인 사용성 사이에서 균형을 잡는 일이었습니다.

저자는 이 교훈을 여러 분야로 확장합니다. 소셜 미디어 알고리즘은 행복이 아니라 참여도를 최적화합니다. 추천 시스템은 사용자가 음모론을 6시간 내내 볼 만큼 시청 시간을 최적화합니다. 대규모 언어 모델은 정확성이 아니라 자신 있게 들리는 답변에 최적화되고, 기업은 환경과 윤리를 외면한 채 이윤을 최적화합니다. 잘못된 문제를 풀고 있다면 기술적으로 정확해도 의미가 없으므로, 처음부터 무엇을 최적화할지 정하는 일이 가장 중요하다는 것이 핵심입니다.

## [Command completion (..) in IntelliJ IDEA](https://foojay.io/today/command-completion-intellij-idea/)

명령 완성(command completion)은 익숙한 코드 완성을 확장한 IntelliJ IDEA의 새 기능입니다. 단축키를 외우지 않아도 편집기에서 바로 IDE 동작을 찾아 실행할 수 있습니다. `.`을 한 번 입력하면 API 제안과 접미사 완성 옆에 현재 맥락에 맞는 명령이 나타납니다. `..`을 입력하면 명령 목록만 표시되며 그 안에서 검색할 수 있습니다. `Alt+Enter`보다 다양한 선택지로 오류와 경고를 수정하거나, 빈 줄에서 코드 서식을 다시 지정하고 import를 최적화하는 등 파일 단위 작업을 할 수 있습니다. 클래스, 메서드, 필드, `toString()`을 생성하거나, 현대적인 Java 기능을 활용하도록 클래스를 record로 변환하는 것도 가능합니다.

코드 탐색, `..rename`을 통한 이름 변경, 메서드 추출, 지역 변수 생성, JavaDoc 추가에도 사용할 수 있습니다. 읽기 전용 파일에서 쓰려면 설정에서 관련 옵션을 켜면 됩니다. 일부 명령은 별칭을 지원해 `..rename` 대신 `..change name`을 써도 되므로 정확한 이름을 외울 필요가 없습니다. 명령 완성은 단축키, 접미사 완성, 라이브 템플릿을 대체하는 것이 아니라 보완합니다. 작업 흐름을 유지하면서 어떻게 할지가 아니라 무엇을 하고 싶은지에 집중할 수 있고, 지금까지 몰랐던 강력한 기능을 발견할 수도 있습니다.

### Bonus

**이미지:**
![The Must-Know Fundamentals of Distributed Systems](https://substack-post-media.s3.amazonaws.com/public/images/8d53556e-5fbc-4ceb-ac64-cc5f3b211c5d_2250x2624.png)
![What Happens When You Enter Google.com](https://substackcdn.com/image/fetch/$s_!yb_V!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F16cec58a-02f8-4daf-8669-d1208ac5fc18_2360x2960.jpeg)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!LIIv!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F631f49cf-2eff-4941-ba22-b2c482eb24ec_2360x2960.png)
![Symmetric vs. Asymmetric Encryption](https://substackcdn.com/image/fetch/$s_!gxq4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F11498f7e-5457-425f-9d50-90f5ebc31187_2360x2960.jpeg)
![Network Troubleshooting Test Flow](https://substackcdn.com/image/fetch/$s_!XFaF!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5140ecd2-ac9e-46d1-bde6-00f727309778_800x1003.jpeg)


**동영상:**
[What Are AI Agents & How Do They Work?](https://www.youtube.com/watch?v=oP6DS_x5K0Y)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*

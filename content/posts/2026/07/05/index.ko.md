---
title: "Newsletter #117"
date: 2026-07-05
tags: ["AI-Assisted", "Newsletter", "Performance", "Go", "PostgreSQL", "Security", "Linux"]
categories: ["Newsletter"]
---

*Newsletter #117을 즐겨 주세요.*

## [Should you normalize RGB values by 255 or 256?](https://30fps.net/pages/255-vs-256-division/)

Pekka Väänänen은 사소해 보이지만 이미지 처리에서 논란이 잦은 질문을 파고듭니다. 8비트 RGB 색상 값을 실수로 바꿀 때 255로 나눌지, 반 스텝을 더한 뒤 256으로 나눌지입니다. 익숙한 `img / 255.0`은 0을 0.0으로, 255를 1.0으로 대응시킵니다. 완전한 검정과 흰색이 원래 의미를 그대로 유지하므로 후속 처리 코드에서 쓰기 편합니다. 다른 방법인 `(img + 0.5) / 256.0`은 각 값을 양자화 구간의 한가운데에 놓습니다. 양자화 모델에 더 잘 맞고 이론적인 복원 오차도 조금 작지만, 데이터를 기록하고 읽는 양쪽 단계를 모두 제어할 때만 그렇습니다.

저자의 실용적인 결론은 외부에서 받은 이미지는 255로 나누라는 것입니다. 양 끝의 양자화 구간이 좁다는 점, 부동소수점이 모든 값을 정확하게 표현하지 못한다는 점, 정밀도를 조금 낭비하는 듯하다는 점 등 255로 나누는 방법에 대한 흔한 반론은 실무에서 큰 문제가 아닙니다. 반면 255 관례에 따라 양자화한 이미지를 256으로 나누면 오차가 늘고 코드가 8비트 범위에 의존할 수 있습니다. 실제로 위험한 오류는 한 관례의 인코딩과 다른 관례의 디코딩을 섞는 것입니다. 따라서 이미지 저장과 읽기 전 과정을 제어하고, 0을 정확히 0.0으로 바꿀 필요가 없으며, 모든 구성 요소가 같은 규칙을 쓰는 폐쇄형 시스템에서만 256을 고려하는 것이 좋습니다.

## [Jira is Turing-Complete](https://seriot.ch/computation/jira.html)

Nicolas Seriot는 Jira에 관한 익숙한 농담을 진지한 증명으로 바꿉니다. Jira Automation으로 튜링 완전하다고 증명된 계산 모델인 민스키 레지스터 머신을 시뮬레이션할 수 있다는 것입니다. 저자의 구현에서 각 레지스터는 Bug나 Task 같은 특정 유형으로 연결된 이슈의 개수입니다. 명령 포인터는 Epic의 현재 상태이고, 명령 테이블은 자동화 규칙의 집합이며, 한 스텝은 자동화가 일으키는 상태 전이 한 번입니다. 연결된 이슈를 생성하고 삭제하고 확인하는 것만으로 Jira는 `INC`, `DEC`, 조건 분기를 표현합니다.

가장 단순한 예는 덧셈입니다. `TODO`, `DEV`, `PROD` 같은 상태를 사용해 레지스터 A의 Bug 개수를 전부 레지스터 B의 Task 개수로 옮깁니다. A에 Bug가 남아 있으면 규칙이 Bug 하나를 삭제하고 B를 증가시키는 상태로 전환합니다. A가 0이면 종료 상태로 넘어갑니다. 저자는 이슈 유형을 바꿔 감소와 증가를 한 번에 처리하는 방법으로 피보나치 프로그램을 레지스터 세 개와 상태 세 개로 줄입니다. 프로그램은 Jira Cloud의 자동화 체인 깊이 한도에 도달할 때까지 실행되며, 그 뒤에는 운영자가 다시 실행해야 합니다. 모든 물리적 컴퓨터에도 한계가 있으므로 이런 할당량 제한이 증명을 부정하지는 않습니다. 이 글의 요지는 Jira에서 프로그래밍하라는 것이 아니라, 복잡한 자동화가 상태, 메모리, 분기, 루프를 갖춘 프로그램의 형태를 띤다는 점입니다.

## [USB for Software Developers: An introduction to writing userspace USB drivers](https://werwolv.net/posts/usb_for_sw_devs/)

WerWolv는 전기 신호를 깊이 공부하거나 운영체제 커널 코드를 쓰지 않고 장치와 통신하려는 개발자를 위한 USB 입문 글을 썼습니다. 글 전체에서 부트로더 모드의 Android 휴대전화를 예로 사용합니다. Fastboot 프로토콜이 단순하고 문서가 잘 갖춰져 있으며, 운영체제가 대개 자동으로 드라이버를 바인딩하지 않기 때문입니다. 먼저 `lsusb`로 `VID`, `PID`, 장치 클래스, 바인딩된 드라이버를 확인한 뒤 `libusb` 라이브러리로 사용자 공간에서 장치를 찾아 엽니다.

글에서 가장 가치 있는 부분은 USB 개념을 실제 코드와 연결하는 방식입니다. 장치를 열거할 때 호스트는 제어 엔드포인트 `0x00`을 통해 `GET_STATUS`, `GET_DESCRIPTOR` 같은 표준 요청을 보냅니다. 디스크립터를 읽어 장치가 어떤 구성, 인터페이스, 엔드포인트를 제공하는지 파악합니다. 엔드포인트는 통신 포트처럼 생각할 수 있지만, USB에서는 항상 호스트가 먼저 요청하고 장치가 자발적으로 데이터를 보내지는 않습니다. 저자는 Control, Bulk, Interrupt, Isochronous 네 전송 유형을 설명하고, `IN`과 `OUT`은 항상 호스트 기준이라고 짚습니다. 마지막으로 프로그램이 Bulk OUT 엔드포인트로 Fastboot 명령 `getvar:version`을 보내고, Bulk IN 엔드포인트로 `OKAY0.4` 응답을 받습니다. 프로토콜이 명확한 장치라면 `libusb`를 사용한 사용자 공간 드라이버 작성은 까다로운 커널 개발보다 소켓 프로그래밍에 가깝다는 교훈입니다.

## [Everything you need to know about Sourcemaps](https://neciudan.dev/everything-you-need-to-know-about-sourcemaps)

Neciu Dan은 소스맵이 디버깅에 필수적인 동시에 소스 코드를 노출할 위험도 있다고 설명합니다. 번들링을 마치면 브라우저는 합쳐지고 축소되며 변수 이름까지 바뀐 코드를 실행합니다. 그래서 `bundle.min.js:1:48211` 같은 오류 위치는 그대로는 거의 의미가 없습니다. 소스맵은 축소된 코드의 각 위치를 원래 파일, 줄, 열, 이름에 연결하는 JSON 파일로, 스택 트레이스를 다시 읽을 수 있게 합니다. 하지만 `.map` 파일이 공개되면 바로 그 `sources`, `names`, `mappings`, 특히 `sourcesContent` 필드에 디렉터리 구조, 모듈 이름, 주석, API 엔드포인트, 심지어 원본 코드 전체가 드러날 수 있습니다.

핵심은 코드 축소가 소스 코드를 보호해 주지 않는다는 점입니다. 프로덕션 번들이 `sourceMappingURL`이나 HTTP 헤더 `SourceMap`으로 소스맵을 가리키고 서버가 접근을 허용하면 DevTools나 `curl`로 누구나 내려받을 수 있습니다. 저자는 2025년 Apple의 웹 App Store, 거의 60MB짜리 `cli.js.map`이 들어 있던 npm 패키지 `@anthropic-ai/claude-code` 2.1.88 등 실제 사례를 듭니다. 이런 일은 대개 복잡한 공격 기법이 아니라 빌드 설정 실수 하나에서 비롯된다는 것입니다. 방지하려면 필요 없는 프로덕션 소스맵은 끄고, 필요한 소스맵은 Sentry로 따로 올립니다. 숨김 소스맵은 링크만 없앨 뿐 접근은 차단하지 않으므로, 서버에서 `.map` 접근을 막고 빌드 산출물과 npm 패키지에서 `.map` 파일을 제외합니다. 또한 CI/CD나 `npm pack` 이후에 검사 단계를 추가해 소스맵이 포함된 릴리스를 차단합니다.

## [Extended Statistics in Postgres](https://www.valerieparhamthompson.com/posts/extended-statistics-postgres/)

Valerie Parham-Thompson은 기본 통계에 드러나지 않는 열 사이의 관계를 확장 통계가 반영해 Postgres 쿼리 플래너의 추정치를 개선하는 방법을 설명합니다. 플래너는 `pg_class`와 `pg_stats` 같은 내부 통계 테이블을 바탕으로 행 수, 고유 값 수, 히스토그램, 빈도를 추정합니다. 하지만 이 통계는 주로 열 하나씩을 보므로 필터 조건이 서로 독립적이라고 암묵적으로 가정합니다. 예를 들어 `zip='91605'`이면 거의 확실히 `state='CA'`이지만, 플래너는 두 조건의 확률을 독립 변수처럼 곱합니다. 그 결과 실제보다 훨씬 적은 행을 예상해 비효율적인 쿼리 계획을 고릅니다.

글은 확장 통계 세 종류를 다룹니다. `dependencies`는 우편번호가 주를 거의 결정하는 것처럼 열 사이의 의존 관계를 설명합니다. `CREATE STATISTICS ... (dependencies)`와 `ANALYZE`를 실행하면 예상 행 수가 실제에 훨씬 가까워집니다. `mcv`는 여러 열에서 자주 함께 나오는 값 조합을 저장해 범주와 하위 범주를 조합한 `WHERE` 조건 등에 유용합니다. `ndistinct`는 여러 열을 기준으로 `GROUP BY`할 때 열별 고유 값 수를 곱하는 대신 그룹 수를 추정하도록 돕습니다. 실무적인 교훈은 이렇습니다. 데이터에서 서로 연관된 열을 알고 있다면 인덱스 추가만 생각하지 말고 확장 통계로 그 관계를 플래너에 알려 주세요.

## [Finding a needle in a 4 GB haystack: from 0.75 GB/s to 49 GB/s in Go](https://segflow.github.io/post/fast-file-search-go/)

Assel Meher는 Go의 파일 읽기와 스캔 성능을 분석하려고 의도적으로 단순한 문제를 택합니다. 거의 전부 0인 4GiB 파일의 끝에서 0이 아닌 `int64` 하나를 찾는 일입니다. 파싱이나 복잡한 알고리즘이 없으므로 Go 런타임, 표준 라이브러리, 시스템 호출, 페이지 캐시, 메모리, `mmap`, `pread`, 멀티스레딩, SIMD에 각각 실제로 드는 비용이 드러납니다. 처음에는 `os.ReadFile`로 읽고 `range`로 바이트를 하나씩 순회했습니다. 4GiB를 할당하고 복사하는 동시에 각 바이트를 처리하므로 약 0.75GB/s에 그쳤습니다. `bufio.ReadByte`도 바이트마다 함수를 호출해야 해 별로 낫지 않았습니다.

첫 번째 큰 개선은 바이트별 비용을 없앤 결과였습니다. 1MiB 블록으로 읽고 `uint64` 단위로 스캔하니 13GB/s를 넘었습니다. `mmap`이 무조건 빠른 것은 아닙니다. 복사를 피하더라도 각 페이지에 접근할 때 발생하는 마이너 페이지 폴트가 100만 건을 넘습니다. 병렬화로 성능이 좋아졌고 병렬 `pread`가 병렬 `mmap`을 크게 앞섰습니다. 블록 단위 순차 복사가 대량의 페이지 폴트보다 저렴해, 페이지 폴트 경합이 있는 mmap은 약 28GB/s에서 정체했습니다. AVX2나 Go 1.26의 `simd/archsimd` 패키지로 SIMD를 적용하면 스캔 루프의 비용은 거의 사라집니다. 하지만 메모리 대역폭 한계에 닿으면 읽기 전략과 병렬 처리 수준이 성능을 좌우합니다. Ryzen 5 9600X/WSL2에서 캐시를 예열한 뒤 병렬 `pread`와 SIMD를 함께 쓰니 약 49GB/s를 기록했습니다. 더 빨라지려면 읽는 데이터를 줄이거나 하드웨어를 바꾸는 방법밖에 없습니다.

## [HTTP caching, a refresher](https://danburzo.ro/http-caching-refresher/)

Dan Cătălin Burzo는 RFC 9111을 다시 읽어 현대 HTTP 캐싱의 주요 개념을 정리합니다. 캐시에는 브라우저의 개인 캐시뿐 아니라 클라이언트와 원본 서버 사이의 프록시, CDN, Varnish 같은 공유 캐시도 포함됩니다. 핵심은 `Cache-Control` 헤더입니다. `max-age`, `s-maxage`, `no-cache`, `no-store`, `private`, `public`, `must-revalidate`, `stale-while-revalidate`, `stale-if-error` 같은 지시문은 응답의 저장 여부를 정합니다. 응답의 경과 시간을 `max-age`, `s-maxage`, `Expires` 또는 `Last-Modified` 기반 추정값과 비교해 언제까지 “신선한지”, 언제 재검증해야 하는지, 공유 캐시가 `Authorization` 헤더를 포함한 요청의 응답을 보관해도 되는지도 결정합니다.

저자는 혼동하기 쉬운 세부 사항도 설명합니다. 만료된 응답을 꼭 버릴 필요는 없습니다. 캐시는 `If-None-Match`에 `ETag`를 넣거나 `If-Modified-Since`에 `Last-Modified` 값을 넣어 조건부 요청을 보낼 수 있습니다. `304 Not Modified`를 받으면 본문을 다시 내려받지 않아도 됩니다. `Vary` 헤더는 `Accept-Language` 같은 헤더를 캐시 키에 포함하지만 값이 너무 다양하면 캐시 효율이 떨어질 수 있습니다. 반대로 `No-Vary-Search`는 콘텐츠에 영향을 주지 않는 쿼리 매개변수를 무시합니다. 마지막 부분은 브라우저의 일반 새로고침과 강제 새로고침, `immutable`의 역할을 비교합니다. `public`, `s-maxage`, `must-revalidate`를 잘못 쓰면 공유 캐시가 인증된 요청의 응답을 저장할 수 있으므로, 이를 막아야 할 때는 `private`를 사용하라고 경고합니다. 서버나 CDN을 운영하거나 자체 클라이언트를 작성하는 사람 모두에게 복습하기 좋은 글입니다.

## [How to Use ss as a Replacement for netstat to View IPv4 Sockets](https://oneuptime.com/blog/post/2026-03-20-ss-replacement-netstat-ipv4-sockets/view)

Nawaz Dhandala는 Linux에서 소켓을 확인할 때 오래된 `netstat`를 대체할 현대적인 도구로 `ss`를 소개합니다. 커널에 소켓 정보를 직접 질의하는 `ss`는 훨씬 빠르며, 연결이 수천 개 있는 바쁜 서버에서 특히 차이가 납니다. 글은 `-4` 플래그를 사용한 IPv4에 초점을 맞춥니다. TCP, UDP, raw 소켓 전체 또는 TCP 연결만 보기, 수신 대기 중인 포트 보기, 권한이 있을 때 프로세스 이름과 PID 보기, `state established` 같은 상태로 필터링하기, `dport = :443` 같은 표현식으로 포트를 필터링하기, `src 192.168.1.100` 같은 주소로 필터링하기, `ss -s`로 전체 통계 보기 등 자주 쓰는 명령을 소개합니다. `-t`, `-u`, `-l`, `-n`, `-p` 플래그는 각각 TCP, UDP, 수신 대기 소켓, 숫자 형식 표시, 프로세스 정보에 해당합니다.

가장 유용한 부분은 `netstat`와 `ss`의 명령 대조표입니다. 익숙한 `netstat -an`, `netstat -tnp`, `netstat -tlnp`는 거의 그대로 `ss -an`, `ss -tnp`, `ss -tlnp`로 옮길 수 있습니다. 일상적인 문제 진단에서 `ss -4tulnp`는 수신 대기 중인 IPv4 TCP와 UDP 소켓 및 해당 프로세스를 확인하는 가장 간결한 명령입니다. 활성 IPv4 TCP 연결은 `ss -4tn state established`로 확인할 수 있습니다. Linux 운영에 쓰기 좋은 간결한 참고 자료입니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*

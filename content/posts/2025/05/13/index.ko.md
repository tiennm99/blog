---
title: "Newsletter #26"
date: "2025-05-13"
tags: [ "AI-Assisted", "Software Design", "Java", "Structured Concurrency", "Git", "Local Development", "AI Agents" ]
categories: [ "Newsletter" ]
---

*Newsletter #26을 즐겨 주세요.*

## [The Philosophy of Software Design – with John Ousterhout](https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design)

The Pragmatic Engineer 팟캐스트의 이 회차에서 Stanford University 교수이자 *A Philosophy of Software Design*의 저자인 John Ousterhout는 AI 시대에 소프트웨어 설계가 더욱 중요해진 이유를 설명합니다. 그는 오늘날의 AI 코드 생성 도구를 "전술적 회오리바람"(tactical tornado)에 빗댑니다. 코드를 매우 빠르게 만들어 내지만 기술 부채를 남기기 쉽고, 상위 수준의 설계는 여전히 사람이 맡아야 합니다. 그가 보는 소프트웨어 설계의 본질은 분해입니다. 복잡한 시스템을 각자 독립적으로 만들 수 있는 작은 단위로 나눕니다. 그는 결정을 내리기 전에 다른 방안을 하나 더 검토하는 "두 번 설계하기"도 권합니다. 둘째 방안이 훨씬 나을 때가 많기 때문입니다.

Ousterhout는 여러 면에서 Robert Martin의 Clean Code와 의견이 다릅니다. 버그를 고치는 경우를 제외하면 테스트 주도 개발(TDD)이 개발자의 관심을 전체 아키텍처보다 작은 세부 사항에 쏠리게 한다고 봅니다. 메서드를 지나치게 잘게 나누면 인터페이스가 복잡해지므로 인터페이스가 단순한 "깊은 모듈"을 우선해야 합니다. 인터페이스와 멤버 변수의 의미를 설명하는 주석도 필요하다고 봅니다. Stanford에서는 글쓰기를 가르치듯 코드를 꼼꼼히 리뷰하고 학생들의 작업을 서로 비교하며 설계를 가르칩니다. 현재는 Homa 전송 프로토콜을 구현해 Linux 커널에 기여하고 있습니다. 주니어 개발자가 들어 볼 만한 이야기입니다.

## [20 years of Git. Still weird, still wonderful](https://blog.gitbutler.com/20-years-of-git)

GitHub와 GitButler를 공동 창립한 Scott Chacon은 Git의 20주년을 맞아 이 도구의 역사를 돌아봅니다. 2005년 Linus Torvalds는 Linux 커널 커뮤니티가 패치와 tarball로 협업하던 방식을 개선하기 위해 Git을 "멍청한 콘텐츠 추적기"로 만들었습니다. 첫 커밋은 `write-tree`, `commit-tree` 같은 저수준 도구 일곱 개뿐이어서 쓰기 불편했습니다. 초창기 Git은 주로 내부의 "배관"(plumbing)을 맡았고, 사용하기 편한 인터페이스(porcelain)는 Cogito 같은 셸 스크립트 모음에서 제공했습니다. 익숙한 명령 중 많은 것이 자연스럽게 생겨났습니다. 최초의 `git log`는 `git-rev-list`의 결과를 페이저에 넘기는 세 줄짜리 스크립트였고, "rebase"라는 개념은 Junio와 Linus가 2005년에 작업 흐름을 논의하면서 나왔습니다.

저자는 자신의 경험도 이야기합니다. 안내 문서를 쓰고 GitHub를 공동 창립하기 전에는 Git의 원래 설계 철학대로 광고용 화면에 콘텐츠를 배포하는 시스템으로 Git을 썼습니다. 병합 전략인 "octopus merge"라는 이름이 GitHub의 마스코트 Octocat에 영감을 줬다는 이야기도 나옵니다. 20년이 지난 지금 Git은 소프트웨어 개발 업계를 지배하면서도 "별나고도 멋진" 모습을 간직하고 있습니다. 명령 문법은 독특하고 그 아래의 아키텍처는 아주 강력합니다.

## [A Modest Critique of Optional Handling](https://mccue.dev/pages//4-5-25-optional-critique)

Ethan McCue는 많은 Java 개발자가 원래 `null`을 반환하던 메서드를 리팩터링할 때 `java.util.Optional`을 적절하지 않게 사용하는 방식을 분석합니다. 그의 설명에 따르면 `Optional`은 스트림 연산 체인과 API 설계에서 가장 유용합니다. `null`이라는 개념을 완전히 대체하는 데 쓰기에는 맞지 않습니다. 흔한 조언은 `.isPresent()`/`.get()`을 피하고 `.map()`이나 `.ifPresent()`를 쓰라는 것입니다. 하지만 이 방식은 체크 예외를 처리하거나 여러 `Optional` 값을 한꺼번에 조합하거나 람다 안에서 지역 변수를 바꿀 때 곧 어려움에 부딪힙니다. `.ifPresent()` 호출을 중첩하면 들여쓰기도 깊어져 코드를 읽기 어려워집니다.

저자가 제안하는 해법은 간단합니다. `.orElse(null)`로 `Optional`을 null을 담을 수 있는 지역 변수로 바꾼 다음 기존 방식대로 null을 검사합니다. 정적 분석 도구가 지역 변수를 더 잘 추적할 수 있고, 체크 예외가 더는 걸림돌이 되지 않으며, 값이 없을 가능성도 사용하는 각 지점에서 명확하게 드러납니다. 변환 예제와 함께, 주니어 개발자에게 ".isPresent/.get을 피하라"는 규칙을 기계적으로 따르기보다 명확하고 유지보수하기 쉬운 방식을 고르라는 교훈을 줍니다.

## [Project Loom: Structured Concurrency in Java](https://rockthejvm.com/articles/structured-concurrency-in-java)

Rock the JVM의 Riccardo Cardin은 Project Loom의 일부인 구조적 동시성(structured concurrency)을 자세히 안내합니다. 예제는 Java 23에서 `--enable-preview` 옵션을 켜고 실행합니다. 먼저 기존 `ExecutorService` 방식의 약점을 설명합니다. 상위 작업이 실패해도 하위 작업이 계속 실행되어 스레드가 누수되고 리소스가 낭비될 수 있습니다. 구조적 동시성은 코드의 문법 구조와 동시 실행 구조를 일치시키는 것으로 이 문제를 해결합니다. 상위 작업이 스코프를 벗어나려면 모든 하위 작업이 끝나야 합니다.

글의 중심인 `StructuredTaskScope` 클래스는 `AutoCloseable`을 구현하므로 try-with-resources에서 쓸 수 있습니다. `fork()`로 하위 작업을 만들고, `join()`으로 스코프 정책에 따라 기다리며, `shutdown()`으로 아직 끝나지 않은 작업에 인터럽트를 요청합니다. 작업 취소는 협력적으로 이루어집니다. 스코프를 닫을 때도 상위 스레드는 하위 작업이 끝날 때까지 기다립니다. 저자는 기본 제공 정책인 `ShutdownOnFailure`와 `ShutdownOnSuccess`를 사용해 GitHub API에서 사용자 정보와 저장소 목록을 병렬로 가져오는 클라이언트 애플리케이션을 보여 줍니다. 이어서 `StructuredTaskScope`를 상속하고 `handleComplete()`를 재정의해 자체 정책을 만들고, 협력적 스레드 인터럽트로 `par()`, `race()`, `timeout()` 같은 유틸리티 함수와 중첩된 상위·하위 작업 트리를 구현하는 방법을 설명합니다. 현대 Java에서 더 안전하고 이해하기 쉬운 동시 프로그래밍을 익힐 수 있는 자료입니다.

## [Go's HTTP Server Patterns in Java 25](https://mccue.dev/pages/4-5-25-go-http-server)

Ethan McCue는 Java 25로 간단한 위키를 만들며 현대 Java에서도 Go와 비슷한 방식으로 HTTP 서버를 작성할 수 있음을 보여 줍니다. 텍스트 파일로 저장하는 페이지를 만들고, 보고, 편집할 수 있는 애플리케이션입니다. JDK에 포함된 `jdk.httpserver` 모듈을 기반으로 합니다. `dev.mccue.jdk.httpserver` 라이브러리가 제공하는 `Body` 추상화로 응답을 간결하게 반환하고, JMustache로 HTML 화면을 Java 코드와 분리하며, `dev.mccue.urlparameters`로 폼 데이터를 파싱합니다.

저자는 `save()`와 `load()` 메서드를 갖춘 `Page` record로 페이지를 저장하고 읽습니다. 보기, 편집, 저장에는 별도 핸들러를 만들고 사용자가 아직 만들어지지 않은 페이지를 열면 302 응답으로 리디렉션합니다. 표준 라이브러리와 몇 가지 작은 라이브러리만으로 무거운 프레임워크 없이 간단한 웹 애플리케이션을 만들 수 있습니다. 운영 환경에서는 Jetty 같은 서버를 검토하라고 권합니다. `jdk.httpserver`의 HTTP/HTTPS API는 `SimpleFileServer` 및 `jwebserver` 도구와 구분해야 합니다. JDK 문서는 단순 파일 서버의 용도로 테스트, 개발, 디버깅을 명시하며, 이 제한을 API 전체에 적용하지 않습니다.

## [Java is dying and it paid off my mortgage](https://alyosha.net/posts/java-is-dying-and-it-paid-off-my-mortgage/)

Alyosha는 Java를 전문으로 하는 주니어 개발자였을 때의 불안을 돌아봅니다. Hacker News나 YouTube에서 JavaScript와 "뜨는" 기술에 비해 Java는 거의 눈에 띄지 않았습니다. 곧 구식이 될 언어에 경력을 걸고 있는 것은 아닌지 걱정했습니다. 실제 구직 시장에서는 정반대였습니다. Java 직군은 급여와 복지가 가장 좋았고, 대다수는 조용히 Java로 시스템을 운영하는 안정적인 회사의 자리였습니다.

저자에 따르면 Java는 성숙한 기술의 단계에 들어섰습니다. 온라인에서 화제가 되는 일은 적지만 여전히 많은 가치를 만듭니다. "유행에 뒤처진다"는 인식 때문에 개발자 공급이 줄어들어 오히려 대우는 좋아집니다. 저자는 Java 실력으로 집을 사고 주택 대출을 갚았습니다. 주니어 개발자에게 주는 교훈은 온라인에서 얼마나 화제가 되는지가 시장의 실제 수요를 반영하지 않는다는 것입니다. 화려하지 않아도 탄탄한 기반 기술을 익히면 유행을 좇는 것보다 훨씬 안정적인 경력을 쌓을 수 있습니다.

## [.localhost domains](https://inclouds.space/localhost-domains)

Charles Chamberlain은 로컬에서 웹 애플리케이션을 여러 개 실행할 때 `localhost:4333`이나 `localhost:5050` 같은 포트를 일일이 기억해야 하는 문제를 해결하는 방법을 공유합니다. 애플리케이션마다 `inclouds.localhost`처럼 기억하기 쉬운 `.localhost` 도메인을 지정합니다. macOS에서의 설정은 세 단계입니다. launchd로 각 애플리케이션을 백그라운드 서비스로 실행하고 저마다 다른 포트에서 수신하게 합니다. `/etc/hosts`에 한 줄을 추가해 도메인이 `127.0.0.1`을 가리키게 합니다. Caddy를 리버스 프록시로 써서 각 도메인에 들어오는 요청을 알맞은 포트로 보내고, 내부 TLS 암호화와 gzip, zstd 압축도 맡깁니다. 다음은 5050번 포트에서 실행되는 애플리케이션의 설정 예입니다.

```bash
# /etc/hosts
127.0.0.1 inclouds.localhost

# Caddyfile
inclouds.localhost {
    reverse_proxy localhost:5050
    tls internal
    encode gzip zstd
}
```

저자는 여러 설정 파일을 수동으로 수정하는 절차가 여전히 번거롭다고 인정하며, 설치나 제거를 명령 한 번으로 끝내고 싶다고 말합니다. 한 독자는 dnsmasq로 DNS를 관리하면 더 간결하다고 제안했습니다. 여러 프로젝트를 동시에 다룰 때 특히 로컬 개발 환경을 정돈하는 데 도움이 되는 작은 요령입니다.

## [AI 50: AI Agents Move Beyond Chat](https://sequoiacap.com/article/ai-50-2025/)

![](https://sequoiacap.com/wp-content/uploads/sites/6/2025/04/ai-50-2025.png)

Sequoia Capital의 Konstantine Buhler는 2025년 AI 50 목록을 분석하며 큰 전환을 짚습니다. AI가 질문에 답하는 단계에서 직접 일을 끝내는 단계로 옮겨 가고 있습니다. 목록에 오른 회사들은 에이전트와 추론 모델을 써서 개별 요청을 처리하는 데서 나아가 업무 절차 전체를 맡기며, AI를 기업 안에서 "직접 행동하는 기계"로 만들고 있습니다. 대표적으로 Harvey는 문서 검토와 작성부터 사건 분석까지 법률 업무 전반을 처리하고, Sierra는 고객 지원을 자동화하며, Cursor는 자연어 설명을 받아 소프트웨어 기능 전체를 만듭니다.

글은 트랜스포머 모델을 하드웨어와 결합하는 로봇의 흐름에도 주목합니다. Figure AI는 새로운 Helix 모델을 탑재한 휴머노이드 로봇을 만들고 Skild AI는 여러 로봇에서 공통으로 쓸 기반 모델을 개발합니다. Nvidia는 이를 50조 달러 규모의 기회로 추산합니다. 저자는 AI가 실질적인 가치가 있는 일을 맡기 시작한 2025년을 전환점으로 봅니다. 2026년에는 일정을 자동으로 관리하고, 여행 표를 예약하고, 파일을 정리하는 일반 사용자용 AI 애플리케이션이 급증할 것으로 전망합니다. 기업에서 이루어지는 발전이 점차 일상으로 퍼질 것입니다.

## 흥미로운 이미지 몇 장 ([ByteByteGo](https://bytebytego.com/))

![A Cheatsheet On OOP Design Patterns](https://substack-post-media.s3.amazonaws.com/public/images/65279cf0-3266-445d-852b-a45d6ac9afa4_2250x2862.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*

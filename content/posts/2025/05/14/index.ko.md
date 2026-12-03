---
title: "Newsletter #27"
date: 2025-05-14
tags: [ "AI-Assisted", "Vite", "Cloudflare", "Frontend", "AI Coding", "Data Engineering", "Career Development" ]
categories: [ "Newsletter" ]
---

*Newsletter #27을 즐겨 주세요.*

## ["Just use Vite"... with the Workers runtime](https://blog.cloudflare.com/introducing-the-cloudflare-vite-plugin/)

Cloudflare는 Cloudflare Vite 플러그인 1.0과 React Router v7 공식 지원을 발표했습니다. 기존 Vite 개발 서버는 Cloudflare Workers에 배포할 앱이라도 서버 쪽 코드를 항상 Node.js에서 실행했습니다. 개발 환경과 운영 환경 사이에 알아차리기 어려운 차이가 생길 수 있었습니다. Vite 6에서 실험 기능으로 선보인 Environment API 덕분에 새 플러그인은 개발 중에도 Worker 코드를 실제 Workers 런타임인 workerd에서 실행해, 개발 시 동작을 운영 환경과 최대한 가깝게 맞춥니다.

React, Vue, Svelte로 만든 싱글 페이지 애플리케이션(SPA)은 CLI인 `create-cloudflare`로 새 프로젝트를 만들 수 있습니다. 기존 프로젝트라면 Vite 설정에 `@cloudflare/vite-plugin`을 추가하고 `wrangler.jsonc` 파일을 만들면 됩니다. 서버 쪽 Worker를 수정하면 Vite는 브라우저의 UI 상태를 유지하면서 Worker 환경을 갱신합니다. `vite build`는 양쪽 코드를 모두 출력하고, `vite preview`는 Workers 런타임에서 빌드 결과를 미리 보여 주며, `wrangler deploy`는 별도 패키징 없이 바로 배포합니다. Remix의 후속인 React Router v7에서는 한 파일로 개발과 빌드에 쓰는 Worker를 정의할 수 있어 별도 어댑터가 필요 없습니다. KV, D1, Durable Objects, Workers AI 등 플랫폼 기능도 모두 지원합니다.

## [The Best Programmers I Know](https://endler.dev/2025/best-programmers/)

Matthias Endler는 자신이 만난 가장 뛰어난 개발자들의 공통점을 정리합니다. 자신도 입문할 때 이런 목록이 있었으면 했다고 합니다. 첫 번째 기본기는 추측하거나 Stack Overflow를 찾거나 대규모 언어 모델에 묻는 대신 1차 참고 문서를 직접 읽는 것입니다. 이어서 쓰는 도구를 깊이 이해합니다. 어떻게 생겼고, 누가 유지보수하며, 어디까지 할 수 있고, 주변 생태계가 어떤지 파악합니다. 뛰어난 개발자는 오류 메시지를 제대로 읽고 어려운 문제는 단순한 문제들로 나누며, 낯선 코드에도 기꺼이 손을 댑니다. 그러다 보면 팀 전체가 찾는 사람이 됩니다.

기술 역량에 더해 다른 사람을 기꺼이 돕고, 글쓰기에 사고방식이 드러난다는 점에서 글을 잘 쓰며, 배움을 멈추지 않습니다. 60세가 넘어서도 젊은 개발자를 훨씬 앞서는 사람이 있습니다. 직급에 연연하지 않고 널리 알려진 결과물로 평판을 쌓으며, 컴퓨터와 사람 모두에게 인내심을 보입니다. 무작위로 보이는 오류도 컴퓨터 탓으로 돌리지 않고, “모르겠습니다”라고 말할 줄 알며, 정보가 모호할 때 추측하지 않고, 단순한 코드를 우선합니다. 저자는 이를 체크리스트나 경쟁으로 볼 필요는 없지만, 연습을 건너뛸 지름길도 없다고 강조합니다.

## [RDEL #87: How do AI coding tools actually change developer work?](https://rdel.substack.com/p/rdel-87-how-do-ai-coding-tools-actually)

Lizzie Matusov는 Research-Driven Engineering Leadership 연재에서 Microsoft와 Institute for Work Life가 글로벌 소프트웨어 기업의 엔지니어 228명을 대상으로 3주간 진행한 무작위 대조 시험을 요약합니다. GitHub Copilot을 새로 받은 그룹, AI 도구를 사용하지 않은 그룹, 기존 Copilot 사용자 그룹으로 나누고, 매일 쓰는 일지와 텔레메트리 데이터를 함께 살펴봤습니다. 시험 직전에는 경험자의 86%가 AI 코딩 도구가 유용하다고 답했지만 미경험자는 44%에 그쳤습니다. 아직 써 보지 않은 가장 흔한 이유는 너무 바쁘다는 것이었습니다.

3주 뒤에는 도구에 대한 선호도와 유용하다는 인식이 뚜렷이 높아졌습니다. 84%가 Copilot 덕분에 지루한 작업에 쓰는 시간이 줄고 일에 더 흥미가 생기는 등, 일하는 방식이 긍정적으로 바뀌었다고 답했습니다. Copilot은 보일러플레이트 코드 생성뿐 아니라 웹 검색을 대신하거나 아이디어와 설계를 구체화하는 데도 쓰였습니다. 다만 텔레메트리에서는 코드 줄 수, PR 수, 코딩 시간에 통계적으로 유의미한 차이가 없었고, AI 생성 코드에 대한 신뢰도도 달라지지 않았습니다. 저자는 엔지니어링 리더에게 SPACE 프레임워크에 따라 만족도와 몰입 상태까지 생산성 지표에 포함하고, 팀이 실험할 시간을 확보하라고 권합니다. AI가 반복 작업을 맡으면 엔지니어는 설계와 학습에 집중할 수 있습니다.

## [Overclocking dbt: Discord's Custom Solution in Processing Petabytes of Data](https://discord.com/blog/overclocking-dbt-discords-custom-solution-in-processing-petabytes-of-data)

Discord의 데이터 엔지니어 Chris Dong은 개발자 100명 이상이 2,500개가 넘는 모델을 함께 다루면서 페타바이트 규모의 데이터를 처리할 수 있도록 dbt(data build tool)를 확장한 방법을 소개합니다. 초기 구성은 금세 한계에 부딪혔습니다. 프로젝트 전체를 재컴파일할 때마다 20분 넘게 걸렸고, 기본 증분 갱신 전략은 데이터 규모에 맞지 않았으며, 개발자들은 서로의 테스트 테이블을 계속 덮어썼습니다. 환경을 분리하기 위해 `generate_alias_name` 매크로를 재정의해 로컬 개발에서는 테이블 이름에 사용자 이름을, CI/CD에서는 풀 리퀘스트 번호 또는 커밋 ID를 붙이고, 운영 환경에서는 원래 이름을 유지했습니다.

성능 면에서는 가장 최근 타임스탬프를 기준으로 증분 데이터를 걸러내던 방식을 `start_date`와 `end_date` 변수를 쓰는 방식으로 바꿨습니다. 테이블을 스캔하던 원인은 기존 방식에서 타임스탬프를 조회하는 쿼리였으며, `is_incremental()` 매크로 자체가 항상 데이터를 스캔하는 것은 아닙니다. 부분 파싱에 쓰는 해시도 수정하고 BigQuery 파티션 복사를 활용했습니다. 이 최적화를 적용하자 처리 속도가 5배로 빨라졌다고 합니다. 과거 데이터 재적재는 `meta` 필드에 시맨틱 버전을 붙여 자동화했습니다. 메이저 버전을 올리면 테이블 전체와 이에 의존하는 하위 테이블까지 다시 적재하고, 마이너 버전을 올리면 날짜 구간을 나눠 필요한 부분만 다시 적재할 수 있습니다. 공용 매크로 라이브러리와 Buildkite의 CI/CD는 배포 전에 쿼리 비용, 의존성, 영향 범위를 확인합니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했습니다.*

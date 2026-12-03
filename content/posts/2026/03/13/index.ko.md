---
title: "Newsletter #88"
date: 2026-03-13
tags: ["AI-Assisted", "Newsletter", "Debugging", "Web Performance", "Frontend", "Code Quality", "Browser Rendering"]
categories: ["Newsletter"]
---

*Newsletter #88을 즐겨 주세요.*

## [A Broken Heart](https://allenpike.com/2026/a-broken-heart/)

Allen Pike는 기억에 남는 디버깅 경험을 들려줍니다. 개발 중인 웹 앱의 대시보드가 원래 1초면 로드됐는데 갑자기 10초씩 걸리기 시작했습니다. 그는 곧장 React를 의심하고 Claude에게 코드 검토를 맡겼습니다. 하지만 불필요한 렌더링을 줄이고 빠진 메모이제이션을 추가해도 거의 나아지지 않았습니다. 자세히 살펴보니 문제는 Safari에서만 발생했습니다. 성능 분석 도구를 보니 브라우저가 CPU 시간의 94%를 레이아웃에 쓰고 있었고, 한 번 수행하는 데 1600ms가 넘게 걸렸습니다. 평소보다 약 100배 느린 셈입니다. 그는 코딩 에이전트와 함께 이진 탐색 방식으로 UI 일부를 차례로 제거하며 범위를 좁혔습니다. 약 10분 만에 “Send Feedback” 버튼에 들어 있던 하트 이모지 ❤️가 원인으로 밝혀졌습니다. 이모지를 빼자 레이아웃에 걸리는 시간이 2ms로 줄었습니다.

그는 코딩 에이전트의 도움으로 버그 신고에 필요한 최소 재현 예제를 빠르게 만들었습니다. 실제 원인은 Linux에서도 이모지를 일관되게 표시하려고 추가한 Google의 Noto Color Emoji 글꼴이었습니다. 이 글꼴은 COLRv1 표준을 기반으로 하며, 이를 지원하지 않는 Safari 등의 브라우저에는 SVG를 제공합니다. WebKit 팀은 병목이 Apple의 CoreSVG에 있음을 확인했습니다. 소요 시간은 문자마다 달랐습니다. ❤️와 🤯는 1600ms가 걸렸지만 🧺와 🫠는 0.2ms밖에 걸리지 않았습니다. 임시 해결책은 font-family 선언에서 Noto Color Emoji보다 “Apple Color Emoji”를 먼저 지정하는 것입니다. 공교롭게도 처음에 이 글꼴을 추천한 것도 Claude였습니다. 그래서 저자는 코딩 에이전트를 아주 유용하지만 그만큼 위험한 전기톱에 비유합니다.

## [Wrapping Code Comments](https://matklad.github.io/2026/02/21/wrapping-code-comments.html)

matklad는 이 짧은 글에서 줄바꿈에 관한 두 가지 의견을 제시합니다. 코드와 주석은 서로 다른 너비로 줄을 바꿔야 하고, 주석의 너비는 주석이 시작되는 위치부터 계산해야 합니다. 코드는 약 100열로 제한하면 편집기 창 두 개를 나란히 배치할 수 있어 적당합니다. 반면 일반 문장은 약 60–70열일 때 가장 읽기 쉽습니다. 이런 차이는 들여쓰기가 공간을 차지하고, 코드의 글자 밀도가 일반 문장보다 낮기 때문에 생깁니다. 그래서 저자는 코드는 100열에서 줄을 바꾸고, 주석 본문은 약 70열을 기준으로 줄을 바꾸고 싶어 합니다. 코드 블록 깊숙이 들어간 주석은 오른쪽으로 밀리지만, 줄 전체가 100열을 넘지 않는 한 본문의 너비는 그대로 유지합니다.

당연하게 들리지만 널리 쓰이는 도구에서는 아직 제대로 지원하지 않습니다. VS Code의 Rewrap 확장은 주석 너비를 따로 설정할 수 있지만 절대 위치를 기준으로 계산하기 때문에 들여쓰기가 깊을수록 주석 본문은 좁아집니다. Emacs의 `M-q` 명령도 기본적으로 주석의 시작 위치를 기준으로 줄을 바꾸지 않습니다. 저자는 편집기의 화면상 자동 줄바꿈에만 의존할 수 없는 이유도 설명합니다. 제대로 줄을 바꾸려면 텍스트의 의미를 이해해야 합니다. 예를 들어 긴 Markdown 목록 항목을 다음 줄로 넘길 때는 해당 항목에 맞춰 들여써야 하는데, 이는 내용을 Markdown으로 분석해야 할 수 있는 일입니다.

### Bonus

**이미지:**
![RabbitMQ vs Kafka vs Pulsar](https://substackcdn.com/image/fetch/$s_!h2M_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1d6d88ea-4355-4f29-96fa-9770907beebb_2360x2960.png)
![REST vs GraphQL](https://substackcdn.com/image/fetch/$s_!8P-v!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6039d506-e02f-4313-ab97-2c04f8c94d90_2360x2960.png)
![Eventual Consistency in Modern Databases](https://substackcdn.com/image/fetch/$s_!yela!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5ac3310f-e380-48c2-93ff-051f7606b533_2250x2624.png)
![Strong Consistency In Databases](https://substackcdn.com/image/fetch/$s_!vB9v!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbc02c74f-e91f-438a-8ad8-d5ba6831e7f0_2250x2624.png)
![PostgreSQL versus MySQL](https://substackcdn.com/image/fetch/$s_!h8d0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc5f67fe5-0efa-4fc6-98da-d176b60b1a92_2508x3000.jpeg)
![Network Protocols Explained](https://substackcdn.com/image/fetch/$s_!_roW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdbdb9cae-3bda-4a62-9077-3f9d1e13fede_2360x2960.jpeg)

**동영상:**
[Video: What Is Redis Really About? - ByteByteGo](https://www.youtube.com/watch?v=z_NbVtbgBJw)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다.*

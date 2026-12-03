---
title: "Google NotebookLM으로 『Anh trai nhân vật chính』에 관해 질문하는 방법"
date: 2025-03-25
tags: [ "NotebookLM", "Hako", "ATNVC"]
---

얼마 전에 『Anh trai nhân vật chính』 2권을 샀어요. 그런데 그동안 소설을 너무 많이 읽어서 기억이 안 나는 인물이 많더라고요. 심지어 줄거리도 가물가물했습니다. 최근 AI가 빠르게 퍼지면서 Google도 누구나 무료로 쓸 수 있는 NotebookLM을 내놓았습니다. 이참에 NotebookLM으로 『Anh trai nhân vật chính』의 내용에 관해 질문하고 답을 얻는 방법을 소개해 볼게요.

__참고 1: 저는 개발자라 기술적인 부분은 설명을 건너뛸 때도 있습니다. 그래도 누구나 쉽게 따라 할 수 있도록 설명해 볼게요. 틀린 부분이 있을 수도 있으니 이해가 안 되는 곳이 있으면 댓글을 남기거나 메시지를 보내 주세요. 제가 좀 바빠서 답이 빨리 올 수도, 늦게 올 수도 있어요.__

__참고 2: 여기서 질문에 사용하는 자료는 [Hako](https://ln.hako.vn/)에 연재된 웹소설입니다. 종이책과는 내용이 조금 다를 수 있어요!__

## 데이터 준비하기

### 개발자용
_개발자가 아니라면 [다음 섹션](#비개발자용)으로 넘어가도 됩니다. 바로 쓸 수 있게 데이터를 준비해 뒀어요. 이 부분은 기술적인 작업을 직접 해 보고 싶은 분들을 위한 내용입니다._

1. 제 저장소를 클론합니다. https://github.com/tiennm99/atnvc-crawler
   README에 따라 설정한 다음 데이터를 수집하세요.
   __참고로__ 이 스크립트는 오래전에 작성했습니다. 최근 Hako 접속이 차단되는 경우가 있었으니, 시작하기 전에 사용 중인 컴퓨터에서 https://ln.hako.vn/ 사이트가 열리는지 확인하세요. 차단을 우회하려면 VPN이나 Cloudflare WARP를 사용할 수 있습니다.
2. NotebookLM에는 기본적으로 노트북 하나에 넣을 수 있는 파일 수와 크기 제한이 있습니다. Hako의 『Anh trai nhân vật chính』 웹소설은 현재 133화까지 나와 있으므로, 도구로 여러 화를 파일 하나에 합칩니다. 같은 에피소드 묶음(arc)끼리 합쳐 두면 관리하기 편합니다. 편한 도구를 쓰거나 직접 만들어도 됩니다. 저는 [이 스크립트](https://github.com/tiennm99/utils/raw/refs/heads/main/join.bat)를 직접 만들어 썼습니다.
3. (선택 사항) 합친 파일에 새 이름을 붙입니다.

### 비개발자용

미리 정리한 파일을 아래에 올려 뒀습니다. 웹페이지처럼 사용할 수 있어요.

[Arc 1](data/Arc%201.txt)
[Arc 2](data/Arc%202.txt)
[Arc 3](data/Arc%203.txt)
[Others](data/Others.txt)

아래 Google Drive 링크를 이용해도 됩니다.

https://drive.google.com/drive/folders/1r85mnSVMGtEz2WBMq3fUBUIcOKqUpc7N?usp=sharing

_제가 정리를 자주 해서 깜빡하고 공유 폴더를 지울 수도 있습니다. 문제가 생기면 알려 주세요._

__현재 Hako에서 연재된 133화까지만 반영했습니다. 관심을 보이는 분이 많으면 나중에 더 업데이트할 수도 있어요.__

## NotebookLM 설정하기

1. NotebookLM 사이트에 접속합니다. https://notebooklm.google.com/
2. Google 계정으로 로그인합니다.
3. 새 노트북을 만듭니다. 이름은 자유롭게 정하되 나중에 쉽게 구분할 수 있는 이름이 좋습니다.
3. 데이터 준비 단계에서 만든 파일을 올립니다.
   - 제가 미리 올려 둔 웹페이지를 사용한다면 링크 또는 웹사이트 옵션을 선택합니다.
   - 제 Google Drive 폴더를 사용한다면 Google Drive, Google Docs, 공유 문서함 옵션을 이용합니다.
4. 이제 사용해 보세요 :D

_팁: 스포일러를 피하려면 이미 읽은 에피소드에 대해서만 질문하고 싶을 때가 있죠. 그래서 위에서 에피소드별로 묶으라고 권했습니다. NotebookLM이 참고하면 안 되는 에피소드는 `소스`에서 체크를 해제하면 됩니다._

## 사용 예시 이미지

![Lai là ai? Sao lại trung thành với Khan như vậy?](img/1.png)

![Lauriel là ai? Khan và Lauriel có phải vợ chồng không?](img/2.png)

![Linh hồn sơ khai là gì? Khan đã sở hữu mấy linh hồn sơ khai? Ngoài Khan ra còn ai khác có linh hồn sơ khai không?](img/3.png)

## 다른 용도로 활용하기

이 글에서는 『Anh trai nhân vật chính』을 예로 들었지만, 어떤 소설에든 같은 방법을 쓸 수 있습니다. 더 넓게는 업무 문서나 다른 책, 신문에도 활용할 수 있어요. AI의 발전 속도도 빠르고 앞으로의 가능성도 큽니다. Google 같은 대형 기술 기업도 NotebookLM같이 무료로 쓸 수 있는 서비스를 제공합니다. 업무에도, 취미 생활에도 꽤 유용합니다. 한편으로는 언젠가 AI한테 일자리를 뺏기고 쫓겨날까 봐 겁도 나요. 혹시 이 글을 읽고 마음이 움직인 부자 누님이 계시다면 이 개발자 좀 먹여 살려 주세요 🥺🥺

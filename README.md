# 행궁미디어문학 홈페이지 지침서

GitHub Pages로 올리는 정적 홈페이지입니다. 도메인: mediamunhak.com

## 폴더 구성

```
홈페이지/
├─ index.html              행궁미디어문학 메인
└─ webzine/                웹진 클숲 (mediamunhak.com/webzine/)
   ├─ index.html           클숲 표지 · 기사 목록
   ├─ menu.json            ★ 웹진 메뉴 (모든 기사가 이 파일을 읽어 메뉴를 그림)
   ├─ articles.js          기사 목록 (새 기사를 올리면 여기에 한 덩어리 추가)
   ├─ webzine.css          클숲 디자인 (편집기와 같은 파일)
   ├─ webzine.js           클숲 공통 동작 (편집기와 같은 파일)
   └─ articles/            편집기에서 받은 기사 HTML
```

## 웹진 메뉴 바꾸기 — menu.json

- `webzine/menu.json` 파일을 반드시 둡니다. 웹진 메뉴는 이 파일 하나로 관리합니다.
- 메뉴를 바꿀 일이 생기면 이 파일만 고치면 됩니다. 이미 올린 기사 전부가 새 메뉴로 보입니다.
- 파일을 못 읽는 곳(컴퓨터에서 파일을 바로 열 때 등)에서는 기사 안에 들어 있던 메뉴가 그대로 보입니다.
- 메뉴 이름을 바꾸면 `webzine/index.html` 안의 `NAMES`(칩 이름)도 같이 맞춰 주세요.

```json
{ "items": [ { "name": "시", "cat": "poem", "href": "/webzine/?cat=poem" } ] }
```

`cat` 값: poem(시) · essay(에세이) · travel(여행) · people(지역/마을) · books(서평/비평)

## 새 기사 올리기

1. 클숲 기사 편집기에서 **홈페이지용 HTML 받기**
2. 파일 이름을 영문·숫자로 바꿔 `webzine/articles/`에 넣기 (예: `hwaseong-02.html`)
3. `webzine/articles.js` 맨 위에 한 덩어리 추가 (파일 이름, 메뉴, 제목, 연재명)
4. 원본 HTML은 구글 드라이브 `클숲_보관함`에 보관 (옛 파일은 지우지 말고 `_이전본`으로)

## 소식 올리기 — news/posts.js

- `news/posts.js` 맨 위에 한 덩어리를 추가하면 소식 페이지와 홈의 소식 칸(최근 3개)에 함께 나옵니다.
- `id`는 영문·숫자로 짧게, 다른 소식과 겹치지 않게 적습니다. 홈에서 그 소식을 누르면 소식 페이지에서 해당 글이 펼쳐진 채로 열립니다.

## 팟캐스트 회차 올리기 — podcast/episodes.js

- `podcast/episodes.js` 맨 위에 `{ ep: 13, id: "유튜브 v= 뒤 11글자", title: "○○○ 편" },` 한 줄을 추가합니다.
- 홈 카드의 '최신 제○회' 라벨과 팟캐스트 페이지 편수가 저절로 바뀝니다.

## 고쳐야 할 자리 (지금은 임시)

- 메인 페이지 채널 링크 `href="#"`: 유튜브, 팟캐스트, 인스타그램 주소

## GitHub Pages에 올리는 법

1. GitHub에서 새 저장소 만들기
2. 이 폴더 전체를 업로드 (Add file → Upload files)
3. Settings → Pages → Branch를 `main` / `(root)`로 지정 후 Save
4. Settings → Pages → Custom domain에 `mediamunhak.com` 입력
5. 도메인 업체 DNS에 A 레코드 4개(185.199.108.153 / 109.153 / 110.153 / 111.153)와 www CNAME(`아이디.github.io`) 추가
6. 반영되면 Enforce HTTPS 체크

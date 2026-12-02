/* 클숲 기사 목록 — 새 기사를 올리면 맨 위에 한 덩어리를 추가하세요.
   file  : articles 폴더 안 파일 이름
   cat   : poem(시) · essay(에세이) · travel(여행) · people(지역/마을) · books(서평/비평)
   thumb : 목록에 보일 사진 (없으면 비워 두기)
   author: 글쓴이 (예: 글·사진 온빛(희))
   featured: true  → 이번 호 대표 글로 크게 보여 줄 기사 (한 편에만) */
window.KLSOOP = {
  issue: "2026 가을",
  articles: [
    {
      file:   "articles/hwaseong-02.html",
      author: "글·사진 온빛(희)",
      cat:    "people",
      series: "성곽길 위 물음표, AI와 머리를 맞대다",
      title:  "2화. 그들은 왜 화홍문을 다시 세우려 했을까?",
      desc:   "누각이 사라진 1920년대 북수문의 흑백사진 한 장에서 시작된 물음을 따라, 화홍문을 다시 세운 사람들의 이야기를 찾아갑니다.",
      thumb:  "articles/img/hwaseong-02-3.jpg",
      issue:  "2026 가을"
    },
    {
      featured: true,
      file:   "articles/hwaseong-01.html",
      author: "글·사진 온빛(희)",
      cat:    "people",
      series: "성곽길 위 물음표, AI와 머리를 맞대다",
      title:  "1화. 방화수류정 2층 온돌방의 아궁이는 어디였을까?",
      desc:   "시 같은 이름과 군사 지휘소라는 쓰임새, 그 낯선 만남에서 시작된 물음을 AI와 머리를 맞대며 따라가 봅니다.",
      thumb:  "articles/img/hwaseong-01-5.jpg",
      issue:  "2026 가을"
    },
    {
      file:   "articles/2026-autumn-mediaart.html",
      author: "글·사진 온빛(희)",
      cat:    "people",
      series: "2026 수원화성 미디어아트",
      title:  "성벽 위에 내려 앉은 빛, 내 몫의 계절을 기록하다",
      desc:   "화서문과 장안문 성벽에 내려앉은 빛의 축제. 3년째 카메라에 담아 온 수원화성 미디어아트의 올해 풍경입니다.",
      thumb:  "articles/img/2026-autumn-mediaart-1.jpg",
      issue:  "2026 가을"
    },
    {
      file:   "articles/2026-summer-yahaeng.html",
      author: "글·사진 황병숙",
      cat:    "people",
      series: "수원국가유산 야행",
      title:  "2026 수원국가유산 야행을 다녀와서",
      desc:   "‘열 번째 밤, 수원연향’을 주제로 열린 수원국가유산 야행. 팔달문에서 방화수류정까지 걸으며 담은 여름밤의 기록입니다.",
      thumb:  "articles/img/2026-summer-yahaeng-2.jpg",
      issue:  "2026 여름"
    }
  ]
};

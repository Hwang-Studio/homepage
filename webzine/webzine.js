/* 클숲 Cloud Forest · 행궁미디어문학 — 공통 동작 */
(function () {
  // 주소 끝에 ?theme=night 처럼 붙이면 테마를 미리 볼 수 있어요.
  var themes = ['forest', 'hanji', 'sunset', 'lake', 'night'];
  try {
    var t = new URLSearchParams(location.search).get('theme');
    if (t && themes.indexOf(t) > -1) document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}

  function say(msg) {
    var el = document.querySelector('.toast');
    if (!el) return;
    el.textContent = msg;
    setTimeout(function () { el.textContent = ''; }, 3000);
  }

  document.addEventListener('click', function (e) {
    var p = e.target.closest('[data-print]');
    if (p) { window.print(); return; }

    var s = e.target.closest('[data-share]');
    if (s) {
      var data = { title: document.title, url: location.href.split('?')[0] };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(data.url).then(function () { say('기사 주소를 복사했어요.'); });
      } else {
        say(data.url);
      }
      return;
    }

    // 목차 페이지: 메뉴별 거르기
    var chip = e.target.closest('.chips button');
    if (chip) {
      var cat = chip.getAttribute('data-cat');
      document.querySelectorAll('.chips button').forEach(function (b) { b.setAttribute('aria-pressed', b === chip ? 'true' : 'false'); });
      document.querySelectorAll('[data-list] .card').forEach(function (c) {
        c.hidden = !(cat === 'all' || c.getAttribute('data-cat') === cat);
      });
    }
  });

  // 투고 폼 — ChatGPT 사이트에서 저장소(데이터베이스)를 연결하기 전에는
  // 입력한 내용을 담아 이메일 프로그램을 엽니다.
  var form = document.querySelector('form[data-submit-form]');
  if (form && !form.getAttribute('action')) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = form.querySelector('.form-msg');
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var to = form.getAttribute('data-mailto') || '';
      var body = ['이름: ' + d.get('name'), '연락처: ' + d.get('email') + ' ' + (d.get('phone') || ''),
        '갈래: ' + d.getAll('genre').join(', '), '제목: ' + d.get('title'), '', d.get('text') || '',
        '', '※ 원고 파일이 있으면 이 메일에 첨부해 주세요.'].join('\n');
      location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('[작품 투고] ' + d.get('title')) + '&body=' + encodeURIComponent(body);
      if (msg) msg.textContent = '메일 프로그램이 열리면 보내기를 눌러 주세요.';
    });
  }

  // 인쇄본 끝에 원문 주소를 적어 둡니다.
  var src = document.querySelector('.print-source');
  if (src) src.textContent = '웹에서 읽기 · ' + location.href.split('?')[0];
})();

/* 웹진 메뉴: 홈페이지의 /webzine/menu.json 을 읽어 메뉴 줄을 새로 그린다.
   파일을 못 읽으면(컴퓨터에서 바로 열 때 등) 기사에 들어 있는 메뉴가 그대로 보인다. */
(function () {
  if (!/^https?:$/.test(location.protocol)) return;
  var nav = document.querySelector('.masthead .nav');
  if (!nav || !window.fetch) return;
  var url = /\/articles\//.test(location.pathname) ? '../menu.json' : 'menu.json';
  fetch(url, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (m) {
    var items = m && m.items;
    if (!items || !items.length) return;
    var cur = '', on = nav.querySelector('[aria-current]'), pg = document.querySelector('.page');
    if (pg && pg.getAttribute('data-section')) cur = pg.getAttribute('data-section');
    else if (on) cur = on.getAttribute('data-cat') || '';
    var frag = document.createDocumentFragment();
    items.forEach(function (it) {
      if (!it || !it.name) return;
      var a = document.createElement('a');
      a.href = it.href || '/webzine/';
      a.textContent = it.name;
      if (it.cat) { a.setAttribute('data-cat', it.cat); if (it.cat === cur) a.setAttribute('aria-current', 'page'); }
      frag.appendChild(a);
    });
    nav.innerHTML = '';
    nav.appendChild(frag);
  }).catch(function () {});
})();

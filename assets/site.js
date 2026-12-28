/* Studio Today — 공통 스크립트
   - 한국어/English 전환: 글자가 바뀌는 요소에 data-en="영어 문장"을 달아 두면 됩니다.
   - 게임·소식 목록은 assets/data.js 에서 그려요 (data-games, data-news-cards, data-news-board)
   - 게임 탭: .tab[data-filter] 와 .poster[data-platform]
   - 스크린샷 확대: .shots button
*/
(function () {
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- 목록 그리기 (assets/data.js) ---------- */
  var DATA = window.ST_DATA || { games: [], news: [], cats: {} };
  var BASE = document.body.getAttribute('data-root') || '';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function url(p) { return /^(https?:|mailto:)/.test(p) ? p : BASE + p; }
  function dot(d) { return d.replace(/-/g, '.'); }
  var ICON = {
    mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-label="모바일" data-en-label="Mobile"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/></svg>',
    pc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="PC"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
  };
  var STORE = {
    google: { name: 'Google Play', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17.5a9 9 0 0 1 18 0z" fill="#3ddc84"/><path d="M7.6 10.2 5.6 6.8M16.4 10.2l2-3.4" stroke="#3ddc84" stroke-width="1.7" stroke-linecap="round"/><circle cx="8.6" cy="14" r="1.15" fill="#fff"/><circle cx="15.4" cy="14" r="1.15" fill="#fff"/></svg>' },
    apple:  { name: 'App Store',   icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>' },
    steam:  { name: 'Steam',       icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#1b2838"/><circle cx="15" cy="9.5" r="3" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="9" cy="15" r="2" fill="#fff"/><path d="M9 15 13.3 11" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>' }
  };
  var BADGE = { live: ['출시', 'Out now'], soon: ['출시 예정', 'Coming soon'], dev: ['개발 중', 'In development'] };

  // 출시(예정) 스토어: 기기 아이콘 옆에 아이콘만 (여러 개여도 같은 줄)
  function storesHTML(g) {
    if (!g.stores || !g.stores.length) return '';
    return g.stores.map(function (k) {
      var st = STORE[k]; if (!st) return '';
      return '<span class="store-ico" title="' + st.name + '" role="img" aria-label="' + st.name + '">' + st.icon + '</span>';
    }).join('');
  }

  function posterHTML(g) {
    var tag = g.link ? 'a' : 'div';
    var href = g.link ? ' href="' + esc(url(g.link)) + '"' : '';
    var art;
    if (g.status === 'placeholder') {
      art = '<div class="poster-art"><div>' + ICON.pc.replace('stroke-width="2"', 'stroke-width="1.6"') +
        '<span data-en="' + esc(g.placeholderEn) + '">' + esc(g.placeholderKo) + '</span></div></div>';
    } else {
      var b = BADGE[g.status];
      art = '<div class="poster-art"><img' + (g.pixel ? ' class="pixelated"' : '') + ' src="' + esc(url(g.poster)) + '" loading="lazy" alt="' + esc(g.ko) + '" data-en-alt="' + esc(g.en) + '" style="object-position:' + esc(g.posterPos || 'center') + '">' +
        (b ? '<span class="poster-badge ' + g.status + '" data-en="' + b[1] + '">' + b[0] + '</span>' : '') + '</div>';
    }
    var icons = g.platforms.map(function (p) { return ICON[p]; }).join('');
    return '<' + tag + ' class="poster reveal' + (g.status === 'placeholder' ? ' placeholder' : '') + '"' + href + ' data-platform="' + g.platforms.join(' ') + '">' + art +
      '<h3 data-en="' + esc(g.en) + '">' + esc(g.ko) + '</h3>' +
      '<div class="meta"><span data-en="' + esc(g.genreEn) + '">' + esc(g.genreKo) + '</span><span class="sep"></span>' + icons + storesHTML(g) + '</div></' + tag + '>';
  }

  function catOf(n) { return DATA.cats[n.cat] || { ko: n.cat, en: n.cat, pill: 'brand' }; }
  function newsCardHTML(n) {
    var c = catOf(n);
    var thumb = n.thumb === 'brand'
      ? '<div class="news-thumb brandbg"><img src="' + url('assets/logo.svg') + '" alt=""></div>'
      : '<div class="news-thumb"><img' + (n.thumbPixel ? ' class="pixelated"' : '') + ' src="' + esc(url(n.thumb)) + '" loading="lazy" alt=""></div>';
    return '<a class="news-card reveal" href="' + esc(url(n.link)) + '">' + thumb +
      '<div class="news-body"><span class="pill ' + c.pill + '" data-en="' + esc(c.en) + '">' + esc(c.ko) + '</span>' +
      '<h3 data-en="' + esc(n.en) + '">' + esc(n.ko) + '</h3><time datetime="' + n.date + '">' + dot(n.date) + '</time></div></a>';
  }
  function newsRowHTML(n) {
    var c = catOf(n);
    return '<li><a class="board-row' + (n.pinned ? ' pinned' : '') + '" href="' + esc(url(n.link)) + '"><span class="pill ' + c.pill + '" data-en="' + esc(c.en) + '">' + esc(c.ko) + '</span>' +
      '<span class="board-title" data-en="' + esc(n.en) + '">' + esc(n.ko) + '</span><time datetime="' + n.date + '">' + dot(n.date) + '</time></a></li>';
  }

  // 게임 포스터: <div class="posters" data-games="featured|all" data-limit="4">
  document.querySelectorAll('[data-games]').forEach(function (box) {
    var list = DATA.games.filter(function (g) { return box.dataset.games === 'all' || g.featured; });
    var lim = parseInt(box.dataset.limit || '0', 10);
    if (lim) list = list.slice(0, lim);
    box.innerHTML = list.map(posterHTML).join('');
  });
  // 탭 옆 숫자 (빈 자리는 세지 않아요)
  document.querySelectorAll('.tab[data-filter] .count').forEach(function (el) {
    var f = el.parentNode.dataset.filter;
    el.textContent = DATA.games.filter(function (g) { return g.status !== 'placeholder' && (f === 'all' || g.platforms.indexOf(f) !== -1); }).length;
  });
  // 소식 카드: <div class="news" data-news-cards data-limit="3">
  document.querySelectorAll('[data-news-cards]').forEach(function (box) {
    var only = box.dataset.cat; // data-cat="junkgold" 이면 그 게임 소식만
    box.innerHTML = DATA.news.filter(function (n) { return !only || n.cat === only; }).slice(0, parseInt(box.dataset.limit || '3', 10)).map(newsCardHTML).join('');
  });
  // 소식 게시판: <div data-news-board> (분류 버튼 + 10개씩 페이지)
  var board = document.querySelector('[data-news-board]');
  var renderBoard = null;
  if (board) {
    var PER = 10, page = 1, cat = 'all';
    var listEl = board.querySelector('.board-list'), pager = board.querySelector('.pager'), emptyEl = board.querySelector('.board-empty');
    var filterBox = board.querySelector('.board-filter');
    var cats = Object.keys(DATA.cats).filter(function (k) { return DATA.news.some(function (n) { return n.cat === k; }); });
    filterBox.innerHTML = '<button class="tab" role="tab" aria-selected="true" data-cat="all"><span data-en="All">전체</span></button>' +
      cats.map(function (k) { return '<button class="tab" role="tab" aria-selected="false" data-cat="' + k + '"><span data-en="' + esc(DATA.cats[k].en) + '">' + esc(DATA.cats[k].ko) + '</span></button>'; }).join('');
    renderBoard = function () {
      var list = DATA.news.filter(function (n) { return cat === 'all' || n.cat === cat; });
      // 고정 공지(pinned)는 항상 맨 위
      list = list.filter(function (n) { return n.pinned; }).concat(list.filter(function (n) { return !n.pinned; }));
      var pages = Math.max(1, Math.ceil(list.length / PER));
      if (page > pages) page = pages;
      listEl.innerHTML = list.slice((page - 1) * PER, page * PER).map(newsRowHTML).join('');
      emptyEl.hidden = list.length > 0;
      var h = '';
      if (pages > 1) for (var i = 1; i <= pages; i++) h += '<button type="button" data-page="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + i + '</button>';
      pager.innerHTML = h;
      applyLang(root.lang || 'ko');
    };
    filterBox.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]'); if (!b) return;
      cat = b.dataset.cat; page = 1;
      filterBox.querySelectorAll('[data-cat]').forEach(function (t) { t.setAttribute('aria-selected', t === b ? 'true' : 'false'); });
      renderBoard();
    });
    pager.addEventListener('click', function (e) {
      var b = e.target.closest('[data-page]'); if (!b) return;
      page = parseInt(b.dataset.page, 10); renderBoard();
      board.scrollIntoView({ block: 'start' });
    });
  }

  /* ---------- 언어 ---------- */
  var root = document.documentElement;
  var titles = { ko: document.title, en: root.getAttribute('data-title-en') || document.title };

  function applyLang(lang) {
    root.lang = lang;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.ko === undefined) el.dataset.ko = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.ko;
    });
    document.querySelectorAll('[data-en-alt]').forEach(function (el) {
      if (el.dataset.koAlt === undefined) el.dataset.koAlt = el.getAttribute('alt') || '';
      el.setAttribute('alt', lang === 'en' ? el.dataset.enAlt : el.dataset.koAlt);
    });
    document.querySelectorAll('[data-en-label]').forEach(function (el) {
      if (el.dataset.koLabel === undefined) el.dataset.koLabel = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.dataset.enLabel : el.dataset.koLabel);
    });
    document.title = titles[lang];
    document.querySelectorAll('.lang-btn span').forEach(function (s) {
      s.setAttribute('aria-current', s.dataset.lang === lang ? 'true' : 'false');
    });
  }

  var saved = store.get('st-lang');
  var initial = saved || ((navigator.language || 'ko').toLowerCase().indexOf('ko') === 0 ? 'ko' : 'en');
  root.lang = initial;
  if (renderBoard) renderBoard(); else applyLang(initial);

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.lang === 'ko' ? 'en' : 'ko';
      store.set('st-lang', next);
      applyLang(next);
    });
  });

  /* ---------- 게임 탭 ---------- */
  var tabs = document.querySelectorAll('.tab[data-filter]');
  var cards = document.querySelectorAll('.posters .poster');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var f = tab.dataset.filter;
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
      cards.forEach(function (c) {
        var show = f === 'all' ? c.dataset.platform !== 'placeholder-only' : c.dataset.platform.split(' ').indexOf(f) !== -1;
        c.hidden = !show;
      });
    });
  });

  /* ---------- 큰 배너 슬라이드 ---------- */
  var slider = document.querySelector('.slider');
  if (slider) {
    var slides = slider.querySelectorAll('.slide');
    var stabs = slider.querySelectorAll('.slide-tab');
    var cur = 0, timer = null, TIME = 6000;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    slider.style.setProperty('--slide-time', TIME / 1000 + 's');
    function go(i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('active', k === cur); s.setAttribute('aria-hidden', k === cur ? 'false' : 'true'); });
      stabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', k === cur ? 'true' : 'false');
        // 진행 막대를 처음부터 다시
        t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
      });
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (!reduce && !slider.classList.contains('paused')) timer = setTimeout(function () { go(cur + 1); }, TIME);
    }
    stabs.forEach(function (t, k) { t.addEventListener('click', function () { go(k); }); });
    slider.querySelector('.slide-arrow.prev').addEventListener('click', function () { go(cur - 1); });
    slider.querySelector('.slide-arrow.next').addEventListener('click', function () { go(cur + 1); });
    function pause() { slider.classList.add('paused'); clearTimeout(timer); }
    function resume() { slider.classList.remove('paused'); go(cur); }
    slider.addEventListener('mouseenter', pause);
    slider.addEventListener('mouseleave', resume);
    slider.addEventListener('focusin', pause);
    slider.addEventListener('focusout', function (e) { if (!slider.contains(e.relatedTarget)) resume(); });
    // 휴대폰: 옆으로 밀어서 넘기기
    var sx = null;
    slider.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
    });
    go(0);
  }

  /* ---------- 스크린샷 확대 ---------- */
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shots button'));
  var lb = document.querySelector('.lightbox');
  if (lb && shots.length) {
    var img = lb.querySelector('img');
    var idx = 0, lastFocus = null;
    function show(i) {
      idx = (i + shots.length) % shots.length;
      var s = shots[idx].querySelector('img');
      img.src = s.getAttribute('data-full') || s.src;
      img.alt = s.alt;
    }
    function open(i) { lastFocus = document.activeElement; show(i); lb.classList.add('open'); lb.querySelector('.lb-close').focus(); document.body.style.overflow = 'hidden'; }
    function close() { lb.classList.remove('open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
    shots.forEach(function (b, i) { b.addEventListener('click', function () { open(i); }); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  /* ---------- 스크롤 등장 효과 ---------- */
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rev.forEach(function (el) { io.observe(el); });
  } else {
    rev.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- 메일 주소 복사 (메일 앱이 없는 PC용) ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var label = btn.querySelector('span');
      function done(ok) {
        var en = root.lang === 'en';
        var old = label.innerHTML;
        label.innerHTML = ok ? (en ? 'Copied!' : '복사했어요!') : text;
        setTimeout(function () { label.innerHTML = old; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      } else {
        var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(t); done(ok);
      }
    });
  });

  /* ---------- 연도 ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

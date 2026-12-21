/* القائمة الجانبية (Slide) — كتخرج كي تضغط على لوغو WayAnime. خاصة بنسخة Android */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const ICON = {
    home: '<svg class="ol" viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
    tag: '<svg class="ol" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-7 7zM7.500 8.500h.01"/></svg>',
    clock: '<svg class="ol" viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2"/></svg>',
    heart: '<svg class="ol" viewBox="0 0 24 24"><path d="M12 20s-8-5-8-11a4.500 4.500 0 018-2.700A4.500 4.500 0 0120 9c0 6-8 11-8 11z"/></svg>'
  };
  const STAR = '<svg class="st" viewBox="0 0 24 24"><polygon points="12 3 14.7 8.6 20.8 9.5 16.4 13.8 17.5 19.9 12 17 6.5 19.9 7.6 13.8 3.2 9.5 9.3 8.6"/></svg>';
  let ov, dr, current = 'home';
  const svg = (p) => '<svg viewBox="0 0 24 24">' + p + '</svg>';
  const TV = '<svg class="ol" viewBox="0 0 24 24"><path d="M4 7h16a1 1 0 011 1v11a1 1 0 01-1 1H4a1 1 0 01-1-1V8a1 1 0 011-1zM8 3l4 4 4-4"/></svg>';
  const FILM = '<svg class="ol" viewBox="0 0 24 24"><path d="M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4"/></svg>';
  const GEAR = '<svg class="ol" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M16 5a2 2 0 100 4 2 2 0 000-4zM8 15a2 2 0 100 4 2 2 0 000-4z"/></svg>';
  function catalog(sec, type) { AF.sec = sec; AF.type = type; AF.genre = ''; $('#q').value = ''; loadCatalog(); }
  function go(k) {
    if (k === 'home') catalog('EPS', 'SERIES');
    else if (k === 'series') catalog('latest', 'SERIES');
    else if (k === 'movies') catalog('latest', 'MOVIE');
    else if (k === 'genre') { AF.sec = 'latest'; AF.type = 'SERIES'; goGenre(); }
    else if (k === 'hist') showList('متابعة المشاهدة', 'hist', 'nHist');
    else if (k === 'fav') $('#nFav').click();
    else settings();
  }
  const COLORS = [['#6558ff', '#8f85ff'], ['#2f7df6', '#6aa5ff'], ['#12a594', '#3fd0bd'], ['#e5487a', '#ff7aa5'], ['#e8772e', '#ffa15c']];
  function paint(i) {
    const [a1, a2] = COLORS[i] || COLORS[0], r = document.documentElement.style;
    [['--a1', a1], ['--a2', a2], ['--nf', a1], ['--grad', a1]].forEach(([k, v]) => r.setProperty(k, v));
    const st = document.querySelectorAll('#ag stop');
    if (st[0]) { st[0].style.stopColor = a1; st[1].style.stopColor = a2; }
  }
  document.addEventListener('DOMContentLoaded', () => paint(store.get('color', 0)));

  const li = (d) => '<svg class="sti" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
  const CHEV = li('M15 5l-7 7 7 7');
  const SI = {
    color: li('M12 3s6 7 6 11.500a6 6 0 01-12 0C6 10 12 3 12 3z'),
    bell: li('M6 16v-5a6 6 0 0112 0v5l2 2H4zM10 21h4'),
    globe: li('M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18'),
    clock: li('M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2'),
    heart: li('M12 20s-8-5-8-11a4.500 4.500 0 018-2.700A4.500 4.500 0 0120 9c0 6-8 11-8 11z')
  };
  function settings() {
    let box = $('#stp'); if (box) box.remove();
    box = document.createElement('div'); box.id = 'stp'; box.dir = 'rtl';
    const row = (id, icon, label, val) => '<button class="strow" id="' + id + '">' + icon + '<span>' + label + '</span><em>' + val + '</em>' + CHEV + '</button>';
    const sec = (t, rows) => '<h3>' + t + '</h3><div class="stcard">' + rows + '</div>';
    const on = (v) => (v ? 'مفعّل' : 'متوقف');
    const dot = '<i style="background:var(--a1)"></i>';
    box.innerHTML = '<header class="sthead"><button id="stBack" aria-label="رجوع">' + li('M9 5l7 7-7 7') + '</button><h2>الإعدادات</h2></header>' +
      sec('التفضيلات', row('stColor', SI.color, 'لون التطبيق', dot) + row('sTr', SI.globe, 'ترجمة وصف الأنمي', on(translateOn))) +
      sec('الإشعارات', row('sNt', SI.bell, 'إشعار بالحلقات الجديدة', on(notifyOn))) +
      sec('البيانات', row('stHist', SI.clock, 'مسح سجل المشاهدة', '') + row('stFav', SI.heart, 'مسح المفضلة', ''));
    document.body.appendChild(box);
    const val = (id, t) => { $('#' + id + ' em').textContent = t; };
    $('#stBack').onclick = () => box.remove();
    $('#stColor').onclick = () => { const i = (store.get('color', 0) + 1) % COLORS.length; store.set('color', i); paint(i); };
    $('#sTr').onclick = () => { translateOn = !translateOn; store.set('translateOn', translateOn); val('sTr', on(translateOn)); };
    $('#sNt').onclick = () => { notifyOn = !notifyOn; store.set('notifyOn', notifyOn); val('sNt', on(notifyOn)); };
    [['stHist', 'hist'], ['stFav', 'fav']].forEach(([id, key]) => {
      let armed = false;
      $('#' + id).onclick = () => {
        if (!armed) { armed = true; val(id, 'اضغط مرة أخرى'); return; }
        store.set(key, []); armed = false; val(id, 'تم المسح');
      };
    });
  }

  function build() {
    ov = document.createElement('div'); ov.id = 'drOv';
    dr = document.createElement('aside'); dr.id = 'dr'; dr.setAttribute('dir', 'rtl');
    document.body.append(ov, dr);
    ov.addEventListener('click', close);
    document.addEventListener('wa-close-drawer', close);
  }

  function render() {
    const cur = (id) => { const b = $('#' + id); return b && b.classList.contains('on') ? ' on' : ''; };
    dr.innerHTML =
      '<div class="drtitle" style="padding:calc(28px + env(safe-area-inset-top,0px)) 24px 14px;font:22px var(--f-title);direction:ltr;text-align:right">YOUZIX</div>' +
      '<nav>' +
        [['home', 'الرئيسية', ICON.home], ['series', 'مسلسلات أنمي', TV], ['movies', 'أفلام أنمي', FILM], ['genre', 'أنواع الأنمي', ICON.tag], ['hist', 'متابعة المشاهدة', ICON.clock], ['fav', 'المفضلة', ICON.heart], ['set', 'الإعدادات', GEAR]]
          .map(([k, n, i]) => '<button data-t="' + k + '" class="' + (current === k ? 'on' : '') + '">' + i + '<span>' + n + '</span></button>').join('') +
      '</nav>' +
      '<div class="drver" style="padding:14px 18px;font-size:12px;opacity:.55;direction:ltr;text-align:center">' + (window.WA_BUILD ? 'v' + window.WA_BUILD.v + ' · build #' + window.WA_BUILD.run + ' · ' + window.WA_BUILD.sha + '<br>' + window.WA_BUILD.date + ' UTC' : 'dev build (no version)') + '</div>';
    dr.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => {
      current = b.dataset.t; close(); setTimeout(() => go(current), 150);
    }));
  }

  function open() { document.body.classList.remove('cb-open'); if (!dr) build(); render(); document.body.classList.add('dr-open'); }
  function close() { document.body.classList.remove('dr-open'); }

  document.addEventListener('DOMContentLoaded', () => {
    const q = $('#q'); if (q && q.placeholder) q.placeholder = q.placeholder.replace(/\s*\(Ctrl\+K\)/i, '');
    // تفويض على document (capture): كيخدم حتى إلا تعاود بناء الهيدر، وبلا ما يتأثر بترتيب السكريبتات
    const toggle = (e) => {
      const t = e.target && e.target.closest && e.target.closest('.brand');
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      document.body.classList.contains('dr-open') ? close() : open();
    };
    document.addEventListener('click', toggle, true);
  });

  /* ===== زر الكومبو (حدا البحث): الأقسام + المفضلة + الرئيسية + التصنيفات ===== */
  const SECS = [['EPS', 'آخر الحلقات'], ['latest', 'آخر الإضافات'], ['DUBBED', 'مدبلج'], ['POPULARITY', 'الأكثر شعبية'], ['HIGHEST_RATE', 'الأعلى تقييماً'], ['AIRING', 'يُعرض حالياً'], ['SEASON', 'أنمي الموسم'], ['SCHEDULE', 'جدول الحلقات']];
  const GRID = '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>';
  const TAG = ICON.tag;
  const SEC_ICON = {
    EPS: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2a10 10 0 1 0 .01 0zM9.500 7.500v9l7.500-4.500z"/></svg>',
    latest: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm4.750 4v3.750H7v2.500h3.750V17h2.500v-3.750H17v-2.500h-3.750V7z"/></svg>',
    POPULARITY: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M13 1c0 6 7 8 7 14a8 8 0 0 1-16 0c0-4 2-6 4-8 0 2 1 3 2 3.500C9.500 7 11 3 13 1zm-1 13c-4 4-3 6.500 0 6.500s4-2.500 0-6.500z"/></svg>',
    HIGHEST_RATE: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="m12 1.500 3.200 6.800 7.300 1-5.300 5.200 1.300 7.500-6.500-3.600L5.500 22l1.300-7.500L1.500 9.300l7.300-1z"/></svg>',
    AIRING: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 9a3 3 0 1 0 .01 0zM4 4.500l2 2a8 8 0 0 0 0 11l-2 2a11 11 0 0 1 0-15zm16 0a11 11 0 0 1 0 15l-2-2a8 8 0 0 0 0-11z"/></svg>',
    SEASON: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 7a5 5 0 1 0 .01 0zM11 1h2v4h-2zm0 18h2v4h-2zM1 11h4v2H1zm18 0h4v2h-4z"/></svg>',
    SCHEDULE: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M7 2h2.500v2h5V2H17v2h2a3 3 0 0 1 3 3v2H2V7a3 3 0 0 1 3-3h2zM2 11h20v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zm4 3v4h4v-4z"/></svg>',
    DUBBED: '<svg class="ai" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2a4 4 0 0 1 4 4v5a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4zM4 11h2.500a5.500 5.500 0 0 0 11 0H20a8 8 0 0 1-6.750 7.900V22h-2.500v-3.100A8 8 0 0 1 4 11z"/></svg>'
  };
  let cb, cbOv, cbBtn;
  const waitFor = (fn, ms) => new Promise((res) => { const t0 = Date.now(); (function p() { const r = fn(); if (r) return res(r); if (Date.now() - t0 > ms) return res(null); setTimeout(p, 150); })(); });

  async function goSec(sec) {
    const chip = () => $('#fsec .chip[data-sec="' + sec + '"]');
    if (!chip()) { const h = $('#nHome'); if (h) h.click(); await waitFor(chip, 10000); }
    const c = chip(); if (c) c.click();
  }
  async function goGenre() {
    if (!$('#fgenre')) { const h = $('#nHome'); if (h) h.click(); await waitFor(() => $('#fgenre'), 10000); }
    const dd = $('#fgenre'); if (!dd) return;
    dd.scrollIntoView({ block: 'center' });
    setTimeout(() => { const b = dd.querySelector('.ddb'); if (b && dd.querySelector('.ddl').hidden) b.click(); }, 250);
  }

  function cbBuild() {
    cbOv = document.createElement('div'); cbOv.id = 'cbOv';
    cb = document.createElement('div'); cb.id = 'cb'; cb.setAttribute('dir', 'rtl');
    document.body.append(cbOv, cb);
    cbOv.addEventListener('click', cbClose);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cbClose(); });
    document.addEventListener('wa-close-drawer', cbClose);
  }
  function cbRender() {
    const fav = $('#nFav') && $('#nFav').classList.contains('on');
    const hist = $('#nHist') && $('#nHist').classList.contains('on');
    const chip = $('#fsec .chip.on');
    const secOn = !fav && !hist && chip ? chip.dataset.sec : '';
    const homeOn = !fav && !hist && !secOn;
    const it = (cls, key, icon, label, on) => '<button class="' + (on ? 'on ' : '') + cls + '" data-k="' + key + '">' + icon + '<span>' + label + '</span></button>';
    cb.innerHTML =
      it('', 'nHome', ICON.home, 'الرئيسية', homeOn) +
      it('', 'nFav', ICON.heart, 'المفضلة', fav) +
      it('', 'nHist', ICON.clock, 'سجل المشاهدة', hist) +
      '<hr>' +
      SECS.map(([v, n]) => it('', 'sec:' + v, SEC_ICON[v] || '<i class="dot"></i>', n, secOn === v)).join('') +
      '<hr>' + it('', 'genre', TAG, 'التصنيفات', false);
    cb.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.k; cbClose();
      if (k === 'diag') { setTimeout(() => window.__waDiag && window.__waDiag(), 100); }
      else if (k === 'nHome' || k === 'nFav' || k === 'nHist') { const t = $('#' + k); if (t) setTimeout(() => t.click(), 100); }
      else if (k === 'genre') setTimeout(goGenre, 100);
      else if (k.indexOf('sec:') === 0) setTimeout(() => goSec(k.slice(4)), 100);
    }));
  }
  function cbOpen() { if (!cb) cbBuild(); close(); cbRender(); document.body.classList.add('cb-open'); }
  function cbClose() { document.body.classList.remove('cb-open'); }

  document.addEventListener('DOMContentLoaded', () => {
    const hostEl = $('.ub') || $('.sb'); if (!hostEl) return;
    cbBtn = document.createElement('button');
    cbBtn.id = 'cbBtn'; cbBtn.type = 'button'; cbBtn.setAttribute('aria-label', 'الأقسام'); cbBtn.innerHTML = GRID;
    hostEl.parentNode.insertBefore(cbBtn, hostEl);
    cbBtn.addEventListener('click', (e) => { e.stopPropagation(); document.body.classList.contains('cb-open') ? cbClose() : cbOpen(); });
  });
})();

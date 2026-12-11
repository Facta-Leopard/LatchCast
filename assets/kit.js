/* Liquid Glass kit · 공통 틀 (ForgePlay 홈 셸에서 일반화)
   페이지: <head>에서 assets/site.js(설정) 다음에 이 파일을 불러옴.
   <body data-page="home|support|privacy|..."> 안에 <div id="lg-nav"></div> ... <div id="lg-foot"></div>.
   본문 언어: 언어마다 <div data-l="ko">…</div> 처럼 나눠 두면, 고른 언어 것만 보임. */
(() => {
  'use strict';
  const S = window.SITE || {};
  const LANGS = S.langs || [['en', 'English']];
  const CODES = LANGS.map((l) => l[0]);
  const KEY = 'lg-lang-' + (S.id || 'site');
  // urlLang: 언어를 브라우저 저장소에 두지 않고 주소(?lang=)에만 남김
  const URLLANG = !!S.urlLang;
  const pickInitial = () => {
    try { const q = new URLSearchParams(location.search).get('lang'); if (q && CODES.includes(q)) return q; } catch (e) {}
    if (!URLLANG) { try { const v = localStorage.getItem(KEY); if (v && CODES.includes(v)) return v; } catch (e) {} }
    const nav = (navigator.languages || [navigator.language || '']).map((x) => String(x));
    for (const n of nav) {
      const low = n.toLowerCase();
      if (low.startsWith('zh')) {
        const trad = /hant|tw|hk|mo/.test(low);
        const want = trad ? 'zh-Hant' : 'zh-Hans';
        if (CODES.includes(want)) return want;
      }
      const base = low.split('-')[0];
      const hit = CODES.find((c) => c.toLowerCase() === low) || CODES.find((c) => c.toLowerCase().split('-')[0] === base);
      if (hit) return hit;
    }
    return S.defaultLang && CODES.includes(S.defaultLang) ? S.defaultLang : CODES[0];
  };
  let lang = pickInitial();
  const root = document.documentElement;
  // 고르지 않은 언어 본문 숨기기(머리에서 바로 실행해 깜빡임 없음)
  const st = document.createElement('style');
  st.textContent = CODES.map((c) => 'html:not([data-lang="' + c + '"]) [data-l="' + c + '"]{display:none!important}').join('\n');
  document.head.appendChild(st);
  const setRoot = () => { root.dataset.lang = lang; root.lang = lang; };
  setRoot();

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // 여러 언어 글: {ko:'…', en:'…'} → 지금 언어, 없으면 영어, 그다음 첫 값
  const L = (o) => o == null ? '' : typeof o === 'string' ? o : (o[lang] ?? o.en ?? o[S.defaultLang] ?? Object.values(o)[0] ?? '');
  window.LG = { L: (o) => L(o), get lang() { return lang; } };
  const UI = {
    menu: { ko: '주요 메뉴', en: 'Main menu', de: 'Hauptmenü', es: 'Menú principal', fr: 'Menu principal', ja: 'メインメニュー', 'zh-Hans': '主菜单', 'zh-Hant': '主選單' },
    language: { ko: '언어', en: 'Language', de: 'Sprache', es: 'Idioma', fr: 'Langue', ja: '言語', 'zh-Hans': '语言', 'zh-Hant': '語言' },
    top: { ko: '맨 위로', en: 'Back to top', de: 'Nach oben', es: 'Volver arriba', fr: 'Haut de page', ja: 'トップへ', 'zh-Hans': '返回顶部', 'zh-Hant': '回到頂端' },
    verify: { ko: '확인 필요', en: 'To confirm', de: 'Zu prüfen', es: 'Por confirmar', fr: 'À confirmer', ja: '要確認', 'zh-Hans': '待确认', 'zh-Hant': '待確認' }
  };
  const page = () => document.body.dataset.page || '';
  const GLOBE = '<svg class="lang-ic" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M1.9 8h12.2M8 1.7c1.9 1.8 2.8 3.9 2.8 6.3S9.9 12.5 8 14.3C6.1 12.5 5.2 10.4 5.2 8S6.1 3.5 8 1.7z" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
  const CHEV = '<svg class="lang-chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.8 5 6.8l3-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CHECK = '<svg class="lang-check" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.4 5.8 10 11 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const APPLE = '<svg width="14" height="17" viewBox="0 0 14 17" aria-hidden="true"><path fill="currentColor" d="M11.6 9c0-2 1.7-3 1.8-3-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.2.8-.6 0-1.6-.7-2.7-.7C3.1 4.5 1.8 5.3 1 6.6-.5 9.2.6 13 2.1 15.1c.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.2 0 1.6.7 2.7.6 1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.1-.8-2.1-3.2zM9.6 3.1c.6-.7 1-1.7.9-2.6-.8 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.5.9.1 1.9-.5 2.5-1.2z"/></svg>';
  window.LG.APPLE = APPLE;

  function build() {
    const nav = document.getElementById('lg-nav');
    const items = S.nav || [];
    if (nav) {
      const logo = S.logo || {};
      const imgs = logo.dark
        ? '<img class="logo-l" src="' + esc(logo.light) + '" alt="" width="24" height="24"><img class="logo-d" src="' + esc(logo.dark) + '" alt="" width="24" height="24">'
        : (logo.light ? '<img src="' + esc(logo.light) + '" alt="" width="24" height="24">' : '');
      const cta = S.cta ? '<a class="btn nav-cta" href="' + esc(S.cta.href) + '"' + (/^https?:/.test(S.cta.href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(S.navCta || S.cta.label)) + '</a>' : '';
      const langBtn = LANGS.length > 1
        ? '<button type="button" class="pill lang-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="lg-lang-menu">' + GLOBE + '<span class="lang-cur"></span>' + CHEV + '</button>'
        : '';
      nav.outerHTML =
        '<div class="navwrap"><nav class="navbar">' +
        '<a class="brand" href="index.html"' + (page() === 'home' ? ' aria-current="page"' : '') + '>' + imgs + '<span class="brand-name">' + esc(S.name || '') + '</span></a>' +
        '<div class="navlinks"><span class="nl-glass" aria-hidden="true"><i></i></span>' +
        items.map((it) => '<a class="pill" data-k="' + esc(it.k) + '" href="' + esc(it.href) + '"' + (it.k === page() ? ' aria-current="page"' : '') + (/^https?:/.test(it.href) ? ' target="_blank" rel="noopener"' : '') + '></a>').join('') +
        '</div>' + langBtn + cta + '</nav>' +
        (LANGS.length > 1 ? '<div class="lang-menu" id="lg-lang-menu" role="listbox" data-open="false">' +
          LANGS.map(([code, name], i) => '<button type="button" role="option" class="lang-opt" data-lang="' + code + '" lang="' + code + '" style="--i:' + i + '" tabindex="-1"><span>' + esc(name) + '</span>' + CHECK + '</button>').join('') +
          '</div>' : '') +
        '</div>';
      wireNav();
    }
    const fab = document.createElement('a');
    fab.className = 'fab-top'; fab.href = '#top';
    fab.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 14.5V3.5M4 8.5 9 3.5l5 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    fab.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    document.body.appendChild(fab);
    const topCheck = () => { fab.dataset.show = (window.scrollY || 0) > 560 ? 'true' : 'false'; };
    window.addEventListener('scroll', topCheck, { passive: true });
    window.addEventListener('resize', topCheck, { passive: true });
    topCheck();
    window.LG.fab = fab;
    document.addEventListener('touchstart', () => {}, { passive: true });
    apply();
    // 따라 움직이는 유리: 버튼 묶음과 목차
    document.querySelectorAll('.seg, .toc').forEach((s) => lens(s, 'button, a', { rest: '[aria-pressed="true"], [aria-current="true"], [aria-current="page"]', cls: 'lens-pill' }));
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) document.querySelectorAll('.lens-rows').forEach((h) => lens(h, '.row', { padX: 14, cls: 'lens-row' }));
  }

  let moveTo = () => {};
  let navShown = null, navCur = null;
  function wireNav() {
    const links = document.querySelector('.navlinks');
    const glass = links.querySelector('.nl-glass');
    const pills = Array.from(links.querySelectorAll('.pill'));
    navCur = links.querySelector('.pill[aria-current="page"]');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    moveTo = (el, instant) => {
      if (!el) { glass.classList.remove('on'); navShown = null; pills.forEach((p) => p.classList.remove('lit')); return; }
      const x = el.offsetLeft, w = el.offsetWidth;
      if (instant || !glass.classList.contains('on')) {
        glass.style.transition = 'none';
        glass.style.transform = 'translateX(' + x + 'px)'; glass.style.width = w + 'px';
        void glass.offsetWidth; glass.style.transition = '';
      } else if (el !== navShown) {
        glass.style.transform = 'translateX(' + x + 'px)'; glass.style.width = w + 'px';
        if (!still) { const i = glass.firstChild; i.classList.remove('wob'); void i.offsetWidth; i.classList.add('wob'); }
      }
      glass.classList.add('on');
      glass.classList.toggle('cur', el === navCur);
      pills.forEach((p) => p.classList.toggle('lit', p === el));
      navShown = el;
    };
    const rest = () => moveTo(navCur, false);
    pills.forEach((p) => {
      p.addEventListener('pointerenter', () => moveTo(p));
      p.addEventListener('focus', () => moveTo(p));
      p.addEventListener('pointerdown', () => { moveTo(p); p.classList.add('down'); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => p.addEventListener(ev, () => p.classList.remove('down')));
    });
    links.addEventListener('pointerleave', rest);
    links.addEventListener('focusout', (e) => { if (!links.contains(e.relatedTarget)) rest(); });
    window.addEventListener('resize', () => moveTo(navShown || navCur, true));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTo(navShown || navCur, true));
    requestAnimationFrame(() => { if (navCur) { links.scrollLeft = navCur.offsetLeft - (links.clientWidth - navCur.offsetWidth) / 2; moveTo(navCur, true); } });

    const btn = document.querySelector('.lang-btn');
    const menu = document.getElementById('lg-lang-menu');
    if (!btn || !menu) return;
    const wrapEl = document.querySelector('.navwrap');
    const opts = Array.from(menu.querySelectorAll('.lang-opt'));
    const place = () => {
      const b = btn.getBoundingClientRect(), w = wrapEl.getBoundingClientRect();
      menu.style.right = Math.max(8, w.right - b.right - 8) + 'px';
      menu.style.top = (b.bottom - w.top + 10) + 'px';
    };
    const open = (kb) => { place(); menu.dataset.open = 'true'; btn.setAttribute('aria-expanded', 'true'); const t = kb ? opts.find((o) => o.dataset.lang === lang) : null; if (t) setTimeout(() => t.focus(), still ? 0 : 120); };
    const close = (back) => { menu.dataset.open = 'false'; btn.setAttribute('aria-expanded', 'false'); if (back) btn.focus(); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); menu.dataset.open === 'true' ? close() : open(e.detail === 0); });
    btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); open(true); } });
    document.addEventListener('click', (e) => { if (menu.dataset.open === 'true' && !menu.contains(e.target)) close(); });
    window.addEventListener('resize', () => { if (menu.dataset.open === 'true') place(); });
    menu.addEventListener('keydown', (e) => {
      const i = opts.indexOf(document.activeElement);
      if (e.key === 'Escape') { e.preventDefault(); close(true); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
      else if (e.key === 'Tab') close();
    });
    opts.forEach((o) => o.addEventListener('click', (e) => { e.stopPropagation(); setLang(o.dataset.lang); close(true); }));
  }

  function renderFoot() {
    const holder = document.getElementById('lg-foot');
    if (!holder) return;
    const f = S.foot || {};
    const links = (f.links || []).map((x) => '<a href="' + esc(x.href) + '"' + (/^https?:|^mailto:/.test(x.href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(x.label)) + '</a>').join('');
    holder.innerHTML = '<footer class="foot"><div class="wrap">' +
      (links ? '<div class="foot-links">' + links + '</div>' : '') +
      (f.notes || []).map((n) => '<p>' + esc(L(n)) + '</p>').join('') +
      (f.copy ? '<p>' + esc(L(f.copy)) + '</p>' : '') +
      '</div></footer>';
  }

  function apply() {
    setRoot();
    document.querySelectorAll('.navlinks .pill').forEach((p) => { const it = (S.nav || []).find((n) => n.k === p.dataset.k); if (it) p.textContent = L(it.label); });
    const nb = document.querySelector('.navbar'); if (nb) nb.setAttribute('aria-label', L(UI.menu));
    const cta = document.querySelector('.nav-cta'); if (cta && S.cta) cta.textContent = L(S.navCta || S.cta.label);
    const lb = document.querySelector('.lang-btn');
    if (lb) { lb.querySelector('.lang-cur').textContent = (LANGS.find((l) => l[0] === lang) || LANGS[0])[1]; lb.setAttribute('aria-label', L(UI.language)); }
    const menu = document.getElementById('lg-lang-menu');
    if (menu) { menu.setAttribute('aria-label', L(UI.language)); menu.querySelectorAll('.lang-opt').forEach((o) => o.setAttribute('aria-selected', String(o.dataset.lang === lang))); }
    if (window.LG.fab) window.LG.fab.setAttribute('aria-label', L(UI.top));
    document.querySelectorAll('mark.verify').forEach((m) => m.dataset.tag = L(UI.verify));
    const t = S.titles && S.titles[page()]; if (t) document.title = L(t);
    const d = S.descriptions && S.descriptions[page()]; if (d) { let m = document.querySelector('meta[name="description"]'); if (m) m.content = L(d); }
    renderFoot();
    requestAnimationFrame(() => moveTo(navShown || navCur, true));
    if (URLLANG) {
      document.querySelectorAll('a[href]').forEach((a) => {
        const h = a.getAttribute('href');
        if (!h || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(h)) return;
        try {
          const u = new URL(h, location.href);
          if (u.origin !== location.origin) return;
          u.searchParams.set('lang', lang);
          const q = u.search, hash = u.hash, path = h.split(/[?#]/)[0];
          a.setAttribute('href', path + q + hash);
        } catch (e) {}
      });
    }
    document.dispatchEvent(new CustomEvent('lg:lang', { detail: { lang } }));
  }
  function setLang(code) {
    if (!CODES.includes(code)) return;
    lang = code;
    if (URLLANG) {
      try { const u = new URL(location.href); u.searchParams.set('lang', code); history.replaceState(history.state, '', u); } catch (e) {}
    } else {
      try { localStorage.setItem(KEY, code); } catch (e) {}
    }
    apply();
  }
  window.LG.setLang = setLang;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastLens = null;
  const lens = (host, sel, o) => {
    if (!host || host.__fpLens) return;
    o = o || {};
    const padX = o.padX || 0, padY = o.padY || 0;
    host.__fpLens = true;
    host.classList.add('has-lens');
    const g = document.createElement('span');
    g.className = 'lens' + (o.cls ? ' ' + o.cls : ''); g.setAttribute('aria-hidden', 'true'); g.innerHTML = '<i></i>';
    const mount = () => { if (g.parentNode !== host) host.insertBefore(g, host.firstChild); };
    mount();
    let shown = null;
    const restEl = () => (o.rest ? host.querySelector(o.rest) : null);
    const items = () => Array.from(host.querySelectorAll(sel));
    const place = (el, instant) => {
      mount();
      if (!el || !host.contains(el) || !el.offsetWidth) {
        if (g.classList.contains('on') && o.flow) lastLens = { r: g.getBoundingClientRect(), t: performance.now(), flow: o.flow };
        g.classList.remove('on'); shown = null; items().forEach((x) => x.classList.remove('lens-lit')); return;
      }
      const h = host.getBoundingClientRect(), r = el.getBoundingClientRect();
      const x = r.left - h.left - host.clientLeft + host.scrollLeft - padX;
      const y = r.top - h.top - host.clientTop + host.scrollTop - padY;
      const w = r.width + padX * 2, hh = r.height + padY * 2;
      const set = () => { g.style.transform = 'translate(' + x + 'px,' + y + 'px)'; g.style.width = w + 'px'; g.style.height = hh + 'px'; };
      const from = !instant && !g.classList.contains('on') && o.flow && lastLens && lastLens.flow === o.flow && performance.now() - lastLens.t < 450 ? lastLens.r : null;
      if (from) {
        // 앞 판의 렌즈 자리에서 시작해 이번 항목으로 미끄러짐
        g.style.transition = 'none';
        g.style.transform = 'translate(' + (from.left - h.left - host.clientLeft + host.scrollLeft) + 'px,' + (from.top - h.top - host.clientTop + host.scrollTop) + 'px)';
        g.style.width = from.width + 'px'; g.style.height = from.height + 'px';
        g.classList.add('on'); void g.offsetWidth; g.style.transition = ''; set();
        lastLens = null;
      } else if (instant || !g.classList.contains('on')) {
        g.style.transition = 'none'; set(); void g.offsetWidth; g.style.transition = '';
      } else {
        const moved = el !== shown; set();
        if (moved && !still) { const i = g.firstChild; i.classList.remove('wob'); void i.offsetWidth; i.classList.add('wob'); }
      }
      g.classList.add('on');
      g.classList.toggle('cur', !!o.rest && el === restEl());
      items().forEach((x) => x.classList.toggle('lens-lit', x === el));
      shown = el;
    };
    const pick = (t) => { const el = t && t.closest ? t.closest(sel) : null; return el && host.contains(el) ? el : null; };
    const back = () => place(restEl(), false);
    host.addEventListener('pointerover', (e) => { const el = pick(e.target); if (el && el !== shown) place(el); });
    host.addEventListener('pointerleave', back);
    host.addEventListener('focusin', (e) => { const el = pick(e.target); if (el) place(el); });
    host.addEventListener('focusout', (e) => { if (!host.contains(e.relatedTarget)) back(); });
    host.addEventListener('pointerdown', (e) => { const el = pick(e.target); if (el) { place(el); host.classList.add('lens-down'); } });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => host.addEventListener(ev, () => host.classList.remove('lens-down')));
    // 선택이 바뀌거나(필터) 목록이 다시 그려지면 자리를 다시 잡음
    let busy = false;
    const again = () => { if (busy) return; busy = true; requestAnimationFrame(() => { busy = false; const keep = shown && host.contains(shown) && host.matches(':hover') ? shown : restEl(); place(keep, !keep || keep !== shown); }); };
    new MutationObserver(again).observe(host, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-selected', 'aria-current', 'hidden', 'open', 'aria-expanded'] });
    if (window.ResizeObserver) new ResizeObserver(again).observe(host);
    window.addEventListener('resize', again);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
    requestAnimationFrame(() => place(restEl(), true));
    return { place, back };
  };
  window.LG.lens = lens;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

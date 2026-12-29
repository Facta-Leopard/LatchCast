// Loaded only on the home and support pages, before kit.js builds the navigation.
(() => {
  'use strict';
  const links = {};
  const labels = {};
  document.querySelectorAll('[data-l] [data-contact]').forEach(link => {
    const lang = link.closest('[data-l]').dataset.l;
    links[lang] = link;
    labels[lang] = link.textContent;
  });

  const dialog = document.getElementById('fleo');
  const contact = { k: 'contact', href: dialog ? '#board' : 'support.html#board', label: labels };
  const { SITE, LG } = window;
  SITE.nav.splice(1, 0, contact);
  const footer = SITE.foot.links.find(link => link.href.endsWith('/issues'));
  if (footer) Object.assign(footer, contact);

  document.addEventListener('lg:lang', () => {
    const url = new URL(location.href);
    if (url.searchParams.has('lang') && url.searchParams.get('lang') !== LG.lang) {
      url.searchParams.set('lang', LG.lang);
      history.replaceState(history.state, '', url);
    }
  });

  if (!dialog) {
    // Pass the selected locale even if browser storage is disabled.
    function updateLinks() {
      const href = links[LG.lang].getAttribute('href');
      document.querySelectorAll('.navlinks [data-k="contact"], .foot-links a[href$="#board"]')
        .forEach(link => link.setAttribute('href', href));
      if (location.hash === '#board') location.replace(href);
    }
    document.addEventListener('lg:lang', updateLinks);
    window.addEventListener('hashchange', updateLinks);
    return;
  }

  // FLEO permits framing on the public Pages host. Other origins use the direct links.
  const canEmbed = location.origin === 'https://facta-leopard.github.io' && typeof dialog.showModal === 'function';
  if (!canEmbed) {
    document.addEventListener('lg:lang', () => {
      document.querySelectorAll('.navlinks [data-k="contact"], .foot-links a[href="#board"]').forEach(link => {
        link.href = links[LG.lang].href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      });
    });
    return;
  }

  const controls = {
    'en': ['Open in new tab', 'Close', 'Connecting'],
    'ko': ['새 탭에서 열기', '닫기', '접속 중'],
    'ja': ['新しいタブで開く', '閉じる', '接続中'],
    'zh-Hans': ['在新标签页打开', '关闭', '正在连接'],
    'zh-Hant': ['在新分頁開啟', '關閉', '連線中'],
    'es': ['Abrir en otra pestaña', 'Cerrar', 'Conectando'],
    'de': ['In neuem Tab öffnen', 'Schließen', 'Verbindung wird hergestellt'],
    'fr': ['Ouvrir dans un nouvel onglet', 'Fermer', 'Connexion en cours']
  };
  const origin = 'https://board.129-225-142-139.sslip.io';
  const boardLang = lang => new URL(links[lang].href).searchParams.get('lang');
  const frame = dialog.querySelector('iframe');
  const direct = dialog.querySelector('a');
  const close = dialog.querySelector('button');
  const dial = dialog.querySelector('.fleo-dial');
  let timer;
  function sync() {
    const lang = LG.lang;
    const card = links[lang].closest('.contact');
    const [openLabel, closeLabel, status] = controls[lang];
    const title = card.querySelector('h2').textContent;
    document.getElementById('fleo-title').textContent = title;
    document.getElementById('fleo-info').textContent =
      card.querySelector('.muted').textContent + ' ' + card.querySelector('.note').textContent;
    frame.title = 'FLEO · ' + title;
    direct.href = links[lang].href;
    direct.textContent = openLabel + ' ↗';
    close.setAttribute('aria-label', closeLabel);
    dial.querySelector('.fleo-status').textContent = status + '…';
    if (frame.hasAttribute('src')) {
      frame.contentWindow.postMessage({ type: 'fleo-board-lang', lang: boardLang(lang) }, origin);
    }
  }
  document.addEventListener('lg:lang', sync);
  frame.addEventListener('load', sync);
  window.addEventListener('message', event => {
    if (event.origin !== origin || event.source !== frame.contentWindow || event.data?.type !== 'fleo-board-lang') return;
    const lang = Object.keys(links).find(code => boardLang(code) === event.data.lang);
    if (lang && lang !== LG.lang) LG.setLang(lang);
  });

  function skip() {
    clearTimeout(timer);
    dial.hidden = true;
  }
  function openBoard() {
    if (dialog.open) return;
    const first = !frame.hasAttribute('src');
    // Leave the frame intact on close so drafts survive reopening on this page.
    if (first) frame.src = links[LG.lang].href;
    dialog.showModal();
    close.focus();
    if (first && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      dial.hidden = false;
      timer = setTimeout(skip, 1400);
    }
  }
  dial.addEventListener('click', skip);
  dialog.addEventListener('keydown', skip);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    skip();
    if (location.hash === '#board') history.replaceState(history.state, '', location.pathname + location.search);
  });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!event.target.closest('a[data-contact], a[href="#board"]')) return;
    event.preventDefault();
    openBoard();
  });
  function route() {
    if (location.hash === '#board') openBoard();
    else if (dialog.open) dialog.close();
  }
  document.addEventListener('DOMContentLoaded', route);
  window.addEventListener('hashchange', route);
})();

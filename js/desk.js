/* Store Desk visitor counts (Dec 25 2026). Counts real people for Anwar's private desk: which page, which
   product, what is in the cart, what was searched. No names, no typed form data, no IP address, and nothing is
   sent until the person scrolls, taps or types, so most bots never count. A browser that sends "do not track my
   data" (Global Privacy Control) is left alone. ?desk=off stops counting this browser, ?desk=on starts it again. */
(function () {
  if (window.__desk || navigator.webdriver || navigator.globalPrivacyControl) return;
  window.__desk = 1;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var q = new URLSearchParams(location.search), sw = q.get('desk');
  if (sw === 'off' || sw === 'on') ls('deskOff', sw === 'off' ? '1' : '');
  if (ls('deskOff') === '1') return;
  var mem = '', KEY = 'deskId';
  function id() {
    var v = ls(KEY) || mem;
    if (!/^[a-z0-9]{16}$/.test(v)) {
      var a = new Uint8Array(16); crypto.getRandomValues(a);
      v = Array.from(a, function (n) { return (n % 36).toString(36); }).join(''); ls(KEY, v); mem = v;
    }
    return v;
  }
  function src() {
    var u = q.get('utm_source'); if (u) return u;
    if (q.get('gclid')) return 'google ads'; if (q.get('fbclid')) return 'facebook';
    try {
      var h = new URL(document.referrer).hostname.replace(/^www\./, '');
      if (!h || h === location.hostname.replace(/^www\./, '')) return '';
      var m = /(google|bing|yahoo|duckduckgo|facebook|instagram|tiktok|youtube|linkedin|chatgpt|perplexity|yelp|nextdoor)\./.exec(h);
      return m ? m[1] : h;
    } catch (e) { return ''; }
  }
  var pb = document.querySelector('[data-add][data-useqty]'), prod = null;
  try { prod = pb && JSON.parse(pb.getAttribute('data-add')); } catch (e) {}
  function send(e, x) {
    var b = Object.assign({ e: e, v: id(), p: location.pathname, src: src() }, x || {});
    try { fetch('/api/desk-event', { method: 'POST', body: JSON.stringify(b), keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(function () {}); } catch (_) {}
  }
  var on = false, beats = 0;
  function start() {
    if (on) return; on = true;
    SIG.forEach(function (s) { removeEventListener(s, start, true); });
    send('view', prod ? { sku: prod.sku, title: prod.title } : null);
    var t = setInterval(function () { if (document.hidden) return; if (++beats > 10) return clearInterval(t); send('beat'); }, 90000);
  }
  var SIG = ['pointerdown', 'touchstart', 'keydown', 'wheel', 'scroll', 'mousemove'];
  SIG.forEach(function (s) { addEventListener(s, start, { capture: true, passive: true }); });

  function cart() {
    var l; try { l = JSON.parse(ls('aessPartsList') || '[]'); } catch (e) { l = []; }
    send('cart', { items: l.slice(0, 40).map(function (i) { return { sku: i.sku, qty: i.qty, title: i.title }; }) });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target; if (!t) return;
    var a = t.closest('[data-add]'), h = t.closest('a[href^="tel:"],a[href^="sms:"]');
    if (h) send('call');
    if (a) {
      try {
        var it = JSON.parse(a.getAttribute('data-add')), qi = document.getElementById('st-qty');
        send('add', { sku: it.sku, title: it.title, n: a.hasAttribute('data-useqty') && qi ? parseInt(qi.value) || 1 : 1 });
      } catch (_) {}
    }
    if (a || t.closest('[data-q],[data-rm]')) setTimeout(cart, 50);
  }, true);
  document.addEventListener('submit', function (e) { if (e.target && e.target.id === 'st-checkout') send('checkout'); }, true);
  var si = document.getElementById('st-search'), last = '', timer;
  if (si) si.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var v = si.value.trim().toLowerCase(); if (v.length < 3 || v === last) return; last = v;
      send('search', { term: v.slice(0, 60), n: document.querySelectorAll('#st-results a').length });
    }, 1800);
  });
})();

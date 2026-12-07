/* Dec 7 2026 — accessibility fix Anwar approved.
   FAQ toggles and other clickable boxes are plain <div>/<span> elements with onclick, so keyboard
   and screen-reader users couldn't open them. This makes them reachable with Tab and opens them
   with Enter or Space, exactly like a click. Nothing changes for mouse or touch users. */
(function () {
  function wire(el) {
    if (el.__uxWired) return;
    el.__uxWired = true;
    var tag = el.tagName;
    if (tag === 'A' || tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'LABEL' || tag === 'SUMMARY') return;
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button');
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', function (e) {
      if (e.target !== el) return;
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        el.click();
      }
    });
  }
  function run() {
    var els = document.querySelectorAll('div[onclick],span[onclick],li[onclick],p[onclick],img[onclick],section[onclick]');
    for (var i = 0; i < els.length; i++) wire(els[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

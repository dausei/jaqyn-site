// Shows one language at a time: the one in the address (#ru, #kk, #en), else the browser's, else Russian.
(function () {
  document.documentElement.classList.add('js');
  var langs = ['ru', 'kk', 'en'];
  function pick() {
    var hash = location.hash.replace('#', '');
    if (langs.indexOf(hash) >= 0) return hash;
    var nav = (navigator.language || 'ru').slice(0, 2);
    return langs.indexOf(nav) >= 0 ? nav : 'ru';
  }
  function show() {
    var lang = pick();
    document.documentElement.lang = lang;
    document.querySelectorAll('section.lang').forEach(function (s) { s.classList.toggle('active', s.id === lang); });
    document.querySelectorAll('nav.lang a').forEach(function (a) { a.setAttribute('aria-current', a.getAttribute('href') === '#' + lang); });
    // Links to the other pages keep the language.
    document.querySelectorAll('a[data-page]').forEach(function (a) { a.href = a.getAttribute('data-page') + '#' + lang; });
  }
  // The hash picks a language, it's not a place to jump to: keep the page at its top.
  function top() { window.scrollTo(0, 0); }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.addEventListener('hashchange', function () { show(); top(); });
  document.addEventListener('DOMContentLoaded', show);
  window.addEventListener('load', function () { setTimeout(top, 0); });
})();

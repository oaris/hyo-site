// Shows one language at a time. "#ar" or "#en" at the end of the address
// picks it; without one, the browser's first language does. Without this
// script the page shows both languages, one under the other.
(function () {
  var root = document.documentElement;

  function chosen() {
    var hash = location.hash.replace("#", "");
    if (hash === "ar" || hash === "en") return hash;
    var first = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
    return /^ar\b/i.test(first) ? "ar" : "en";
  }

  function apply() {
    var lang = chosen();
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    var article = document.querySelector('article[lang="' + lang + '"]');
    if (article && article.dataset.title) document.title = article.dataset.title;

    // Links to the other pages keep the language.
    var links = document.querySelectorAll("a[data-page]");
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", links[i].dataset.page + "#" + lang);
    }
  }

  apply();
  document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("hashchange", apply);
})();

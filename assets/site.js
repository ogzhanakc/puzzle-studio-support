// Shows one language at a time. Without JavaScript both languages stay visible.
// Choice order: #tr / #en in the link, then the reader's last pick, then the browser language.
(function () {
  var blocks = document.querySelectorAll("[data-lang-block]");
  var links = document.querySelectorAll("[data-lang-link]");
  if (!blocks.length) return;

  function saved() {
    try {
      return localStorage.getItem("lang");
    } catch (e) {
      return null;
    }
  }

  function save(lang) {
    try {
      localStorage.setItem("lang", lang);
    } catch (e) {}
  }

  function pick() {
    var hash = location.hash.replace("#", "");
    if (hash === "tr" || hash === "en") return hash;
    var stored = saved();
    if (stored === "tr" || stored === "en") return stored;
    var nav = (navigator.language || "").toLowerCase();
    return nav.indexOf("tr") === 0 ? "tr" : "en";
  }

  function show(lang) {
    blocks.forEach(function (block) {
      block.hidden = block.getAttribute("data-lang-block") !== lang;
    });
    links.forEach(function (link) {
      link.setAttribute(
        "aria-current",
        link.getAttribute("data-lang-link") === lang ? "true" : "false"
      );
    });
    document.documentElement.lang = lang;
    var title = document.body.getAttribute("data-title-" + lang);
    if (title) document.title = title;
  }

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var lang = link.getAttribute("data-lang-link");
      save(lang);
      history.replaceState(null, "", "#" + lang);
      show(lang);
    });
  });

  window.addEventListener("hashchange", function () {
    show(pick());
  });

  show(pick());
})();

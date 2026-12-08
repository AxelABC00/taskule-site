// Language switch: ?lang=en / ?lang=tr, then the saved choice, then the browser language.
(function () {
  var root = document.documentElement;
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "tr" || q === "en") return q;
    try {
      var s = localStorage.getItem("taskule-lang");
      if (s === "tr" || s === "en") return s;
    } catch (e) {}
    return (navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  }
  function set(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    var t = root.getAttribute("data-title-" + l);
    if (t) document.title = t;
    document.querySelectorAll(".langs .btn").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set") === l ? "true" : "false");
      b.classList.toggle("gold", b.getAttribute("data-set") === l);
    });
  }
  set(pick());
  document.addEventListener("DOMContentLoaded", function () {
    set(root.getAttribute("data-lang"));
    document.querySelectorAll(".langs .btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = b.getAttribute("data-set");
        try { localStorage.setItem("taskule-lang", l); } catch (e) {}
        set(l);
      });
    });
  });
})();

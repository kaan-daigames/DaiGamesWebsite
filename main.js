(function () {
  "use strict";

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Underline the nav link of the section currently in view
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  function updateNav() {
    var current = null;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    navLinks.forEach(function (a) {
      var section = document.querySelector(a.getAttribute("href"));
      if (section && (atBottom || section.getBoundingClientRect().top <= window.innerHeight / 3)) current = a;
    });
    navLinks.forEach(function (a) {
      if (a === current) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNav, { passive: true });
  window.addEventListener("resize", updateNav);
  updateNav();

  // ---- Games list (data comes from games.js) ----
  var list = document.getElementById("game-list");
  var games = Array.isArray(window.GAMES) ? window.GAMES : [];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function storeLink(href, label) {
    var a = el("a", "store-link", label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  function storeBadge(href, src, alt) {
    var a = storeLink(href);
    a.className = "store-badge";
    var img = el("img");
    img.src = src;
    img.alt = alt;
    a.appendChild(img);
    return a;
  }

  var ul = el("ul", "game-grid");
  games.forEach(function (g) {
    var li = el("li", "game");
    if (g.image) {
      var img = el("img", "game-art");
      img.src = g.image;
      img.alt = g.title + " artwork";
      img.loading = "lazy";
      li.appendChild(img);
    }
    var body = el("div", "game-body");
    body.appendChild(el("h3", null, g.title));
    if (g.released) body.appendChild(el("p", "game-meta", "Released " + g.released));
    if (g.tagline) body.appendChild(el("p", "game-tagline", g.tagline));
    var links = el("div", "game-links");
    if (g.appStore) links.appendChild(storeBadge(g.appStore, "assets/games/Download_on_the_App_Store_Badge.svg", "Download on the App Store"));
    if (g.googlePlay) links.appendChild(storeBadge(g.googlePlay, "assets/games/Get_it_on_Google_Play_Badge.svg", "Get it on Google Play"));
    if (g.website) links.appendChild(storeLink(g.website, "Website"));
    if (links.children.length) body.appendChild(links);
    li.appendChild(body);
    ul.appendChild(li);
  });
  list.appendChild(ul);

  // Panel for the next game, shown under the released ones
  var empty = el("div", "empty");
  var slot = el("div", "empty-slot");
  slot.setAttribute("aria-hidden", "true");
  var mark = el("img");
  mark.src = "favicon.svg";
  mark.alt = "";
  slot.appendChild(mark);
  empty.appendChild(slot);

  var copy = el("div", "empty-copy");
  copy.appendChild(el("h3", null, "Our second game is on the way"));
  copy.appendChild(el("p", null, "We're hard at work on it. When it launches, you'll find it right here with links to download it."));
  var follow = el("a", "empty-link", "Get in touch for updates");
  follow.href = "#contact";
  copy.appendChild(follow);
  empty.appendChild(copy);
  list.appendChild(empty);
})();

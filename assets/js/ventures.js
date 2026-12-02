/* Skill Ventures — landing page. Content comes from assets/js/orgs.js. */
(function () {
  "use strict";
  var SV = window.SV;
  if (!SV) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var stacked = function () { return window.matchMedia("(max-width:1100px)").matches; };
  var canHover = function () { return window.matchMedia("(hover:hover)").matches; };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var orgs = SV.orgs;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function brand(node, o) {
    node.style.setProperty("--c", o.color);
    node.style.setProperty("--ca", o.accent);
    node.style.setProperty("--ci", o.ink);
  }

  /* ------------------------------------------------------------------ *
   * Organization columns
   * ------------------------------------------------------------------ */
  var deck = $("#deck");

  orgs.forEach(function (o, i) {
    var st = document.createElement("article");
    st.className = "stage";
    st.setAttribute("role", "listitem");
    brand(st, o);
    var work = (o.work || []).map(function (w) {
      var media = w.mp4
        ? '<video src="' + w.mp4 + '" poster="' + w.src + '" muted loop playsinline preload="none" aria-hidden="true"></video>'
        : '<img src="' + w.src + '" alt="" loading="lazy" decoding="async">' + (w.after ? '<img class="after" src="' + w.after + '" alt="" loading="lazy" decoding="async">' : "");
      return '<figure class="w"><span class="wm' + (w.crop ? " crop-" + w.crop : "") + '">' + media + "</span><figcaption>" + esc(w.cap) + "</figcaption></figure>";
    }).join("");
    var moving = o.bg ? ((o.work || []).filter(function (w) { return w.mp4 === o.bg; })[0] || { mp4: o.bg, src: o.bg.replace(".mp4", ".jpg") }) : (o.work || []).filter(function (w) { return w.mp4; })[0];
    var first = o.work && o.work[0] ? (o.work[0].after || o.work[0].src) : "";
    var still = "", unusedStill = moving
      ? '<video class="still' + (moving.crop ? " crop-" + moving.crop : "") + '" src="' + moving.mp4 + '" poster="' + moving.src + '" muted loop playsinline preload="auto" aria-hidden="true"></video>'
      : (first ? '<img class="still" src="' + first + '" alt="" loading="lazy" decoding="async">' : "");
    st.innerHTML =
      '<div class="face">' +
        still +
        '<span class="glow"></span><span class="fade"></span>' +
        '<span class="bar"></span><span class="dot"></span>' +
        '<span class="lg-fly" aria-hidden="true"><img src="' + o.logo + '" alt="" loading="lazy" decoding="async"></span>' +
        '<div class="rest" aria-hidden="true">' +
          '<h3 class="r-head">' + esc(o.service || "") + "</h3>" +
          '<p class="r-org">' + esc(o.name) + "</p>" +
          '<span class="r-rule"></span>' +
          '<ul class="r-list">' + (o.svc || o.services).slice(0, 4).map(function (x) { return "<li>" + esc(x.split(":")[0]) + "</li>"; }).join("") + "</ul>" +
        "</div>" +
        '<div class="open">' +
          '<div class="info"><div class="info-top">' +
            '<span class="logo logo-slot"><img src="' + o.logo + '" alt="" loading="lazy" decoding="async"></span>' +
            '<h2 class="name">' + esc(o.name) + "</h2>" +
            '<p class="line">' + esc(o.line || "") + "</p>" +
            '<ul class="svc">' + (o.svc || o.services).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
            "</div><div class=\"info-bot\">" +
            '<dl class="stats">' + (o.stats || []).map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
            '<span class="visit" aria-hidden="true">Enter site <b>→</b></span>' +
          "</div></div>" +
          '<div class="work"><p class="lbl">Work</p><div class="wg">' + work + "</div></div>" +
        "</div>" +
      "</div>" +
      '<a class="link" href="' + o.url + '" target="_blank" rel="noopener" aria-label="' + esc(o.name) + ". " + esc(o.line || "") + " Enter " + esc(o.domain) + ' (opens in a new tab)"></a>';
    deck.appendChild(st);
  });
  var stages = $$(".stage", deck);

  var cur = -1, inView = true;
  function playOpen() {
    stages.forEach(function (s) {
      var isOpen = (s.classList.contains("on") || s.matches(":hover") || s.matches(":focus-within")) && inView && !reduce;
      var go = function (v) { v.preload = "auto"; var p = v.play(); if (p) p.catch(function () {}); };
      // the footage behind each column keeps running; the work grid runs while its column is open
      $$("video.still", s).forEach(function (v) { if (inView && !reduce) go(v); else v.pause(); });
      $$(".wm video", s).forEach(function (v) { if (isOpen) go(v); else v.pause(); });
    });
  }
  function setIdx(i) {
    cur = i;
    stages.forEach(function (s, n) { s.classList.toggle("on", n === i); });
    setTimeout(playOpen, 30);
  }

  stages.forEach(function (st, i) {
    // the open column's clips play while the pointer or keyboard focus is on it
    st.addEventListener("pointerenter", function (e) { if (e.pointerType !== "mouse" || stacked()) return; setTimeout(playOpen, 30); });
    st.addEventListener("pointerleave", function (e) { if (e.pointerType !== "mouse" || stacked()) return; setTimeout(playOpen, 30); });
    $(".link", st).addEventListener("focus", function () { if (!stacked()) setTimeout(playOpen, 30); });
    $(".link", st).addEventListener("blur", function () { if (!stacked()) setTimeout(playOpen, 30); });
    // touch: the first tap opens a column, a second tap visits the site
    $(".link", st).addEventListener("click", function (e) {
      if (canHover() && !stacked()) return;
      if (cur !== i) {
        e.preventDefault(); setIdx(i);
        if (stacked()) setTimeout(function () { st.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }); }, 320);
      }
    });
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v !== inView) { inView = v; playOpen(); } }, { threshold: 0.25 }).observe(deck);
  }

  // each name is sized so its longest word fits the open column
  function fitNames() {
    var probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font:400 100px Audiowide,sans-serif;letter-spacing:.02em;text-transform:uppercase";
    document.body.appendChild(probe);
    stages.forEach(function (st, i) {
      var w = 0;
      orgs[i].name.split(/\s+/).forEach(function (word) { probe.textContent = word; w = Math.max(w, probe.getBoundingClientRect().width); });
      st.style.setProperty("--r", (w / 100 * 1.03).toFixed(3));
      var ws = 0;
      (orgs[i].service || "").split(/\s+/).forEach(function (word) { probe.textContent = word; ws = Math.max(ws, probe.getBoundingClientRect().width); });
      st.style.setProperty("--rs", (ws / 100 * 1.03).toFixed(3));
    });
    probe.remove();
  }

  // the open column is laid out at its final width, then trimmed so nothing is cut off
  var GROW = 5.6;
  function sizeStages() {
    var gap = 10, n = stages.length;
    var openW = Math.floor((deck.clientWidth - gap * (n - 1)) * GROW / (GROW + n - 1));
    deck.style.setProperty("--open-w", openW + "px");
    deck.style.setProperty("--deck-h", deck.clientHeight + "px");
    stages.forEach(function (st) {
      var prevOn = st.classList.contains("on");
      var all = [st].concat($$("*", st));
      all.forEach(function (el) { el.style.transition = "none"; });
      st.classList.add("on");
      var info = $(".info", st), box = $(".open", st);
      $$(".line, .stats, .svc li", st).forEach(function (el) { el.hidden = false; });
      void st.offsetWidth;
      if (stacked()) {
        st.style.setProperty("--openh", Math.ceil(box.scrollHeight + 8) + "px");
        // a closed row is as tall as the service block it holds
        var rest = $(".rest", st), prevPos = rest.style.position, prevH = st.style.height;
        st.classList.remove("on");
        rest.style.position = "static";
        st.style.height = "auto";
        var closed = rest.offsetHeight + 30;
        st.style.height = prevH;
        rest.style.position = prevPos;
        st.classList.add("on");
        st.style.setProperty("--closedh", Math.max(76, Math.ceil(closed)) + "px");
      } else {
        var work = $(".work", st);
        if (work) st.style.setProperty("--panel-h", Math.ceil(work.getBoundingClientRect().height) + "px");
        var fly = $(".lg-fly", st), slot = $(".logo-slot", st);
        if (fly && slot) {
          var prevT = fly.style.transform;
          fly.style.transform = "none";
          var fr = fly.getBoundingClientRect(), sr = slot.getBoundingClientRect();
          st.style.setProperty("--lgx", Math.round(sr.left - fr.left) + "px");
          st.style.setProperty("--lgy", Math.round(sr.top - fr.top) + "px");
          fly.style.transform = prevT;
        }
        // least essential pieces go first when the column is short
        var lis = $$(".svc li", st);
        var order = [$(".stats", st)].concat(lis.slice(2).reverse()).concat([$(".line", st)]);
        while (info.scrollHeight > info.clientHeight + 1 && order.length) order.shift().hidden = true;
      }
      if (!prevOn) st.classList.remove("on");
      void st.offsetWidth;
      all.forEach(function (el) { el.style.transition = ""; });
    });
  }

  // headline: exactly two lines, sized so the longer line fills the width
  function fitTitle() {
    var t = $("#title"); if (!t) return;
    if (window.innerWidth <= 640) { t.style.fontSize = ""; return; }
    var wrap = t.parentNode, avail = wrap.clientWidth;
    t.style.fontSize = "100px";
    var w = Math.max($(".l1", t).scrollWidth, $(".l2", t).scrollWidth);
    var size = Math.floor(100 * avail / w);
    t.style.fontSize = Math.max(22, Math.min(size, 96, window.innerHeight * 0.075)) + "px";
  }

  function layout() { fitTitle(); fitNames(); sizeStages(); playOpen(); }
  // warm every logo, still and clip once the page has loaded, so the first hover never pops
  window.addEventListener("load", function () {
    $$("video", deck).forEach(function (v) { v.preload = "auto"; });
    $$("img", deck).forEach(function (im) {
      im.loading = "eager";
      var warm = new Image();
      warm.decoding = "async";
      warm.src = im.currentSrc || im.src;
    });
  });
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.addEventListener("load", layout);
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 150); });

  /* ------------------------------------------------------------------ *
   * Atlas: the four offices on the dotted world map, linked from Dhaka
   * ------------------------------------------------------------------ */
  (function () {
    var atlas = $("#atlas"), svg = $("svg", atlas), NS = "http://www.w3.org/2000/svg";
    var W = 1833, H = 745, L = SV.locations, hub = L[0];
    L.forEach(function (l) {
      var p = document.createElement("span");
      p.className = "pin";
      p.style.left = l.x + "%"; p.style.top = l.y + "%";
      atlas.appendChild(p);
    });
    L.slice(1).forEach(function (b) {
      var x1 = hub.x / 100 * W, y1 = hub.y / 100 * H, x2 = b.x / 100 * W, y2 = b.y / 100 * H;
      var lift = Math.min(280, Math.abs(x2 - x1) * 0.34 + 50);
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", "M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + (Math.min(y1, y2) - lift) + " " + x2 + " " + y2);
      svg.appendChild(path);
    });
  })();

  /* ------------------------------------------------------------------ *
   * Footer: social links, locations with local time
   * ------------------------------------------------------------------ */

  SV.locations.forEach(function (l) {
    var li = document.createElement("li");
    li.innerHTML = "<h4>" + esc(l.country) + "</h4><address>" + l.address.map(esc).join("<br>") + "</address>";
    $("#offices").appendChild(li);
  });
  $("#year").textContent = new Date().getFullYear();
  (function () {
    var w = 100 / orgs.length;
    document.documentElement.style.setProperty("--spectrum", "linear-gradient(90deg," + orgs.map(function (o, i) { return o.color + " " + (i * w) + "% " + ((i + 1) * w) + "%"; }).join(",") + ")");
  })();

})();

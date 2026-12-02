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
  var deck = $("#deck"), strip = $("#strip");
  var DWELL = 3200;
  document.documentElement.style.setProperty("--dwell", DWELL + "ms");
  strip.style.setProperty("--n", orgs.length);

  orgs.forEach(function (o, i) {
    var st = document.createElement("article");
    st.className = "stage";
    st.setAttribute("role", "listitem");
    brand(st, o);
    var work = (o.work || []).map(function (w) {
      var media = w.mp4
        ? '<video src="' + w.mp4 + '" poster="' + w.src + '" muted loop playsinline preload="none" aria-hidden="true"></video>'
        : '<img src="' + w.src + '" alt="" loading="lazy" decoding="async">' + (w.after ? '<img class="after" src="' + w.after + '" alt="" loading="lazy" decoding="async">' : "");
      return '<figure class="w"><span class="wm">' + media + "</span><figcaption>" + esc(w.cap) + "</figcaption></figure>";
    }).join("");
    var moving = o.bg ? { mp4: o.bg, src: o.bg.replace(".mp4", ".jpg") } : (o.work || []).filter(function (w) { return w.mp4; })[0];
    var first = o.work && o.work[0] ? (o.work[0].after || o.work[0].src) : "";
    var still = moving
      ? '<video class="still" src="' + moving.mp4 + '" poster="' + moving.src + '" muted loop playsinline preload="auto" aria-hidden="true"></video>'
      : (first ? '<img class="still" src="' + first + '" alt="" loading="lazy" decoding="async">' : "");
    st.innerHTML =
      '<div class="face">' +
        still +
        '<span class="glow"></span><span class="fade"></span>' +
        '<span class="bar"></span><span class="dot"></span>' +
        '<span class="vname" aria-hidden="true">' + esc(o.name) + "</span>" +
        '<div class="open">' +
          '<div class="info">' +
            '<span class="logo"><img src="' + o.logo + '" alt="" loading="lazy" decoding="async"></span>' +
            '<h2 class="name">' + esc(o.name) + "</h2>" +
            '<p class="line">' + esc(o.line || "") + "</p>" +
            '<ul class="svc">' + (o.svc || o.services).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
            '<dl class="stats">' + (o.stats || []).map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" +
            '<span class="visit" aria-hidden="true">Enter site <b>→</b></span>' +
          "</div>" +
          '<div class="work"><p class="lbl">Work</p><div class="wg">' + work + "</div></div>" +
        "</div>" +
      "</div>" +
      '<a class="link" href="' + o.url + '" target="_blank" rel="noopener" aria-label="' + esc(o.name) + ". " + esc(o.line || "") + " Enter " + esc(o.domain) + ' (opens in a new tab)"></a>';
    deck.appendChild(st);

    var seg = document.createElement("button");
    seg.type = "button";
    seg.className = "seg";
    seg.setAttribute("aria-label", "Show " + o.name);
    seg.innerHTML = "<span>" + esc(o.service || o.short) + "</span><i></i>";
    brand(seg, o);
    strip.appendChild(seg);
  });
  var stages = $$(".stage", deck), segs = $$(".seg", strip);

  var cur = -1, step = 0, hovering = false, inView = true, timer = 0;
  function playOpen() {
    stages.forEach(function (s) {
      var isOpen = (s.classList.contains("on") || s.matches(":hover") || s.matches(":focus-within")) && inView && !reduce;
      var go = function (v) { v.preload = "auto"; var p = v.play(); if (p) p.catch(function () {}); };
      // the footage behind each column keeps running; the work grid runs while its column is open
      $$("video.still", s).forEach(function (v) { if (inView && !reduce) go(v); else v.pause(); });
      $$(".wm video", s).forEach(function (v) { if (isOpen) go(v); else v.pause(); });
    });
  }
  function setIdx(i, run) {
    cur = i;
    stages.forEach(function (s, n) { s.classList.toggle("on", n === i); });
    setTimeout(playOpen, 30);
    segs.forEach(function (s, n) {
      s.classList.toggle("on", n === i);
      s.classList.remove("run");
      if (n === i && run) { void s.offsetWidth; s.classList.add("run"); }
    });
  }
  function schedule() {
    clearTimeout(timer);
    if (reduce || hovering || !inView || stacked()) { setIdx(cur < 0 ? step : cur, false); return; }
    setIdx(step, true);
    timer = setTimeout(function () { step = (step + 1) % stages.length; schedule(); }, DWELL);
  }

  // hovering a column pauses the cycle; leaving resumes from that column
  stages.forEach(function (st, i) {
    st.addEventListener("pointerenter", function (e) { if (e.pointerType !== "mouse" || stacked()) return; hovering = true; step = i; clearTimeout(timer); setIdx(-1); segs[i].classList.add("on"); setTimeout(playOpen, 30); });
    st.addEventListener("pointerleave", function (e) { if (e.pointerType !== "mouse" || stacked()) return; segs[i].classList.remove("on"); });
    $(".link", st).addEventListener("focus", function () { if (stacked()) return; hovering = true; step = i; clearTimeout(timer); setIdx(-1); segs[i].classList.add("on"); });
    // touch: the first tap opens a column, a second tap visits the site
    $(".link", st).addEventListener("click", function (e) {
      if (canHover() && !stacked()) return;
      if (cur !== i) {
        e.preventDefault(); step = i; setIdx(i, false);
        if (stacked()) setTimeout(function () { st.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }); }, 320);
      }
    });
  });
  deck.addEventListener("pointerleave", function (e) { if (e.pointerType !== "mouse" || stacked()) return; hovering = false; schedule(); });
  deck.addEventListener("focusout", function (e) { if (!deck.contains(e.relatedTarget) && !stacked()) { hovering = false; schedule(); } });
  segs.forEach(function (seg, i) {
    seg.addEventListener("click", function () { step = i; hovering = false; schedule(); });
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v !== inView) { inView = v; schedule(); playOpen(); } }, { threshold: 0.25 }).observe(deck);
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
      } else {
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
    var wrap = t.parentNode, avail = wrap.clientWidth - ($("#cities").offsetWidth || 0) - 40;
    t.style.fontSize = "100px";
    var w = Math.max($(".l1", t).scrollWidth, $(".l2", t).scrollWidth);
    var size = Math.floor(100 * avail / w);
    t.style.fontSize = Math.max(22, Math.min(size, 96, window.innerHeight * 0.075)) + "px";
  }

  function layout() { fitTitle(); fitNames(); sizeStages(); playOpen(); }
  window.addEventListener("load", function () {
    $$("video", deck).forEach(function (v) { v.preload = "auto"; });
  });
  setIdx(0, false);
  layout();
  schedule();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.addEventListener("load", layout);
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { layout(); schedule(); }, 150); });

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
  SV.group.social.forEach(function (s) {
    var li = document.createElement("li");
    li.innerHTML = '<a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>";
    $("#social").appendChild(li);
  });
  SV.locations.forEach(function (l) {
    var c = document.createElement("li");
    c.innerHTML = "<b>" + esc(l.city) + '</b><time data-tz="' + l.tz + '">--:--</time>';
    $("#cities").appendChild(c);
    var li = document.createElement("li");
    li.innerHTML = "<strong>" + esc(l.city) + '</strong><span class="day" aria-hidden="true"><i></i></span><time data-tz="' + l.tz + '">--:--</time>' +
      "<address>" + l.address.map(esc).join(", ") + "</address>";
    $("#clocks").appendChild(li);
  });
  $("#year").textContent = new Date().getFullYear();
  (function () {
    var w = 100 / orgs.length;
    document.documentElement.style.setProperty("--spectrum", "linear-gradient(90deg," + orgs.map(function (o, i) { return o.color + " " + (i * w) + "% " + ((i + 1) * w) + "%"; }).join(",") + ")");
  })();
  function tick() {
    var now = new Date();
    $$("#cities time").forEach(function (t) {
      try { t.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: t.getAttribute("data-tz") }).format(now); } catch (e) {}
    });
    $$("#clocks li").forEach(function (li) {
      var t = $("time", li);
      try {
        var parts = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: t.getAttribute("data-tz") }).formatToParts(now);
        var h = +parts.filter(function (p) { return p.type === "hour"; })[0].value % 24;
        var m = +parts.filter(function (p) { return p.type === "minute"; })[0].value;
        t.textContent = pad(h) + ":" + pad(m);
        $(".day i", li).style.left = ((h * 60 + m) / 1440 * 100).toFixed(2) + "%";
      } catch (e) { t.textContent = ""; }
    });
  }
  tick(); setInterval(tick, 20000);
})();

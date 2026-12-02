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

  var ART = {
    graphics:
      '<div class="a-wrap">' +
        '<div class="g-frame">' +
          '<span class="g-after"></span>' +
          '<svg viewBox="0 0 176 110" fill="none" stroke-width="1.2">' +
            '<path class="dim" d="M62 40 C62 22 70 16 88 16 C106 16 114 22 114 40"/>' +
            '<rect class="dim" x="48" y="40" width="80" height="54" rx="4"/>' +
            '<path class="draw" style="--len:330;stroke:var(--ca)" stroke-dasharray="4 3" d="M44 37 L60 37 C60 18 70 12 88 12 C106 12 116 18 116 37 L132 37 L132 98 L44 98 Z"/>' +
            '<g fill="var(--ink)"><rect x="41" y="34" width="5" height="5"/><rect x="129" y="34" width="5" height="5"/><rect x="129" y="95" width="5" height="5"/><rect x="41" y="95" width="5" height="5"/><rect x="85" y="9" width="5" height="5"/></g>' +
          "</svg>" +
          '<span class="g-split"></span>' +
        "</div>" +
        '<div class="g-tags"><span>Path</span><span>Mask</span><span>AI fix</span></div>' +
      "</div>",

    videos:
      '<div class="a-wrap">' +
        '<div class="v-tracks">' +
          '<div class="v-row"><span class="k g" style="flex:3"></span><span class="h" style="flex:2"></span><span style="flex:4"></span></div>' +
          '<div class="v-row"><span style="flex:2"></span><span class="g" style="flex:5;animation-delay:1.2s"></span><span class="k" style="flex:2"></span></div>' +
          '<div class="v-row au"><span style="flex:6"></span><span class="k" style="flex:3"></span></div>' +
          '<span class="v-head"></span>' +
        "</div>" +
        '<p class="a-mono v-tc"><i></i>Cutting</p>' +
      "</div>",

    mvrk:
      '<div class="a-wrap">' +
        '<div class="m-plate">' +
          '<svg viewBox="0 0 176 112" fill="none" stroke-width="1.3">' +
            '<path class="dim" d="M0 92 L176 92"/>' +
            '<path class="draw" style="--len:300;stroke:var(--ca)" d="M80 22 C70 22 68 34 72 40 C60 44 56 60 58 74 L62 92 L74 92 L78 70 L84 92 L96 92 L98 70 C104 60 102 44 92 40 C96 34 94 22 84 22 Z"/>' +
          "</svg>" +
          '<span class="m-track" style="left:46%;top:24%"></span>' +
          '<span class="m-track" style="left:34%;top:62%"></span>' +
          '<span class="m-track" style="left:62%;top:70%"></span>' +
        "</div>" +
        '<div class="m-layers"><span></span><span></span><span></span><span></span><span></span></div>' +
      "</div>",

    auleek:
      '<div class="a-wrap">' +
        '<div class="au-box">' +
          '<svg viewBox="0 0 176 118" fill="none" stroke-width="1.2">' +
            '<path class="dim" d="M20 104 L88 116 L156 104"/>' +
            '<path class="draw" style="--len:420;stroke:var(--ca)" d="M52 100 L52 30 L88 18 L124 30 L124 100 L88 112 Z M88 112 L88 40 M52 30 L88 40 L124 30"/>' +
            '<path class="draw" style="--len:260;stroke:rgba(244,244,242,.55);animation-delay:.5s" d="M56 46 L84 54 M56 62 L84 70 M56 78 L84 86 M92 54 L120 46 M92 70 L120 62 M92 86 L120 78"/>' +
          "</svg>" +
        "</div>" +
        '<div class="au-bar"><span></span></div>' +
        '<p class="a-mono" style="margin-top:8px"><i></i>Rendering</p>' +
      "</div>",

    v2:
      '<div class="a-wrap v2-wrap">' +
        '<span class="v2-code">&lt;/<span>&gt;</span></span>' +
        '<div class="v2-bars"><span></span><span></span><span></span><span></span><span></span><span></span></div>' +
        '<div class="v2-nodes"><i></i><b></b><i></i><b style="animation-delay:.6s"></b><i></i><b style="animation-delay:1.2s"></b><i></i></div>' +
      "</div>",

    plus:
      '<div class="a-wrap">' +
        '<div class="p-search"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="5" cy="5" r="3.6"/><path d="M8 8 L11 11"/></svg><span></span></div>' +
        '<div class="p-chart">' +
          '<svg viewBox="0 0 176 74" fill="none" stroke-width="1.5" preserveAspectRatio="none">' +
            '<path class="dim" stroke-dasharray="2 4" d="M0 37 L176 37"/>' +
            '<path class="draw" style="--len:240;stroke:var(--ca)" d="M4 66 L34 58 L58 62 L86 42 L112 46 L140 22 L172 8"/>' +
          "</svg>" +
        "</div>" +
        '<p class="a-mono" style="margin-top:8px"><i></i>Ranking</p>' +
      "</div>"
  };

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
    st.innerHTML =
      '<div class="face">' +
        '<span class="glow"></span>' +
        '<div class="art" aria-hidden="true">' + (ART[o.art] || "") + "</div>" +
        '<span class="fade"></span>' +
        '<span class="bar"></span><span class="dot"></span>' +
        '<span class="num" aria-hidden="true">' + pad(i + 1) + "</span>" +
        '<span class="vname" aria-hidden="true">' + esc(o.name) + "</span>" +
        '<div class="cap-box">' +
          '<span class="logo"><img src="' + o.logo + '" alt="" loading="lazy" decoding="async"></span>' +
          '<h2 class="name">' + esc(o.name) + "</h2>" +
          '<span class="rule" aria-hidden="true"></span>' +
          '<div class="reveal">' +
            '<ul class="items">' + o.services.map(function (s) { return '<li class="item">' + esc(s) + "</li>"; }).join("") + "</ul>" +
            '<span class="visit" aria-hidden="true">Visit site <b>' + esc(o.domain) + " ↗</b></span>" +
          "</div>" +
        "</div>" +
      "</div>" +
      '<a class="link" href="' + o.url + '" target="_blank" rel="noopener" aria-label="' + esc(o.name) + ": " + esc(o.services.join(", ")) + ". Visit " + esc(o.domain) + ' (opens in a new tab)"></a>';
    deck.appendChild(st);

    var seg = document.createElement("button");
    seg.type = "button";
    seg.className = "seg";
    seg.setAttribute("aria-label", "Show " + o.name);
    seg.innerHTML = "<span>" + pad(i + 1) + " · " + esc(o.short) + "</span><i></i>";
    brand(seg, o);
    strip.appendChild(seg);
  });
  var stages = $$(".stage", deck), segs = $$(".seg", strip);

  var cur = -1, step = 0, hovering = false, inView = true, timer = 0;
  function setIdx(i, run) {
    cur = i;
    stages.forEach(function (s, n) { s.classList.toggle("on", n === i); });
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
    st.addEventListener("pointerenter", function (e) { if (e.pointerType !== "mouse" || stacked()) return; hovering = true; step = i; clearTimeout(timer); setIdx(-1); segs[i].classList.add("on"); });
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
    new IntersectionObserver(function (es) { var v = es[0].isIntersecting; if (v !== inView) { inView = v; schedule(); } }, { threshold: 0.25 }).observe(deck);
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

  // the detail list is trimmed to whole rows so nothing is cut by the column edge
  function sizeStages() {
    stages.forEach(function (st) {
      var prevOn = st.classList.contains("on");
      var all = [st].concat($$("*", st));
      all.forEach(function (n) { n.style.transition = "none"; });
      st.classList.add("on");
      var reveal = $(".reveal", st), box = $(".cap-box", st);
      reveal.style.maxHeight = "none";
      var items = $$(".item", st);
      items.forEach(function (it) { it.hidden = false; });
      void st.offsetWidth;
      if (stacked()) {
        st.style.setProperty("--openh", Math.ceil(box.offsetHeight + 200) + "px");
        st.style.removeProperty("--revh");
      } else {
        var avail = st.clientHeight - 140 - (box.offsetHeight - reveal.offsetHeight);
        while (reveal.scrollHeight > avail && items.length > 1) items.pop().hidden = true;
        st.style.setProperty("--revh", Math.ceil(reveal.scrollHeight) + "px");
      }
      reveal.style.maxHeight = "";
      if (!prevOn) st.classList.remove("on");
      void st.offsetWidth;
      all.forEach(function (n) { n.style.transition = ""; });
    });
  }

  function layout() { fitNames(); sizeStages(); }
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

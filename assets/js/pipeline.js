/* Skill Ventures — pipeline landing page. Content comes from assets/js/orgs.js. */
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
   * Line art — one per organization, all drawn in its brand colour
   * ------------------------------------------------------------------ */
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
        '<p class="a-mono v-tc"><i></i>Cutting · 4K</p>' +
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
        '<p class="a-mono" style="margin-top:8px"><i></i>Rank · Reach · Return</p>' +
      "</div>"
  };

  /* ------------------------------------------------------------------ *
   * Stages
   * ------------------------------------------------------------------ */
  var pipe = $("#pipe");
  if (!canHover()) { var intro = $(".intro"); if (intro) intro.textContent = "From the first pixel to the final click. Tap any of the six organizations below to see what it does."; }
  orgs.forEach(function (o, i) {
    var st = document.createElement("article");
    st.className = "stage";
    st.setAttribute("role", "listitem");
    brand(st, o);
    st.innerHTML =
      '<div class="art" aria-hidden="true">' + (ART[o.art] || "") + "</div>" +
      '<span class="tint"></span><span class="shade"></span><span class="hair"></span><span class="scrim"></span>' +
      '<span class="scan"></span>' +
      '<span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span>' +
      '<span class="edge"></span><span class="flash"></span>' +
      '<span class="num" aria-hidden="true">' + pad(i + 1) + "</span>" +
      '<span class="readout" aria-hidden="true"><i></i>' + esc(o.readout || o.short) + "</span>" +
      '<div class="cap-box">' +
        '<span class="logo"><img src="' + o.logo + '" alt="" loading="lazy" decoding="async"></span>' +
        '<h2 class="name"><span class="sl t" aria-hidden="true">' + esc(o.name) + '</span><span class="sl b" aria-hidden="true">' + esc(o.name) + '</span><span class="ghost">' + esc(o.name) + "</span></h2>" +
        '<span class="rule" aria-hidden="true"></span>' +
        '<div class="reveal">' +
          '<p class="line">' + esc(o.statement) + "</p>" +
          '<ul class="items">' + o.services.map(function (s) { return '<li class="item">' + esc(s) + "</li>"; }).join("") + "</ul>" +
          '<span class="visit" aria-hidden="true">Visit site <b>' + esc(o.domain) + " ↗</b></span>" +
        "</div>" +
      "</div>" +
      '<a class="link" href="' + o.url + '" target="_blank" rel="noopener" aria-label="' + esc(o.name) + ": " + esc(o.services.join(", ")) + ". Visit " + esc(o.domain) + ' (opens in a new tab)"></a>';
    pipe.appendChild(st);
  });
  var stages = $$(".stage", pipe);

  var cur = -1;
  function setIdx(i) {
    if (i === cur) return;
    cur = i;
    stages.forEach(function (s, n) { s.classList.toggle("on", n === i); });
  }

  // size each stage's detail block so a line is never cut by the card edge
  function sizeStages() {
    stages.forEach(function (st) {
      var prevOn = st.classList.contains("on");
      st.style.transition = "none";
      $$("*", st).forEach(function (n) { n.style.transition = "none"; });
      st.classList.add("on");
      var reveal = $(".reveal", st), box = $(".cap-box", st);
      reveal.style.maxHeight = "none";
      $$(".item", st).forEach(function (it) { it.hidden = false; });
      void st.offsetWidth;

      if (stacked()) {
        st.style.setProperty("--openh", Math.ceil(box.offsetHeight + 190) + "px");
        st.style.removeProperty("--revh");
      } else {
        var cardH = st.clientHeight;
        var headH = box.offsetHeight - reveal.offsetHeight;
        var avail = cardH - 46 - headH;
        var items = $$(".item", st);
        // drop the last services first if the card is short
        while (reveal.scrollHeight > avail && items.length > 1) { items.pop().hidden = true; }
        st.style.setProperty("--revh", Math.max(0, Math.ceil(reveal.scrollHeight)) + "px");
      }

      reveal.style.maxHeight = "";
      if (!prevOn) st.classList.remove("on");
      void st.offsetWidth;
      st.style.transition = "";
      $$("*", st).forEach(function (n) { n.style.transition = ""; });
    });
  }

  // autoplay: one stage at a time while the section is on screen (desktop)
  var DWELL = 2600, step = 0, hovering = false, inView = true;
  setInterval(function () {
    if (reduce || hovering || !inView || stacked()) return;
    step = (step + 1) % stages.length;
    setIdx(step);
  }, DWELL);

  pipe.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse" && !stacked()) { hovering = true; setIdx(-1); } });
  pipe.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse" && !stacked()) { hovering = false; setIdx(step); } });
  pipe.addEventListener("focusin", function () { if (!stacked()) { hovering = true; setIdx(-1); } });
  pipe.addEventListener("focusout", function (e) { if (!pipe.contains(e.relatedTarget) && !stacked()) { hovering = false; setIdx(step); } });

  // touch: first tap opens a stage, a second tap visits the site
  stages.forEach(function (st, i) {
    $(".link", st).addEventListener("click", function (e) {
      if (canHover() && !stacked()) return;
      if (cur !== i) { e.preventDefault(); step = i; setIdx(i); if (stacked()) setTimeout(function () { st.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }); }, 300); }
    });
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { threshold: 0.25 }).observe(pipe);
  }

  // the longest word in each name decides its size, so no name is cut off in a narrow column
  function fitNames() {
    var probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font-size:100px;letter-spacing:-.02em;text-transform:uppercase;font-weight:900;font-stretch:76%;font-family:" + getComputedStyle(document.body).fontFamily;
    document.body.appendChild(probe);
    stages.forEach(function (st, i) {
      var w = 0;
      orgs[i].name.split(/\s+/).forEach(function (word) { probe.textContent = word; w = Math.max(w, probe.getBoundingClientRect().width); });
      st.style.setProperty("--r", (w / 100 * 1.04).toFixed(3));
    });
    probe.remove();
  }

  function layout() {
    fitNames();
    sizeStages();
    if (stacked() && cur < 0) setIdx(0);
  }
  setIdx(0);
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.addEventListener("load", layout);
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(layout, 150); });

  /* ------------------------------------------------------------------ *
   * Footer: organizations, social, studios with local time
   * ------------------------------------------------------------------ */
  orgs.forEach(function (o) {
    var li = document.createElement("li");
    li.innerHTML = '<a href="' + o.url + '" target="_blank" rel="noopener">' + esc(o.name) + "<span>" + esc(o.domain) + "</span></a>";
    brand(li.firstChild, o);
    $("#footOrgs").appendChild(li);
  });
  SV.group.social.forEach(function (s) {
    var li = document.createElement("li");
    li.innerHTML = '<a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.label) + "</a>";
    $("#social").appendChild(li);
  });
  SV.locations.forEach(function (l) {
    var li = document.createElement("li");
    li.innerHTML = "<strong>" + esc(l.city) + "<small>" + esc(l.code) + '</small></strong><span class="day" aria-hidden="true"><i></i></span><time data-tz="' + l.tz + '">--:--</time>' +
      "<address>" + l.address.map(esc).join(", ") + "</address>";
    $("#clocks").appendChild(li);
  });
  $("#year").textContent = new Date().getFullYear();
  (function () {
    var step = 100 / orgs.length;
    document.documentElement.style.setProperty("--spectrum", "linear-gradient(90deg," + orgs.map(function (o, i) { return o.color + " " + (i * step) + "% " + ((i + 1) * step) + "%"; }).join(",") + ")");
  })();
  function tick() {
    var now = new Date();
    $$("#clocks li").forEach(function (li) {
      var t = $("time", li), tz = t.getAttribute("data-tz");
      try {
        var parts = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz }).formatToParts(now);
        var h = +parts.filter(function (p) { return p.type === "hour"; })[0].value % 24;
        var m = +parts.filter(function (p) { return p.type === "minute"; })[0].value;
        t.textContent = pad(h) + ":" + pad(m);
        $(".day i", li).style.left = ((h * 60 + m) / 1440 * 100).toFixed(2) + "%";
      } catch (e) { t.textContent = ""; }
    });
  }
  tick(); setInterval(tick, 20000);

  /* ------------------------------------------------------------------ *
   * Signal background: particles streaming left to right
   * ------------------------------------------------------------------ */
  (function () {
    var cv = $("#signal"), hero = $(".hero");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, ps = [], running = false, raf = 0, last = 0;
    var cols = orgs.map(function (o) { return o.accent; }).concat(["#f4f4f2", "#f4f4f2", "#f4f4f2"]);
    function rgba(h, a) { var n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")"; }
    function spawn(p, anywhere) {
      p.lane = Math.random();
      p.x = anywhere ? Math.random() * W : -20 - Math.random() * 200;
      p.y = p.lane * H;
      p.v = 40 + Math.random() * 120;
      p.amp = 6 + Math.random() * 26;
      p.ph = Math.random() * 6.28;
      p.c = cols[(Math.random() * cols.length) | 0];
      p.a = 0.12 + Math.random() * 0.4;
      p.len = 10 + Math.random() * 46;
      return p;
    }
    function size() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var n = Math.round(Math.min(220, W * H / 7000));
      ps = []; for (var i = 0; i < n; i++) ps.push(spawn({}, true));
    }
    function frame(now) {
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      var t = now / 1000;
      ps.forEach(function (p) {
        p.x += p.v * dt;
        var y = p.y + Math.sin(t * 0.6 + p.ph + p.x * 0.004) * p.amp;
        var g = ctx.createLinearGradient(p.x - p.len, y, p.x, y);
        g.addColorStop(0, rgba(p.c, 0)); g.addColorStop(1, rgba(p.c, p.a));
        ctx.strokeStyle = g; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p.x - p.len, y); ctx.lineTo(p.x, y); ctx.stroke();
        ctx.fillStyle = rgba(p.c, Math.min(1, p.a * 1.8));
        ctx.fillRect(p.x - 1, y - 1, 2, 2);
        if (p.x - p.len > W) spawn(p, false);
      });
      if (running) raf = requestAnimationFrame(frame);
    }
    function start() { if (running || reduce) return; running = true; last = 0; raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    size();
    if (reduce) frame(performance.now());
    var st;
    window.addEventListener("resize", function () { clearTimeout(st); st = setTimeout(function () { size(); if (reduce) frame(performance.now()); }, 150); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { if (es[0].isIntersecting) start(); else stop(); }).observe(hero);
    } else start();
  })();
})();

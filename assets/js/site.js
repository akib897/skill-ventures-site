/* Skill Ventures — rendering and interactions. Content comes from orgs.js. */
(function () {
  "use strict";
  var SV = window.SV;
  if (!SV) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var orgs = SV.orgs;
  var byId = {};
  orgs.forEach(function (o) { byId[o.id] = o; });
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var root = document.documentElement;
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function brand(node, o) {
    node.style.setProperty("--c", o.color);
    node.style.setProperty("--ca", o.accent);
    node.style.setProperty("--cd", o.deep);
    node.style.setProperty("--ci", o.ink);
  }
  function discipline(id) {
    for (var i = 0; i < SV.disciplines.length; i++) if (SV.disciplines[i].id === id) return SV.disciplines[i].label;
    return "";
  }
  function chip(o, label) {
    var a = el("a", "chip", esc(label || o.name) + ' <span aria-hidden="true">↗</span>');
    a.href = o.url; a.target = "_blank"; a.rel = "noopener";
    brand(a, o);
    return a;
  }

  /* ------------------------------------------------------------------ *
   * Render
   * ------------------------------------------------------------------ */

  // hero tracks
  var tracks = $("#heroTracks");
  tracks.style.setProperty("--n", orgs.length);
  orgs.forEach(function (o, i) {
    var a = el("a", "track", "<i>" + pad(i + 1) + "</i><strong>" + esc(o.name) + "</strong><em>" + esc(discipline(o.discipline)) + "</em>");
    a.href = "#organizations";
    a.setAttribute("data-org", o.id);
    brand(a, o);
    tracks.appendChild(a);
  });

  // mobile menu + contact + footer
  orgs.forEach(function (o) {
    $("#menuOrgs").appendChild(chip(o, o.short));
    $("#contactOrgs").appendChild(chip(o));
    var li = el("li");
    var a = el("a", "", esc(o.name));
    a.href = o.url; a.target = "_blank"; a.rel = "noopener"; brand(a, o);
    li.appendChild(a);
    $("#footOrgs").appendChild(li);
  });
  SV.group.social.forEach(function (s) {
    var li = el("li"); var a = el("a", "", esc(s.label) + " ↗");
    a.href = s.url; a.target = "_blank"; a.rel = "noopener";
    li.appendChild(a); $("#footSocial").appendChild(li);
  });
  $("#year").textContent = new Date().getFullYear();
  // six-colour line built from the brand colours
  (function () {
    var step = 100 / orgs.length;
    root.style.setProperty("--spectrum", "linear-gradient(90deg," + orgs.map(function (o, i) { return o.color + " " + (i * step) + "% " + ((i + 1) * step) + "%"; }).join(",") + ")");
  })();
  $("#statOrgs").textContent = orgs.length;

  // client marquee (logos carried over from the current skill.ventures site)
  (function () {
    var row = $("#marquee"), ids = [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13], html = "";
    for (var k = 0; k < 2; k++) ids.forEach(function (n) {
      html += '<img src="uploads/_skill.ventures/public_html/slider/' + n + '.png" alt="" loading="lazy" decoding="async" width="110" height="38">';
    });
    row.innerHTML = html;
  })();

  // ecosystem: disciplines → organizations
  SV.disciplines.forEach(function (d, i) {
    var row = el("div", "eco-row rv", "<i>" + pad(i + 1) + "</i><h3>" + esc(d.label) + "</h3>");
    var box = el("div");
    orgs.filter(function (o) { return o.discipline === d.id; }).forEach(function (o) {
      var a = el("a", "chip", esc(o.name));
      a.href = "#organizations"; a.setAttribute("data-org", o.id); brand(a, o);
      box.appendChild(a);
    });
    row.appendChild(box);
    $("#ecoList").appendChild(row);
  });

  /* ------------------------------------------------------------------ *
   * Organization showcase
   * ------------------------------------------------------------------ */
  var deck = $("#deck");
  var GROW = 7;
  var active = -1;
  var deckVisible = false;
  var isStacked = function () { return window.matchMedia("(max-width:1000px)").matches; };

  function mediaHtml(m, cls, cap) {
    var inner = m.type === "video"
      ? '<video src="' + m.src + '" poster="' + m.poster + '" muted loop playsinline preload="none" aria-label="' + esc(m.alt) + '"></video>'
      : '<img src="' + m.src + '" alt="' + esc(m.alt) + '" loading="lazy" decoding="async">';
    var rr = m.ratio.split("/"); return '<figure class="frame ' + cls + '" style="aspect-ratio:' + m.ratio + ";--r:" + (rr[0] / rr[1]).toFixed(4) + '">' + inner + "<figcaption>" + cap + "</figcaption></figure>";
  }

  orgs.forEach(function (o, i) {
    var art = el("article", "org");
    art.id = "org-" + o.id;
    brand(art, o);
    art.style.setProperty("--lh", (o.logoH || 56) + "px");
    art.innerHTML =
      '<button class="org-tab" type="button" aria-expanded="false" aria-controls="org-body-' + o.id + '">' +
        '<span class="n">' + pad(i + 1) + "</span>" +
        '<span class="name">' + esc(o.name) + "</span>" +
        '<span class="bar" aria-hidden="true"></span>' +
      "</button>" +
      '<div class="org-body" id="org-body-' + o.id + '">' +
        '<span class="org-ghost" aria-hidden="true">' + pad(i + 1) + "</span>" +
        '<div class="org-text">' +
          '<p class="org-meta"><span>' + pad(i + 1) + " / " + pad(orgs.length) + "</span><span>" + esc(discipline(o.discipline)) + "</span></p>" +
          '<span class="org-plate"><img class="org-logo" src="' + o.logo + '" alt="' + esc(o.name) + ' logo" loading="lazy" decoding="async"></span>' +
          '<h3 class="org-name">' + esc(o.name) + "</h3>" +
          '<p class="org-statement">' + esc(o.statement) + "</p>" +
          '<ul class="org-services">' + o.services.map(function (s, k) { return "<li><i>" + pad(k + 1) + "</i>" + esc(s) + "</li>"; }).join("") + "</ul>" +
          '<a class="org-cta" href="' + o.url + '" target="_blank" rel="noopener"><span class="t">Explore organization<b>' + esc(o.domain) + '</b></span><span class="ar" aria-hidden="true">↗</span></a>' +
        "</div>" +
        '<div class="org-media">' + mediaHtml(o.media[0], "frame-a", esc(o.short)) + (o.media[1] ? mediaHtml(o.media[1], "frame-b", "Sample") : "") + "</div>" +
      "</div>";
    deck.appendChild(art);
  });

  var cards = $$(".org", deck);

  function sizeDeck() {
    var w = deck.clientWidth;
    deck.style.setProperty("--open-w", Math.round(w * GROW / (GROW + orgs.length - 1)) + "px");
    cards.forEach(function (c) { c.style.setProperty("--grow", GROW); });
  }

  function playActive() {
    cards.forEach(function (c, i) {
      $$("video", c).forEach(function (v) {
        if (i === active && deckVisible && !reduce) { var p = v.play(); if (p) p.catch(function () {}); }
        else v.pause();
      });
    });
  }

  function setActive(i, opts) {
    opts = opts || {};
    if (i === active) {
      if (opts.toggle && isStacked()) i = -1; else return;
    }
    active = i;
    cards.forEach(function (c, k) {
      var on = k === i;
      c.classList.toggle("is-active", on);
      $(".org-tab", c).setAttribute("aria-expanded", on ? "true" : "false");
      var body = $(".org-body", c);
      $$("a", body).forEach(function (a) { a.tabIndex = on ? 0 : -1; });
    });
    var o = orgs[i];
    root.style.setProperty("--active", o ? o.accent : SV.group.color);
    playActive();
  }

  var hoverTimer;
  cards.forEach(function (c, i) {
    var tab = $(".org-tab", c);
    tab.addEventListener("click", function () { setActive(i, { toggle: true }); });
    tab.addEventListener("focus", function () { if (!isStacked()) setActive(i); });
    c.addEventListener("mouseenter", function () {
      if (isStacked() || !window.matchMedia("(hover:hover)").matches) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(function () { setActive(i); }, 110);
    });
    c.addEventListener("mouseleave", function () { clearTimeout(hoverTimer); });
  });

  // arrow keys move between organizations
  deck.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    if (!e.target.classList || !e.target.classList.contains("org-tab")) return;
    var i = cards.indexOf(e.target.parentNode);
    var n = (i + ((e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : -1) + cards.length) % cards.length;
    e.preventDefault();
    $(".org-tab", cards[n]).focus();
    setActive(n);
  });

  function goToOrg(id) {
    var i = orgs.indexOf(byId[id]);
    if (i < 0) return;
    setActive(i);
    var target = isStacked() ? cards[i] : $("#organizations");
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-org]");
    if (!a) return;
    e.preventDefault();
    closeMenu();
    goToOrg(a.getAttribute("data-org"));
  });

  sizeDeck();
  setActive(0);
  window.addEventListener("resize", sizeDeck);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { deckVisible = es[0].isIntersecting; playActive(); }, { threshold: 0.12 }).observe(deck);
  } else { deckVisible = true; playActive(); }

  /* ------------------------------------------------------------------ *
   * Ecosystem map
   * ------------------------------------------------------------------ */
  (function () {
    var svg = $("#ecoMap"), card = $("#connectCard");
    var NS = "http://www.w3.org/2000/svg", C = 360, R = 236;
    function s(tag, attrs, text) {
      var n = document.createElementNS(NS, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      if (text != null) n.textContent = text;
      return n;
    }
    var pos = {};
    orgs.forEach(function (o, i) {
      var a = (-90 + i * 360 / orgs.length) * Math.PI / 180;
      pos[o.id] = { x: C + R * Math.cos(a), y: C + R * Math.sin(a), a: a };
    });

    svg.appendChild(s("circle", { "class": "ring", cx: C, cy: C, r: R }));
    svg.appendChild(s("circle", { "class": "ring", cx: C, cy: C, r: R * 0.52, "stroke-dasharray": "2 8" }));
    svg.appendChild(s("circle", { "class": "pulse", cx: C, cy: C, r: R * 0.6 }));
    svg.appendChild(s("circle", { "class": "pulse", cx: C, cy: C, r: R * 0.6 }));

    var spokes = {}, links = [];
    orgs.forEach(function (o) {
      var p = pos[o.id];
      var ln = s("line", { "class": "spoke", x1: C + 58 * Math.cos(p.a), y1: C + 58 * Math.sin(p.a), x2: p.x, y2: p.y });
      svg.appendChild(ln); spokes[o.id] = ln;
    });
    SV.links.forEach(function (l) {
      var A = pos[l.a], B = pos[l.b];
      if (!A || !B) return;
      var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      // bow each chord gently toward the centre
      var qx = mx + (C - mx) * 0.42, qy = my + (C - my) * 0.42;
      var path = s("path", { "class": "link", d: "M" + A.x + " " + A.y + " Q" + qx + " " + qy + " " + B.x + " " + B.y });
      var lx = mx + (C - mx) * 0.3, ly = my + (C - my) * 0.3;
      var label = s("text", { "class": "link-label", x: lx, y: ly + 4, "text-anchor": "middle" }, l.label);
      svg.appendChild(path); svg.appendChild(label);
      links.push({ l: l, path: path, label: label });
    });

    // core
    svg.appendChild(s("circle", { "class": "core-ring", cx: C, cy: C, r: 58 }));
    svg.appendChild(s("circle", { cx: C, cy: C, r: 50, fill: "#0d0f11" }));
    svg.appendChild(s("image", { href: "assets/img/sv-mark.png", x: C - 30, y: C - 27, width: 60, height: 55 }));

    var nodes = {};
    orgs.forEach(function (o, i) {
      var p = pos[o.id];
      var g = s("g", { "class": "node", tabindex: "0", role: "button", "aria-label": o.name + " — " + o.services.join(", ") });
      g.style.setProperty("--c", o.color); g.style.setProperty("--ca", o.accent);
      g.appendChild(s("circle", { "class": "halo", cx: p.x, cy: p.y, r: 30 }));
      g.appendChild(s("circle", { "class": "pt", cx: p.x, cy: p.y, r: 9 }));
      var up = Math.sin(p.a) < -0.01, side = Math.abs(Math.cos(p.a)) > 0.5;
      var tx = p.x, ty = up ? p.y - 44 : p.y + 40;
      g.appendChild(s("text", { x: tx, y: ty, "text-anchor": "middle" }, o.name));
      g.appendChild(s("text", { "class": "sub", x: tx, y: ty + 16, "text-anchor": "middle" }, pad(i + 1) + " · " + discipline(o.discipline)));
      svg.appendChild(g); nodes[o.id] = g;

      function on() { focus(o.id); }
      g.addEventListener("mouseenter", on);
      g.addEventListener("focus", on);
      g.addEventListener("click", function () { goToOrg(o.id); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goToOrg(o.id); } });
    });
    svg.addEventListener("mouseleave", function () { focus(null); });
    svg.addEventListener("focusout", function (e) { if (!svg.contains(e.relatedTarget)) focus(null); });

    function focus(id) {
      var o = id && byId[id];
      svg.classList.toggle("has-focus", !!o);
      for (var k in nodes) { nodes[k].classList.remove("is-on", "is-near"); spokes[k].classList.remove("is-on"); }
      var meets = [];
      links.forEach(function (x) {
        var hit = o && (x.l.a === id || x.l.b === id);
        x.path.classList.toggle("is-on", !!hit); x.label.classList.toggle("is-on", !!hit);
        if (hit) { var other = byId[x.l.a === id ? x.l.b : x.l.a]; nodes[other.id].classList.add("is-near"); meets.push(x.l.label + " · " + other.name); }
      });
      if (o) {
        nodes[id].classList.add("is-on"); spokes[id].classList.add("is-on");
        svg.style.setProperty("--kc", o.accent); card.style.setProperty("--kc", o.accent);
        card.innerHTML = "<h3>" + esc(o.name) + "</h3><p>" + esc(o.statement) + "</p><ul>" + meets.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>";
      } else {
        card.style.setProperty("--kc", SV.group.color);
        card.innerHTML = "<h3>" + orgs.length + " organizations, one group</h3><p>Hover or focus an organization on the map to see what it does and where it meets the others. Select it to open its profile.</p>";
      }
    }
    focus(null);
  })();

  /* ------------------------------------------------------------------ *
   * Global presence
   * ------------------------------------------------------------------ */
  (function () {
    var world = $("#world"), arcs = $("#worldArcs"), list = $("#places");
    var W = 1833, H = 745, NS = "http://www.w3.org/2000/svg";
    var locs = SV.locations;
    locs.forEach(function (l, i) {
      var pin = el("div", "pin" + (l.x > 70 ? (i % 2 ? " down" : " up") : "") + (l.x > 60 && l.x < 70 ? " flip" : ""), "<span>" + esc(l.city) + "</span>");
      pin.style.left = l.x + "%"; pin.style.top = l.y + "%";
      world.appendChild(pin);

      var li = el("li", "place rv",
        '<p class="label"><span>' + esc(l.country) + "</span><span>" + esc(l.code) + "</span></p>" +
        "<h3>" + esc(l.city) + "</h3>" +
        "<address>" + l.address.map(esc).join("<br>") + "</address>" +
        '<time data-tz="' + l.tz + '">--:--</time>');
      list.appendChild(li);
    });
    // arcs from the first location to the others
    var a = locs[0];
    locs.slice(1).forEach(function (b) {
      var x1 = a.x / 100 * W, y1 = a.y / 100 * H, x2 = b.x / 100 * W, y2 = b.y / 100 * H;
      var lift = Math.min(260, Math.abs(x2 - x1) * 0.32 + 40);
      var p = document.createElementNS(NS, "path");
      p.setAttribute("d", "M" + x1 + " " + y1 + " Q" + (x1 + x2) / 2 + " " + (Math.min(y1, y2) - lift) + " " + x2 + " " + y2);
      arcs.appendChild(p);
    });

    function tick() {
      var now = new Date();
      $$("time[data-tz]").forEach(function (t) {
        try {
          var s = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: t.getAttribute("data-tz") }).format(now);
          t.innerHTML = s + "<small>LOCAL</small>";
        } catch (e) { t.textContent = ""; }
      });
      var u = $("#utc");
      if (u) u.textContent = "UTC " + pad(now.getUTCHours()) + ":" + pad(now.getUTCMinutes());
    }
    tick(); setInterval(tick, 20000);
  })();

  /* ------------------------------------------------------------------ *
   * Hero strands — every organization flows into one point
   * ------------------------------------------------------------------ */
  (function () {
    var cv = $("#strands"), hero = $("#top"), core = $("#heroCore");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, strands = [], running = false, raf = 0, t0 = performance.now();

    function hex(h, a) {
      var n = parseInt(h.slice(1), 16);
      return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
    }
    function layout() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      var c = core.getBoundingClientRect();
      var cx = c.left - r.left + c.width / 2, cy = c.top - r.top + c.height * 0.56;
      strands = $$(".track", tracks).map(function (tr, i) {
        var b = tr.getBoundingClientRect();
        return { x: b.left - r.left + Math.min(b.width / 2, 120), y: b.top - r.top, cx: cx, cy: cy, o: orgs[i], ph: i * 1.7,
                 dots: [0, 1, 2].map(function (k) { return { t: (k / 3 + i * 0.13) % 1, v: 0.045 + ((i * 7 + k * 3) % 5) * 0.006 }; }) };
      });
    }
    function point(s, t, sway) {
      var x0 = s.x, y0 = s.y, x3 = s.cx, y3 = s.cy;
      var x1 = x0 + sway, y1 = y0 - (y0 - y3) * 0.62;
      var x2 = x3 - (x3 - x0) * 0.42 - sway, y2 = y3 + (y0 - y3) * 0.1;
      var u = 1 - t;
      return [u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
              u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3, x1, y1, x2, y2];
    }
    var last = t0;
    function draw(now) {
      var time = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var small = W < 760;
      strands.forEach(function (s) {
        var sway = reduce ? 0 : Math.sin(time * 0.45 + s.ph) * (small ? 8 : 22);
        var p = point(s, 0, sway);
        var g = ctx.createLinearGradient(s.x, s.y, s.cx, s.cy);
        g.addColorStop(0, hex(s.o.color, 0)); g.addColorStop(0.12, hex(s.o.color, small ? 0.34 : 0.75));
        g.addColorStop(0.8, hex(s.o.accent, small ? 0.3 : 0.6)); g.addColorStop(1, hex(SV.group.color, 0.15));
        ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.bezierCurveTo(p[2], p[3], p[4], p[5], s.cx, s.cy);
        ctx.strokeStyle = g; ctx.lineWidth = 6; ctx.globalAlpha = 0.14; ctx.stroke();
        ctx.lineWidth = 1.4; ctx.globalAlpha = 1; ctx.stroke();
        if (reduce) return;
        s.dots.forEach(function (d) {
          d.t += d.v * dt; if (d.t > 1) d.t -= 1;
          var q = point(s, d.t, sway), fade = Math.sin(Math.PI * d.t);
          ctx.beginPath(); ctx.arc(q[0], q[1], small ? 1.8 : 2.6, 0, 6.283);
          ctx.fillStyle = hex(s.o.accent, 0.95 * fade); ctx.fill();
          ctx.beginPath(); ctx.arc(q[0], q[1], small ? 6 : 9, 0, 6.283);
          ctx.fillStyle = hex(s.o.color, 0.18 * fade); ctx.fill();
        });
      });
      if (running && !reduce) raf = requestAnimationFrame(draw);
    }
    function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(draw); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    layout();
    if (reduce) draw(performance.now());
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { layout(); if (reduce || !running) draw(performance.now()); }, 120); });
    window.addEventListener("load", function () { layout(); if (reduce) draw(performance.now()); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { layout(); if (reduce) draw(performance.now()); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { if (es[0].isIntersecting) { if (!reduce) start(); } else stop(); }, { threshold: 0.02 }).observe(hero);
    } else if (!reduce) start();
  })();

  /* ------------------------------------------------------------------ *
   * Scroll: nav state, progress, word-fill, reveals
   * ------------------------------------------------------------------ */
  var nav = $("#nav"), bar = $("#progress");

  $$(".fill").forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", h.textContent.trim());
    h.innerHTML = words.map(function (w) { return '<span class="w" aria-hidden="true">' + esc(w) + "</span>"; }).join(" ");
  });
  var fills = $$(".fill").map(function (h) { return { h: h, w: $$(".w", h) }; });

  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var y = window.scrollY || window.pageYOffset, vh = window.innerHeight;
      nav.classList.toggle("is-solid", y > 24);
      var max = document.documentElement.scrollHeight - vh;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      fills.forEach(function (f) {
        var r = f.h.getBoundingClientRect();
        var p = (vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.6);
        var n = reduce ? f.w.length : Math.round(Math.max(0, Math.min(1, p)) * f.w.length);
        f.w.forEach(function (w, i) { w.classList.toggle("on", i < n); });
      });
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // reveals
  $$(".sec-head, .eco .lede, .stats > div, .orgs-title, .deck, .connect-title, .connect .lede, .connect-card, .map-wrap, .presence-title, .world, .contact-title, .contact-row, .foot-grid > div").forEach(function (n) { n.classList.add("rv"); });
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    $$(".rv").forEach(function (n, i) { n.style.transitionDelay = ((i % 4) * 70) + "ms"; io.observe(n); });
  } else {
    $$(".rv").forEach(function (n) { n.classList.add("in"); });
  }

  // current section in the nav
  if ("IntersectionObserver" in window) {
    var navLinks = $$("[data-nav]");
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === "connect" ? "organizations" : e.target.id;
        navLinks.forEach(function (a) { a.classList.toggle("is-current", a.getAttribute("data-nav") === id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["top", "ecosystem", "organizations", "connect", "presence", "contact"].forEach(function (id) { var n = document.getElementById(id); if (n) so.observe(n); });
  }

  /* ------------------------------------------------------------------ *
   * Mobile menu
   * ------------------------------------------------------------------ */
  var burger = $("#burger"), menu = $("#menu");
  function openMenu() {
    menu.hidden = false; burger.setAttribute("aria-expanded", "true"); burger.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () { menu.classList.add("is-open"); });
  }
  function closeMenu() {
    if (menu.hidden) return;
    menu.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
    setTimeout(function () { menu.hidden = true; }, reduce ? 0 : 300);
  }
  burger.addEventListener("click", function () { if (menu.hidden) openMenu(); else closeMenu(); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1100) closeMenu(); });
})();

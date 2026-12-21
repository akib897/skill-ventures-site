/* Skill Ventures — each column plays its organization's work, one sample after another. */
(function () {
  "use strict";
  var SV = window.SV; if (!SV) return;
  // the sample each column starts with (index into work[]); the rest follow in order
  var FIRST = { "skill-graphics": 0, "skill-videos": 2, "mvrk": 2, "auleek": 1, "v2": 3, "plus": 1 };
  // clips whose own captions sit low in the frame are framed a little tighter
  var TIGHT = { "samples/v2_fake.mp4": 1, "samples/pl_ugc.mp4": 1 };
  var HOLD = 5200, STAGGER = 850;          // ms each sample stays up; offset between columns
  var reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var wide = window.matchMedia("(min-width:1101px)");
  var deck = document.getElementById("deck");
  var stages = [].slice.call(deck.querySelectorAll(":scope > .stage"));
  var reels = [];

  function slide(o, w) {
    var el = document.createElement("div");
    el.className = "slide";
    if (w.after) {
      el.innerHTML = '<img src="' + w.src + '" alt="" decoding="async"><img class="ba" src="' + w.after + '" alt="" decoding="async"><span class="edge"></span>';
    } else if (w.mp4) {
      var v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
      v.setAttribute("muted", ""); v.poster = w.src; v.dataset.src = w.mp4;
      v.className = (w.crop ? "crop-" + w.crop : "") + (TIGHT[w.mp4] ? " zoom" : "");
      el.appendChild(v);
    } else {
      el.innerHTML = '<img src="' + w.src + '" alt="" decoding="async">';
    }
    return el;
  }
  function vidOf(el) { return el && el.querySelector("video"); }
  function load(el) { var v = vidOf(el); if (v && !v.src) { v.src = v.dataset.src; v.preload = "auto"; } }

  stages.forEach(function (st, i) {
    var o = SV.orgs[i]; if (!o || !o.work || !o.work.length) return;
    var f = FIRST[o.id] || 0;
    var order = o.work.slice(f).concat(o.work.slice(0, f));
    var r = document.createElement("div");
    r.className = "reel"; r.setAttribute("aria-hidden", "true");
    var slides = order.map(function (w) { var el = slide(o, w); r.appendChild(el); return el; });
    slides[0].classList.add("is-on");
    load(slides[0]); load(slides[1]);
    var face = st.querySelector(".face");
    face.insertBefore(r, face.querySelector(".fade"));
    reels.push({ st: st, slides: slides, at: 0, timer: 0, idx: i });
  });

  var inView = true;
  function running() { return inView && wide.matches && !reduce && !document.hidden; }
  function playCur(R) {
    R.slides.forEach(function (el, n) {
      var v = vidOf(el); if (!v) return;
      if (n === R.at && running()) { load(el); var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    });
  }
  function next(R) {
    // an open column hides its reel, so it holds still until it closes
    if (!R.st.classList.contains("on") && !R.st.matches(":hover")) {
      var prev = R.slides[R.at];
      R.at = (R.at + 1) % R.slides.length;
      var cur = R.slides[R.at], v = vidOf(cur);
      load(cur);
      if (v) { try { v.currentTime = 0; } catch (e) {} }
      cur.classList.add("is-on");
      prev.classList.remove("is-on");
      load(R.slides[(R.at + 1) % R.slides.length]);   // warm the one after
      playCur(R);
      setTimeout(function () { var pv = vidOf(prev); if (pv && !prev.classList.contains("is-on")) pv.pause(); }, 900);
    }
    R.timer = setTimeout(function () { next(R); }, HOLD);
  }
  function sync() {
    reels.forEach(function (R) {
      clearTimeout(R.timer);
      playCur(R);
      if (running() && R.slides.length > 1) R.timer = setTimeout(function () { next(R); }, HOLD + R.idx * STAGGER);
    });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(deck);
  }
  document.addEventListener("visibilitychange", sync);
  if (wide.addEventListener) wide.addEventListener("change", sync);
  sync();
})();

/* Hover intent (wide screens with a mouse): a column opens when the pointer
   settles on it, not on every pass. Crossing the gap between columns, or a
   quick sweep across a narrow column, no longer collapses the deck or makes
   the layout jump under the pointer. */
(function () {
  "use strict";
  var deck = document.getElementById("deck"); if (!deck) return;
  var mq = window.matchMedia("(min-width:1101px) and (hover:hover) and (pointer:fine)");
  var stages = [].slice.call(deck.querySelectorAll(":scope > .stage"));
  var cur = -1, want = -1, tOpen = 0, tClose = 0;
  var DWELL = 55, LEAVE = 200;

  function clips(st, on) {
    [].slice.call(st.querySelectorAll(".wm video")).forEach(function (v) {
      if (on) { v.preload = "auto"; var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    });
  }
  var tClips = 0;
  function show(i) {
    if (i === cur) return;
    cur = i;
    // switch the layout first; start the new column's clips once the motion has landed,
    // so loading video never holds up the first frames of the switch
    stages.forEach(function (s, n) { s.classList.toggle("on", n === i); if (n !== i) clips(s, false); });
    clearTimeout(tClips);
    if (i >= 0) tClips = setTimeout(function () { if (cur === i) clips(stages[i], true); }, 320);
    deck.classList.toggle("has-on", i >= 0);
  }
  function aim(i) {
    clearTimeout(tClose);
    if (i === cur) { clearTimeout(tOpen); want = i; return; }
    if (cur < 0) { show(i); return; }          // first entry opens at once
    if (i === want) return;
    want = i; clearTimeout(tOpen);
    tOpen = setTimeout(function () { show(want); }, DWELL);
  }
  function setMode() { deck.classList.toggle("intent", mq.matches); if (!mq.matches) { clearTimeout(tOpen); want = -1; } }

  stages.forEach(function (st, i) {
    st.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" && mq.matches) aim(i); });
    st.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse" && mq.matches) aim(i); });
  });
  deck.addEventListener("pointerleave", function (e) {
    if (e.pointerType !== "mouse" || !mq.matches) return;
    clearTimeout(tOpen); want = -1;
    tClose = setTimeout(function () { show(-1); }, LEAVE);
  });
  // keyboard focus still opens a column straight away
  deck.addEventListener("focusin", function (e) {
    if (!mq.matches) return;
    var st = e.target.closest(".stage"); if (st) show(stages.indexOf(st));
  });
  deck.addEventListener("focusout", function () {
    if (!mq.matches) return;
    setTimeout(function () { if (!deck.contains(document.activeElement)) show(-1); }, 0);
  });
  if (mq.addEventListener) mq.addEventListener("change", setMode);
  setMode();
})();

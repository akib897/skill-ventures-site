/* Skill Ventures — puts one piece of each organization's work behind its column. */
(function () {
  "use strict";
  var SV = window.SV; if (!SV) return;
  // the sample that reads best against each column (index into work[])
  var PICK = { "skill-graphics": 0, "skill-videos": 2, "mvrk": 2, "auleek": 1, "v2": 3, "plus": 1 };
  // clips whose own captions sit low in the frame are framed a little tighter
  var TIGHT = { "v2": 1, "plus": 1 };
  var reduce = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  var wide = window.matchMedia("(min-width:1101px)");
  var stages = [].slice.call(document.querySelectorAll("#deck > .stage"));
  var vids = [];

  stages.forEach(function (st, i) {
    var o = SV.orgs[i]; if (!o || !o.work) return;
    var w = o.work[PICK[o.id] != null ? PICK[o.id] : 0] || o.work[0];
    var r = document.createElement("div");
    r.className = "reel"; r.setAttribute("aria-hidden", "true");
    if (w.after) {
      r.innerHTML = '<img src="' + w.src + '" alt="" decoding="async"><img class="ba" src="' + w.after + '" alt="" decoding="async"><span class="edge"></span>';
    } else if (w.mp4) {
      var v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
      v.setAttribute("muted", ""); v.poster = w.src; v.src = w.mp4;
      v.className = (w.crop ? "crop-" + w.crop : "") + (TIGHT[o.id] ? " zoom" : "");
      r.appendChild(v); vids.push(v);
    } else {
      r.innerHTML = '<img src="' + w.src + '" alt="" decoding="async">';
    }
    var face = st.querySelector(".face");
    face.insertBefore(r, face.querySelector(".fade"));
  });

  // clips run only while the deck is on screen, on wide layouts, without reduced motion
  var inView = true;
  function sync() {
    var run = inView && wide.matches && !reduce;
    vids.forEach(function (v) {
      if (run) { v.preload = "auto"; var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { inView = es[0].isIntersecting; sync(); }, { threshold: 0.15 }).observe(document.getElementById("deck"));
  }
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
  var DWELL = 90, LEAVE = 220;

  function clips(st, on) {
    [].slice.call(st.querySelectorAll(".wm video")).forEach(function (v) {
      if (on) { v.preload = "auto"; var p = v.play(); if (p) p.catch(function () {}); } else v.pause();
    });
  }
  function show(i) {
    if (i === cur) return;
    cur = i;
    stages.forEach(function (s, n) { s.classList.toggle("on", n === i); clips(s, n === i); });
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

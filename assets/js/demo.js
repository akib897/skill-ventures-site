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

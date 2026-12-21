/*
 * Skill Ventures — chat assistant.
 *
 * Talks to the chatbot server (a Cloudflare Worker, see chatbot/README.md).
 * The "Ask Skill Ventures" button only appears once that server answers, so
 * nothing shows on the site until the chatbot has been deployed.
 *
 * To point the site at a different chatbot server, change CHAT_URL below.
 */
(function () {
  "use strict";

  var CHAT_URL = "https://sv-chat.wild-salad-7cd3.workers.dev";
  var EMAIL = "support@skill.ventures";
  var WA = "https://wa.me/8801723099983";
  var STORE = "sv-chat-v1";
  var MAX_SEND = 12; // messages sent to the server each time (it also trims)
  var MAX_CHARS = 1000;
  var FAIL = "Sorry, I can't answer right now. Please email " + EMAIL + " or message us on WhatsApp at +880 1723 099983, and the team will get back to you.";
  var HELLO = "Hi, I'm Skill Ventures AI. Tell me what you're working on and I'll point you to the right company: images, video, VFX, 3D, software or advertising.";
  var CHIPS = [
    "What does Skill Ventures do?",
    "Image editing & AI",
    "Video editing",
    "VFX for film or series",
    "3D & game assets",
    "Software & automation",
    "Paid-ads support"
  ];

  if (!window.fetch || !document.querySelector) return;

  /* ---------- storage (optional: the chat works without it) ---------- */
  function load() {
    try { var v = JSON.parse(sessionStorage.getItem(STORE) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function save() {
    try { sessionStorage.setItem(STORE, JSON.stringify(hist.slice(-30))); } catch (e) {}
  }
  var hist = load(); // [{role:"user"|"assistant", content:"..."}]

  /* ---------- text → safe HTML with clickable links ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var LINK = /([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})|(https?:\/\/[^\s<]+)|\b((?:www\.)?(?:[a-z0-9-]+\.)+(?:biz|tv|com|ltd|ventures|me|io)(?:\/[^\s<]*)?)/gi;
  function linkify(text) {
    return esc(text).replace(LINK, function (m, mail, url, bare) {
      var tail = "";
      var core = m.replace(/[.,;:!?)]+$/, function (t) { tail = t; return ""; });
      var href = mail ? "mailto:" + core : url ? core : "https://" + core;
      var ext = mail ? "" : ' target="_blank" rel="noopener"';
      return '<a href="' + href + '"' + ext + ">" + core + "</a>" + tail;
    });
  }

  /* ---------- build the UI ---------- */
  var ICON_CHAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
  var ICON_PIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.8" fill="currentColor"/><path d="M4 18l5-5 4 4 3-3 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l16-8-6 16-2.5-6.5z" fill="currentColor"/></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>';
  var ICON_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "svc-btn";
  btn.hidden = true;
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "svcWin");
  btn.setAttribute("aria-label", "Ask Skill Ventures (chat)");
  btn.innerHTML = '<span class="svc-dot">' + ICON_CHAT + '</span><span class="svc-lbl">Ask Skill Ventures</span>';

  var win = document.createElement("section");
  win.className = "svc-win";
  win.id = "svcWin";
  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", "Skill Ventures chat assistant");
  win.innerHTML =
    '<div class="svc-head"><img src="assets/img/sv-mark-dark.png" alt="" width="624" height="570">' +
    '<div class="t"><b>Skill Ventures AI</b><small>Find the right company for your project</small></div>' +
    '<button type="button" class="svc-x" aria-label="Close chat">' + ICON_X + "</button></div>" +
    '<div class="svc-log" aria-live="polite"></div>' +
    '<div class="svc-chips" role="group" aria-label="Suggested questions"></div>' +
    '<div class="svc-pic"><img alt=""><span></span><button type="button" aria-label="Remove picture">×</button></div>' +
    '<form class="svc-form">' +
    '<button type="button" class="svc-ic svc-attach" aria-label="Attach a picture" title="Attach a picture">' + ICON_PIC + "</button>" +
    '<input type="file" accept="image/jpeg,image/png,image/webp" hidden>' +
    '<textarea rows="1" maxlength="' + MAX_CHARS + '" placeholder="Type your message…" aria-label="Your message"></textarea>' +
    '<button type="submit" class="svc-ic svc-send" aria-label="Send">' + ICON_SEND + "</button></form>" +
    '<div class="svc-foot"><a class="wa" href="' + WA + '" target="_blank" rel="noopener">' + ICON_WA + "WhatsApp</a>" +
    '<a href="mailto:' + EMAIL + '?subject=Enquiry%20via%20skill.ventures">' + ICON_MAIL + EMAIL + "</a></div>" +
    '<p class="svc-note">AI assistant: answers can be wrong; the team confirms quotes and details. <a href="privacy-policy.html#chat">Privacy</a></p>';

  var log = win.querySelector(".svc-log");
  var chipsEl = win.querySelector(".svc-chips");
  var form = win.querySelector(".svc-form");
  var ta = form.querySelector("textarea");
  var send = form.querySelector(".svc-send");
  var file = form.querySelector("input[type=file]");
  var picBox = win.querySelector(".svc-pic");
  var pic = null; // {media_type, data, url, name}
  var busy = false;

  CHIPS.forEach(function (c) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = c;
    b.addEventListener("click", function () { submit(c); });
    chipsEl.appendChild(b);
  });

  function bubble(role, text, imgUrl) {
    var d = document.createElement("div");
    d.className = "svc-m " + (role === "user" ? "me" : "bot");
    d.innerHTML = (imgUrl ? '<img src="' + imgUrl + '" alt="Your picture">' : "") + linkify(text);
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function render() {
    log.innerHTML = "";
    bubble("assistant", HELLO);
    hist.forEach(function (m) { bubble(m.role, m.content); });
    chipsEl.hidden = hist.length > 0;
  }
  function grow() {
    ta.style.height = "auto";
    ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
  }
  function setBusy(b) {
    busy = b;
    send.disabled = b;
  }

  /* ---------- open / close ---------- */
  var lastFocus = null;
  function open() {
    lastFocus = document.activeElement;
    render();
    win.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    setTimeout(function () { ta.focus(); }, 60);
  }
  function close() {
    win.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    (lastFocus && lastFocus.focus ? lastFocus : btn).focus();
  }
  btn.addEventListener("click", open);
  win.querySelector(".svc-x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && win.classList.contains("is-open")) close();
  });

  /* ---------- picture: shrink in the browser before sending ---------- */
  win.querySelector(".svc-attach").addEventListener("click", function () { file.click(); });
  picBox.querySelector("button").addEventListener("click", clearPic);
  function clearPic() {
    pic = null;
    picBox.classList.remove("on");
    file.value = "";
  }
  file.addEventListener("change", function () {
    var f = file.files && file.files[0];
    if (!f || !/^image\//.test(f.type)) return;
    var img = new Image();
    var url = URL.createObjectURL(f);
    img.onload = function () {
      var max = 1280, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, max / Math.max(w, h));
      var c = document.createElement("canvas");
      c.width = Math.round(w * k);
      c.height = Math.round(h * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      var dataUrl = c.toDataURL("image/jpeg", 0.85);
      URL.revokeObjectURL(url);
      pic = { media_type: "image/jpeg", data: dataUrl.split(",")[1], url: dataUrl, name: f.name };
      picBox.querySelector("img").src = dataUrl;
      picBox.querySelector("span").textContent = f.name;
      picBox.classList.add("on");
      ta.focus();
    };
    img.onerror = function () { URL.revokeObjectURL(url); clearPic(); };
    img.src = url;
  });

  /* ---------- sending ---------- */
  function submit(text) {
    text = String(text || "").trim().slice(0, MAX_CHARS);
    if (busy || (!text && !pic)) return;
    if (!text) text = "(picture attached)";
    var image = pic;
    clearPic();
    ta.value = "";
    grow();
    chipsEl.hidden = true;
    hist.push({ role: "user", content: text });
    save();
    bubble("user", text, image && image.url);

    var wait = document.createElement("div");
    wait.className = "svc-m bot";
    wait.innerHTML = '<span class="svc-typing" aria-label="Typing"><i></i><i></i><i></i></span>';
    log.appendChild(wait);
    log.scrollTop = log.scrollHeight;
    setBusy(true);

    var body = { messages: hist.slice(-MAX_SEND) };
    if (image) body.image = { media_type: image.media_type, data: image.data };

    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    fetch(CHAT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { return (d && typeof d.reply === "string" && d.reply.trim()) || FAIL; })
      .catch(function () { return FAIL; })
      .then(function (reply) {
        clearTimeout(timer);
        wait.remove();
        hist.push({ role: "assistant", content: reply });
        save();
        bubble("assistant", reply);
        setBusy(false);
      });
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); submit(ta.value); });
  ta.addEventListener("input", grow);
  ta.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(ta.value); }
  });

  /* ---------- show the button only if the chatbot server is on ---------- */
  document.body.appendChild(btn);
  document.body.appendChild(win);
  var probe = window.AbortController ? new AbortController() : null;
  var pt = setTimeout(function () { if (probe) probe.abort(); }, 6000);
  fetch(CHAT_URL, { method: "GET", signal: probe ? probe.signal : undefined })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      clearTimeout(pt);
      if (!d || !d.ok) return;
      btn.hidden = false;
      requestAnimationFrame(function () { btn.classList.add("is-ready"); });
      setTimeout(function () { btn.classList.add("is-mini"); }, 6000);
    })
    .catch(function () { clearTimeout(pt); });
})();

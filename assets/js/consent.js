/* Skill Ventures – cookie choice banner for Google Analytics (Consent Mode v2).
   The defaults (denied for UK/EEA/CH, granted elsewhere) are set inline in <head>.
   This file only shows the Accept / Decline banner to visitors whose browser
   time zone is in Europe, remembers the choice, and lets people change it via
   any link with [data-consent-open]. */
(function () {
  var KEY = 'sv-consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function inEurope() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    return /^Europe\//.test(tz) ||
      /^(Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)|Arctic\/Longyearbyen|Indian\/(Reunion|Mayotte)|America\/(Guadeloupe|Martinique|Cayenne|St_Barthelemy|Marigot)|GB|GB-Eire|Eire|Iceland|Poland|Portugal|WET|CET|MET|EET)$/.test(tz);
  }

  var css =
    '.svck{position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:360px;width:calc(100% - 32px);' +
    'background:var(--bg,#f5f4f7);color:var(--ink,#1b1020);border:1px solid var(--line,rgba(64,20,68,.16));' +
    'box-shadow:0 18px 50px -18px rgba(27,16,32,.45);padding:18px 18px 16px;font:400 14px/1.5 var(--sans,system-ui,sans-serif);' +
    'clip-path:polygon(0 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%);' +
    'opacity:0;transform:translateY(10px);transition:opacity .3s ease,transform .4s cubic-bezier(.16,1,.3,1)}' +
    '.svck.on{opacity:1;transform:none}' +
    '.svck p{margin:0 0 14px}.svck a{color:inherit;text-decoration:underline;text-underline-offset:2px}' +
    '.svck-b{display:flex;gap:8px}' +
    '.svck button{flex:1;cursor:pointer;font:600 11px/1 var(--sans,system-ui,sans-serif);letter-spacing:.16em;text-transform:uppercase;' +
    'padding:12px 10px;border:1px solid var(--ink,#1b1020);transition:background .2s ease,color .2s ease,opacity .2s ease}' +
    '.svck .svck-y{background:var(--ink,#1b1020);color:var(--bg,#f5f4f7)}.svck .svck-y:hover{opacity:.85}' +
    '.svck .svck-n{background:transparent;color:var(--ink,#1b1020)}.svck .svck-n:hover{background:var(--line,rgba(64,20,68,.12))}' +
    '.svck button:focus-visible{outline:2px solid #9b5fc0;outline-offset:2px}' +
    '@media (prefers-reduced-motion:reduce){.svck{transition:none}}';

  var box;
  function choose(v) {
    set(v);
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: v });
    hide();
  }
  function hide() {
    if (!box) return;
    box.classList.remove('on');
    var b = box; box = null;
    setTimeout(function () { b.remove(); }, 350);
  }
  function show() {
    if (box) return;
    if (!document.getElementById('svck-css')) {
      var s = document.createElement('style'); s.id = 'svck-css'; s.textContent = css; document.head.appendChild(s);
    }
    var priv = /privacy-policy/.test(location.pathname) ? '#cookies' : 'privacy-policy.html#cookies';
    box = document.createElement('div');
    box.className = 'svck'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML = '<p>We use Google Analytics cookies to understand how visitors use this site. ' +
      'Nothing is used for advertising. <a href="' + priv + '">Privacy Policy</a></p>' +
      '<div class="svck-b"><button type="button" class="svck-n">Decline</button>' +
      '<button type="button" class="svck-y">Accept</button></div>';
    box.querySelector('.svck-y').onclick = function () { choose('granted'); };
    box.querySelector('.svck-n').onclick = function () { choose('denied'); };
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box && box.classList.add('on'); }); });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-consent-open]');
    if (a) { e.preventDefault(); show(); }
  });
  if (!get() && inEurope()) show();
})();

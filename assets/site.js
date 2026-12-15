/* =========================================================
   HDYC 2027 — SHARED SITE FILE (assets/site.js) v6
   ========================================================= */
(function () {
  "use strict";

  var SUPABASE_URL = "https://llzykehvmyigfvyxezkl.supabase.co";
  var SUPABASE_KEY = "sb_publishable_PxAKfmpytdj1EN28cEUluQ_E6QOHhAG";
  var EVENT_START = "2027-01-05T00:00:00+03:00";
  var WHATSAPP = "https://chat.whatsapp.com/1NvPlUWOOc50jV3ZUBkDWf";
  var CONTACTS = [["Youth Chaplain","0774097086"],["Youth Coordinator","0778221371"],["Youth Leader","0762235149"],["Chairperson Organizing","0754365487"]];
  var LOGO_DYC = "/assets/logo-dyc.jpg";
  var LOGO_YOUTH = "/assets/logo-youth.jpg";

  var CSS = `
:root{--navy:#0b1f3a;--navy-2:#13305a;--gold:#c9a227;--gold-2:#e2bd4a;--white:#fff;--bg:#f5f7fb;--ink:#1b2433;--muted:#5b667a;--line:#dfe5ef;--ok:#1f8f4e;--warn:#c77700;--bad:#c0392b;--radius:14px;--shadow:0 4px 18px rgba(11,31,58,.10)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55;-webkit-text-size-adjust:100%}
img{max-width:100%;height:auto}a{color:var(--navy-2)}
h1,h2,h3{line-height:1.2;margin:0 0 .5em;color:var(--navy)}
h1{font-size:1.9rem}h2{font-size:1.5rem}h3{font-size:1.15rem}p{margin:0 0 1em}
.container{width:100%;max-width:1080px;margin:0 auto;padding:0 16px}
.section{padding:40px 0}.section.alt{background:var(--white)}
.center{text-align:center}.muted{color:var(--muted)}.small{font-size:.88rem}
.logo-tile{background:#fff;border-radius:18px;padding:6px;object-fit:contain}
.hd{position:sticky;top:0;z-index:50;background:var(--navy);color:#fff;border-bottom:3px solid var(--gold)}
.hd-in{display:flex;align-items:center;justify-content:space-between;height:62px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700}
.brand img{width:42px;height:42px;border-radius:10px;background:#fff;padding:2px;object-fit:contain;flex:none}
.brand span{font-size:.95rem;line-height:1.1}.brand small{display:block;font-weight:500;color:var(--gold-2);font-size:.7rem}
.burger{background:none;border:0;color:#fff;font-size:1.8rem;padding:6px 10px;cursor:pointer}
.nav{display:none;position:absolute;left:0;right:0;top:62px;background:var(--navy);padding:8px 16px 16px;border-bottom:3px solid var(--gold);max-height:calc(100vh - 62px);overflow-y:auto}
.nav.open{display:block}
.nav a{display:block;color:#fff;text-decoration:none;padding:12px 4px;border-bottom:1px solid rgba(255,255,255,.12);font-weight:500}
.nav a.active{color:var(--gold-2)}
.nav a.cta{margin-top:12px;background:var(--gold);color:var(--navy);text-align:center;border-radius:10px;font-weight:700;border:0}
@media(min-width:1020px){.burger{display:none}.nav{display:flex!important;position:static;padding:0;border:0;background:none;align-items:center;gap:2px;max-height:none;overflow:visible}.nav a{border:0;padding:8px 9px;font-size:.9rem;white-space:nowrap}.nav a.cta{margin:0 0 0 8px;padding:9px 16px}}
.hero{background:linear-gradient(160deg,var(--navy) 0%,var(--navy-2) 100%);color:#fff;padding:48px 0 56px;text-align:center}
.hero h1{color:#fff;font-size:2rem}.hero .verse{color:var(--gold-2);font-style:italic;margin-bottom:1.2em}
.hero .meta{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0 24px}
.pill{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);padding:6px 12px;border-radius:999px;font-size:.88rem}
.countdown{display:flex;gap:10px;justify-content:center;margin:20px 0}
.countdown div{background:rgba(255,255,255,.1);border:1px solid var(--gold);border-radius:12px;min-width:68px;padding:10px 6px}
.countdown b{display:block;font-size:1.6rem;color:var(--gold-2)}
.countdown span{font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}
@media(min-width:700px){.hero h1{font-size:2.8rem}.hero{padding:72px 0}}
.btn{display:inline-block;border:0;border-radius:10px;padding:13px 22px;font-size:1rem;font-weight:700;text-decoration:none;cursor:pointer;text-align:center}
.btn-gold{background:var(--gold);color:var(--navy)}.btn-gold:hover{background:var(--gold-2)}
.btn-navy{background:var(--navy);color:#fff}
.btn-ghost{background:transparent;color:#fff;border:2px solid #fff}
.btn-ghost.dark{color:var(--navy);border-color:var(--navy)}
.btn-block{display:block;width:100%}.btn[disabled]{opacity:.55;cursor:not-allowed}
.btn-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.card{background:#fff;border-radius:var(--radius);box-shadow:var(--shadow);padding:20px;border:1px solid var(--line)}
.grid{display:grid;gap:16px}
@media(min-width:700px){.grid.c2{grid-template-columns:1fr 1fr}.grid.c3{grid-template-columns:repeat(3,1fr)}.grid.c4{grid-template-columns:repeat(4,1fr)}}
.card .icon{font-size:1.7rem;margin-bottom:6px}
.field{margin-bottom:14px}.field label{display:block;font-weight:600;margin-bottom:5px;font-size:.93rem}
.field .req{color:var(--bad)}
input,select,textarea{width:100%;padding:12px;font-size:1rem;border:1.5px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font-family:inherit}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,162,39,.25)}
.check{display:flex;gap:10px;align-items:flex-start}.check input{width:auto;margin-top:5px}
.hint{font-size:.82rem;color:var(--muted);margin-top:4px}
.stepper{display:flex;gap:6px;margin-bottom:20px}
.stepper div{flex:1;text-align:center;font-size:.72rem;padding:8px 2px;border-radius:8px;background:var(--line);color:var(--muted);font-weight:600}
.stepper div.on{background:var(--navy);color:#fff}.stepper div.done{background:var(--gold);color:var(--navy)}
.tbl-wrap{overflow-x:auto;border-radius:var(--radius);border:1px solid var(--line);background:#fff}
table{border-collapse:collapse;width:100%;font-size:.9rem}
th,td{padding:10px 12px;text-align:left;border-bottom:1px solid var(--line);white-space:nowrap}
th{background:var(--navy);color:#fff;font-weight:600}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.78rem;font-weight:700}
.badge.ok{background:#dff5e8;color:var(--ok)}.badge.warn{background:#fff0d6;color:var(--warn)}.badge.bad{background:#fde3e0;color:var(--bad)}
.alert{padding:12px 14px;border-radius:10px;margin-bottom:14px;font-size:.93rem}
.alert.err{background:#fde3e0;color:var(--bad)}.alert.ok{background:#dff5e8;color:var(--ok)}.alert.info{background:#e6eefb;color:var(--navy-2)}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(120px);background:var(--navy);color:#fff;padding:12px 20px;border-radius:10px;z-index:99;transition:transform .3s;max-width:90%;text-align:center;box-shadow:var(--shadow)}
#toast.show{transform:translateX(-50%) translateY(0)}#toast.err{background:var(--bad)}#toast.ok{background:var(--ok)}
details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px 16px;margin-bottom:10px}
summary{font-weight:600;cursor:pointer;color:var(--navy)}details[open] summary{margin-bottom:8px}
.ft{background:var(--navy);color:#cfd8e8;padding:32px 0 20px;border-top:3px solid var(--gold);font-size:.92rem}
.ft h4{color:var(--gold-2);margin:0 0 8px}.ft a{color:#cfd8e8;text-decoration:none;display:block;padding:3px 0}
.ft a:hover{color:var(--gold-2)}.ft .cols{display:grid;gap:22px}
@media(min-width:700px){.ft .cols{grid-template-columns:2fr 1fr 1.3fr 1fr}}
.ft-logos{display:flex;gap:10px;margin-bottom:12px}
.ft-logos img{width:58px;height:58px;border-radius:12px;background:#fff;padding:3px;object-fit:contain}
.ft a.wa{display:inline-block;margin-top:8px;background:#25D366;color:#fff;padding:8px 14px;border-radius:999px;font-weight:700}
.ft .copy{margin-top:22px;padding-top:14px;border-top:1px solid rgba(255,255,255,.15);font-size:.8rem;text-align:center}
.fab{position:fixed;right:16px;bottom:16px;background:#25D366;color:#fff;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.8rem;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.3);z-index:80}
.hidden{display:none!important}
#install-bar{position:fixed;left:0;right:0;top:0;z-index:9999;background:#0b1f3a;color:#fff;border-bottom:2px solid #c9a227;padding:8px 12px;display:flex;align-items:center;gap:8px;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:.8rem}
#install-bar .ibtn{background:#c9a227;color:#0b1f3a;border:0;border-radius:6px;padding:5px 10px;font-weight:700;cursor:pointer;font-size:.78rem;white-space:nowrap}
#install-bar .ix{background:none;border:0;color:#fff;font-size:1.2rem;cursor:pointer;padding:0 4px;line-height:1}
@media print{.hd,.ft,.btn,#toast,.fab,.noprint,#install-bar{display:none!important}body{background:#fff}}
`;
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var fav = document.createElement("link"); fav.rel = "icon"; fav.href = "/assets/favicon.png"; document.head.appendChild(fav);
  var mf = document.createElement("link"); mf.rel = "manifest"; mf.href = "/manifest.webmanifest"; document.head.appendChild(mf);
  if ("serviceWorker" in navigator) window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });

  var HDYC = (window.HDYC = {});
  HDYC.sb = null;
  if (window.supabase) HDYC.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  HDYC.contacts = CONTACTS;
  HDYC.whatsapp = WHATSAPP;

  // Generic Edge Function caller
  HDYC.fn = async function (name, body) {
    try {
      var r = await fetch(SUPABASE_URL + "/functions/v1/" + name, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY },
        body: JSON.stringify(body)
      });
      var j = {}; try { j = await r.json(); } catch (e) {}
      return j;
    } catch (e) { return { ok: false, error: "network" }; }
  };

  // SMS (Africa's Talking via Supabase Edge Function "send-sms")
  // If the function is not deployed this simply returns {ok:false,error:"network"} —
  // callers must treat that as "no SMS sent", never as a crash.
  HDYC.sms = async function (kind, reg, phone) {
    try {
      var r = await fetch(SUPABASE_URL + "/functions/v1/send-sms", {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY },
        body: JSON.stringify({ kind: kind, reg: reg, phone: phone })
      });
      var j = {}; try { j = await r.json(); } catch (e) {}
      return j;
    } catch (e) { return { ok: false, error: "network" }; }
  };

  // PWA INSTALL
  var deferredPrompt = null;
  function isStandalone() { return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true; }
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  function hideInstallBar() { var b = document.getElementById("install-bar"); if (b) b.remove(); }
  function showInstallBar() {
    if (isStandalone() || document.getElementById("install-bar")) return;
    try { var t = +localStorage.getItem("hdyc_inst_dismiss") || 0; if (Date.now() - t < 14 * 864e5) return; } catch (e) {}
    var bar = document.createElement("div"); bar.id = "install-bar";
    bar.innerHTML = '<span style="flex:1">📲 Install the <b>DYC 2027</b> app on your phone</span><button class="ibtn" id="ibtn">' + (deferredPrompt ? "Install" : "How") + '</button><button class="ix" id="ix" aria-label="Close">×</button>';
    document.body.appendChild(bar);
    document.getElementById("ibtn").onclick = function () { HDYC.install(); };
    document.getElementById("ix").onclick = function () { try { localStorage.setItem("hdyc_inst_dismiss", String(Date.now())); } catch (e) {} hideInstallBar(); };
  }
  function helpInstallModal() {
    var m = document.createElement("div"); m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:200;display:flex;align-items:center;justify-content:center;padding:18px";
    var steps = isIOS ? "<ol style='padding-left:20px;line-height:1.8'><li>Open this site in <b>Safari</b>.</li><li>Tap the <b>Share</b> button.</li><li>Choose <b>Add to Home Screen</b>.</li></ol>" : "<ol style='padding-left:20px;line-height:1.8'><li>Open this site in <b>Chrome</b>.</li><li>Tap the <b>⋮</b> menu.</li><li>Choose <b>Install app</b>.</li></ol>";
    m.innerHTML = "<div style='background:#fff;color:#1b2433;border-radius:16px;padding:22px;max-width:400px;width:100%'><h3 style='margin:0 0 8px;color:#0b1f3a'>📲 Install DYC 2027</h3><p style='margin:0 0 10px'>Add the app to your home screen for one-tap access.</p>" + steps + "<button style='width:100%;background:#0b1f3a;color:#fff;border:0;border-radius:10px;padding:12px;font-weight:700;cursor:pointer;margin-top:8px'>Got it</button></div>";
    m.onclick = function (e) { if (e.target === m || e.target.tagName === "BUTTON") m.remove(); };
    document.body.appendChild(m);
  }
  HDYC.install = async function () {
    if (isStandalone()) return HDYC.toast("App already installed.", "ok");
    if (deferredPrompt) { deferredPrompt.prompt(); try { await deferredPrompt.userChoice; } catch (e) {} deferredPrompt = null; hideInstallBar(); return; }
    helpInstallModal();
  };
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; showInstallBar(); });
  window.addEventListener("appinstalled", function () { deferredPrompt = null; hideInstallBar(); if (window.HDYC) HDYC.toast("🎉 App installed!", "ok"); });
  if (!isStandalone() && (isIOS || /mobile|android/i.test(navigator.userAgent))) { setTimeout(function () { if (!deferredPrompt) showInstallBar(); }, 8000); }

  // HELPERS
  HDYC.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  HDYC.fmtUGX = function (n) { return "UGX " + Number(n || 0).toLocaleString("en-UG"); };
  HDYC.fmtDates = function (s) {
    if (!s || !s.start_date) return "5–9 January 2027";
    var a = new Date(s.start_date + "T00:00:00"), b = new Date(s.end_date + "T00:00:00");
    return a.getDate() + "–" + b.getDate() + " " + b.toLocaleString("en-GB", { month: "long" }) + " " + b.getFullYear();
  };
  HDYC.toast = function (msg, type) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.className = type || ""; t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3500);
  };
  HDYC.countdown = function (el) {
    if (!el) return;
    var target = new Date(EVENT_START).getTime();
    function tick() {
      var d = target - Date.now();
      if (d <= 0) { el.innerHTML = "<div><b>🎉</b><span>It has begun</span></div>"; return; }
      var days = Math.floor(d / 864e5), h = Math.floor(d % 864e5 / 36e5), m = Math.floor(d % 36e5 / 6e4), s = Math.floor(d % 6e4 / 1e3);
      el.innerHTML = [["Days",days],["Hours",h],["Mins",m],["Secs",s]].map(function (x) { return "<div><b>" + x[1] + "</b><span>" + x[0] + "</span></div>"; }).join("");
    }
    tick(); setInterval(tick, 1000);
  };
  HDYC.getSettings = (function () {
    var p = null;
    return function () {
      if (p) return p;
      p = (async function () {
        var D = {
          theme: "Take Courage, I Have Overcome the World",
          bible_verse: "John 16:33",
          start_date: "2027-01-05",
          end_date: "2027-01-09",
          venue: "Mpasaana Parish",
          vicariate: "Kibaale Vicariate",
          fee: 10000
        };
        if (!HDYC.sb) return D;
        try {
          var r = await HDYC.sb.from("event_settings").select("*").eq("id", 1).single();
          if (!r.data) return D;
          var cleanData = {};
          for (var key in r.data) {
            if (r.data[key] !== null && r.data[key] !== "") {
              cleanData[key] = r.data[key];
            }
          }
          return Object.assign({}, D, cleanData);
        } catch (e) {
          return D;
        }
      })();
      return p;
    };
  })();

  // NAVIGATION & FOOTER
  var NAV = [
    ["home","/index.html","Home"],
    ["leaderboard","/leaderboard.html","🏆 Leaderboard"],
    ["programme","/programme.html","Programme"],
    ["speakers","/speakers.html","Speakers"],
    ["guide","/guide.html","Guide"],
    ["prayer","/prayer.html","Prayer Wall"],
    ["game","/game.html","Bible Game"],
    ["donate","/donate.html","Donate"],
    ["signin","/signin.html","Sign In"]
  ];

  function build() {
    var page = document.body.getAttribute("data-page") || "";
    var h = document.getElementById("site-header");
    if (h) {
      h.className = "hd";
      h.innerHTML = '<div class="container hd-in"><a class="brand" href="/index.html"><img src="' + LOGO_DYC + '" alt="DYC" onerror="this.style.display=\'none\'"><span>DYC 2027<small>Hoima Diocesan Youth Conference</small></span></a>'
        + '<button class="burger" id="burger" aria-label="Menu">☰</button><nav class="nav" id="nav">'
        + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === page ? ' class="active"' : "") + ">" + n[2] + "</a>"; }).join("")
        + '<a class="cta" href="/register.html">Register</a></nav></div>';
      var nav = document.getElementById("nav");
      document.getElementById("burger").onclick = function () { nav.classList.toggle("open"); };
      nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });
    }
    var f = document.getElementById("site-footer");
    if (f) {
      f.className = "ft";
      f.innerHTML = '<div class="container"><div class="cols"><div><div class="ft-logos"><img src="' + LOGO_DYC + '" alt="DYC" onerror="this.style.display=\'none\'"><img src="' + LOGO_YOUTH + '" alt="Youth" onerror="this.style.display=\'none\'"></div>'
        + '<h4>Hoima Diocesan Youth Conference 2027</h4><p id="ft-theme"></p><p id="ft-when"></p></div>'
        + '<div><h4>Quick Links</h4><a href="/register.html">Register</a><a href="/pass.html">My Portal</a><a href="/donate.html">Donate</a><a href="/contribute.html">Parish Contribution</a><a href="/programme.html">Programme</a><a href="/speakers.html">Speakers</a><a href="/guide.html">Pilgrim Guide</a><a href="/faqs.html">FAQs</a><a href="/contact.html">Contact</a><a href="/privacy.html">Privacy</a><a href="#" id="ft-install">📲 Install the app</a></div>'
        + '<div><h4>Engagement</h4><a href="/leaderboard.html">🏆 Leaderboard</a><a href="/prayer.html">Prayer Wall</a><a href="/game.html">Bible Game</a><a href="/hunt.html">Scavenger Hunt</a><a href="/network.html">Networking</a><a href="/info.html">Essential Info</a></div>'
        + '<div><h4>Contact</h4>' + CONTACTS.map(function (c) { return '<a href="tel:' + c[1] + '">📞 ' + c[0] + ": " + c[1] + "</a>"; }).join("")
        + '<a class="wa" href="' + WHATSAPP + '" target="_blank" rel="noopener">💬 WhatsApp Group</a></div></div>'
        + '<div class="copy">© 2027 Hoima Catholic Diocese Youth Office</div></div>';
      var ftInst = document.getElementById("ft-install");
      if (ftInst) { if (isStandalone()) ftInst.style.display = "none"; else ftInst.addEventListener("click", function (e) { e.preventDefault(); HDYC.install(); }); }
      HDYC.getSettings().then(function (s) {
        var t = document.getElementById("ft-theme"), w = document.getElementById("ft-when");
        if (t) t.textContent = "“" + s.theme + "” — " + s.bible_verse;
        if (w) w.textContent = HDYC.fmtDates(s) + " · " + s.venue;
      });
    }
    if (!document.querySelector(".fab")) {
      var fab = document.createElement("a"); fab.className = "fab"; fab.href = WHATSAPP; fab.target = "_blank"; fab.rel = "noopener"; fab.title = "Chat on WhatsApp"; fab.textContent = "💬";
      document.body.appendChild(fab);
    }
    document.dispatchEvent(new Event("hdyc-ready"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
window.HDYC_PAY = {
  recipient: "Atuhairwe Harriet — Treasurer",
  mobile: [["Airtel Money","0700990520","0700 990 520"],["MTN Mobile Money","0774120957","0774 120 957"]],
  bank: { name: "Centenary Bank", branch: "Hoima Branch", accName: "Hoima Diocese Youth Apostolate", accNo: "3201331803" },
  copy: function (text) {
    function done() { if (window.HDYC) HDYC.toast("Copied: " + text, "ok"); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, done); return; }
    var t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t); done();
  },
  mobileHTML: function () {
    var P = window.HDYC_PAY;
    return P.mobile.map(function (m) {
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)"><div><div class="small muted">' + m[0] + '</div><b style="font-size:1.2rem;color:var(--navy)">' + m[2] + '</b></div><button class="btn btn-navy" type="button" data-copy="' + m[1] + '" style="padding:8px 14px">Copy</button></div>';
    }).join("") + '<p class="small" style="margin:10px 0 0">Registered recipient: <b>' + P.recipient + '</b></p>';
  },
  bankHTML: function () {
    var B = window.HDYC_PAY.bank;
    return '<div class="small muted">' + B.name + ' · ' + B.branch + '</div><div class="small muted" style="margin-top:6px">Account name</div><b>' + B.accName + '</b>'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><div><div class="small muted">Account number</div><b style="font-size:1.3rem;color:var(--navy)">' + B.accNo + '</b></div>'
      + '<button class="btn btn-navy" type="button" data-copy="' + B.accNo + '" style="padding:8px 14px">Copy</button></div>'
      + '<button class="btn btn-ghost dark btn-block" type="button" style="margin-top:10px" data-copy="' + B.name + ', ' + B.branch + '. Account name: ' + B.accName + '. Account number: ' + B.accNo + '">Copy all bank details</button>';
  }
};
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-copy]");
  if (b) window.HDYC_PAY.copy(b.getAttribute("data-copy"));
});
